import { copyFile, cp, mkdir, rm } from "node:fs/promises";

const output = new URL("../dist/", import.meta.url);
const outputSource = new URL("../dist/src/", import.meta.url);

await rm(output, { recursive: true, force: true });
await mkdir(outputSource, { recursive: true });
await copyFile(new URL("../appinfo.json", import.meta.url), new URL("../dist/appinfo.json", import.meta.url));
await copyFile(new URL("../index.html", import.meta.url), new URL("../dist/index.html", import.meta.url));
await cp(new URL("../src/", import.meta.url), outputSource, { recursive: true });

console.log("Static webOS preview artifact created at dist/.");
