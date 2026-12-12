import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { copyFile, mkdir, readdir, readFile, rm } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const root = process.cwd();
const sourceDir = join(root, '.webos-package-src');
const outputDir = join(root, 'dist');
const appFiles = ['appinfo.json', 'index.html', 'icon.png', 'largeicon.png'];
const cliPackage = '@webos-tools/cli@3.2.6';
const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx';

await rm(sourceDir, { recursive: true, force: true });
await rm(outputDir, { recursive: true, force: true });
await mkdir(sourceDir, { recursive: true });
await mkdir(outputDir, { recursive: true });

for (const file of appFiles) {
  await copyFile(join(root, file), join(sourceDir, file));
}

execFileSync(npx, [
  '--yes',
  '--package',
  cliPackage,
  'ares-package',
  sourceDir,
  '-o',
  outputDir,
], { cwd: root, stdio: 'inherit' });

const artifacts = (await readdir(outputDir)).filter((file) => file.endsWith('.ipk'));
if (artifacts.length !== 1) {
  throw new Error(`Expected exactly one webOS IPK artifact, found ${artifacts.length}.`);
}

const artifactPath = join(outputDir, artifacts[0]);
const artifact = await readFile(artifactPath);
if (artifact.length < 1024) {
  throw new Error('Generated webOS IPK is unexpectedly small.');
}

execFileSync(npx, [
  '--yes',
  '--package',
  cliPackage,
  'ares-package',
  '-i',
  artifactPath,
], { cwd: root, stdio: 'inherit' });

const digest = createHash('sha256').update(artifact).digest('hex');
for (const file of appFiles) {
  await copyFile(join(root, file), join(outputDir, file));
}
await copyFile(join(root, 'package-download.html'), join(outputDir, 'package-download.html'));

console.log('WEBOS_PACKAGE_STATUS=BUILT');
console.log(`WEBOS_CLI_PACKAGE=${cliPackage}`);
console.log(`WEBOS_IPK_FILE=${artifacts[0]}`);
console.log(`WEBOS_IPK_BYTES=${artifact.length}`);
console.log(`WEBOS_IPK_SHA256=${digest}`);
