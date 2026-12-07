import { Config } from "@remotion/cli/config";
import { existsSync } from "fs";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// Cloud sandboxes ship their own Chromium; elsewhere Remotion downloads one.
const SANDBOX_CHROME = "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome";
if (existsSync(SANDBOX_CHROME)) Config.setBrowserExecutable(SANDBOX_CHROME);
