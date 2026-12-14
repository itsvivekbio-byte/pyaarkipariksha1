// Shared server helpers (no npm packages needed — Node 18+ fetch & crypto)
const crypto = require("crypto");

const env = (k) => {
  const v = (process.env[k] || "").trim().replace(/^["']|["']$/g, "");
  if (!v) throw new Error("Server setup adhoora hai: " + k + " missing");
  return v;
};

const PRICE = { base: 99, badla: 49, addon: 49 }; // rupees
// Coupon codes (sirf normal paper pe, badla pe nahi). Naya code: yahan add karo
const COUPONS = { PYAAR59: 59 };

function send(res, code, obj) {
  res.statusCode = code;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(obj));
}
const fail = (res, code, msg) => send(res, code, { error: msg });

async function readJson(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") { try { return JSON.parse(req.body); } catch (e) { return {}; } }
  const raw = await readRaw(req);
  try { return JSON.parse(raw || "{}"); } catch (e) { return {}; }
}
function readRaw(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.setEncoding("utf8");
    req.on("data", (c) => (data += c));
    req.on("end", () => resolve(data));
    req.on("error", reject);
  });
}

/* ---------------- Supabase REST ---------------- */
// URL kisi bhi roop mein paste hua ho (dashboard link, /rest/v1 ke saath, bina https) - sahi base nikaal lo
function supaBase() {
  const raw = env("SUPABASE_URL");
  let m = raw.match(/supabase\.com\/dashboard\/project\/([a-z0-9]+)/i);
  if (m) return "https://" + m[1].toLowerCase() + ".supabase.co";
  m = raw.match(/([a-z0-9]{10,})\.supabase\.co/i);
  if (m) return "https://" + m[1].toLowerCase() + ".supabase.co";
  if (/^[a-z]{20}$/i.test(raw)) return "https://" + raw.toLowerCase() + ".supabase.co";
  throw new Error("SUPABASE_URL galat hai (https://xxxx.supabase.co hona chahiye). Abhi value '" + raw.slice(0, 12) + "...' se shuru ho rahi hai");
}

async function db(path, { method = "GET", body, prefer } = {}) {
  const url = supaBase() + "/rest/v1/" + path;
  const key = env("SUPABASE_SERVICE_KEY");
  const headers = { apikey: key, "Content-Type": "application/json" };
  // Purani "service_role" key (eyJ... se shuru) ho toh Authorization bhi bhejo; nayi "sb_secret_" key ke liye sirf apikey kaafi hai
  if (/^eyJ/.test(key)) headers.Authorization = "Bearer " + key;
  if (prefer) headers.Prefer = prefer;

  let r;
  try { r = await fetch(url, { method, headers, body: body ? JSON.stringify(body) : undefined }); }
  catch (e) { console.error("DB fetch fail", e); throw new Error("Supabase se connect nahi hua (SUPABASE_URL check karo)"); }
  const text = await r.text();
  if (!r.ok) {
    console.error("DB error", r.status, text);
    if (r.status === 401 || r.status === 403) throw new Error("Database error 401: SUPABASE_SERVICE_KEY galat hai (secret/service_role wali chahiye)");
    if (r.status === 404) throw new Error("Database error 404: table nahi mili (SQL dobara chalao)");
    throw new Error("Database error " + r.status);
  }
  return text ? JSON.parse(text) : null;
}
const getQuiz = async (id) => {
  const rows = await db("quizzes?id=eq." + encodeURIComponent(id) + "&select=*&limit=1");
  return rows && rows[0];
};

/* ---------------- Razorpay ---------------- */
async function rzpCreateOrder(amountPaise, receipt, notes) {
  const auth = Buffer.from(env("RAZORPAY_KEY_ID") + ":" + env("RAZORPAY_KEY_SECRET")).toString("base64");
  const r = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: { Authorization: "Basic " + auth, "Content-Type": "application/json" },
    body: JSON.stringify({ amount: amountPaise, currency: "INR", receipt, notes })
  });
  const d = await r.json();
  if (!r.ok) { console.error("Razorpay order error", d); throw new Error("Payment shuru nahi ho paya, dobara try karo"); }
  return d;
}
function hmac(secret, data) {
  return crypto.createHmac("sha256", secret).update(data).digest("hex");
}
function safeEq(a, b) {
  const A = Buffer.from(String(a)), B = Buffer.from(String(b));
  return A.length === B.length && crypto.timingSafeEqual(A, B);
}


/* ---------------- Auth: password + signed session cookie ---------------- */
function hashPassword(pw) {
  const salt = crypto.randomBytes(16).toString("hex");
  const h = crypto.scryptSync(String(pw), salt, 64).toString("hex");
  return salt + ":" + h;
}
function checkPassword(pw, stored) {
  const [salt, h] = String(stored || "").split(":");
  if (!salt || !h) return false;
  const t = crypto.scryptSync(String(pw), salt, 64).toString("hex");
  return safeEq(t, h);
}
const COOKIE = "pkp_s";
function makeSession(userId) {
  const exp = Date.now() + 30 * 24 * 3600 * 1000; // 30 din
  const body = userId + "." + exp;
  return body + "." + hmac(env("SESSION_SECRET"), body);
}
function readCookie(req, name) {
  const c = req.headers.cookie || "";
  const m = c.split(/;\s*/).find((p) => p.startsWith(name + "="));
  return m ? decodeURIComponent(m.slice(name.length + 1)) : "";
}
function sessionUser(req) {
  const v = readCookie(req, COOKIE);
  const parts = v.split(".");
  if (parts.length !== 3) return null;
  const [uid, exp, sig] = parts;
  if (!safeEq(hmac(env("SESSION_SECRET"), uid + "." + exp), sig)) return null;
  if (Date.now() > Number(exp)) return null;
  return uid;
}
function setSession(req, res, value, maxAgeSec) {
  const host = String(req.headers.host || "");
  const secure = /^(localhost|127\.0\.0\.1)(:|$)/.test(host) ? "" : "; Secure";
  res.setHeader("Set-Cookie", `${COOKIE}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSec}${secure}`);
}

/* ---------------- misc ---------------- */
const ALPHA = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function shortId(n = 8) {
  const b = crypto.randomBytes(n);
  let s = "";
  for (let i = 0; i < n; i++) s += ALPHA[b[i] % ALPHA.length];
  return s;
}
const token = () => crypto.randomBytes(16).toString("hex");
const cleanId = (s) => String(s || "").replace(/[^a-zA-Z0-9]/g, "").slice(0, 20);
const str = (v, max) => String(v == null ? "" : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);

// Data jo paper dene wale ko dikhta hai (sahi jawab nahi)
function publicQuiz(q) {
  const d = q.data;
  return {
    id: q.id, from: d.from, to: d.to, premium: !!q.premium, isBadla: !!q.is_badla,
    questions: d.questions.map((x) => ({ q: x.q, o: x.o }))
  };
}

module.exports = {
  COUPONS, hashPassword, checkPassword, makeSession, sessionUser, setSession, env, PRICE, send, fail, readJson, readRaw, db, getQuiz, rzpCreateOrder, hmac, safeEq, shortId, token, cleanId, str, publicQuiz };
