const U = require("../lib/util");

module.exports = async (req, res) => {
  if (req.method !== "POST") return U.fail(res, 405, "POST only");
  try {
    const b = await U.readJson(req);
    const id = U.cleanId(b.id);
    const attemptId = String(b.attemptId || "").replace(/[^a-f0-9-]/gi, "");
    const index = Number(b.index), choice = Number(b.choice);
    if (!id || !attemptId || !(choice >= 0 && choice <= 3)) return U.fail(res, 400, "Galat request");

    const q = await U.getQuiz(id);
    if (!q || !q.paid) return U.fail(res, 404, "Paper nahi mila");
    const rows = await U.db("attempts?id=eq." + attemptId + "&quiz_id=eq." + id + "&select=*&limit=1");
    const a = rows && rows[0];
    if (!a) return U.fail(res, 404, "Attempt nahi mila, page refresh karo");
    // Sirf pehli pariksha hi maani jaayegi
    const first = await U.db("attempts?quiz_id=eq." + id + "&select=id&order=created_at.asc&limit=1");
    if (first && first[0] && first[0].id !== a.id) return U.fail(res, 400, "Ye pariksha pehle hi di ja chuki hai 🔒 Page refresh karo");
    if (a.done) return U.fail(res, 400, "Ye pariksha pehle hi khatam ho chuki hai");

    const qs = q.data.questions;
    if (index !== a.answers.length || index >= qs.length) return U.fail(res, 400, "Sawaal ka order gadbad hai, page refresh karo");

    const correctIndex = qs[index].c;
    const correct = choice === correctIndex;
    const answers = a.answers.concat([correct]);
    const picks = (a.picks || []).concat([choice]);
    const score = answers.filter(Boolean).length;
    const done = answers.length === qs.length;

    await U.db("attempts?id=eq." + attemptId, {
      method: "PATCH", prefer: "return=minimal",
      body: { answers, picks, score, done, updated_at: new Date().toISOString() }
    });

    const out = { correct, correctIndex, done };
    if (done) {
      const pct = Math.round((score * 100) / qs.length);
      const d = q.data;
      out.result = {
        score, total: qs.length, answers,
        letter: d.letter || "",
        saza: q.premium && d.saza && pct < (d.sazaBelow || 70) ? d.saza : null
      };
    }
    return U.send(res, 200, out);
  } catch (e) {
    console.error(e);
    return U.fail(res, 500, "Server error");
  }
};
