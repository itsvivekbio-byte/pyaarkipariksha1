// Meta Conversions API (server-side) — Purchase event
// Env: META_PIXEL_ID, META_CAPI_TOKEN (dono hon tabhi chalta hai)
const crypto = require("crypto");
const sha = (s) => crypto.createHash("sha256").update(String(s).trim().toLowerCase()).digest("hex");
const readCookie = (req, name) => {
  const c = (req && req.headers && req.headers.cookie) || "";
  const m = c.split(/;\s*/).find((p) => p.startsWith(name + "="));
  return m ? decodeURIComponent(m.slice(name.length + 1)) : "";
};

async function sendPurchase({ req, quizId, value, phone, userId }) {
  const pixel = process.env.META_PIXEL_ID, token = process.env.META_CAPI_TOKEN;
  if (!pixel || !token) return;
  try {
    const h = (req && req.headers) || {};
    const ip = h["x-nf-client-connection-ip"] || h["client-ip"] || String(h["x-forwarded-for"] || "").split(",")[0].trim();
    const user_data = {};
    if (phone) user_data.ph = [sha("91" + String(phone).replace(/\D/g, "").slice(-10))];
    if (userId) user_data.external_id = [sha(userId)];
    if (ip) user_data.client_ip_address = ip;
    if (h["user-agent"]) user_data.client_user_agent = h["user-agent"];
    const fbp = readCookie(req, "_fbp"), fbc = readCookie(req, "_fbc");
    if (fbp) user_data.fbp = fbp;
    if (fbc) user_data.fbc = fbc;
    const body = {
      data: [{
        event_name: "Purchase",
        event_time: Math.floor(Date.now() / 1000),
        event_id: "purchase_" + quizId,               // browser pixel ke eventID se match -> duplicate nahi ginega
        action_source: "website",
        event_source_url: (process.env.SITE_URL || "https://pyaarkipariksha.netlify.app") + "/create",
        user_data,
        custom_data: { currency: "INR", value: Number(value), content_ids: [quizId], content_type: "product" }
      }]
    };
    if (process.env.META_TEST_EVENT_CODE) body.test_event_code = process.env.META_TEST_EVENT_CODE;
    const v = process.env.META_API_VERSION || "v26.0";
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 3500);
    const r = await fetch(`https://graph.facebook.com/${v}/${pixel}/events?access_token=${encodeURIComponent(token)}`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: ctl.signal
    });
    clearTimeout(tm);
    if (!r.ok) console.error("CAPI error", r.status, await r.text());
  } catch (e) { console.error("CAPI fail", e.message); }
}
module.exports = { sendPurchase };
