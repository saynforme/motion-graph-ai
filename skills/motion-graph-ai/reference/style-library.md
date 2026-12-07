# Style Library: 14 gaya dari "The Best Motion Design & Animation of 2026 So Far"

Dibedah dari compilation 18,5 menit (±40 karya). Tiap gaya diterjemahkan jadi resep yang bisa dibangun di kit ini
(Remotion, 2D SVG/DOM, 9:16). Ini **referensi gaya**, bukan bahan jiplak: jangan pakai karakter, logo, footage,
atau komposisi spesifik dari karya aslinya (aturan Copyright di `SKILL.md`).

Cara baca:
- **Ritme** = rata-rata detik per shot di segmen itu, diukur otomatis (ffmpeg scene > 0.28). Angka bertanda ≈
  kegelembung karena dither/flicker dihitung sebagai potongan; pakai sebagai arah, bukan target.
- **Palet** = sampel dari frame, didorong sedikit biar jelas (sumbernya 144p). Tetap pakai **peran** di
  `theme.ts`, ganti hex-nya saja: `bg / ink / primary / warm / light / focus`.
- **Biaya** = effort di kit ini: Mudah (1 hari, komponen yang ada), Sedang (1 komponen baru), Mahal (butuh aset
  gambar tangan / 3D, di luar kit).
- **Job** = fungsi di funnel konten: Hook (3 detik pertama), Body (retensi), Payoff/CTA, atau Brand (identitas
  berulang).

Rata-rata seluruh compilation: **1,53 dtk per shot**. Sama dengan target kit (1,5–2,5 dtk); yang tampil paling
"premium" justru yang ritmenya paling disiplin, bukan yang paling cepat.

---

## Ringkasan

| # | Gaya | Sumber (credit dari caption) | Ritme | Biaya | Job terbaik |
|---|---|---|---|---|---|
| 1 | Duotone Pop | Axel Digoix, Tinariwen "Ergbad Illewo" · 11:16–12:16 | 1,31 dtk | Mudah | Hook, Body |
| 2 | Warm Noir | Giant Ant, OpenTable · 2:16–3:00 | 3,07 dtk | Mudah | Ad 15–30 dtk, CTA |
| 3 | 1-bit Ink | Mattis Dovier & Chloé Nicquet, Monsoon We Make vol. 3 · 3:04–3:36 | ≈0,85 dtk | Sedang | Hook, momen puncak |
| 4 | Golden Hour Flat | Tezo Don Lee, Rimowa · 1:36–1:56 | ≈0,73 dtk | Mudah | Lifestyle, Brand |
| 5 | Soft Focus Product | Matthieu Loubes (beauty) · 0:40–0:56 | 4,00 dtk | Mudah | Packshot, CTA |
| 6 | Puffer Frame | caption "Gilga Farm x Moncler" · 1:00–1:12 | 2,29 dtk | Sedang | Hook (scroll-stop) |
| 7 | Mirror Sunset | Michael Lim (Space Dawg), Hermès · 1:16–1:32 | 2,50 dtk | Mudah | Packshot, Loop |
| 8 | Aisle Pop | Jocelyn Charles, "Dealers" · 14:00–14:44 | 1,25 dtk | Sedang | Body (list, tipe-tipe) |
| 9 | Glyph Poster | Falfa Zhu, Zack Kane, Jim Kuwamura · 8:44–9:28 | 2,15 dtk | Mudah | Title card, Brand |
| 10 | Gouache Smear | Daniel Gosset, Mac Miller "Rush Hour" · 10:08–10:32 | 1,65 dtk | Sedang | Mood, transisi |
| 11 | Thermal False-color | Future Deluxe, Nike Tiempo · 5:52–6:04 | ≈0,57 dtk | Mudah | Hook, data/stat |
| 12 | Graphite Line | Masanobu Hiraoka, "On Being" · 12:20–13:04 | 8,00 dtk | Mudah | Transisi, explainer |
| 13 | Spec HUD | JCYCGI, Nike GT Cut 4 · 5:20–5:48 | 2,91 dtk | Mudah | Fitur produk, CTA |
| 14 | Ligne Claire Retro | Potto Collective, "La Langue des Vipères" · 14:48–15:12 | 2,17 dtk | Sedang | Storytelling, edukasi |
| F | Process Reveal (format) | Vût Nguyên, Catherine Prowse, Ugo Bienvenu "Arco", The Line | — | Mudah | Save & share |

