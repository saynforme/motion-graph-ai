# Motion Fundamentals (art direction for illustrated short-form video)

Disusun dari 3 showreel referensi (Danylo Reznychenko, Ravie, Myth), dibedah per shot dan diukur otomatis.
Berlaku untuk semua video ilustrasi/cerita (kartun, explainer, "Ternyata Bener"). Papan taktik 3D tetap ikut `visual-principles.md`.

## 1. Apa yang diambil dari tiap referensi

| Referensi | Rata-rata per shot | Yang diambil | Yang TIDAK diambil |
|---|---|---|---|
| **Danylo Reznychenko** (UI/produk) | 2,7 dtk | Koreografi kartu/UI yang rapi, kinetic type per kata (1 kata beda warna), kedalaman halus (gradasi lembut, bayangan lembut), kursor/ketikan sebagai aksi | Look glassy korporat, terlalu "SaaS" |
| **Ravie** (brand, paling cepat) | **1,35 dtk** | Energi: blok warna jenuh per shot, tipografi raksasa yang kepotong frame, maskot dengan muka simpel (2 titik), transisi berbasis bentuk, burst radial di  (template)momen puncak | Neon/glow berlebihan, 3D marmer realis |
| **Myth** (ilustrasi 2D) | 2,4 dtk | Ilustrasi flat dengan **palet terbatas per adegan** (2–3 warna + 1 aksen), karakter proporsi stylized (kepala kecil, kaki panjang), siluet & parallax berlapis, transisi garis/scribble yang morph jadi objek berikutnya | Tekstur painterly berat (mahal, lambat) |

**Benang merahnya:** shot pendek, warna dipakai dengan disiplin, semua elemen digambar dalam satu bahasa bentuk, dan tidak ada yang diam lebih dari ~2 detik tanpa alasan.

## 2. Contoh diagnosa: kenapa storyboard pertama terasa kaku
1. **9 adegan untuk 80 detik = 8,9 dtk per shot.** Referensi 1,35–2,7 dtk. Penonton bosan duluan.
2. **Karakter = gambar diam yang digeser.** Nggak ada pose berubah, ancang-ancang, atau mantul.
3. **Karakter flat + dunia 3D balok** = dua bahasa visual bentrok.
4. **Semua biru** (dinding, lantai panggung, karakter). Nggak ada kontras warna, jadi nggak ada fokus.
5. **Kamera cuma drift pelan**, tanpa potongan, whip, atau match cut.
6. **Objek abstrak tanpa label** (bukit kubah, rumah kepotong), jadi maksudnya nggak kebaca.

## 3. Fundamental (aturan produksi)

### A. Warna: Palette v2 (keputusan art director, 27 Nov 2026)
Guideline v01.0 bagus untuk identitas (logo, kartu taktik, CTA), tapi terlalu sempit untuk ilustrasi: semua biru, tidak ada warna hangat, tidak ada "kita vs lawan". Inti brand tetap, ditambah warna pendukung khusus ilustrasi/cerita. Token: `ILLU` di  (template)`src/brand/theme.ts` (template).

| Peran | Warna | Pakai untuk |
|---|---|---|
| Inti | Primary #1738D5 | Warna "kita": karakter utama, tim kita, latar utama |
| Inti | Ink #0B1024 | Kedalaman, lantai, siluet, teks di  (template)latar terang |
| Inti | Paper #F8F7F3 | Latar adegan penjelasan (napas), teks di  (template)latar gelap |
| Fokus | Focus #D7FF52 | **1 titik fokus per frame** (kata kunci, LED, bola penting). Tidak pernah area besar |
| Keluarga biru | Primary deep #0E237F · Primary soft #99BCFF · Mist #E8EBF7 | Bayangan & variasi dalam adegan biru, permukaan terang |
| Hangat (baru) | Warm #FF6B4A (bayangan #C94A33) | **Lawan**, bahaya, emosi, satu objek kontras per adegan |
| Hangat (baru) | Light #FFC145 (bayangan #D9962A) | Sumber cahaya: lampu, layar, momen "aha" |
| Fungsional | Field #1FA36A | Lapangan saja |
| Kulit | #F2B48C · #C98A62 · #8D5A3B | Variasi karakter |

Aturan pakai:
- **60/30/10 per adegan:** 1 warna dominan, 1 pendukung, 1 aksen. Maksimal 3 warna besar + 1 fokus Lime.
- **Resep adegan:**
  - *Malam/emosi:* Primary deep latar, Primary objek, Light cahaya, Coral satu objek, Lime fokus.
  - *Penjelasan:* Paper latar, Ink bentuk, Primary utama, Coral satu kontras.
  - *Drama/puncak:* Ink latar, Coral + Paper, tipografi raksasa.
  - *Lapangan:* Field, garis Paper, **kita Primary vs lawan Warm** (lebih kebaca daripada biru vs putih).
