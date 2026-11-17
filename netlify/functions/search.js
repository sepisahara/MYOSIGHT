// Carian 100% dari Google (via Serper.dev). Tiada lirik/chord dijana AI.
export const config = { path: "/api/search" };
const SITES = (process.env.SITES || "malaykord.com,ultimate-guitar.com,chordtela.com").split(",");
export default async (req) => {
  const q = new URL(req.url).searchParams.get("q")?.trim().toLowerCase();
  if (!q || q.length < 3) return Response.json([]);
  if (!process.env.SERPER_API_KEY) return new Response("SERPER_API_KEY belum diset di Netlify", { status: 500 });
  const site = SITES.map((s) => `site:${s}`).join(" OR ");
  const r = await fetch("https://google.serper.dev/search", {
    method: "POST",
    headers: { "X-API-KEY": process.env.SERPER_API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ q: `(${site}) ${q} chord`, gl: "my", num: 10 }),
  });
  if (!r.ok) return new Response("Serper error " + r.status + ": " + (await r.text()).slice(0, 120), { status: 502 });
  const d = await r.json();
  const out = (d.organic || []).slice(0, 6).map((o) => {
    const host = new URL(o.link).hostname.replace("www.", "");
    const txt = `${o.title} ${o.snippet || ""}`;
    return {
      title: o.title.replace(/\s*[|\-–]\s*(Malaykord|Ultimate-Guitar\.Com|Chordtela).*$/i, "").replace(/^chord\s+/i, ""),
      url: o.link, source: host,
      key: (txt.match(/\b(?:key|kunci|nada dasar)\s*[:\-]?\s*([A-G][#b]?m?)\b/i) || [])[1] || "",
      tempo: (txt.match(/(\d{2,3})\s*bpm/i) || [])[1] || "",
    };
  }); // susunan = ranking Google (paling popular/tepat)
  return Response.json(out, { headers: {
    "Cache-Control": "public, max-age=86400",
    "Netlify-CDN-Cache-Control": "public, max-age=604800, durable" } }); // carian sama = 0 kredit
};