Credit dibaca dari caption 144p: cek ejaan sebelum dikutip di caption/posting.

---

## 1. Duotone Pop
- **Ciri:** karakter 2D garis bersih, **tiap shot di-tint satu warna** (magenta, merah, hijau mint, ungu), hanya
  1 warna kunci yang lepas dari tint. Gaya anime-indie, ekspresif, cepat.
- **Palet:** magenta `#E0349E` · gold `#F2B440` · ink violet `#2B2550` · merah `#C9363E` · mint `#7CF2A8`.
- **Gerak:** cut keras antar warna (tanpa transisi), hold 1–1,5 dtk, kamera push 2–3 %. Gerak karakter limited
  animation (pose ke pose, 12 fps feel).
- **Resep kit:** render scene normal lalu bungkus `<div style={{filter: "grayscale(1)", mixBlendMode}}>` + layer
  warna `mix-blend-mode: multiply`, atau lebih murah: set `ILLU` per shot ke satu keluarga warna (3 shade dari 1
  hue). Ganti hue tiap cut, gelap ↔ terang bergantian.
- **Kapan:** hook yang butuh energi tanpa banyak aset. Satu karakter + 4 warna = 4 "dunia".
- **Hati-hati:** maksimal 4 hue per video, kalau lebih jadi badut.

## 2. Warm Noir
- **Ciri:** flat 2D, palet coklat-oranye-pink terbatas, **siluet & bayangan blok**, close-up tangan & objek
  (gelas, garpu, menu). Ditutup kartu merah brand + 1 kalimat ("Find a restaurant you love.").
- **Palet:** espresso `#2B1B1E` · cocoa `#684A49` · coral `#E76E48` · rust `#AC563F` · blush `#F0A6A0` · kartu
  brand `#E1123A`.
- **Gerak:** paling lambat di compilation (3 dtk/shot) tapi tiap shot punya **satu aksi kecil** (tuang, angkat,
  geser). Ease halus, tanpa overshoot.
- **Resep kit:** `Bg` gelap + objek flat + 1 lapis siluet depan (parallax). End card = `EndCard` dengan latar
  1 warna brand, 1 kalimat, tanpa logo besar.
- **Kapan:** ini **iklan beneran** dan strukturnya langsung bisa ditiru: 6–8 shot "momen" → 1 kartu janji brand.
  Cocok buat ad 15–30 dtk di Meta/TikTok untuk kategori F&B, hospitality, lifestyle.
- **Hati-hati:** lambat = butuh hook visual yang kuat di shot 1 (close-up aksi, bukan establishing shot).

## 3. 1-bit Ink
- **Ciri:** hitam-putih murni ala manga, **dither/screentone**, speed lines, spiral, ledakan putih. Kontras
  ekstrem.
- **Palet:** `#111111` · `#F2F2F2` · abu `#9B9B9B` / `#616161` (hanya lewat pola titik, bukan blok abu).
- **Gerak:** potongan sangat cepat + **smash cut ke frame putih/hitam**, zoom tajam 10–20 % dalam 6 frame,
  shake 4–8 px di impact.
- **Resep kit:** SVG `<pattern>` titik/garis sebagai screentone, `feTurbulence` hanya untuk still (jangan
  dianimasi, berat). Speed lines = 40–60 `<line>` radial di-loop, rotasi acak per frame (seeded).
- **Kapan:** momen puncak/plot twist di tengah video berwarna (1–2 dtk) = pattern interrupt yang kuat.
- **Hati-hati:** satu video penuh 1-bit bikin mata capek di HP. Jadikan aksen.

## 4. Golden Hour Flat
- **Ciri:** ilustrasi flat arsitektural, **bayangan panjang matahari sore**, interior & jalanan, figur
  proporsional elegan, gerak travelling kamera.
- **Palet:** sand `#E6CDB0` · terracotta `#A66041` · umber `#57332C` · peach `#D69968` · sky `#688799`.
- **Gerak:** kamera truck/pan konstan, parallax 3–4 lapis, figur jalan. Cut cepat antar lokasi (≈0,7 dtk di
  segmen montage).
