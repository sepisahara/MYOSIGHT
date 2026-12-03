// Carian video YouTube (n hasil) + lagu berkaitan (related). Percuma, tiada kad bank atau kredit Serper.
export const config = { path: "/api/yt" };
const CACHE = { "Cache-Control": "public, max-age=86400", "Netlify-CDN-Cache-Control": "public, max-age=604800, durable" };
const th = (id) => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
const HDR = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36", "Accept-Language": "ms-MY,ms;q=0.9,en;q=0.8", Cookie: "CONSENT=YES+1; SOCS=CAI" };
const fmt = (s) => { s = Math.floor(+s || 0); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = String(s % 60).padStart(2, "0"); return h ? `${h}:${String(m).padStart(2, "0")}:${x}` : `${m}:${x}`; };
const data = (html) => { const m = html.match(/var ytInitialData\s*=\s*(\{[\s\S]*?\});\s*<\/script>/); if (!m) throw new Error("halaman YouTube tak dapat dibaca"); return JSON.parse(m[1]); };
const txt = (o) => o?.simpleText || (o?.runs || []).map((x) => x.text).join("") || "";

async function official(q, key, n) {
  const u = new URL("https://www.googleapis.com/youtube/v3/search");
  u.search = new URLSearchParams({ part: "snippet", type: "video", videoEmbeddable: "true", videoCategoryId: "10", maxResults: String(n), q, key });
  const r = await fetch(u);
  if (!r.ok) throw new Error("YouTube API " + r.status);
  return ((await r.json()).items || []).map((i) => ({ id: i.id.videoId, title: i.snippet.title, ch: i.snippet.channelTitle, th: th(i.id.videoId) }));
}
async function scrape(q, n) {
  const r = await fetch("https://www.youtube.com/results?hl=ms&gl=MY&sp=EgIQAQ%253D%253D&search_query=" + encodeURIComponent(q), { headers: HDR, signal: AbortSignal.timeout(6000) });
  const out = [];
  (function walk(o) {
    if (!o || typeof o !== "object" || out.length >= n) return;
    const v = o.videoRenderer;
    if (v && v.videoId) { if (!out.some((x) => x.id === v.videoId)) out.push({ id: v.videoId, title: txt(v.title), ch: v.ownerText?.runs?.[0]?.text, dur: v.lengthText?.simpleText, th: th(v.videoId) }); return; }
    for (const k in o) walk(o[k]);
  })(data(await r.text()));
  return out;
}
async function piped(q, n) {
  const r = await fetch("https://pipedapi.kavin.rocks/search?filter=videos&q=" + encodeURIComponent(q), { signal: AbortSignal.timeout(5000) });
  if (!r.ok) throw new Error("piped " + r.status);
  return ((await r.json()).items || []).filter((i) => i.url && i.url.includes("v=")).slice(0, n).map((i) => { const id = i.url.split("v=")[1]; return { id, title: i.title, ch: i.uploaderName, dur: i.duration > 0 ? fmt(i.duration) : "", th: th(id) }; });
}
async function related(id) { // cadangan "seterusnya" daripada algoritma YouTube untuk video ini
  const r = await fetch("https://www.youtube.com/watch?v=" + id, { headers: HDR, signal: AbortSignal.timeout(7000) });
  const out = [], seen = new Set([id]);
  const add = (x) => { if (x.id && !seen.has(x.id) && x.title) { seen.add(x.id); out.push({ ...x, th: th(x.id) }); } };
  (function walk(o) {
    if (!o || typeof o !== "object" || out.length >= 20) return;
    const c = o.compactVideoRenderer;
    if (c && c.videoId) { add({ id: c.videoId, title: txt(c.title), ch: txt(c.longBylineText) || txt(c.shortBylineText), dur: c.lengthText?.simpleText }); return; }
    const l = o.lockupViewModel;
    if (l && l.contentId && /VIDEO/.test(l.contentType || "")) {
      const md = l.metadata?.lockupMetadataViewModel;
      add({ id: l.contentId, title: md?.title?.content, ch: md?.metadata?.contentMetadataViewModel?.metadataRows?.[0]?.metadataParts?.[0]?.text?.content });
      return;
    }
    for (const k in o) walk(o[k]);
  })(data(await r.text()));
  return out;
}
export default async (req) => {
  const sp = new URL(req.url).searchParams, rel = sp.get("related");
  if (rel) {
    if (!/^[\w-]{11}$/.test(rel)) return new Response("ID tak sah", { status: 400 });
    try { const o = await related(rel); if (o.length) return Response.json(o, { headers: CACHE }); } catch {}
    return new Response("Tiada cadangan", { status: 502 });
  }
  const q = sp.get("q")?.trim().toLowerCase(), n = Math.min(20, Math.max(1, +sp.get("n") || 3));
  if (!q || q.length < 3) return Response.json([]);
  const fns = [(x) => scrape(x, n), (x) => piped(x, n)];
  if (process.env.YOUTUBE_API_KEY) fns.unshift((x) => official(x, process.env.YOUTUBE_API_KEY, n));
  let out = [], err = "";
  for (const f of fns) { try { out = await f(q); if (out.length) break; } catch (e) { err = String(e.message || e); } }
  if (!out.length) return new Response("Tak dapat cari video buat masa ini" + (err ? " (" + err + ")" : ""), { status: 502 });
  return Response.json(out, { headers: CACHE });
};
