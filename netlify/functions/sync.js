// Live-sync + kunci leader tunggal (hanya 1 leader aktif pada satu masa).
import { getStore } from "@netlify/blobs";
export const config = { path: "/api/sync" };
const TTL = 30000; // leader dianggap tamat jika senyap 30s
export default async (req) => {
  const s = getStore({ name: "room", consistency: "strong" }), now = Date.now();
  const ld = await s.get("leader", { type: "json" }), live = !!(ld && now - ld.t < TTL);
  if (req.method === "POST") {
    const b = await req.json();
    if (b.claim) {
      if (live && ld.id !== b.lid) return new Response("Sudah ada leader yang aktif", { status: 409 });
      await s.setJSON("leader", { id: b.lid, t: now });
      return Response.json({ ok: true });
    }
    if (!ld || ld.id !== b.lid) return new Response("Bukan leader", { status: 403 });
    if (b.release) { await s.delete("leader"); return Response.json({ ok: true }); }
    await s.setJSON("leader", { id: ld.id, t: now });
    if (b.state) await s.setJSON("state", { ...b.state, v: now });
    if (typeof b.pos === "number") await s.setJSON("pos", { p: b.pos, t: now });
    if (b.met) await s.setJSON("met", b.met);
    return Response.json({ ok: true });
  }
  const u = new URL(req.url), id = u.searchParams.get("id"), lid = u.searchParams.get("lid");
  const mine = !!(ld && lid && ld.id === lid);
  if (u.searchParams.get("peek")) return Response.json({ leaderActive: live, mine });
  if (mine) await s.setJSON("leader", { id: lid, t: now });
  if (id) await s.setJSON("p:" + id, { t: now });
  const state = await s.get("state", { type: "json" }), pos = await s.get("pos", { type: "json" });
  let mates;
  if (lid) {
    const { blobs } = await s.list({ prefix: "p:" });
    const all = await Promise.all(blobs.map((x) => s.get(x.key, { type: "json" })));
    mates = all.filter((m) => m && now - m.t < 8000);
  }
  const met = await s.get("met", { type: "json" });
  return Response.json({ state, mates, pos, met, isLeader: mine, now });
};
