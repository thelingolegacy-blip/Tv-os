# THE LINGO LEGACY — LG webOS TV App

**Status:** Non-production prototype foundation · v0.1.0  
**Target:** LG Smart TVs running supported LG webOS TV versions  
**Canonical brand:** THE LINGO LEGACY  
**Tagline:** One Legacy. Many Worlds.

This repository contains the first packaged LG webOS TV application shell. It is a TV-first experience, not a mobile page stretched onto a television. Navigation is designed for a directional remote, a 10-foot viewing distance, high-contrast focus states, and 16:9 displays.

## Current scope

- Remote-first navigation using arrow keys, Enter/OK, and Back/Escape.
- LINGO TV + AITV Community Hub preview cards with planned-channel and approval-gate disclosures.
- Seven portfolio gateway cards with product-specific descriptions.
- Responsive 1080p/4K-friendly layout.
- No sign-in, account collection, wallet, payments, wagering, or appliance controls.
- No external API credentials or LG ThinQ integration.
- A local validation script for app metadata and TV interaction contracts.

## Development

Requires Node.js 22+ for the repository validation script and the LG webOS TV SDK / CLI for packaging and device testing.

```bash
npm test
npm run package:tv
```

When the LG webOS TV CLI is installed:

```bash
ares-package .
```

Install and launch only on a developer-mode TV or emulator after reviewing the target device and SDK compatibility:

```bash
ares-install -d <TV_DEVICE> <generated-package.ipk>
ares-launch -d <TV_DEVICE> com.thelingolegacy.app.tv
```

Do not submit to LG Seller Lounge until app metadata, icons, ACG requirements, performance, remote-control behavior, accessibility, privacy, rights, and LG's current self-checklist have been verified.

## Platform separation

- **iOS / Android:** shared Flutter application track, with native platform packaging and release checks.
- **LG webOS TV:** this repository; packaged web app with a TV-specific remote-first interface.
- **LG ThinQ:** separate smart-home API integration. It is not the webOS TV app store and is not enabled here. Commercial service integration requires LG's appropriate partner/API authorization.

See [platform integration matrix](docs/platform-integration-matrix.md).

## Browser preview\n\nThe dedicated Cloudflare Pages preview project runs `npm test`, `npm run validate`, then `npm run package:tv`. The resulting `dist/` contains the static TV interface, generated `.ipk`, a download page populated from the actual package size/checksum, and `package-manifest.json`. The preview is hosted only on its `pages.dev` URL; no custom domain or production deployment is configured.\n\n## Release safety

This repository is an isolated development target. No production DNS, website origin, Cloudflare Worker, live route, LG account, ThinQ credential, App Store, Google Play, LG Seller Lounge submission, or production service has been changed or activated. The app is not published and is not a release candidate. Production remains subject to THE LINGO LEGACY protected release gates.
