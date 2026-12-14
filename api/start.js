// Pariksha shuru: har paper ki sirf EK pariksha. Dobara link khole toh:
//  - pariksha poori ho chuki -> wahi pehla result (marks lock)
//  - beech mein chhodi thi -> wahin se aage (pichhle jawab lock)
//  - paper banane wala khud khole -> sirf practice, kuch save nahi
const U = require("../lib/util");

function finalResult(q, a) {
  const qs = q.data.questions, d = q.data;
  const score = a.answers.filter(Boolean).length;
  const pct = Math.round((score * 100) / qs.length);
  return {
    score, total: qs.length, answers: a.answers,
    letter: d.letter || "",
    saza: q.premium && d.saza && pct < (d.sazaBelow || 70) ? d.saza : null
  };
}

module.exports = async (req, res) => {
  if (req.method !== "POST") return U.fail(res, 405, "POST only");
  try {
    const b = await U.readJson(req);
    const id = U.cleanId(b.id);
    const q = id && (await U.getQuiz(id));
    if (!q || !q.paid) return U.fail(res, 404, "Paper nahi mila");

    // Paper ka maalik khud test kar raha hai -> practice mode (record nahi hoga, asli pariksha lock nahi hogi)
    const uid = U.sessionUser(req);
    if (uid && q.user_id && uid === q.user_id) {
      const d = q.data;
      return U.send(res, 200, { practice: true, quiz: { from: d.from, to: d.to, premium: q.premium, questions: d.questions, letter: d.letter || "", saza: d.saza || "", sazaBelow: d.sazaBelow } });
    }

    const prev = await U.db("attempts?quiz_id=eq." + id + "&select=*&order=created_at.asc&limit=1");
    const a = prev && prev[0];
    if (a && a.done) return U.send(res, 200, { done: true, result: finalResult(q, a) });
    if (a) return U.send(res, 200, { attemptId: a.id, answers: a.answers || [] });

    const rows = await U.db("attempts", {
      method: "POST", prefer: "return=representation",
      body: { quiz_id: id, answers: [], picks: [], score: 0, done: false }
    });
    return U.send(res, 200, { attemptId: rows[0].id, answers: [] });
  } catch (e) {
    console.error(e);
    return U.fail(res, 500, "Server error");
  }
};
