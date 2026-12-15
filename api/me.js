// Dashboard: user ke saare papers + ek paper ki detail (live view)
const U = require("../lib/util");

module.exports = async (req, res) => {
  try {
    const uid = U.sessionUser(req);
    if (!uid) return U.fail(res, 401, "Pehle login karo 🔐");
    const users = await U.db("users?id=eq." + uid + "&select=id,name,phone,pass_hash&limit=1");
    const user = users && users[0];
    if (!user) return U.fail(res, 401, "Pehle login karo 🔐");

    const url = new URL(req.url, "http://x");
    const qid = U.cleanId(url.searchParams.get("quiz"));

    // ---------- ek paper ki detail ----------
    if (qid) {
      const q = await U.getQuiz(qid);
      if (!q || q.user_id !== uid) return U.fail(res, 404, "Paper nahi mila");
      const at = await U.db("attempts?quiz_id=eq." + qid + "&select=answers,picks,score,done,created_at,updated_at&order=created_at.asc&limit=1");
      let attempt = at && at[0] ? at[0] : null;
      if (attempt && !q.premium && !q.is_badla) {
        // Bina add-on (aur badla paper nahi): live progress aur unke chune hue jawab nahi, sirf final result
        attempt = attempt.done ? { done: true, score: attempt.score, answers: attempt.answers } : { done: false, answers: [] };
      }
      const d = q.data;
      return U.send(res, 200, {
        quiz: { id: q.id, to: d.to, from: d.from, letter: d.letter, saza: d.saza, sazaBelow: d.sazaBelow, questions: d.questions, premium: q.premium, live: !!(q.premium || q.is_badla), is_badla: q.is_badla, amount: q.amount, created_at: q.created_at, paid: q.paid },
        attempt
      });
    }

    // ---------- saare papers ----------
    const qs = await U.db("quizzes?user_id=eq." + uid + "&select=id,created_at,data,amount,premium,is_badla,paid,payment_id&order=created_at.desc&limit=200");
    const paidIds = qs.filter((q) => q.paid).map((q) => q.id);
    const latest = {};
    if (paidIds.length) {
      const ats = await U.db("attempts?quiz_id=in.(" + paidIds.join(",") + ")&select=quiz_id,score,done,created_at&order=created_at.asc");
      for (const a of ats || []) if (!latest[a.quiz_id]) latest[a.quiz_id] = a;
    }
    // Unpaid (adhoore) papers sirf 2 din tak dikhao
    const cutoff = Date.now() - 2 * 24 * 3600 * 1000;
    const quizzes = qs
      .filter((q) => q.paid || new Date(q.created_at).getTime() > cutoff)
      .map((q) => ({
        id: q.id, to: q.data.to, created_at: q.created_at, amount: q.amount, premium: q.premium, is_badla: q.is_badla,
        paid: q.paid, payment_id: q.payment_id, nq: q.data.questions.length,
        attempt: latest[q.id] ? { done: latest[q.id].done, score: latest[q.id].score } : null
      }));
    return U.send(res, 200, { user: { name: user.name, phone: user.phone, guest: String(user.pass_hash || "").startsWith("guest:") }, quizzes });
  } catch (e) {
    console.error(e);
    return U.fail(res, 500, "Server error");
  }
};
