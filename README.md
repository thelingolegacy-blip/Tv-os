# LINGO Legacy TV

A TV-first web application foundation for the LINGO Legacy experience.

## Current scope

- LG webOS web-app manifest (appinfo.json).
- Remote-friendly home-screen shell with focus states and Back-key handling.
- Root Node manifest and deterministic static build (npm run build).
- Source and manifest checks (npm run check).
- GitHub Actions validation workflow that uploads a static preview artifact.

The destination tiles are presentation placeholders. They do not claim that LINGOworld, LINGOarcade, LINGOlibrary, or LINGOmedia services are connected.

## Local validation

Requires Node.js 20 or later.

~~~sh
npm run check
npm run build
~~~

The static preview output is written to dist/. This is suitable for a static preview host configured with build command npm run build and output directory dist.

## LG webOS packaging

The manifest and source are structured as a webOS web application. To create an installable TV package, install the LG webOS TV CLI on a controlled workstation and run:

~~~sh
npm run package:webos
~~~

That command invokes ares-package; the CLI must already be installed and available on PATH. This repository change does not install the CLI, connect to a physical TV, create an IPK, or deploy to a device.

## Release boundary

A successful static build is not device certification or production release. Before TV release, complete the approved LINGOforge isolated build, obtain an installable package, test on supported LG webOS TV models and remote controls, verify accessibility and network behavior, record evidence, and pass the applicable acceptance and human-authorization gates. No production service credentials or payment flows belong in this client shell.
