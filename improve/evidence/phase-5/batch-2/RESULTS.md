# Completion through Batch 2 — desktop and normal touch

Base `417bd40`, branch `redesign`. Owner approved Batch 1, then requested stronger/perceptible desktop and mobile refinement, all identified audit corrections and end-to-end Batch 2. Scope remains M24/M26/M27/M28/M32 plus M19/M34 and related disclosure/navigation/reveal fixes. No Batch 3, pin, 3D, new package, experimental Next flag, commit, push or deployment.

## Current delivered behavior

- **Case continuity:** normal desktop and touch can carry the real visible product image into all three existing case routes, with a 400ms desktop / 360ms phone native same-document transition. The existing Next Link/router owns navigation. Keyboard, reduced motion, unavailable/throwing API, failed readiness and offscreen-source paths have safe ordinary navigation alternatives.
- **Reverse:** Selected Work returns to the actual product reading point; owned browser Back history captures a reverse transition before replaying that exact state to Next. It does not create a replacement history index or change the destination URL. Names, observers, promises and timers clean up on completion, replacement or input cancellation. If an outgoing image is offscreen, a root transition can supply continuity without fabricating an image pose. Forward/history/modified/new-tab behavior remain usable.
- **Readiness:** image target readiness is observed after navigation starts. A bounded 700ms production escape (1600ms development to accommodate compilation) releases slow/unready snapshots while navigation continues. Case links prefetch on pointer entry/focus. No animation adds an intentional wait before requesting navigation.
- **Hero warning:** Hero no longer renders an inline script. The persistent root head script observes a hidden markup-ready marker and performs the original first-pose setup; the existing bounded static/reduced/no-JS fallback remains. The initial portrait/name timeline is unchanged. Returning through client navigation no longer introduces a React script element.
- **Image action:** product pictures open their real website in a new tab; enlargement remains a separate accurately labeled caption link. The external services themselves were not tested and no Render/backend fix is claimed.
- **Disclosure family:** Experience, outer file example and complete-flow details all use native immediate state plus 280ms bidirectional intrinsic-height transitions where supported. Keyboard/reduced/unsupported cases retain direct usable behavior. Plus/minus indication is now a rotating two-bar icon. The absolute mobile More panel receives its own reversible 200ms opacity/position transition.
- **File design:** removed the repeated inner title, replaced misleading stage plus/minus symbols with selection/check/step numbers, and changed phone stages to a compact three-column selector with full accessible labels. Selected text has a finite 320ms entry, immediate for keyboard/reduced motion. Eight skill categories, source limits and complete-flow text remain.
- **Perceptibility:** phone headings now receive actual masked-line choreography (.55s), groups travel 16px over .5s; desktop groups travel 20px. Supporting-product desktop depth increases within a 24px cap; touch has a smaller 8px cap and its own overscan. Hover tilt remains fine-pointer-only, with touch press feedback instead. Original hero entry is protected; exit remains separate (desktop −20px/1.015, touch −10px/1.008 maximum).
- **Work staging:** moved the tiny chapter-top seam to one product-stage curtain. It starts when the actual flagship image reaches view, with a copper edge clearing over .9s desktop / .75s touch. At least the left 40% of the authentic base remains uncovered initially; the base image is never fully hidden or made to wait for decode. Removed the competing flagship image wipe so one layer owns this entry. Direct/already-visible/focused/failed states remain safe.
- **Version control:** a narrow `.gitignore` exception exposes `src/app/work/` only. Its existing case page and error boundary had been excluded by the broad `work/` rule; they must be included with the source handoff. Other workspace exclusions remain.

## Executed verification — focused, not the full application suite

Production build on installed Next 16.5.3 / React 19.3.0: `npm run build` exit 0, including TypeScript and static case routes. `npm run lint` exit 0. `git diff --check` exit 0. No additional packages installed.

One final targeted run against separately managed `127.0.0.1:3104`, installed headless Microsoft Edge:

```
PLAYWRIGHT_EXTERNAL_SERVER=1 npx playwright test tests/e2e/motion-batch-1.spec.ts tests/e2e/motion-batch-2.spec.ts tests/e2e/motion-corrections.spec.ts tests/e2e/image-startup.spec.ts --project=chromium
```

