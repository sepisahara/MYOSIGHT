// Cari video YouTube untuk dengar melodi lagu. Percuma: tiada kad bank, tiada kredit Serper.
// Susunan: YOUTUBE_API_KEY (pilihan) -> baca halaman carian YouTube -> Piped (sumber terbuka) sebagai simpanan.
export const config = { path: "/api/yt" };
const CACHE = { "Cache-Control": "public, max-age=86400", "Netlify-CDN-Cache-Control": "public, max-age=604800, durable" };
const th = (id) => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;

async function official(q, key) {
  const u = new URL("https://www.googleapis.com/youtube/v3/search");
  u.search = new URLSearchParams({ part: "snippet", type: "video", videoEmbeddable: "true", videoCategoryId: "10", maxResults: "3", q, key });
  const r = await fetch(u);
  if (!r.ok) throw new Error("YouTube API " + r.status);
  return ((await r.json()).items || []).map((i) => ({ id: i.id.videoId, title: i.snippet.title, ch: i.snippet.channelTitle, th: th(i.id.videoId) }));
}
async function scrape(q) {
  const r = await fetch("https://www.youtube.com/results?hl=ms&gl=MY&sp=EgIQAQ%253D%253D&search_query=" + encodeURIComponent(q), {
    headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36", "Accept-Language": "ms-MY,ms;q=0.9,en;q=0.8", Cookie: "CONSENT=YES+1; SOCS=CAI" },
    signal: AbortSignal.timeout(6000),
  });
  const m = (await r.text()).match(/var ytInitialData\s*=\s*(\{[\s\S]*?\});\s*<\/script>/);
  if (!m) throw new Error("halaman YouTube tak dapat dibaca");
  const out = [];
  (function walk(o) {
    if (!o || typeof o !== "object" || out.length >= 3) return;
    const v = o.videoRenderer;
    if (v && v.videoId) { if (!out.some((x) => x.id === v.videoId)) out.push({ id: v.videoId, title: (v.title?.runs || []).map((x) => x.text).join(""), ch: v.ownerText?.runs?.[0]?.text, th: th(v.videoId) }); return; }
    for (const k in o) walk(o[k]);
  })(JSON.parse(m[1]));
  return out;
}
async function piped(q) {
  const r = await fetch("https://pipedapi.kavin.rocks/search?filter=videos&q=" + encodeURIComponent(q), { signal: AbortSignal.timeout(5000) });
  if (!r.ok) throw new Error("piped " + r.status);
  return ((await r.json()).items || []).filter((i) => i.url && i.url.includes("v=")).slice(0, 3).map((i) => { const id = i.url.split("v=")[1]; return { id, title: i.title, ch: i.uploaderName, th: th(id) }; });
}
export default async (req) => {
  const q = new URL(req.url).searchParams.get("q")?.trim().toLowerCase();
  if (!q || q.length < 3) return Response.json([]);
  const fns = [scrape, piped];
  if (process.env.YOUTUBE_API_KEY) fns.unshift((x) => official(x, process.env.YOUTUBE_API_KEY));
  let out = [], err = "";
  for (const f of fns) { try { out = await f(q); if (out.length) break; } catch (e) { err = String(e.message || e); } }
  if (!out.length) return new Response("Tak dapat cari video buat masa ini" + (err ? " (" + err + ")" : ""), { status: 502 });
  return Response.json(out, { headers: CACHE });
};
