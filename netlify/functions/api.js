// Netlify Function: saare /api/* requests yahan aate hain aur sahi handler ko jaate hain.
// (api/*.js mein asli code hai — ise chhedne ki zaroorat nahi)
const { Readable } = require("stream");

const routes = {
  auth: require("../../api/auth.js"),
  me: require("../../api/me.js"),
  "create-order": require("../../api/create-order.js"),
  verify: require("../../api/verify.js"),
  webhook: require("../../api/webhook.js"),
  quiz: require("../../api/quiz.js"),
  start: require("../../api/start.js"),
  answer: require("../../api/answer.js"),
  admin: require("../../api/admin.js")
};

exports.handler = async (event) => {
  const path = event.path || "";
  const m = path.match(/\/(?:api|\.netlify\/functions\/api)\/([^/?]+)/);
  const name = m ? m[1] : "";
  const fn = routes[name];
  if (!fn) return { statusCode: 404, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: "Not found" }) };

  // Netlify event -> Node style req
  const raw = event.body ? (event.isBase64Encoded ? Buffer.from(event.body, "base64") : Buffer.from(event.body, "utf8")) : Buffer.alloc(0);
  const req = new Readable({ read() {} });
  req.push(raw); req.push(null);
  req.method = event.httpMethod;
  const qs = event.rawQuery || new URLSearchParams(event.queryStringParameters || {}).toString();
  req.url = "/api/" + name + (qs ? "?" + qs : "");
  req.headers = {};
  for (const [k, v] of Object.entries(event.headers || {})) req.headers[k.toLowerCase()] = v;

  // Node style res -> Netlify response
  return await new Promise((resolve) => {
    const headers = {};
    const res = {
      statusCode: 200,
      setHeader(k, v) { headers[k] = v; },
      getHeader(k) { return headers[k]; },
      end(body) { resolve({ statusCode: res.statusCode, headers, body: body == null ? "" : String(body) }); }
    };
    Promise.resolve(fn(req, res)).catch((e) => {
      console.error(e);
      resolve({ statusCode: 500, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: "Server error" }) });
    });
  });
};
