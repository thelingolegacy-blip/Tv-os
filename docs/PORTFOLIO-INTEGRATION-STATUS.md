# LINGO Legacy TV — Portfolio Integration Status

Updated: 2026-12-16

## Verified source and preview scope

- The TV client source is maintained in this repository and delivered through its own draft pull request.
- Cloudflare Pages project: lingo-webos-tv-preview.
- The project uses Node 22, runs npm test, npm run validate, and npm run package:tv, and publishes dist/.
- package:tv is deliberately a static preview artifact target. It is not an LG IPK package.
- The preview branch allowlist includes feat/webos-tv-foundation-2026-12-16. Production deployments remain disabled.

## Integration status

- LINGOworld, LINGOarcade, LINGOlibrary, and LINGOmedia tiles are non-connected placeholders.
- No production API, identity provider, payment system, or customer data is connected in this client.
- No device pairing, webOS simulator test, physical TV test, Magic Remote acceptance, or LG Seller Lounge submission is claimed.
- The LG webOS CLI and ares-package must run on an approved controlled build host to create an installable IPK.
- LINGOforge remains the required canonical build and acceptance authority; Pages preview is a diagnostic surface only.

## Portfolio release gates

Do not promote this client to a public production route until the exact source SHA has a successful approved build, independent TV UX/accessibility review, device/package verification, security review, route ownership and rollback review, and documented acceptance/authorization. This document does not alter the master G02 or production hold state.