- **Resep kit:** `ParallaxStage` 4 lapis + polygon bayangan miring 30–40° (satu arah cahaya untuk semua objek).
- **Kapan:** brand lifestyle/travel/properti; "hari-hari bersama produk".
- **Hati-hati:** butuh layout ruang yang rapi, jangan dicampur karakter "funky" kit (beda proporsi).

## 5. Soft Focus Product
- **Ciri:** produk tajam di tengah, **bunga & daun blur di depan/belakang** (depth of field), kupu-kupu kecil,
  pastel lembut.
- **Palet:** sage `#A5AD99` · blush `#EFB3CC` · rose mist `#E1CFD6` · leaf `#708A67` · cream `#F4EEE8`.
- **Gerak:** paling tenang (4 dtk/shot). Dolly pelan 3–5 %, elemen foreground melayang 0,5–1 px/frame, rack
  focus (blur 0 → 12 px) sebagai transisi.
- **Resep kit:** foto produk PNG + 2 lapis bentuk bunga dengan `filter: blur(8–16px)` statis (jangan animasi
  nilai blur tiap frame, mahal; animasikan posisi/opacity saja).
- **Kapan:** packshot & CTA untuk beauty, skincare, parfum, F&B premium. Ini bahasa visual "mahal".
- **Hati-hati:** terlalu lambat untuk hook. Pakai di 3–5 detik terakhir.

## 6. Puffer Frame
- **Ciri:** ilustrasi 2D retro ditempel di **bingkai bertekstur nyata** (bantal puffer merah), mixed media.
  Bingkai jadi "panggung" yang ganti isi.
- **Palet:** puffer red `#B32A20` · panel teal `#4A889C` · ink `#392924` · kulit `#C98A62`.
- **Gerak:** bingkai diam/napas pelan (scale 1 → 1,01), isi di dalam yang ganti tiap 2 dtk.
- **Resep kit:** satu foto tekstur (kain/kertas/kayu milik brand sendiri) sebagai `Bg`, konten di-mask di area
  tengah.
- **Kapan:** scroll-stop karena frame pertama terasa "fisik" di feed yang serba flat. Bagus untuk fashion,
  kolaborasi produk.
- **Hati-hati:** teksturnya harus foto sendiri, bukan ambil dari karya ini.

## 7. Mirror Sunset
- **Ciri:** komposisi **simetris/kaleidoskop**, produk diulang radial, gradasi senja keras (pink → ungu →
  oranye), tangan-tangan masuk dari 4 arah.
- **Palet:** hitam · coral `#DA5C54` · pink `#E17EB4` · lilac `#CAA9C6` · peach `#F6B98A`.
- **Gerak:** rotasi lambat 0,3–0,5°/frame, mirror flip sebagai transisi, loop sempurna.
- **Resep kit:** render 1 elemen, `<use>` 4–8× dengan `rotate(360/n)` / `scale(-1,1)`. Gradasi 2–3 stop di
  belakang.
- **Kapan:** packshot dan **video loop** (Reels yang ditonton ulang = sinyal retensi).
- **Hati-hati:** simetri sempurna membosankan setelah 3 dtk; selalu ada 1 elemen yang bergerak beda.

## 8. Aisle Pop
- **Ciri:** dunia supermarket padat, **oranye + hijau mint + ungu periwinkle**, banyak objek kecil berulang,
  tipografi raksasa 3D ("DEALERS") di akhir. Kamera turun lorong.
- **Palet:** oranye `#F0672B` · mustard `#D79F52` · mint `#9EE0B0` · periwinkle `#60679A` · off-white
  `#EAE3E4`.
- **Gerak:** 1,25 dtk/shot, dolly maju terus, objek berjatuhan, crowd. Ending: judul huruf besar mendarat
  satu-satu dengan squash.
- **Resep kit:** rak = 1 `<symbol>` produk di-stamp grid dengan warna acak dari palet (seeded). Judul akhir pakai
  `BigType` + `squash()` per huruf, stagger 3 frame.
- **Kapan:** format **"N tipe X"** dan listicle: tiap tipe = satu lorong/rak. Cocok e-commerce & retail.
- **Hati-hati:** padat = teks harus di plate solid biar kebaca.

