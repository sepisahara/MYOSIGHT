// Jana public/versi.json daripada CHANGELOG.md semasa build Netlify.
// Selamat: jika apa-apa gagal, versi.json sedia ada dibiarkan dan build diteruskan (keluar 0).
import { readFileSync, writeFileSync } from "node:fs";
const BULAN = ["Jan", "Feb", "Mac", "Apr", "Mei", "Jun", "Jul", "Ogo", "Sep", "Okt", "Nov", "Dis"];
const CARA = "Dijana automatik daripada CHANGELOG.md semasa deploy. Jangan sunting fail ini; sunting CHANGELOG.md di GitHub. Versi dan tarikh pada entri paling atas dipaparkan pada skrin pembuka dan dalam Tetapan.";
export function parse(md) {
  const nota = []; let cur = null;
  for (const raw of md.split(/\r?\n/)) {
    const h = raw.match(/^##\s+\[([^\]]+)\]\s*-\s*(\d{4})-(\d{2})-(\d{2})\s*$/);
    if (h) { cur = { versi: h[1].trim(), tarikh: `${+h[4]} ${BULAN[+h[3] - 1] || h[3]} ${h[2]}`, catatan: [] }; nota.push(cur); continue; }
    if (/^##\s/.test(raw)) { cur = null; continue; }
    const b = raw.match(/^\s*[-*]\s+(.+?)\s*$/);
    if (cur && b) cur.catatan.push(b[1].replace(/`/g, ""));
  }
  return nota.filter((n) => n.catatan.length);
}
if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    const nota = parse(readFileSync(new URL("../CHANGELOG.md", import.meta.url), "utf8"));
    if (!nota.length) throw new Error("tiada entri sah dalam CHANGELOG.md");
    writeFileSync(new URL("../public/versi.json", import.meta.url), JSON.stringify({ _cara: CARA, nota }, null, 2) + "\n");
    console.log(`versi.json dijana: ${nota.length} versi, terbaru ${nota[0].versi} (${nota[0].tarikh})`);
  } catch (e) {
    console.warn("changelog: dilangkau, versi.json sedia ada dikekalkan. Sebab:", e.message);
  }
}
