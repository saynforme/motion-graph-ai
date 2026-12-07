# Contoh hasil

## 1. Format "N tipe X" dari template (`contoh-tipe`)
Dirender langsung dari `skills/motion-graph-ai/template` tanpa edit kode, pakai data
[`example-tipe.ts`](contoh-tipe/example-tipe.ts) (niche coffee shop, brand "Kopi Kita").

- Video: [`contoh-tipe.mp4`](contoh-tipe/contoh-tipe.mp4) (1080×1920, 30 fps, 36 dtk, SFX bawaan kit)
- **Belum ada VO**: tanpa file `public/vo/contoh-tipe.timing.json`, tiap bagian pakai durasi default yang sama.
  Dengan VO, timing tiap layar mengikuti kalimat (`scripts/vo-align.py`), jadi ritmenya lebih rapat.

<img src="contoh-tipe/preview.gif" width="270" alt="Preview contoh-tipe">

![Contact sheet contoh-tipe, 1 frame tiap 2 detik](contoh-tipe/contact-sheet.jpg)

Render ulang sendiri:
```bash
bash skills/motion-graph-ai/scripts/new-project.sh demo "Kopi Kita" "@kopikita"
cd demo && npm install
npx remotion render src/index.ts contoh-tipe out/contoh-tipe.mp4
```

## 2. Style board (14 gaya + 1 format)
Sumber: [`skills/motion-graph-ai/reference/style-board.html`](../skills/motion-graph-ai/reference/style-board.html)
(buka di browser, semua frame bergerak). Resep: [`style-library.md`](../skills/motion-graph-ai/reference/style-library.md).

![Style board](style-board/style-board.png)

## 3. Video 3D engineering (skill `3d-engineering-video`)
Contoh dari pembuat skill-nya (bukan dirender di repo ini, butuh GPU Higgsfield):

| CR-V engine (ID) | Kolam renang (ID) | Septic system (EN) |
|---|---|---|
| ![](../third_party/3d-engineering-video-claude-skills/examples/video03-crv-engine-id/preview/contact_sheet_1.jpg) | ![](../third_party/3d-engineering-video-claude-skills/examples/video02-swimming-pool-id/preview/contact_sheet_1.jpg) | ![](../third_party/3d-engineering-video-claude-skills/examples/video01-septic-system-en/preview/contact_sheet_1.jpg) |
