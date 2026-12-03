// Data MYOSIGHT MUSIC yang dikongsi: terkini, disukai, playlist. Boleh dibaca dan disunting sesiapa yang buka app.
import { getStore } from "@netlify/blobs";
export const config = { path: "/api/music" };
//#apply-start
const T = (t) => (t && typeof t.id === "string" && /^[\w-]{11}$/.test(t.id)
  ? { id: t.id, title: String(t.title || "").slice(0, 140), ch: String(t.ch || "").slice(0, 80), th: `https://i.ytimg.com/vi/${t.id}/mqdefault.jpg`, dur: String(t.dur || "").slice(0, 8) } : null);
const nm = (s) => String(s || "").trim().slice(0, 40);
const bump = (o, k, cap) => { if (!k) return; o[k] = (+o[k] || 0) + 1; const ks = Object.keys(o); if (ks.length > cap) { ks.sort((x, y) => o[x] - o[y]); delete o[ks[0]]; } };
function apply(s, b) {
  s.recent = s.recent || []; s.liked = s.liked || []; s.playlists = s.playlists || [];
  s.stats = s.stats || { plays: 0, genres: {}, artists: {} };
  const t = T(b.track), pl = s.playlists.find((p) => p.id === b.id);
  if (b.op === "recent" && t) { s.recent = [t, ...s.recent.filter((x) => x.id !== t.id)].slice(0, 50); s.stats.plays++; bump(s.stats.genres, String(b.genre || "").slice(0, 24), 40); bump(s.stats.artists, t.ch, 150); }
  else if (b.op === "like" && t) s.liked = s.liked.some((x) => x.id === t.id) ? s.liked.filter((x) => x.id !== t.id) : [t, ...s.liked].slice(0, 500);
  else if (b.op === "plNew" && nm(b.name) && s.playlists.length < 40) s.playlists.push({ id: Math.random().toString(36).slice(2, 10), name: nm(b.name), tracks: t ? [t] : [], t: Date.now() });
  else if (b.op === "plAdd" && pl && t && !pl.tracks.some((x) => x.id === t.id) && pl.tracks.length < 500) pl.tracks.push(t);
  else if (b.op === "plRm" && pl) pl.tracks = pl.tracks.filter((x) => x.id !== b.tid);
  else if (b.op === "plRen" && pl && nm(b.name)) pl.name = nm(b.name);
  else if (b.op === "plDel" && pl) s.playlists = s.playlists.filter((p) => p.id !== b.id);
  return s;
}
//#apply-end
export default async (req) => {
  const st = getStore({ name: "room", consistency: "strong" });
  let s = (await st.get("music", { type: "json" })) || { recent: [], liked: [], playlists: [] };
  if (req.method === "POST") {
    let b; try { b = await req.json(); } catch { return new Response("Data tak sah", { status: 400 }); }
    s = apply(s, b || {});
    await st.setJSON("music", s);
  }
  return Response.json(s);
};
