# Hero/media corrections and hybrid sidebar

Branch `redesign`, base `1ac93bf`; Windows, installed headless Microsoft Edge via Playwright. Preview source: localhost:3000; separately managed production checks: 127.0.0.1:3104. No new packages, production asset changes, commit, push or deployment. Original hero timeline values remain unchanged.

## Reproduction and root cause

Three focused regressions failed against the actual development preview before correction: prepared hero name opacity was 1; prepared PrepStack image was clipped 100% despite naturalWidth 1120/complete true; phone About effect had already finished after 400ms. The first test invocation mistakenly targeted the stopped 3104 server; that connection failure is not an application defect. Corrected localhost invocation reproduced all three actual symptoms.

The first media revision passed nine startup/image checks plus the development StrictMode check. Seven other motion tests in that same attempt targeted the stopped production URL and failed with connection refusal; [dev-results.json](dev-results.json) preserves the mixed run, not seven application failures. Then production [16 checks passed, one development-only skipped](production-results.json), and [the development-only check passed separately](strictmode-results.json).

Phone recording `startup-and-media-390.webm` subsequently exposed a finished hero frame before the body bootstrap ran. A head guard now stages that eligible opening before streamed markup; it releases on setup failure within 3s. Post-guard [nine startup/image checks passed](head-guard-results.json); `hero-guard-final-390.webm` is the later phone sample. Earlier startup-and-media clips and about-mid pictures are diagnostic/intermediate results, not final About evidence or visual acceptance. Sampled desktop/phone frames were inspected; no physical-device or complete normal/half-speed owner acceptance is claimed.

## About correction from main

Compared local `main` at `07f98b802630c40c8e4905de4ebdba781b1550fa` (no remote update fetched): `About.tsx`, `reveals.ts`, registration in `usePortfolioMotion.ts` and data imports. Main uses `wipe(about-image)`: bottom inset 100% → 0%, 0.95s, power3.inOut, parent enters around bottom 92% viewport. Its `placeholder="blur"` is loading feedback, not a GSAP blur reveal. Current Signature About had replaced this with a filter-only reveal and removed the old frame/hover styling. Same `sahil-about.png` asset remains.

Restored the image wipe while preserving current Signature layout. [Three About checks passed](about-wipe-results.json). Owner then requested blur **as well**: final implementation combines 6px-to-zero blur and original 0.95s wipe. [All three updated About checks pass](about-final-results.json), including delayed image loading, direct entry, and intermediate phone mask/filter followed by complete cleanup. No old About heading/layout/hover treatment has been silently restored.

## Hybrid sidebar

Owner clarified a blend rather than restoring main wholesale: softly rounded 16px side dock, subtle border/shadow, Signature SS/reading typography, restrained copper current tile and slim rail, current chapters and native responsive behavior. Compact dock keeps a rounded shape. [Ten responsive samples pass](sidebar-results.json): 320×568, 390×844, 768×1024, 899×900, 900×720, 1024×768, 1199×719, 1366×519, 1366×520, 1440×900. Verified dock remains within viewport, all primary controls ≥44×44, no horizontal overflow, Experience scroll state and Escape close. Sidebar screenshots are from the final hybrid CSS.

## Verification limits

Final production build, lint and TypeScript pass. The final About wipe-plus-blur has three focused passing browser checks; the hybrid dock has ten responsive checks plus active-state/Escape verification. Earlier integrated and head-guard runs are revision-specific as recorded above. No claim of a complete post-final-change integrated suite, physical-device smoothness, final owner approval or full Phase 5 completion. Original hero composition/choreography review remains open. [Remaining animation audit](../remaining-motion.md) includes unfinished M27 and deferred flagship scope. The separately managed 3104 test server was stopped; the user's localhost:3000 server remains available.
