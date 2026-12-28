# Image startup and About reveal follow-up

Owner requested fixing first-load hero/project flashes and the blank About-photo reveal. Branch `redesign`, existing Phase 5 core; no package, asset, public-content, deployment or flagship change. Original protected recordings remain intact in the parent evidence folder.

## Cause and fix

- Hero previously painted in its finished layout, then client initialization hid/reset it. A small self-contained inline bootstrap now prepares the **visible original opening portrait pose before first paint**. It uses root CSS variables, without mutating hydrated image attributes or hiding the whole page. The GSAP timeline takes over that pose; it no longer displays/hides/restarts a settled image. Existing portrait/name timing/easing and geometry formulas are retained, with the measurement shared through the prepared state.
- The prepared state respects hash entry, reduced motion and user input. If application JavaScript fails or arrives after the 3s deadline, it settles to static content and never restarts late. No-JS defaults remain visible; native controls remain usable. StrictMode pending cleanup preserves the prepared frame. Pointer intent on interactive controls settles the opening before moving helper text can interfere with click hit testing.
- Project wipes are staged **only while their actual image is offscreen**. Images already visible on hydration stay visible. Animation waits for decoded pixels, targets the image rather than its whole figure, and preserves captions/link wrappers. Cancel, failure, focus and mode cleanup restore the visible static state.
- About now explicitly uses the owner-requested **blur-to-sharp** treatment, not a full-cover wipe. Its existing loading placeholder remains; the photo clears from 6px blur after decode. No opacity/clip hiding, no blank-mask phase, unchanged real photo/crop/caption. This is a single intentional image effect, not blanket heading/body blur.

## Verification

- Production build, including TypeScript: exit 0. Lint and explicit [type check](type-check.log): see recorded logs; [lint](lint.log).
- Initial [six focused image checks](focused-results.json) passed. Final [14 focused/regression checks](regression-results.json) passed in 54.9s, with overlapping coverage: desktop/phone first-paint frame samples, blocked application JS fallback, opening control interaction, offscreen project preparation, delayed About image decoding, direct About entry, no JS, normal hero settling, development StrictMode/console warning, live modes, headings/reflow, native progress/routes and failed resources. The full unrelated suite was not repeated.
- First-paint samples show the actual prepared/running opening pose, never a visible finished-frame rewind; no zero-opacity hero frame. Observed phases include running for both viewport sizes. After settlement, samples never return to prepared/running. The normal-hero regression was updated to wait for the new explicit settled handoff state rather than treating the pre-animation absence of an intro class as completion.
- Inspected [phone settled hero](settled-390.jpg), [desktop settled hero](settled-1440.jpg) and [sharp About photo](about-sharp.jpg). Original design and final portrait framing retained. These are browser emulations/screenshots, not physical-device or every-network certification.

Implementation: `heroBootstrap.ts`, `intro.ts`, `reveals.ts`, narrow Hero/About markup and hero CSS updates. Static bootstrap code contains no external input; no extra dependency or external request. The original hero portrait/name timeline remains in GSAP. No new loader, default global hidden class, 3D, pin or synthetic project imagery.

Remaining limits: broader physical-device/network/visual review remains open; P5-04/05 still evidence-deferred. Reload localhost:3000 before reviewing startup, because hot refresh is not a fresh first paint. No full Phase 5 or release approval implied.

Final handoff: inspected saved About and settled hero screenshots; diff check passed. Production build, lint and explicit type-check exit 0. Test server on 3104 stopped; user development preview on 3000 left running. No broader suite/device certification claimed.