## 9. Glyph Poster
- **Ciri:** poster Swiss / kaligrafi: **huruf atau aksara jadi gambar** (apel di atas aksara, kuda dari huruf),
  pola repetisi, blok warna penuh.
- **Palet:** vermilion `#DE3A15` · kuning `#F3E23A` · cobalt `#2F3FD0` · kertas `#F1ECDF` · hitam.
- **Gerak:** cut tiap 2 dtk antar poster, di dalam poster elemen masuk dengan snap (spring overshoot 10 %),
  pola berulang scroll konstan.
- **Resep kit:** `BigType` ukuran 600–900 px yang kepotong frame + 1 objek menggantikan satu huruf. Pola = grid
  `<use>`.
- **Kapan:** title card, angka besar, nama promo ("12.12", "FLASH SALE"). Identitas brand yang berulang tiap
  video.
- **Hati-hati:** maksimal 2 warna + hitam/kertas per poster.

## 10. Gouache Smear
- **Ciri:** painterly, sapuan kuas kasar, **cahaya kota oranye vs bayangan teal**, figur kabur, kereta lewat.
  Terasa seperti music video.
- **Palet:** burnt orange `#D9622B` · teal `#2F6E73` · plum `#6B3E5C` · smoke pink `#C29398` · near-black
  `#1C1E20`.
- **Gerak:** smear/motion blur arah gerak, whip pan sebagai transisi, grain halus.
- **Resep kit:** tidak bisa dilukis di kode; **pendekatan:** bentuk flat + overlay tekstur kuas (PNG milik
  sendiri, `mix-blend-mode: multiply`) + `blur` arah via `transform: skewX` saat whip. Grain = 1 PNG noise yang
  di-offset tiap frame.
- **Kapan:** konten mood / musik / storytelling malam.
- **Hati-hati:** biaya naik cepat. Pakai untuk 1–2 shot transisi, bukan seluruh video.

## 11. Thermal False-color
- **Ciri:** gradient map ala kamera thermal (**magenta → ungu → cyan → kuning asam**), diagram lapangan,
  bentuk blob melebur.
- **Palet:** magenta `#DB18AE` · violet `#7A2086` · cyan `#3BE3E8` · acid `#E7FF3A` · hitam.
- **Gerak:** sangat cepat (≈0,6 dtk), warna "mengalir" (hue shift), glitch frame 1–2 frame.
- **Resep kit:** `feColorMatrix`/gradient map di still, atau cukup **radial gradient yang posisinya
  dianimasikan** (murah). Garis diagram = SVG stroke tipis putih.
- **Kapan:** hook untuk data/stat/sport ("ternyata 80 % ..."), visual panas/energi.
- **Hati-hati:** kontras teks: teks putih di plate hitam, jangan langsung di atas gradasi.

## 12. Graphite Line
- **Ciri:** sketsa pensil di kertas, garis **berubah bentuk terus** (morph) dari satu objek ke objek lain,
  tanpa cut.
- **Palet:** kertas `#F6F0E6` · grafit `#3A3A3A` · 1 aksen merah `#D8463C` (opsional).
- **Gerak:** satu take panjang (8 dtk/shot); kecepatan dari garis, bukan potongan. Line boil (garis goyang
  1–2 px tiap 2 frame) bikin terasa hidup.
- **Resep kit:** `stroke-dasharray` draw-on + interpolasi path (flubber atau path dengan jumlah titik sama).
  Ini versi lengkap dari transisi **line morph** di `motion-fundamentals.md` §F.
- **Kapan:** explainer / edukasi ("dari A jadi B"), transisi antar segmen.
- **Hati-hati:** 8 dtk tanpa cut terlalu lama untuk short-form; potong jadi 2–3 dtk per morph.

## 13. Spec HUD
- **Ciri:** produk gelap dengan cahaya rim cyan, **overlay teks monospace & UI kamera** ("CAMERA // BASEMENT"),
  grid, scan. Ditutup kartu biru kobalt + teks mono kecil.
- **Palet:** hitam `#030305` · navy `#1C3253` · cyan `#55B5C5` · amber `#ECA740` · kobalt `#0A1FD6`.
- **Gerak:** 2,9 dtk/shot, slow push, label HUD muncul dengan ketikan (2 frame per karakter), garis ukur
  tumbuh.
