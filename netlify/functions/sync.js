// Live-sync: leader POST state , bandmate GET (poll). Simpan guna Netlify Blobs.
import { getStore } from "@netlify/blobs";
export const config = { path: "/api/sync" };
export default async (req) => {
  const s = getStore({ name: "room", consistency: "strong" });
  if (req.method === "POST") {
    const b = await req.json();
    if (b.state) await s.setJSON("state", { ...b.state, v: Date.now() });
    if (typeof b.pos === "number") await s.setJSON("pos", { p: b.pos, t: Date.now() });
    return Response.json({ ok: true });
  }
  const u = new URL(req.url), id = u.searchParams.get("id");
  if (id) await s.setJSON("p:" + id, { name: (u.searchParams.get("name") || "Bandmate").slice(0, 20), t: Date.now() });
  const state = await s.get("state", { type: "json" });
  let mates;
  if (u.searchParams.get("who")) {
    const { blobs } = await s.list({ prefix: "p:" });
    const all = await Promise.all(blobs.map((x) => s.get(x.key, { type: "json" })));
    mates = all.filter((m) => m && Date.now() - m.t < 8000).map((m) => m.name);
  }
  const pos = await s.get("pos", { type: "json" });
  return Response.json({ state, mates, pos });
};
