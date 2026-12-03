# Folder Ciptaan Sendiri

Letak fail **`.txt`** lagu ciptaan band di folder ini. App MYOSIGHT (External Link & Ciptaan Sendiri →
tab **Ciptaan Sendiri**) membacanya terus dari GitHub, jadi **tak perlu deploy semula Netlify**.
Fail baharu muncul dalam kira-kira seminit (butang ⟳ untuk segar semula serta-merta).

## Cara tambah lagu

1. Tulis lagu dalam Notepad dan simpan sebagai `Nama Lagu.txt` (encoding UTF-8).
2. Di GitHub: buka folder `ciptaan` → **Add file → Upload files** → **Commit**.
3. Buka app → External Link & Ciptaan Sendiri → Ciptaan Sendiri → ketik lagu.

Untuk sunting lagu: buka fail di GitHub, klik ikon pensil, ubah, **Commit**.

## Format

```
Judul: Nama Lagu          (pilihan; jika tiada, nama fail digunakan)
Artis: Nama Artis         (pilihan)
Key: G                    (pilihan, dipaparkan sahaja)
Tempo: 96                 (pilihan)
Kapo: 2                   (pilihan)
---                       (garis pemisah, pilihan)

[Verse 1]                 (nama bahagian dalam kurungan siku)
G                D        (baris kord, tepat di atas suku kata)
Ini baris lirik contoh    (baris lirik di bawahnya)
```

- Baris kord diletakkan **di atas** baris lirik; ruang kosong menjaga kedudukan kord.
- Bahagian seperti `[Intro]`, `[Verse 1]`, `[Chorus]`, `[Bridge]`, `[Outro]` menjadi butang lompat di hujung lagu.
- Kord yang disokong sama seperti lembaran dalam talian: `G`, `Am`, `F#m7`, `Cmaj7`, `D/F#`, `Esus4`, dan sebagainya.
- Gunakan fon **monospace** (Notepad lalai) supaya kord sejajar. Tab ditukar kepada 4 ruang.
- Fail yang namanya bermula dengan `_` atau `.` disembunyikan (berguna untuk draf).
- Repo mesti **awam (public)** supaya app boleh membaca folder ini tanpa kunci.

Fail contoh: `Contoh Lagu Ciptaan.txt`.
