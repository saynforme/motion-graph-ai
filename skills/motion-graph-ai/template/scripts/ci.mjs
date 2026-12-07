// Runs render-queue.txt in GitHub Actions. Outputs go to out/ci/
// Queue lines:  vo <id> <raw-audio-path>  |  storyboard <ids...>  |  render <ids...>
// Render never runs when the VO step for that video failed.
import { execFileSync, spawnSync } from "child_process";
import { appendFileSync, copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import path from "path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "out", "ci");
mkdirSync(OUT, { recursive: true });
const run = (cmd, args, opts = {}) => spawnSync(cmd, args, { cwd: ROOT, stdio: "inherit", ...opts });
const log = [];
const note = (line) => {
  console.log(line);
  log.push(line);
};

const queue = readFileSync(path.join(ROOT, "render-queue.txt"), "utf8")
  .split("\n")
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith("#"));
if (!queue.length) note("Antrian kosong.");

let failed = false;
const qcBlocked = new Set();

for (const line of queue) {
  const [cmd, ...args] = line.split(/\s+/);
  note(`\n### ${line}`);
  if (cmd === "vo") {
    const [id, raw] = args;
    const beats = execFileSync("npx", ["tsx", "scripts/beats-json.ts", id], { cwd: ROOT }).toString();
    const bf = path.join(OUT, `${id}.beats.json`);
    writeFileSync(bf, beats);
    const r = spawnSync("python3", ["scripts/vo-align.py", id, raw, bf], { cwd: ROOT, encoding: "utf8" });
    note("```\n" + (r.stdout || "") + (r.stderr || "") + "```");
    if (r.status !== 0) {
      failed = true;
      qcBlocked.add(id);
      note(`❌ vo ${id} gagal`);
    } else note(`✅ VO ${id} disinkron per kata`);
  } else if (cmd === "storyboard") {
    const ok = run("node", ["scripts/storyboard.mjs", ...args]).status === 0;
    for (const id of args) {
      for (const ext of ["png", "md"]) {
        const f = path.join(ROOT, "out", "storyboard", `${id}.${ext}`);
        if (existsSync(f)) copyFileSync(f, path.join(OUT, `${id}.storyboard.${ext}`));
      }
    }
    note(ok ? `✅ storyboard ${args.join(", ")}` : "❌ storyboard gagal");
    if (!ok) failed = true;
  } else if (cmd === "render") {
    for (const id of args) {
      if (qcBlocked.has(id)) {
        note(`⛔ render ${id} dibatalkan: langkah VO sebelumnya gagal. Perbaiki dulu.`);
        failed = true;
        continue;
      }
      const mp4 = path.join(OUT, `${id}.mp4`);
      const ok = run("npx", ["remotion", "render", "src/index.ts", id, mp4]).status === 0;
      if (!ok) {
        failed = true;
        note(`❌ render ${id} gagal`);
        continue;
      }
      run("ffmpeg", ["-v", "error", "-y", "-i", mp4, "-vf",
        "fps=1/2,scale=200:-1,drawtext=text='%{pts\\:hms}':x=6:y=6:fontcolor=yellow:fontsize=16,tile=9x2",
        "-frames:v", "1", path.join(OUT, `${id}.sheet.png`)]);
      const dur = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp4]).toString().trim();
      note(`✅ render ${id} (${Number(dur).toFixed(1)} detik) + contact sheet`);
    }
  } else {
    note(`❓ perintah tidak dikenal: ${cmd}`);
    failed = true;
  }
}

const summary = `# Render run\n\n${log.join("\n")}\n`;
writeFileSync(path.join(OUT, "SUMMARY.md"), summary);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
process.exit(failed ? 1 : 0);
