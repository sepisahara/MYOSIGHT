// Isi public/config.json (owner/repo GitHub) daripada pembolehubah Netlify REPOSITORY_URL semasa build.
// Nilai yang sudah diisi tangan TIDAK ditimpa. Selamat: jika gagal, build diteruskan.
import { readFileSync, writeFileSync } from "node:fs";
export function fill(j, env) {
  const g = (j.github = Object.assign({ owner: "", repo: "", branch: "", folder: "ciptaan" }, j.github));
  const m = String(env.REPOSITORY_URL || "").match(/github\.com[:/]+([^/]+)\/([^/]+?)(?:\.git)?\/?$/i);
  if (m) { if (!g.owner) g.owner = m[1]; if (!g.repo) g.repo = m[2]; }
  return j;
}
if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    const f = new URL("../public/config.json", import.meta.url);
    let j = {}; try { j = JSON.parse(readFileSync(f, "utf8")); } catch { /* fail baharu */ }
    j = fill(j, process.env);
    writeFileSync(f, JSON.stringify(j, null, 2) + "\n");
    console.log(`config.json: ${j.github.owner || "(owner kosong)"}/${j.github.repo || "(repo kosong)"} folder=${j.github.folder}`);
  } catch (e) { console.warn("config: dilangkau:", e.message); }
}
