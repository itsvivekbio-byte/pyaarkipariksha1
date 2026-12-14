// Owner (admin) dashboard: kitne papers bike, kitne paise aaye.
// Sirf ADMIN_PHONES wale number se login karke khulta hai (default: owner ka number).
const U = require("../lib/util");

const IST = 5.5 * 3600 * 1000;
const dayKey = (t) => new Date(new Date(t).getTime() + IST).toISOString().slice(0, 10);

module.exports = async (req, res) => {
  try {
    const uid = U.sessionUser(req);
    if (!uid) return U.fail(res, 401, "Pehle login karo 🔐");
    const me = await U.db("users?id=eq." + uid + "&select=phone&limit=1");
    const admins = (process.env.ADMIN_PHONES || "9167846155").split(/[,\s]+/).filter(Boolean);
    if (!me || !me[0] || !admins.includes(String(me[0].phone))) return U.fail(res, 403, "Ye page sirf owner ke liye hai 🔒");

    const [quizzes, users, attempts] = await Promise.all([
      U.db("quizzes?select=id,amount,paid,premium,is_badla,created_at,data&order=created_at.desc&limit=5000"),
      U.db("users?select=id,created_at&limit=10000"),
      U.db("attempts?select=quiz_id,done,score,created_at&order=created_at.asc&limit=10000")
    ]);

    const now = Date.now();
    const today = dayKey(now), yday = dayKey(now - 864e5);
    const inLast = (t, days) => now - new Date(t).getTime() < days * 864e5;
    const firstAtt = {};
    for (const a of attempts) if (!firstAtt[a.quiz_id]) firstAtt[a.quiz_id] = a;

    const bucket = (filter) => {
      const all = quizzes.filter((q) => filter(q.created_at));
      const paid = all.filter((q) => q.paid);
      return {
        sales: paid.length,
        revenue: paid.reduce((s, q) => s + (q.amount || 0), 0),
        papers: paid.filter((q) => !q.is_badla).length,
        badla: paid.filter((q) => q.is_badla).length,
        addon: paid.filter((q) => q.premium).length,
        coupon: paid.filter((q) => !q.is_badla && q.amount < (q.premium ? 148 : 99)).length,
        unpaid: all.filter((q) => !q.paid).length,
        signups: users.filter((u) => filter(u.created_at)).length,
        taken: paid.filter((q) => firstAtt[q.id] && firstAtt[q.id].done).length
      };
    };

    // Pichhle 14 din ka chart
    const days = [];
    for (let i = 13; i >= 0; i--) {
      const k = dayKey(now - i * 864e5);
      const paid = quizzes.filter((q) => q.paid && dayKey(q.created_at) === k);
      days.push({ day: k, sales: paid.length, revenue: paid.reduce((s, q) => s + (q.amount || 0), 0) });
    }

    const recent = quizzes.filter((q) => q.paid).slice(0, 30).map((q) => {
      const a = firstAtt[q.id];
      return {
        id: q.id, at: q.created_at, amount: q.amount, premium: q.premium, badla: q.is_badla,
        from: (q.data && q.data.from) || "", to: (q.data && q.data.to) || "",
        n: (q.data && q.data.questions || []).length,
        status: !a ? "Abhi khola nahi" : a.done ? "Pariksha di: " + a.score + "/" + (q.data.questions || []).length : "Pariksha chal rahi"
      };
    });

    return U.send(res, 200, {
      updated: new Date().toISOString(),
      today: bucket((t) => dayKey(t) === today),
      yesterday: bucket((t) => dayKey(t) === yday),
      week: bucket((t) => inLast(t, 7)),
      all: bucket(() => true),
      days, recent
    });
  } catch (e) {
    console.error(e);
    return U.fail(res, 500, "Server error: " + (e.message || ""));
  }
};
