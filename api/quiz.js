const U = require("../lib/util");

module.exports = async (req, res) => {
  try {
    const url = new URL(req.url, "http://x");
    const id = U.cleanId(url.searchParams.get("id"));
    if (!id) return U.fail(res, 400, "Link galat hai 🤔");
    const q = await U.getQuiz(id);
    if (!q || !q.paid) return U.fail(res, 404, "Ye paper nahi mila ya abhi active nahi hai 🤔");
    return U.send(res, 200, U.publicQuiz(q));
  } catch (e) {
    console.error(e);
    return U.fail(res, 500, "Server error: " + (e.message || "unknown"));
  }
};
