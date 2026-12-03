# Nota Versi MYOSIGHT

Sunting fail ini di GitHub, kemudian **Commit**. Semasa deploy, Netlify menjana `public/versi.json` daripadanya
secara automatik, jadi versi, tarikh dan catatan terbaru terus tampil pada skrin pembuka dan dalam Tetapan.

## Cara tambah versi baharu

1. Tambah satu blok baharu **di atas** blok yang paling atas (versi terbaru sentiasa di atas).
2. Tajuk blok mesti dalam bentuk `## [versi] - TTTT-BB-HH`, contohnya `## [9.9.9] - 2030-01-31`.
3. Tulis catatan sebagai senarai `- ` di bawah mana-mana subtajuk (`### Ditambah`, `### Diubah`, `### Dibaiki`).
4. Commit. Selesai.

Versi dan tarikh pada blok paling atas itulah yang dipaparkan dalam app.

## [2.3.1] - 2026-12-04

### Ditambah
- Ciptaan Sendiri: fail `.mp3` dalam folder `ciptaan` kini dibaca. Lagu dipadankan dengan fail `.txt` yang sama nama (contoh `Bangkit.mp3` dan `Bangkit.txt`), dan pemain audio dengan butang main/jeda, bar seek dan masa muncul pada lembaran chord, sama seperti pemain YouTube
- Lagu yang hanya ada `.mp3` (tanpa chord) atau hanya `.txt` (tanpa audio) juga dipaparkan dalam senarai
- Audio berhenti sendiri bila keluar dari lagu atau bertukar lagu

## [2.3.0] - 2026-12-03

### Ditambah
- Ciptaan Sendiri: kad "EXTERNAL LINK & CIPTAAN SENDIRI" kini ada tab untuk lagu ciptaan band. Fail `.txt` dalam folder `ciptaan` di GitHub dibaca terus dan muncul tanpa deploy semula, dengan chord, transpose, auto-scroll dan zoom dua jari seperti lembaran dalam talian
- Folder `ciptaan` dengan fail contoh dan panduan format
- Pemain muzik: suasana cuaca bertukar setiap kali lagu bertukar (senja, malam, pagi, hujan, salji, pelangi) dengan animasi hujan, salji, burung, bulan, matahari dan lampu bandar
- Pemain muzik: papan kawalan tersembunyi secara lalai, dibuka dengan butang di sebelah hati, dan tutup sendiri selepas 5 saat tanpa sentuhan
- Kredit pencipta dengan pautan Instagram dan TikTok di skrin utama

### Diubah
- Giliran seterusnya tidak lagi menyalin hasil carian: lagu yang dipilih bermula dahulu, selebihnya dicadangkan berdasarkan lagu yang sedang dimainkan (genre, suasana dan artis berkaitan), tanpa versi pendua dan tanpa mengulang lagu dalam sesi yang sama
- Skrin monitor dalam pemain tidak boleh disentuh, logo dan tajuk YouTube dibuang, serta ditapis supaya serasi dengan lukisan
- PWA dibuka skrin penuh dari atas hingga bawah (pasang semula app untuk menerima perubahan ini)

## [2.2.0] - 2026-12-03

### Dibaiki
- Intro animation hanya dimainkan bila app dibuka semula, tidak lagi diulang setiap kali kembali ke menu utama
- Tetapan lama kelajuan dan kelantangan pemain dipulihkan ke lalai, kerana kawalannya sudah dibuang
- Zoom dua jari lebih stabil: halaman tidak melompat dan baris di bawah jari kekal, serta serasi dengan Safari iOS

### Diubah
- Kelajuan auto-scroll 1 hingga 5 diselaraskan supaya paras 5 setara kelajuan lalai lama
- Bar bawah Music: "Analisis" ditukar kepada "Diagnostik Genre"
- Skrin gelap kini hitam penuh termasuk bar status, dan kerja latar dikurangkan untuk jimat bateri

### Ditambah
- Diagnostik Genre dengan AI: lagu yang tak dikenali dikategorikan oleh AI, serta butang Analisis AI untuk ringkasan citarasa muzik (perlu `ANTHROPIC_API_KEY` di Netlify)
- `CHANGELOG.md` sebagai sumber nota versi yang boleh disunting di GitHub

## [2.1.0] - 2026-11-28

### Ditambah
- Pemain muzik baharu bergaya bilik lofi
- Analisis genre muzik
- Hati kegemaran dan bintang level pada halaman lirik
- Auto-scroll 0-5 di sebelah watermark
- Zoom dua jari untuk saiz tulisan
- Bahagian lagu di hujung lirik

### Diubah
- Panel tetapan terapung dipadatkan, tanpa tab
- Skrin gelap lebih jimat bateri

### Dibaiki
- Butang + Key dibetulkan

## [2.0.0] - 2026-11-26

### Ditambah
- Logo dan tema baharu
- MYOSIGHT MUSIC: streaming, playlist dan radio
- Butang Pasang App
