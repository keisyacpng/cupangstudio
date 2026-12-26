// Vercel serverless function: video view counter.
// Needs an Upstash Redis database connected to the Vercel project
// (Vercel dashboard > Storage > Upstash Redis). It sets the env vars automatically.
const ID = /^[a-z0-9-]{1,40}$/;

function config() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

async function redis(c, command) {
  const r = await fetch(c.url, {
    method: "POST",
    headers: { Authorization: `Bearer ${c.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
  });
  if (!r.ok) throw new Error(`redis ${r.status}`);
  return (await r.json()).result;
}

function send(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(data));
}

module.exports = async (req, res) => {
  const c = config();
  if (!c) return send(res, 503, { error: "view storage not configured" });
  const q = new URL(req.url, "http://localhost").searchParams;
  try {
    if (req.method === "GET") {
      const ids = (q.get("ids") || "").split(",").filter((i) => ID.test(i)).slice(0, 100);
      if (!ids.length) return send(res, 200, {});
      const vals = await redis(c, ["MGET", ...ids.map((i) => `views:${i}`)]);
      const out = {};
      ids.forEach((i, n) => { out[i] = Number(vals[n] || 0); });
      return send(res, 200, out);
    }
    if (req.method === "POST") {
      const id = q.get("id") || "";
      if (!ID.test(id)) return send(res, 400, { error: "bad id" });
      const views = await redis(c, ["INCR", `views:${id}`]);
      return send(res, 200, { id, views: Number(views) });
    }
    res.setHeader("Allow", "GET, POST");
    return send(res, 405, { error: "method not allowed" });
  } catch (e) {
    return send(res, 500, { error: "storage error" });
  }
};
