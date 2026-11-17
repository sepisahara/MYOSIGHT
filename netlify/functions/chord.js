// Ambil kandungan chord & lirik dari halaman yang leader pilih (on-demand, tidak disimpan di server).
export const config = { path: "/api/chord" };
const SITES = (process.env.SITES || "malaykord.com,ultimate-guitar.com,chordtela.com").split(",");
const dec = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
  .replace(/&#39;|&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n));
export default async (req) => {
  const url = new URL(req.url).searchParams.get("url");
  let host; try { host = new URL(url).hostname; } catch { return new Response("URL tak sah", { status: 400 }); }
  if (!SITES.some((s) => host === s || host.endsWith("." + s))) return new Response("Laman tak dibenarkan", { status: 403 });
  const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; MyosightBot/1.0)" } });
  if (!r.ok) return new Response("Laman enggan dibuka (" + r.status + ")", { status: 502 });
  const html = await r.text();
  const title = dec((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || html.match(/<title>([\s\S]*?)<\/title>/i) || [, "Tanpa tajuk"])[1].replace(/<[^>]+>/g, "")).trim();
  let text = "";
  const js = html.match(/class="js-store"[^>]*data-content="([^"]+)"/);
  if (js) { // Ultimate Guitar
    try {
      const j = JSON.parse(dec(js[1]));
      text = (j.store.page.data.tab_view.wiki_tab.content || "").replace(/\[\/?(ch|tab)\]/g, "").replace(/\r/g, "");
    } catch {}
  }
  if (!text) { // Malaykord, Chordtela & lain-lain: ambil <pre> paling panjang
    const pres = [...html.matchAll(/<pre[^>]*>([\s\S]*?)<\/pre>/gi)].map((m) => dec(m[1].replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "")));
    text = pres.sort((a, b) => b.length - a.length)[0] || "";
  }
  if (text.trim().length < 20) return new Response("Tak jumpa chord di halaman ini. Cuba hasil lain.", { status: 422 });
  return Response.json({ title, url, text: text.trim() });
};
