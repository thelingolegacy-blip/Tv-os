// Cloudflare Pages preview compatibility target; this does not create an LG IPK.
import { spawnSync } from "node:child_process";
const result = spawnSync(process.execPath, ["scripts/build.mjs"], { stdio: "inherit" });
if (result.error) throw result.error;
process.exit(result.status ?? 1);
