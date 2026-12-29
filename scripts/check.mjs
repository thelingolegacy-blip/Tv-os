import {access,readFile} from "node:fs/promises";
const manifest=JSON.parse(await readFile(new URL("../appinfo.json",import.meta.url),"utf8"));
const pkg=JSON.parse(await readFile(new URL("../package.json",import.meta.url),"utf8"));
for(const key of ["id","version","vendor","type","main","title"]){if(!manifest[key])throw new Error("appinfo.json is missing required field: "+key);}
if(manifest.type!=="web")throw new Error('webOS appinfo type must be "web".');
if(pkg.scripts?.build!=="node scripts/build.mjs")throw new Error("Build script is not configured.");
for(const path of ["../index.html","../src/app.js","../src/styles.css"]){await access(new URL(path,import.meta.url));}
console.log("LINGO Legacy TV source checks passed.");