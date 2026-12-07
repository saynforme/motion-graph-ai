import { bundle } from "@remotion/bundler";
import { selectComposition } from "@remotion/renderer";
import { existsSync, readdirSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export const browserExecutable = (() => {
  const base = "/opt/pw-browsers";
  if (!existsSync(base)) return null;
  const dir = readdirSync(base).find((d) => /^chromium-\d+$/.test(d));
  const exe = dir && path.join(base, dir, "chrome-linux64", "chrome");
  return exe && existsSync(exe) ? exe : null;
})();

let served = null;
export const serveUrl = async () => {
  if (!served) {
    process.stdout.write("Bundling project... ");
    served = await bundle({ entryPoint: path.join(ROOT, "src/index.ts"), publicDir: path.join(ROOT, "public") });
    console.log("ok");
  }
  return served;
};

export const chromiumOptions = { gl: "swangle" };

export const getComposition = async (id) =>
  selectComposition({ serveUrl: await serveUrl(), id, browserExecutable, chromiumOptions, inputProps: {} });
