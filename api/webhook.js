// Razorpay webhook: agar user ka browser payment ke baad band ho jaaye,
// tab bhi paper "paid" mark ho jaata hai. Event: payment.captured / order.paid
const U = require("../lib/util");
const Meta = require("../lib/meta");

module.exports = async (req, res) => {
  if (req.method !== "POST") return U.fail(res, 405, "POST only");
  try {
    // Raw body pehle padho (req.body ko touch kiye bina), warna signature match nahi hoga
    let bodyText = await U.readRaw(req);
    if (!bodyText && req.body) bodyText = typeof req.body === "string" ? req.body : JSON.stringify(req.body);
    const sig = req.headers["x-razorpay-signature"] || "";
    const expected = U.hmac(U.env("RAZORPAY_WEBHOOK_SECRET"), bodyText);
    if (!U.safeEq(expected, sig)) return U.fail(res, 400, "Bad signature");

    const evt = JSON.parse(bodyText);
    const pay = evt && evt.payload && evt.payload.payment && evt.payload.payment.entity;
    const orderId = (pay && pay.order_id) || (evt.payload && evt.payload.order && evt.payload.order.entity && evt.payload.order.entity.id);
    if (!orderId) return U.send(res, 200, { ok: true, skipped: true });

    if (evt.event === "payment.captured" || evt.event === "order.paid") {
      const rows = await U.db("quizzes?order_id=eq." + encodeURIComponent(orderId) + "&paid=eq.false", {
        method: "PATCH", prefer: "return=representation",
        body: { paid: true, payment_id: pay ? pay.id : null }
      });
      // Agar browser band ho gaya tha aur webhook ne paid kiya, tab bhi Meta ko Purchase bhejo
      const q = rows && rows[0];
      if (q) {
        let phone = "";
        if (q.user_id) { const us = await U.db("users?id=eq." + q.user_id + "&select=phone&limit=1"); phone = us && us[0] ? us[0].phone : ""; }
        await Meta.sendPurchase({ req: null, quizId: q.id, value: q.amount, phone, userId: q.user_id });
      }
    }
    return U.send(res, 200, { ok: true });
  } catch (e) {
    console.error(e);
    return U.fail(res, 500, "Webhook error");
  }
};
