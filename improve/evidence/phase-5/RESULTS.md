# Phase 5 core — implementation and local verification

Source: `d147d02` plus this uncommitted core diff, branch `redesign`. Windows, Node 24.21.0, Next 16.5.3 / React 19.3, GSAP 3.15 / Lenis 1.3.26, Playwright/Edge 159.0.4402.78. Production test server `127.0.0.1:3104`; existing development preview confirmed at `localhost:3000`. No dependency install, commit, push or deployment.

## What changed

Reused the existing controller/hooks and Phase 4 navigation. Added full desktop/light native-touch/reduced modes with live media changes and owned cleanup; removed global trigger killing. Lenis/pointer effects are desktop-only, progress is native and independent. One refresh coordinator handles media/font/disclosure changes. Connected the actual Signature headings, groups, images, Experience line and role to a small explicit registry; removed legacy selectors/dormant background morph.

Hero portrait/name geometry, `.2s` hold, `.95s` portrait duration, easing, stage order and character timings retained. Removed the early head script that hid SSR content before initialization; only initialized client code stages the intro, with bounded resource wait, safe failure, no input lock, and cancellation during pending/active work. Decorative portrait cannot intercept links while lifted. Keyboard/focus/native anchors interrupt safely. Initial SSR pose can be visible before hydration; compare the preserved sequence from its start, not network/navigation timestamps.

M11 uses masked lines `.65s` / `.06s` stagger with Bodoni descender/italic padding; split DOM reverts on completion, resize/font reflow and disposal. Chapter body text/actions are not split or opacity-hidden; the original hero's transient name/support staging is preserved after client initialization. Contact uses a maximum 1.015→1 scale over 1.1s while actions stay immediately available. Cursor uses quickTo/relatedTarget; magnets move inner arrows with cached bounds; native targets stay fixed. Fine-pointer screenshot zoom is 1.025. Experience rule draws once; sticky role requires actual fit. File-stage selection drives decorative SVG progress with the same semantic text/buttons. Copy feedback resets truthfully after 2s.

Theme/background/foreground switches remain opaque and discrete. Added a subtle decorative fill instead of interpolating text against incompatible backgrounds; fixed secondary-hover text/background contrast. No status pulse, pin, artificial scroll distance, 3D or shader.

## Checks actually run

- [Production build](build.log), [lint](lint.log), [TypeScript](type-check.log): exit 0.
- [Integrated run](integrated-results.json): **36 passed**, including Phase 4's foundation and new motion/development coverage.
- Final hardening: [10 focused checks passed](final-targeted-results.json), including normal hero/click, development StrictMode, live modes, heading/reflow, hover bounds/cursor state, native progress/routes, failed resources, keyboard interruption, SVG selection and hover contrast samples. These overlap the integrated checks; they are not 46 distinct scenarios. The contrast scenario is additional; the full suite was not rerun after the final focused hardening.
- Existing 14 viewport/height samples, 3 cases, no-JS, native menus/history, touch/enlarged text, automated axe scans and resource failure coverage retained. No full WCAG certification, physical-device or cross-browser pass claimed.
- Hover contrast checked at 0/25/50/75/100% of the decorative fill interval on dark secondary and light primary controls, conservatively including the six-percent foreground tint. Other section/dock palettes switch discretely; exhaustive transition/forced-color review remains Phase 7.
- A short local headless frame sample is attached in the test reports. It is not an active-scroll performance trace, real-device budget pass or FPS guarantee.

Failures investigated: first motion fixture expected 100% progress at Contact's start; corrected to actual document bottom. Integrated normal-hero test exposed initialization/click timing; readiness check plus non-intercepting portrait and synchronous client staging addressed it. The owner's missing animations on `localhost:3000` were independently reproduced: StrictMode cleanup consumed pending offscreen reveals. Cleanup now settles only running effects and discards pending registry entries without marking them completed. Dedicated development-server test failed before the fix and passes afterward ([result](development-result.json)); final targeted run includes it too. The actual Edge tab was refreshed and address/page availability verified through computer use; native screenshot capture was unavailable (`no monitor found`), so do not claim visual playback verification in that window.

## Hero references and review

[Before/after normal and half-speed player](review.html), [before metadata](before/capture.json), [after metadata](after/capture.json), [settled geometry comparison](hero-geometry.json), [source hashes](source-hashes.json). Desktop 1440×900 and phone-sized 390×844 continuous silent WebMs. Generated duplicate recorder files removed only after matching canonical hashes. Script: `node scripts/record-hero.mjs before|after` against port 3104.

Continuous files and sampled visual frames were inspected using Video Understanding. Same portrait-to-name sequence and settled geometry preserved; navigation/network startup differs. Review player allows normal/half-speed playback. Owner side-by-side motion approval remains pending; this does not retroactively certify all original Phase 1 references or actual physical-phone review. Existing hero component, portrait and package/lock files are unchanged in this core diff.

## Outcome and remaining gates

Core implementation is ready for owner review, with local checks passed. [M01–M35 register](motion-outcomes.md) records actual scope and conditional/evidence-deferred effects. P5-04 pin/scrub and P5-05 optional 3D remain deferred until Phase 6 E01–E03 workflow evidence, per D031. Do not call all Phase 5 complete or start/deploy those effects automatically.

Still open: owner visual/pacing/normal-and-slow approval; broader lifecycle/leak and throttled active-scroll profiling, real touch/trackpad/screen-reader/zoom and Firefox/WebKit; full Phase 7 contrast/performance/CWV/CI/release gates, prior font budget/reference PNG limitations and project proof. No fabricated success screenshots, metrics or backend fixes. Render troubleshooting remains set aside.

Reproduce production: `npm run build`; start port 3104 separately if sandbox cleanup needs it; `$env:PLAYWRIGHT_EXTERNAL_SERVER='1'; npm run test:e2e`. To include the development regression set `$env:PLAYWRIGHT_DEV_URL='http://localhost:3000'` to an already-running selected dev server. Otherwise that scenario is explicitly skipped. Tests default reduced motion for static foundation checks and explicitly enable normal motion for the motion checks.

Final handoff: diff reviewed and git diff --check passed. Local test server on 3104 stopped; existing user development server on 3000 left running. Source/package preservation checks passed; no further application changes after the final targeted checks.

## Empty-target warning follow-up

Owner reported GSAP target not found at reveal cleanup. A console-capture assertion reproduced it on localhost:3000 before the fix. SplitText.revert empties its live line array; cleanup had passed that emptied array to gsap.set. Now clear root and line styles before reverting, include the root for interrupted closing-scale cleanup, and settle empty heading/group targets without creating tweens. The updated development regression passes with no GSAP target warning; lint and TypeScript pass. [Raw result](warning-regression.json). Production build/full suite not repeated for this localized follow-up. No design, timing or dependency changes.

## Image startup and About follow-up

D033 supersedes the initial visible-SSR-then-client-reset handoff described above: [current implementation and verification](image-startup/RESULTS.md). Hero now has a prepaint visible opening pose with bounded fallback, project masks arm only offscreen, and About uses decode-aware blur-to-sharp instead of a blank mask. Fourteen targeted/regression checks, build/lint/types pass. Earlier core results remain historical evidence; no full Phase 5 or release closure.
