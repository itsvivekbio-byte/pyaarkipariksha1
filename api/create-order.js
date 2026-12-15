const U = require("../lib/util");

module.exports = async (req, res) => {
  if (req.method !== "POST") return U.fail(res, 405, "POST only");
  try {
    const uid = U.sessionUser(req);
    if (!uid) return U.fail(res, 401, "Pehle login karo 🔐");
    const b = await U.readJson(req);

    // ---------- validate ----------
    const from = U.str(b.from, 24), to = U.str(b.to, 24);
    if (!from || !to) return U.fail(res, 400, "Dono naam zaroori hain");
    if (!Array.isArray(b.questions) || b.questions.length < 5 || b.questions.length > 12)
      return U.fail(res, 400, "5 se 10 sawaal chuno");
    const questions = [];
    for (const x of b.questions) {
      const q = U.str(x && x.q, 150);
      const o = Array.isArray(x && x.o) ? x.o.slice(0, 4).map((v) => U.str(v, 60)) : [];
      const c = Number(x && x.c);
      if (!q || o.length !== 4 || o.some((v) => !v) || !(c >= 0 && c <= 3)) return U.fail(res, 400, "Kisi sawaal mein option ya sahi jawab missing hai");
      questions.push({ q, o, c });
    }
    const premium = !!b.premium;
    const saza = premium ? U.str(b.saza, 120) : "";
    const sazaBelow = [40, 50, 60, 70, 80, 90].includes(Number(b.sazaBelow)) ? Number(b.sazaBelow) : 70;
    const letter = U.str(b.letter, 1000);

    // ---------- badla (₹49) check ----------
    let parentId = null;
    if (b.badla) {
      parentId = U.cleanId(b.badla);
      const parent = parentId && (await U.getQuiz(parentId));
      if (!parent || !parent.paid) return U.fail(res, 400, "Badla link galat hai. Normal paper bana lo 🙂");
      const used = await U.db("quizzes?parent_id=eq." + parentId + "&paid=eq.true&select=id&limit=1");
      if (used && used.length) return U.fail(res, 400, "Is paper ka badla pehle hi liya ja chuka hai 😄 Normal paper bana lo.");
    }

    let rupees = (parentId ? U.PRICE.badla : U.PRICE.base) + (premium ? U.PRICE.addon : 0);
    const coupon = String(b.coupon || "").trim().toUpperCase();
    if (coupon && !parentId && U.COUPONS[coupon]) rupees = Math.max(1, rupees - U.COUPONS[coupon]);
    const id = U.shortId(8);

    const order = await U.rzpCreateOrder(rupees * 100, id, { quizId: id, product: parentId ? "badla" : "pariksha", premium: String(premium), coupon: coupon || "-" });

    await U.db("quizzes", {
      method: "POST", prefer: "return=minimal",
      body: {
        id, data: { from, to, letter, saza, sazaBelow, questions },
        amount: rupees, premium, is_badla: !!parentId, parent_id: parentId,
        paid: false, order_id: order.id, user_id: uid
      }
    });

    return U.send(res, 200, { quizId: id, orderId: order.id, amount: rupees * 100, keyId: U.env("RAZORPAY_KEY_ID") });
  } catch (e) {
    console.error(e);
    return U.fail(res, 500, e.message || "Server error");
  }
};