- **Resep kit:** overlay teks mono + `<rect>` sudut bracket + garis ukur di atas foto/render produk.
- **Kapan:** demo fitur & spesifikasi (gadget, sepatu, otomotif, SaaS). Bentuk paling cepat untuk iklan
  "fitur → manfaat".
- **Hati-hati:** monospace kecil tidak kebaca di HP; label HUD minimal 36 px di 1080×1920.

## 14. Ligne Claire Retro
- **Ciri:** komik Eropa garis rata, warna kusam vintage, wajah close-up detail, **satu warna hantu hijau
  menyala** untuk elemen gaib.
- **Palet:** parchment `#E6D8BF` · sepia `#9C745A` · olive `#6F7A3A` · ghost green `#9BE37A` · ink `#2B241C`.
- **Gerak:** 2,2 dtk/shot, gerak minim (limited animation), banyak still dengan parallax halus, efek glow di
  elemen hijau saja.
- **Resep kit:** outline tipis ink 2–3 px (satu-satunya gaya di sini yang pakai outline), fill flat, 1 aksen
  menyala.
- **Kapan:** storytelling sejarah, mitos, "kisah di balik brand".
- **Hati-hati:** butuh ilustrasi wajah yang bagus; tanpa ilustrator, ganti dengan siluet.

## F. Format: Process Reveal (bukan gaya, tapi pola yang muncul berulang)
- **Isi:** layer breakdown (sketsa → warna → final), split layar storyboard vs final, tangan seniman di meja,
  behind the scenes stop-motion.
- **Kenapa penting:** di compilation ini, ±1 dari 4 karya menyelipkan proses. Untuk akun brand, konten proses =
  **save & share** tertinggi karena orang menyimpan "cara bikin".
- **Resep kit:** tambahkan prop `layers` (mis. `"line" | "flat" | "final"`) ke komponen adegan, render
  3 versi, lalu susun wipe vertikal sketsa → flat → final. Murah: asetnya sudah ada.
- **Kapan:** tiap 4–5 video, posting versi "breakdown" dari video yang performanya bagus (recycle winner).

---

## Mood saja (di luar kit, jangan dikejar di Remotion)
3D/CGI realis dan stop-motion fisik: NOMINT (Olympic Winter Games, api), Paul Chadeisson ("Second Skin", kota
raksasa), Andreas Wannerstedt ("Soft Logic"), Selim Lallaoui ("Above the Sea"), Catherine Prowse ("Tetris",
stop-motion), Robbie C. Ward ("Animal Math", painted). Pakai untuk moodboard/brief ke vendor 3D, bukan untuk
dibangun di kit 2D ini.

## Cara pakai di produksi
1. **Satu video = satu gaya dasar + maksimal satu gaya aksen** (mis. Aisle Pop + 1 shot 1-bit Ink di
   punchline). Lebih dari itu = identitas kabur.
2. **Pilih dari job, bukan dari selera:**
   - Hook butuh kontras ekstrem di frame 1: Duotone Pop, 1-bit Ink, Thermal, Puffer Frame.
   - Body butuh ritme dan kebacaan: Aisle Pop, Golden Hour Flat, Ligne Claire.
   - Payoff/CTA butuh "mahal" dan tenang: Soft Focus Product, Mirror Sunset, Spec HUD, kartu brand Warm Noir.
3. **Uji sebagai variabel kreatif:** konsep, VO, dan copy sama, ganti gaya saja (2–3 varian). Bandingkan hook
   rate (view 3 dtk / impresi) dan hold rate (rata-rata % ditonton). Gaya menang kalau hook rate naik ≥ 20 %
   tanpa hold rate turun; kalau hook naik tapi hold turun, gayanya cuma clickbait visual.
4. Palet gaya **menggantikan isi** `ILLU`, nama peran tetap. Simpan sebagai preset per gaya di
   `docs/brand.md` biar bisa ganti cepat.
5. Catat di `docs/scorecard.md` kolom "gaya" per video, supaya setelah 10–15 video kelihatan gaya mana yang
   benar-benar menggerakkan angka.

Visual board (palet + loop gerak tiap gaya) dipublikasikan terpisah sebagai artifact; file ini sumber
kebenarannya.
