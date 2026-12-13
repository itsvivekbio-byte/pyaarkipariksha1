// Signup / Login / Logout — mobile number + password
const U = require("../lib/util");

module.exports = async (req, res) => {
  if (req.method !== "POST") return U.fail(res, 405, "POST only");
  try {
    const b = await U.readJson(req);
    const action = String(b.action || "");

    if (action === "logout") { U.setSession(req, res, "", 0); return U.send(res, 200, { ok: true }); }

    const phone = String(b.phone || "").replace(/\D/g, "").slice(-10);
    const password = String(b.password || "");
    if (!/^[6-9]\d{9}$/.test(phone)) return U.fail(res, 400, "Sahi 10 digit mobile number daalo 📱");
    if (password.length < 6 || password.length > 72) return U.fail(res, 400, "Password kam se kam 6 akshar ka hona chahiye 🔐");

    const rows = await U.db("users?phone=eq." + phone + "&select=*&limit=1");
    const existing = rows && rows[0];

    if (action === "signup") {
      const name = U.str(b.name, 30);
      if (!name) return U.fail(res, 400, "Apna naam likho 🙂");
      if (existing) return U.fail(res, 400, "Is number se account pehle se hai. 'Login' dabao 🙂");
      const ins = await U.db("users", { method: "POST", prefer: "return=representation", body: { name, phone, pass_hash: U.hashPassword(password) } });
      const u = ins[0];
      U.setSession(req, res, U.makeSession(u.id), 30 * 24 * 3600);
      return U.send(res, 200, { user: { name: u.name, phone: u.phone } });
    }

    if (action === "login") {
      if (!existing || !U.checkPassword(password, existing.pass_hash)) return U.fail(res, 400, "Mobile number ya password galat hai 🤔");
      U.setSession(req, res, U.makeSession(existing.id), 30 * 24 * 3600);
      return U.send(res, 200, { user: { name: existing.name, phone: existing.phone } });
    }

    return U.fail(res, 400, "Galat request");
  } catch (e) {
    console.error(e);
    return U.fail(res, 500, e.message || "Server error");
  }
};