**33 passed in one run**; [raw results](final/focused-results.json). Coverage: protected desktop/phone startup and missing application JS; About wipe/blur; stage base visibility; bounded/reversible depth and stable tilt targets; reduced/live modes; native disclosure semantics and intermediate open/close states; all three shared images without document reload; touch forward/reverse; browser Back/Forward and reading-point restoration; no client script warning on return; keyboard/modified/new-tab/no-JS behavior; API failure, slow navigation and cancellation; compact file example, nested details, mobile menu and website/enlargement destinations. No repeat full foundation/axe/device/performance suite or fictional browser matrix is included.

The old 18-pass navigation report and `case-journeys-1440.webm` are earlier forward-only checkpoint evidence, **not** the final reverse/mobile result. `initial-results.json` records the original hash-Back failure; `history-results.json` records that focused repair. One interim command targeted a stopped test server and failed connection; it was a test setup failure, not an application finding. Those intermediate outcomes are not added to final case counts.

### Playback follow-up — browser Back

Playback after the 33-case pass exposed an outgoing-case scroll flash that final-state assertions missed. The homepage history entry now receives manual scroll restoration **before leaving it**, while owned reading-point restoration returns to the project. Rendered-element checks exclude hidden cached route trees. Setting the policy only in `popstate` or only on the case entry was insufficient; `back-scroll-corrected-390.webm` remains a diagnostic attempt, not passing proof. [Latest return recording](final/return-final-390.webm) and [frame trace](final/return-final-trace.json) show the corrected touch return. Only the two affected Back/touch checks were repeated after this final repair: **2 passed**, [raw follow-up](final/back-scroll-results.json), overlapping the original 33 rather than additional unique coverage. Production build/TypeScript and lint passed again for the final source.

## Visible proof

The complete desktop/phone walkthroughs below predate this Back flash repair. Use the separate latest return clip above for that path; earlier failed diagnostic recordings are preserved as history.

[Normal/half-speed player](review.html), [recording observations](final/recording-observations.json), final screenshots/video under `final/`. Both 1440×900 desktop and genuinely touch-enabled 390×844 contexts recorded actual native transition readiness for `/work/inforge` and `/`, with no remaining shared names, no console errors, and no horizontal overflow in those recorded journeys. Open example height: ~561px desktop / ~671px phone; prior phone audit measured ~884px. This is observed geometry, not a universal viewport-height guarantee.

Normal/half-speed owner review remains useful. Native CSS support varies, with functional instant disclosure fallback on older browsers. Phone capture is touch emulation, not physical Android/iOS or Safari smoothness certification. GPU/CWV/battery/physical-device and full release gates remain open. Source changes/recordings demonstrate the intended choreography but cannot certify global top-0.1% quality.

## Handoff

Implementation through Batch 2 and this corrective pass is complete and locally verified; owner visual acceptance of the latest result remains separate. Batch 1's earlier approval remains recorded. Next is Batch 3 M29/M30 with genuine E01–E03-qualified PrepStack workflow material, following D031/V5; no fabricated success screenshots. The temporary production server was stopped; the owner's localhost:3000 preview remains available.

## Subsequent owner timing refinement — D039

Experience/Expertise and nested flow now use 180ms opening / 140ms closing with ease-out and a 120ms +/− vertical-stroke fade/shrink. Earlier 280ms/rotation descriptions and recordings are historical. [Focused desktop/touch checks](final/disclosure-timing.json) use the actual stylesheet in isolated native-details fixtures, including rapid reversal, keyboard/reduced immediate state. No full Next build/application-suite rerun for this CSS-only change.

D040 follow-up: owner confirms Expertise feels fixed. Short Experience leave/shared-file controls now use 120ms open / 100ms close / 80ms icon overrides. [Actual Next-page desktop/touch observations](final/experience-timing.json) cover both controls, including closed content/icon state and stable sampled scroll. Expertise unchanged; no full-suite/build rerun for this CSS-only follow-up.
