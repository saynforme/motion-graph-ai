// npm run storyboard -- <composition-id> [<composition-id> ...]
// -> out/storyboard/<id>.png  (sheet of key frames, numbered)
// -> out/storyboard/<id>.md   (script table: time, scene, text / VO)
import { renderStill } from "@remotion/renderer";
import { execFileSync } from "child_process";
import { existsSync, mkdirSync, writeFileSync } from "fs";
import path from "path";
import { browserExecutable, chromiumOptions, getComposition, ROOT, serveUrl } from "./lib.mjs";

const ids = process.argv.slice(2);
if (!ids.length) {
  console.error("Pakai: npm run storyboard -- <composition-id>");
  process.exit(1);
}

const hasMagick = (() => {
  try {
    execFileSync("montage", ["-version"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
})();
const FONT = ["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", "/usr/share/fonts/truetype/freefont/FreeSans.ttf"].find(existsSync);

for (const id of ids) {
  const comp = await getComposition(id);
  const fps = comp.fps;
  const total = comp.durationInFrames / fps;
  const markers =
    comp.props.storyboard ??
    Array.from({ length: 6 }, (_, i) => ({ at: ((i + 0.5) * total) / 6, label: `@${(((i + 0.5) * total) / 6).toFixed(1)}s`, text: "" }));

  const dir = path.join(ROOT, "out", "storyboard", id);
  mkdirSync(dir, { recursive: true });
  const tiles = [];
  for (const [i, m] of markers.entries()) {
    const frame = Math.min(comp.durationInFrames - 1, Math.round(m.at * fps));
    const still = path.join(dir, `${String(i + 1).padStart(2, "0")}.png`);
    await renderStill({ composition: comp, serveUrl: await serveUrl(), output: still, frame, scale: 0.4, browserExecutable, chromiumOptions, inputProps: comp.props });
    process.stdout.write(`\r${id}: frame ${i + 1}/${markers.length}`);
    if (hasMagick) {
      const tile = path.join(dir, `tile-${String(i + 1).padStart(2, "0")}.png`);
      const text = `${i + 1}. ${m.label}\n${m.text}`.slice(0, 260);
      execFileSync("convert", [
        still,
        "(", "-background", "#0B1024", "-fill", "#F8F7F3", ...(FONT ? ["-font", FONT] : []), "-pointsize", "17",
        "-size", "432x150", `caption:${text}`, ")",
        "-append", tile,
      ]);
      tiles.push(tile);
    }
  }
  console.log("");

  if (hasMagick) {
    const cols = Math.min(5, tiles.length);
    execFileSync("montage", [...tiles, "-tile", `${cols}x`, "-geometry", "+10+10", "-background", "#E8EBF7", path.join(ROOT, "out", "storyboard", `${id}.png`)]);
  } else {
    console.log("(ImageMagick belum terpasang: frame tersimpan satu per satu di", dir + ")");
  }

  const md = [
    `# ${id}`,
    "",
    `Durasi: ${total.toFixed(1)} detik · ${comp.width}x${comp.height}`,
    "",
    "| # | Scene / waktu | Teks / VO |",
    "|---|---|---|",
    ...markers.map((m, i) => `| ${i + 1} | ${m.label} | ${m.text.replace(/\|/g, "/")} |`),
    "",
  ].join("\n");
  writeFileSync(path.join(ROOT, "out", "storyboard", `${id}.md`), md);
  console.log(`OK -> out/storyboard/${id}.png + .md`);
}
