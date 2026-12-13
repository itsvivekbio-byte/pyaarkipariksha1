const U = require("../lib/util");
const Meta = require("../lib/meta");

module.exports = async (req, res) => {
  if (req.method !== "POST") return U.fail(res, 405, "POST only");
  try {
    const b = await U.readJson(req);
    const id = U.cleanId(b.quizId);
    const orderId = String(b.razorpay_order_id || "");
    const paymentId = String(b.razorpay_payment_id || "");
    const sig = String(b.razorpay_signature || "");
    if (!id || !orderId || !paymentId || !sig) return U.fail(res, 400, "Payment details adhoori hain");

    const q = await U.getQuiz(id);
    if (!q) return U.fail(res, 404, "Paper nahi mila");
    if (q.order_id !== orderId) return U.fail(res, 400, "Order match nahi hua");

    const expected = U.hmac(U.env("RAZORPAY_KEY_SECRET"), orderId + "|" + paymentId);
    if (!U.safeEq(expected, sig)) return U.fail(res, 400, "Payment verify nahi hua. Paise kate hain toh humse contact karo.");

    if (!q.paid) {
      await U.db("quizzes?id=eq." + id, { method: "PATCH", prefer: "return=minimal", body: { paid: true, payment_id: paymentId } });
      // Meta Conversions API: server se Purchase event
      let phone = "";
      if (q.user_id) { const us = await U.db("users?id=eq." + q.user_id + "&select=phone&limit=1"); phone = us && us[0] ? us[0].phone : ""; }
      await Meta.sendPurchase({ req, quizId: id, value: q.amount, phone, userId: q.user_id });
    }
    return U.send(res, 200, { ok: true, quizId: id });
  } catch (e) {
    console.error(e);
    return U.fail(res, 500, e.message || "Server error");
  }
};
