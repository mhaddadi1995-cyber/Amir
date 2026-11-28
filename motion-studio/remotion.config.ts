import { Config } from "@remotion/cli/config";
// remotion.media is unreachable in the cloud sandbox: use the pre-installed headless Chromium there.
const CLOUD_CHROME = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
import fs from "node:fs";
if (fs.existsSync(CLOUD_CHROME)) Config.setBrowserExecutable(CLOUD_CHROME);
