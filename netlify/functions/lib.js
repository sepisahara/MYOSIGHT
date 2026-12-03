// Senarai sejarah/kegemaran/rating dikongsi untuk sesiapa yang jadi leader. Hanya metadata (tajuk + pautan), bukan lirik.
import { getStore } from "@netlify/blobs";
export const config = { path: "/api/lib" };
export default async (req) => {
  const s = getStore({ name: "room", consistency: "strong" });
  let lib = (await s.get("lib", { type: "json" })) || [];
  if (req.method === "GET") return Response.json(lib);
  const b = await req.json(), ld = await s.get("leader", { type: "json" });
  if (!ld || ld.id !== b.lid) return new Response("Bukan leader", { status: 403 });
  if (b.op === "del") lib = lib.filter((x) => x.url !== b.url);
  else if (b.op === "set") {
    lib = lib.filter((x) => x.url !== b.song.url); lib.push(b.song);
    if (lib.length > 200) { lib.sort((a, c) => (c.fav - a.fav) || (c.t - a.t)); lib.length = 200; }
  }
  await s.setJSON("lib", lib);
  return Response.json({ ok: true });
};