- Selang-seling latar antar shot (gelap → terang → gelap) biar mata nggak capek.
- Lime tidak bersebelahan langsung dengan Light (warnanya "bergetar"). Teks Lime hanya di  (template)latar gelap.
- Logo tetap ikut guideline v01.0 (tanpa efek, plate kontras).

### B. Bentuk & gaya gambar
- **Flat vector, tanpa outline**, satu tone bayangan per warna (blok bayangan tegas, bukan gradasi). Garis putih tipis sebagai detail jahitan/tepi (dari referensi karakter owner).
- Primitive membulat (radius besar), motif **kubus** dipakai buat transisi dan container info.
- Properti harus kebaca tanpa label: siluet khas (router = kotak + 2 antena + LED), dan kalau ragu, kasih label pendek.
- Tidak ada 3D balok polos di  (template)video ilustrasi. Kedalaman berasal dari **parallax 3–5 lapis** dan skala.

### C. Karakter
- Proporsi "funky": kepala kecil tanpa muka (atau 2 titik mata), badan panjang, kaki panjang, sepatu chunky. Desain sendiri, bukan jiplakan.
- Dirakit dari bagian (kepala, badan, lengan atas/bawah, kaki, sepatu), jadi **bisa dipose**, bukan satu gambar utuh.
- **Minimal 2–3 pose per shot.** Tahan tiap pose 6–12 frame, pindah pose dengan snap + mantul kecil.
- Gerak sekunder wajib: rambut/kepala telat 2–3 frame dari badan, HP ikut goyang.

### D. Gerak (angka)
| Prinsip | Angka (30 fps) |
|---|---|
| Ease UI/teks (rapi) | cubic-bezier(0.65, 0, 0.35, 1), 10–14 frame |
| Ease grafis (snap) | spring damping 12–14, stiffness 180–220, overshoot ±8–12% |
| Ancang-ancang | 3–5 frame mundur ±5% sebelum gerak besar |
| Settle setelah berhenti | 6–8 frame |
| Squash & stretch | 10–15% saat benda mendarat/ditendang |
| Smear/motion blur | di  (template)gerak > 60 px/frame |
| Stagger antar elemen | 2–3 frame |

### E. Tempo & kamera
- **Rata-rata 1,5–2,5 dtk per shot.** 80 detik = 35–45 shot, bukan 9 adegan.
- Teks tetap ikut aturan baca: ≥ 1,2 dtk per layar (QC).
- Kamera: push-in 2–4% per shot, **whip pan + blur** buat pindah tempat, **match cut** (HP → kubus → layar, bola → titik data).
- Tidak ada shot statis > 2 dtk tanpa gerak apa pun.

### F. Transisi (urutan prioritas)
1. **Cube wipe** (signature brand): kubus muter nutup frame terus kebuka jadi shot baru.
2. **Match cut** bentuk ke bentuk.
3. **Line morph** (garis/scribble berubah jadi objek berikutnya, ala Myth).
4. **Color-block wipe** (blok warna nyapu frame, ala Ravie).
- ❌ Tidak pakai crossfade.

### G. Tipografi
- Lato Black. Kata masuk berurutan (stagger 2–3 frame), satu kata Lime.
- Momen puncak boleh **tipografi raksasa yang kepotong frame** sebagai visual (ala Ravie), maksimal 1–2 kali per video.
- Subtitle tetap di  (template)bawah (aturan `visual-principles.md`).

### H. Suara
- Setiap transisi = whoosh/hit yang pas di  (template)frame potongnya. Pose snap = tick halus. Momen puncak = impact.

## 4. Larangan cepat
Crossfade · kamera drift doang · karakter diam digeser · semua satu warna · campur balok 3D + karakter flat · lebih dari 1 Lime per frame · objek abstrak tanpa konteks.

## 5. Implikasi produksi (Remotion)
- Video ilustrasi dibangun **2D (SVG/DOM)**, bukan WebGL: lebih ekspresif dan render-nya jauh lebih cepat di  (template)GitHub.
- Perpustakaan yang perlu dibangun sekali, dipakai ulang:
  1. **Rig karakter**: bagian-bagian + perpustakaan pose + transisi pose pakai spring.
  2. **CubeWipe** dan **ColorBlockWipe**.
  3. **KineticType** (stagger per kata, 1 kata Lime, varian tipografi raksasa).
  4. **ParallaxStage** (3–5 lapis, push-in, whip).
  5. **Prop kit** flat (router, HP, sofa, lampu, server, timbangan, gawang) dalam satu gaya.
- Uji gerak dulu: **1 klip 4–6 detik** (shot pembuka + 1 transisi) disetujui owner sebelum video penuh.
