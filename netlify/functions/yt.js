// Cari video YouTube (hanya yang boleh di-embed) untuk dengar melodi lagu. Guna YouTube Data API, bukan kredit Serper.
export const config = { path: "/api/yt" };
export default async (req) => {
  const q = new URL(req.url).searchParams.get("q")?.trim().toLowerCase();
  if (!q || q.length < 3) return Response.json([]);
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return new Response("YOUTUBE_API_KEY belum diset di Netlify", { status: 500 });
  const u = new URL("https://www.googleapis.com/youtube/v3/search");
  u.search = new URLSearchParams({ part: "snippet", type: "video", videoEmbeddable: "true", videoCategoryId: "10", maxResults: "3", q, key });
  const r = await fetch(u);
  if (!r.ok) return new Response("YouTube error " + r.status + ": " + (await r.text()).slice(0, 140), { status: 502 });
  const d = await r.json();
  const out = (d.items || []).map((i) => ({ id: i.id.videoId, title: i.snippet.title, ch: i.snippet.channelTitle, th: i.snippet.thumbnails?.medium?.url }));
  return Response.json(out, { headers: { "Cache-Control": "public, max-age=86400", "Netlify-CDN-Cache-Control": "public, max-age=604800, durable" } });
};
