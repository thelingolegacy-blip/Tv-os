import { readFileSync } from 'node:fs';

const info = JSON.parse(readFileSync(new URL('../appinfo.json', import.meta.url), 'utf8'));
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const packager = readFileSync(new URL('./package-webos.mjs', import.meta.url), 'utf8');
const downloadPage = readFileSync(new URL('../package-download.html', import.meta.url), 'utf8');
const checks = [
  ['reverse-DNS app identifier', info.id === 'com.thelingolegacy.app.tv'],
  ['web app type', info.type === 'web'],
  ['semantic version', /^\d+\.\d+\.\d+$/.test(info.version)],
  ['entry page exists', info.main === 'index.html'],
  ['small icon declared', info.icon === 'icon.png'],
  ['large icon declared', info.largeIcon === 'largeicon.png'],
  ['Access Control Group declared', Array.isArray(info.requiredACG) && info.requiredACG.length === 0],
  ['TV remote arrow navigation contract', html.includes('ArrowLeft') && html.includes('ArrowRight') && html.includes('ArrowUp') && html.includes('ArrowDown') && html.includes('tiles[next].focus()') && html.includes('column < 3') && html.includes('column > 0')],
  ['OK/Enter activation contract', html.includes("'Enter'") && html.includes("addEventListener('click'")],
  ['Back/Escape handling', html.includes("'Escape'") && html.includes("'Backspace'")],
  ['12 TV, community, portfolio and information tiles', (html.match(/class="tile" data-title=/g) ?? []).length === 12],
  ['no real-money game language', html.includes('No wagering or cashout')],
  ['preview disclosure', html.includes('NON-PRODUCTION TV PREVIEW')],
  ['no ThinQ controls in TV app', !html.includes('thinq-token') && !html.includes('data-thinq-action')],
  ['LINGO TV and AITV preview surfaces', html.includes('LINGO TV Live') && html.includes('AITV Community Hub') && html.includes('no live HLS stream') && html.includes('All channels remain PLANNED')],
  ['all destination links stay on canonical website', (html.match(/data-url="https:\/\/thelingolegacy\.com\//g) ?? []).length === 7],
  ['no prohibited star brand marks', !html.includes('★') && !html.includes('⭐')],
  ['pinned official webOS CLI packager', packager.includes('@webos-tools/cli@3.2.6') && packager.includes('ares-package') && packager.includes('WEBOS_IPK_SHA256')],
  ['controlled IPK download page', downloadPage.includes('com.thelingolegacy.app.tv_0.1.0_all.ipk') && downloadPage.includes('Developer preview only') && downloadPage.includes('5c8d8a0d0ed0eacc4618830b4ee2c50529b229b9d40e8394b2620694c5459eb7')],
];
let failed = 0;
for (const [name, ok] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`);
  if (!ok) failed += 1;
}
if (failed) process.exitCode = 1;
else console.log(`\nPASS ${checks.length} validation checks`);
