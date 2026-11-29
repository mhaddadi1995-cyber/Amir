import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);

// Cloud sandbox: remotion.media is unreachable, use the pre-installed headless Chromium when present.
import { existsSync as __exists } from "node:fs";
const __CLOUD_CHROME = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
if (__exists(__CLOUD_CHROME)) Config.setBrowserExecutable(__CLOUD_CHROME);
