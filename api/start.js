const U = require("../lib/util");

module.exports = async (req, res) => {
  if (req.method !== "POST") return U.fail(res, 405, "POST only");
  try {
    const b = await U.readJson(req);
    const id = U.cleanId(b.id);
    const q = id && (await U.getQuiz(id));
    if (!q || !q.paid) return U.fail(res, 404, "Paper nahi mila");
    const rows = await U.db("attempts", {
      method: "POST", prefer: "return=representation",
      body: { quiz_id: id, answers: [], picks: [], score: 0, done: false }
    });
    return U.send(res, 200, { attemptId: rows[0].id });
  } catch (e) {
    console.error(e);
    return U.fail(res, 500, "Server error");
  }
};
