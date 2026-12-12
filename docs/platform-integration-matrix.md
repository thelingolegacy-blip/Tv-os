# LINGO platform integration matrix

**Status:** Architecture boundary record · 2026-12-12  
**Authority:** LINGO EVOLVE; Core V2 architecture and existing release governance remain authoritative.

## Platform tracks

| Surface | Implementation target | Current repository | Delivery form | Current status |
|---|---|---|---|---|
| Web | Next.js App Router + React + TypeScript; OpenNext on Cloudflare Workers | `thelingolegacy-blip/TheLingoLegacy-Web` | Responsive web experience and isolated Worker preview | Existing app; unified front-door PR #75 is draft; production hold remains |
| iOS | Existing Flutter app in the Core monorepo; native iOS project must be generated and verified | `thelingolegacy-blip/TheLingoLegacy` (`pubspec.yaml`, `lib/`) | Xcode project, unsigned build/archive, then separately approved signing and TestFlight/App Store | Flutter UI source exists; `ios/Runner.xcodeproj/project.pbxproj.stub` is only a placeholder; no real Xcode project, `Info.plist`, IPA or archive verified |
| Android | Existing Flutter app in the Core monorepo with Kotlin Gradle scaffold | `thelingolegacy-blip/TheLingoLegacy` (`pubspec.yaml`, `lib/`, `android/`) | Debug APK validation, then unsigned/release bundle after signing and Play policy review | Source scaffold present; `minSdk 21`, `compileSdk/targetSdk 36` observed on current main; no APK/AAB or device test verified; PR #614 remains a separate draft recovery candidate |
| LG webOS TV | TV-first packaged web app; HTML/CSS/JavaScript and webOS TV SDK | `thelingolegacy-blip/Tv-os` | `.ipk` package; simulator and developer-mode device QA; LG Seller Lounge review | v0.1.0 IPK built and inspected; non-production browser preview deployed; simulator/device QA and Seller Lounge review pending |
| LG ThinQ | Separate LG Smart Solution API integration | Backend integration repository/adapter not yet designated | LG-authorized API integration; simulator and partner review | Not implemented; no credentials or device access |

## Shared application principles

- LINGO ID remains the single portfolio identity authority when its runtime contract is accepted; platform clients do not mint roles or entitlements.
- Use server-authoritative APIs for membership, commerce, progress, game state, and any value-bearing operation.
- Keep product experiences distinct; shared identity, telemetry and learning contracts do not homogenize UX.
- Client-side state is a display projection, never authoritative for wallet balances, permissions, game outcomes or purchases.
- All platform builds are versioned and tied to an exact source commit and reproducible build evidence.
- Store release credentials, signing material, API keys and device tokens outside source control.
- Each platform needs its own privacy, accessibility, security, performance, age/content and store-review acceptance.

## LG webOS TV delivery

The webOS app v0.1.0 includes a local LINGO TV + AITV Community Hub preview surface. It displays the four planned channel concepts and creator moderation gates but does not call the candidate Worker. The related Core PR #812 contains a staging-only API/Flutter candidate; its D1 migration is unapplied, Worker is undeployed, identity adapter is unconnected, and media delivery/HLS playback is not implemented. The candidate's `GET /api/tv/next-segment` intentionally returns `playback_url: null` until a separate media-delivery adapter is accepted. Do not represent a channel as live or connect the TV client to the candidate API before staging acceptance.

**Website route source check (2026-12-12):** all seven outbound paths used by the TV home screen were found as App Router page files on both the website `main` branch and the unified-front-door PR #75 branch: `/worlds/loyalty-lane`, `/worlds/thats-my-lingo`, `/games`, `/lingoreads`, `/media`, `/worlds`, and `/ecosystem`. This is source-path verification only; it does not establish that the live domain currently serves those routes or that PR #75 has been merged.

The shared Flutter application already exists in `thelingolegacy-blip/TheLingoLegacy`; its native iOS project is incomplete and Android scaffold is not yet build-verified. Do not create a second Flutter application or assume PR #613/#614 are accepted; the two drafts overlap and require the documented reconciliation before merge. Firebase remains staging-only/offline-preview until a real, approved staging app configuration and backend acceptance exist.\n\nThe TV shell in this repository is a packaged web app with a directional-remote navigation model. It deliberately does not depend on the production website being available to render its home screen. Destination links are handoffs to the canonical website and require route availability before release.

LG's current webOS documentation requires an `appinfo.json` with app ID, title, type, main page, icon and version. The app ID uses reverse-DNS syntax and cannot be changed after publication. The project therefore uses the proposed unpublished ID `com.thelingolegacy.app.tv`. LG's Access Control Group (ACG) transition requires a `requiredACG` field; the app declares an empty array because this prototype does not call Luna APIs. Re-check current SDK and Seller Lounge requirements before device acceptance and submission.

## LG ThinQ boundary

webOS TV is the television application runtime. LG ThinQ is a separate smart-home API platform for devices registered to an LG account. A ThinQ connection is not required for TV navigation or media discovery. Do not place personal access tokens in a public client or use personal-user API credentials for a commercial multi-customer service. A commercial integration must use the appropriate LG business/partner authorization, documented consent and approved API scope. No ThinQ API call is implemented in this repository.

## Acceptance gates

**[COMPLETE]** 1. Static validation and metadata checks — 19 source assertions passed; Cloudflare build ran `npm test` and `npm run validate`.

**[COMPLETE]** 2. LG webOS SDK packaging — official `@webos-tools/cli@3.2.6` generated and inspected `com.thelingolegacy.app.tv_0.1.0_all.ipk`; the exact byte count and SHA-256 are written to the generated `package-manifest.json` and the developer download page for each build.

**[PREVIEW DEPLOYED]** Browser preview: https://bd006cb2.lingo-webos-tv-preview.pages.dev/ (non-production Pages deployment; no custom domain). The controlled package download page is emitted at `/package-download.html` and populated from the exact build artifact manifest.

3. Simulator test at target resolutions and remote-control input.
4. Real-device test on supported LG TV models/OS versions.
5. Security, privacy, accessibility, performance and content-rights review.
6. Verify every outbound route and preview/live status.
7. Independent acceptance and separate release authorization.
8. LG Seller Lounge approval before public distribution.

## Explicit exclusions

This branch does not create or alter DNS records, Cloudflare routes, Workers, production website content, mobile signing, App Store or Play Store listings, LG Seller Lounge submissions, LG ThinQ credentials, smart-appliance control, payments, account creation or live wallet functionality.
