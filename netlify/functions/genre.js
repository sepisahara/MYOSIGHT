// Diagnostik Genre dengan AI (pilihan). Perlu ANTHROPIC_API_KEY di Netlify; tanpa kunci ia balas 501 dan app guna peraturan biasa.
// 1) { tracks:[{title,ch}] }  -> { genres:[...] }   kategori satu lagu (hanya untuk lagu yang peraturan tak kenal)
// 2) { summary:{plays,genres,artists} } -> { text }  penerangan ringkas citarasa muzik
export const config = { path: "/api/genre" };
const MODEL = process.env.GENRE_MODEL || "claude-haiku-5-5";
export const ALLOWED = ["Lo-fi / Chill", "Jazz", "Klasik", "Rock", "Hip-Hop", "R&B / Soul", "K-Pop", "Dangdut", "Nasyid / Religi", "Akustik", "Elektronik", "Indie", "Pop", "Jiwang / Balada", "Folk / Country", "Reggae", "Lain-lain"];
const cut = (v, n) => String(v ?? "").replace(/[\u0000-\u001f]/g, " ").slice(0, n);

// Pulangkan senarai genre yang sah sahaja; apa-apa di luar senarai jadi "Lain-lain".
export function parseGenres(text, n) {
  let a = [];
  try { a = JSON.parse(String(text).replace(/```json|```/g, "").trim()); } catch { /* biar kosong */ }
  if (!Array.isArray(a)) a = [];
  return Array.from({ length: n }, (_, i) => (ALLOWED.includes(a[i]) ? a[i] : "Lain-lain"));
}

async function ask(system, user, max) {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: MODEL, max_tokens: max, system, messages: [{ role: "user", content: user }] }),
    signal: AbortSignal.timeout(9000),
  });
  if (!r.ok) throw new Error("AI " + r.status);
  const d = await r.json();
  return (d.content || []).filter((c) => c.type === "text").map((c) => c.text).join("");
}

export default async (req) => {
  if (req.method !== "POST") return new Response("Guna POST", { status: 405 });
  if (!process.env.ANTHROPIC_API_KEY) return new Response("ANTHROPIC_API_KEY belum diset di Netlify", { status: 501 });
  let b; try { b = await req.json(); } catch { return new Response("Data tak sah", { status: 400 }); }
  try {
    if (Array.isArray(b.tracks)) {
      const t = b.tracks.slice(0, 8).map((x) => ({ title: cut(x.title, 100), ch: cut(x.ch, 60) }));
      if (!t.length) return Response.json({ genres: [] });
      const out = await ask(
        "Anda pengelas genre muzik. Untuk setiap lagu, pilih SATU genre daripada senarai ini sahaja: " + ALLOWED.join(", ") +
          '. Balas dengan tatasusunan JSON rentetan sahaja, satu genre bagi setiap lagu mengikut susunan, tanpa teks lain. Jika tidak pasti, guna "Lain-lain".',
        JSON.stringify(t), 120);
      return Response.json({ genres: parseGenres(out, t.length) });
    }
    if (b.summary && typeof b.summary === "object") {
      const g = Object.entries(b.summary.genres || {}).slice(0, 12).map(([k, v]) => [cut(k, 30), +v || 0]);
      const a = Object.entries(b.summary.artists || {}).slice(0, 8).map(([k, v]) => [cut(k, 40), +v || 0]);
      const out = await ask(
        "Anda penganalisis citarasa muzik yang mesra. Berdasarkan data dengar pengguna, tulis 2 hingga 3 ayat pendek dalam Bahasa Malaysia santai (maksimum 60 patah perkataan): genre dominan, satu corak menarik, dan satu cadangan genre untuk diterokai. Jangan reka data yang tiada. Tiada senarai, tiada markdown.",
        JSON.stringify({ jumlahMain: +b.summary.plays || 0, genre: g, artis: a }), 260);
      return Response.json({ text: cut(out, 600).trim() });
    }
    return new Response("Permintaan tak sah", { status: 400 });
  } catch (e) {
    return new Response("AI gagal: " + String(e.message || e).slice(0, 80), { status: 502 });
  }
};
