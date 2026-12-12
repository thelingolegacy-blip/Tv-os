import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { copyFile, mkdir, readdir, readFile, rm, utimes, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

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

const stableTimestamp = new Date('2026-01-01T00:00:00.000Z');
for (const file of appFiles) {
  const destination = join(sourceDir, file);
  await copyFile(join(root, file), destination);
  await utimes(destination, stableTimestamp, stableTimestamp);
}
await utimes(sourceDir, stableTimestamp, stableTimestamp);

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
const downloadTemplate = await readFile(join(root, 'package-download.html'), 'utf8');
const downloadPage = downloadTemplate
  .replaceAll('{{PACKAGE_FILENAME}}', artifacts[0])
  .replaceAll('{{PACKAGE_SIZE}}', artifact.length.toLocaleString('en-US'))
  .replaceAll('{{PACKAGE_SHA256}}', digest);
await writeFile(join(outputDir, 'package-download.html'), downloadPage, 'utf8');
const manifest = {
  app_id: 'com.thelingolegacy.app.tv',
  version: '0.1.0',
  file: artifacts[0],
  bytes: artifact.length,
  sha256: digest,
  distribution: 'DEVELOPER_PREVIEW_ONLY',
};
await writeFile(join(outputDir, 'package-manifest.json'), `${JSON.stringify(manifest, null, 2)}\\n`, 'utf8');

console.log('WEBOS_PACKAGE_STATUS=BUILT');
console.log(`WEBOS_CLI_PACKAGE=${cliPackage}`);
console.log(`WEBOS_IPK_FILE=${artifacts[0]}`);
console.log(`WEBOS_IPK_BYTES=${artifact.length}`);
console.log(`WEBOS_IPK_SHA256=${digest}`);
