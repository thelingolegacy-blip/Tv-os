# LINGO Legacy TV

A TV-first web application foundation for the LINGO Legacy experience.

## Current scope

- LG webOS web-app manifest (appinfo.json).
- Remote-friendly home-screen shell with focus states and Back-key handling.
- Root Node manifest and deterministic static preview build.
- Source and manifest checks.
- GitHub Actions validation workflow that uploads a preview artifact.

The destination tiles are presentation placeholders. They do not claim that LINGOworld, LINGOarcade, LINGOlibrary, or LINGOmedia services are connected.

## Local validation

Requires Node.js 20 or later.

~~~sh
npm test
npm run validate
npm run build
~~~

The static preview output is written to dist/. The Cloudflare Pages project currently expects the npm test, npm run validate, and npm run package:tv script names. The package:tv target creates the same static preview artifact; it does not create an LG installable package.

## LG webOS packaging

To create an installable TV package, install the LG webOS TV CLI on a controlled workstation and run:

~~~sh
npm run package:webos
~~~

That command invokes ares-package; the CLI must already be installed and available on PATH. This repository change does not install the CLI, connect to a physical TV, create an IPK, or deploy to a device.

## Release boundary

A successful static build is not device certification or production release. Before TV release, complete the approved LINGOforge isolated build, obtain an installable package, test on supported LG webOS TV models and remote controls, verify accessibility and network behavior, record evidence, and pass the applicable acceptance and human-authorization gates. No production service credentials or payment flows belong in this client shell.
