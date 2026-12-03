// Ambil chord & lirik dari halaman yang dipilih / ditampal pengguna (on-demand, tidak disimpan di server).
export const config = { path: "/api/chord" };
const dec = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, " ").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n));
const bad = (h) => !h || !h.includes(".") || h.includes(":") || /^[\d.]+$/.test(h) || /\.(local|localhost|internal|lan|home|corp)$/.test(h);
const CH = /^([A-G][#b]?)(maj|min|dim|aug|sus|add|m|M|\d|[+\-()#b])*(\/[A-G][#b]?)?$/;
const isCL = (l) => { const t = l.trim().split(/\s+/); return !!l.trim() && t.every((x) => CH.test(x) || /^[|%]+$/.test(x)); };
const nCL = (s) => s.split("\n").filter(isCL).length;
async function get(u) { // ambil halaman awam sahaja (halang alamat dalaman), ikut redirect dengan semakan setiap kali
  for (let i = 0; i < 4; i++) {
    let x; try { x = new URL(u); } catch { throw new Error("Pautan tak sah"); }
    if (!/^https?:$/.test(x.protocol) || bad(x.hostname) || (x.port && !["80", "443"].includes(x.port))) throw new Error("Pautan ini tak dibenarkan");
    const r = await fetch(x, { redirect: "manual", signal: AbortSignal.timeout(8000), headers: { "User-Agent": "Mozilla/5.0 (compatible; MyosightBot/1.0)" } });
    const loc = r.headers.get("location");
    if (r.status >= 300 && r.status < 400 && loc) { u = new URL(loc, x).href; continue; }
    return r;
  }
  throw new Error("Terlalu banyak redirect");
}
export default async (req) => {
  const url = new URL(req.url).searchParams.get("url");
  let r; try { r = await get(url); } catch (e) { return new Response(e.message, { status: 400 }); }
  if (!r.ok) return new Response("Laman enggan dibuka (" + r.status + ")", { status: 502 });
  const html = (await r.text()).slice(0, 3000000);
  const title = dec((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || html.match(/<title>([\s\S]*?)<\/title>/i) || [, "Tanpa tajuk"])[1].replace(/<[^>]+>/g, "")).trim();
  const c = [];
  const js = html.match(/class="js-store"[^>]*data-content="([^"]+)"/);
  if (js) { try { c.push((JSON.parse(dec(js[1])).store.page.data.tab_view.wiki_tab.content || "").replace(/\[\/?(ch|tab)\]/g, "").replace(/\r/g, "")); } catch {} }
  const pres = [...html.matchAll(/<pre[^>]*>([\s\S]*?)<\/pre>/gi)].map((m) => dec(m[1].replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "")));
  if (pres.length) c.push(pres.sort((a, b) => b.length - a.length)[0]);
  const L = dec(html.replace(/<head[\s\S]*?<\/head>/i, "").replace(/<title[\s\S]*?<\/title>/i, "").replace(/<(script|style|noscript)[\s\S]*?<\/\1>/gi, "").replace(/<br\s*\/?>|<\/(p|div|li|tr|h\d)>/gi, "\n").replace(/<[^>]+>/g, "")).split("\n").map((s) => s.replace(/\s+$/, ""));
  const ix = L.map((l, i) => (isCL(l) ? i : -1)).filter((i) => i >= 0);
  if (ix.length >= 3) c.push(L.slice(Math.max(0, ix[0] - 2), Math.min(L.length, ix[ix.length - 1] + 4)).join("\n").replace(/\n{3,}/g, "\n\n"));
  const text = c.find((s) => nCL(s) >= 2);
  if (!text) return new Response("Tak jumpa chord di halaman ini. Cuba pautan lain.", { status: 422 });
  return Response.json({ title, url, text: text.trim() });
};
