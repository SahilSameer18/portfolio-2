# Motion Batch 1 — depth and craft

Base: `60c7ee4` on `redesign`. Scope authorized: M27, M24, M28, M26, M32 only. Existing approved identity/content/hero choreography retained; no new package, pin, 3D or later-batch implementation.

## Delivered

- **M27:** full-desktop InForge/VaultDrive/About parallax, at most 12px for About / 18px supporting products, limited further by image height. VaultDrive moves in the opposite direction. Independent depth wrapper with 1.06 overscan avoids exposing empty frame edges; original aspect ratio and outer frame dimensions retained. Pointer depth absent on phone/reduced.
- **M24:** separate hero image wrapper moves only after intro settles; −18px / scale 1.015 maximum over the first 35% viewport departure, with .3s scrub. Original intro code/keyframes/timings untouched; name/caption/actions remain outside this effect.
- **M28:** separate product tilt layer, ≤2.5° supporting media / ≤1.5° flagship, .3s quickTo, fixed native link bounds. Reset on leave/cancel/focus/click/scroll/resize/window blur; touch/reduced disabled.
- **M26:** one 32–64px decorative SVG seam at the Work boundary, .8s full / .65s touch. Never intercepts input or covers reading text/product image. Initialized only offscreen; focus/direct/visible entry settles/skips; static fallback has no curtain.
- **M32:** native details keeps immediate open/closed semantics. Native intrinsic-size CSS transition animates content for 240ms in supported browsers, including closing/reversal. Keyboard focus/reduced mode and older browsers use immediate native behavior. Final transition refresh updates scroll geometry; no JS replacement disclosure state.

## Executed checks

Windows, installed headless Microsoft Edge through Playwright. Production preview at 127.0.0.1:3104; owner's development server at localhost:3000. Desktop/phone emulation is not physical hardware testing.

- `npm run build` — exit 0, including production compilation/TypeScript/static routes.
- `npm run lint` and `npm run type-check` — exit 0, final rerun after implementation fixes.
- `PLAYWRIGHT_EXTERNAL_SERVER=1 npm run test:e2e` against separately managed production server — **53 passed, one development-only skipped**; [raw report](integrated-results.json). Includes all eight new Batch 1 cases plus foundation/responsive, native navigation/keyboard, no JS, failed assets, automated accessibility, existing image startup/About and lifecycle regressions.
- Development-only StrictMode/GSAP-warning case at localhost:3000 — **one passed**, [raw report](strictmode-results.json). Together with the production run this exercises 54 distinct cases; earlier focused reruns overlap and are not added as extra coverage.
- `git diff --check` — exit 0. No commit/push/deploy performed. Separately managed production test server stopped; owner's development server retained.

### Findings during implementation

Initial targeted run: six passed, two failed; [raw report](initial-results.json). Reduced-mode cleanup left scale 1.06 because initial scale and travel had separate GSAP snapshots. Consolidated them into one owned tween; repeated live mode changes now restore no transform. The disclosure's first assertion sampled after Playwright's action completed, missing the short transition. A browser-frame probe showed native interpolation from 0 to ~148px; regression now captures requestAnimationFrame samples inside the click and asserts genuine intermediate height. [Two focused reruns passed](targeted-results.json) before the final integrated run. No unsupported claim that settled screenshots alone prove animation quality.

## Visual evidence and review

[Normal/half-speed player](review.html). `before/hero-{1440,390}.webm` records the original opening before edits on localhost:3000; matching-size `after/motion-{1440,390}.webm` starts with the opening, then exercises exit/Work entry, product movement/tilt, disclosure and About on the production preview. After clips include more actions and are longer; compare their opening portions rather than total duration. Videos are silent, no autoplay. JPEGs provide settled and transition samples at both widths.

Sampled desktop/phone opening frames and desktop product/Experience sequence were inspected with the video tool; Work/mobile and product stills inspected separately. Source diff confirms the original intro timings remain unchanged. This is not exhaustive frame-by-frame owner sign-off or an original pre-redesign historical-film comparison. Emulated phone disables pointer depth as intended, keeping finite entry/reveal and native layouts.

## Remaining

Owner pacing/appearance acceptance, physical-device smoothness and full Phase 7 performance gates remain open. Native CSS support varies; unsupported browsers receive functional instant disclosures. The effects are intentionally restrained within V5's ranges; this batch alone does not supply the main PrepStack cinematic scene or establish award/percentile quality. Next batch is M19/M34 case continuity. M29/M30/M21 and M22/M23/M35 retain their separate sequence/evidence/device requirements. No claim that all Phase 5 is complete.
