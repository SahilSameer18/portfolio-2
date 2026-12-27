# Phase 1 baseline and review

Date: 27 December 2026. Owner: Codex. Source commit: `9f3ea0ecf5a59e031362d368dc91de82ac79aedc`, branch `redesign`. Application source matches the original audit commit `2974cbe`; intervening commits add the plan and working documents. Application files and the protected opening were not changed during this baseline work.

Follow-up: see [remaining-check results and owner handoff](FOLLOWUP.md) for clipboard/keyboard/intro findings and the **corrective reconciliation** covering actual Edge reduced-motion emulation, JavaScript disabled, effective 200% zoom and remaining limitations. The tables below preserve historical first-pass results; their untested labels are not the latest consolidated state. No application fixes have been applied.

**Status: baseline artifacts and initial checks prepared; Phase 1 is not fully verified.** Continuous opening video, remaining accessibility/device checks, content confirmation, and urgent-patch review are still outstanding. Read the limitations before using these artifacts as release evidence.

## What was actually checked

| Check | Result | Evidence |
|---|---|---|
| Starting version, configuration, installed packages, routes, assets | Recorded 34 source files, 10 public assets, 14 direct package versions and SHA-256 manifests | [inventory.json](inventory.json) |
| ESLint | Exit 0 for original application; rerun after adding baseline tools, see log | [lint.log](lint.log) |
| TypeScript | Exit 0 | [type-check.log](type-check.log) |
| Production build | Exit 0; all listed routes statically generated | [build.log](build.log) |
| Browser access | Working in the in-app browser; local production server at 127.0.0.1:3100 | Chapter captures below |
| Production identity | Public page loaded, response headers recorded; deployment SHA/ID unavailable | [endpoint-results.json](endpoint-results.json) |
| Home layouts | Six viewport captures: 320x568, 390x844, 768x1024, 900x720, 1366x600, 1440x900 | [responsive-measurements.json](responsive-measurements.json) |
| Chapter navigation | 18 native link checks: all six sections at 1440x900, 768x1024, 390x844 matched the expected hash and active marker | [section-navigation.json](section-navigation.json) |
| Browser history | Back contact→education and Forward education→contact matched active marker | [interaction-results.json](interaction-results.json) |
| Back to top | Returned to #home and scroll position 0 | [interaction-results.json](interaction-results.json) |
| Direct #work entry | Correct section/active marker; opening class absent | [direct-work-mobile.jpg](direct-work-mobile.jpg) |
| Clipboard | UI reported “Email address copied.” Actual clipboard content, denial and repeated-click timing not verified | [copy-feedback-mobile.jpg](copy-feedback-mobile.jpg) |
| Keyboard entry | After fresh reload, first Tab focused the visible skip link; Enter moved focus to main | [keyboard-results.json](keyboard-results.json) |
| Width boundaries | Requested 18 widths from 320 to 2560; measured 16 exact requested widths. 601 and 901 were rounded to 602 and 902 by the backend | [boundary-measurements.json](boundary-measurements.json) |
| Full scroll journey | Traversed desktop and phone-sized page to reveal content, saved complete-page captures. At phone bottom, active marker was contact and progress scale was 1 | [desktop](full-page-desktop.jpg), [phone size](full-page-mobile.jpg) |
| Initial console review | No error/warning entries returned on the normal page in the inspected session; not a whole-session error guarantee | Browser observation, no saved console trace |
| HTTP reachability | 25 HEAD checks: expected local 404; LinkedIn rejected HEAD with 405 (inconclusive); other checked endpoints returned 200 | [endpoint-results.json](endpoint-results.json) |
| SSR content | Name, role, projects, email, and resume path present in raw HTML | [endpoint-results.json](endpoint-results.json) |
| Script-blocked fixture | A local CSP blocks scripts: hero text visible, no intro class, native contact anchor works; copy button remains present without script behavior | [failure-results.json](failure-results.json), [capture](scripts-blocked-mobile.jpg) |
| Image-failure fixture | Images returned 503, hero image naturalWidth=0; name and work link remained in DOM; image alt retained | [failure-results.json](failure-results.json), [capture](images-blocked-mobile.jpg) |
| Benchmark preparation | Eight primary/creator sources read; original static material/hierarchy board produced | [benchmark-review.md](benchmark-review.md), [moodboard.html](moodboard.html) |
| Audit coverage | A01-A76 mapped to phases, evidence classification and current implementation state; D01-D06 and S01-S08 separate | [AUDIT.md](../../AUDIT.md) |

Browser environment: in-app browser on the Windows host, fine pointer, full-motion preference in observed measurements. Phone/tablet captures change width/height only. They do not emulate touch, DPR, iOS browser chrome, safe areas, network speed, or hardware. Exact browser version was not captured. Measurements at 900px confirm both existing desktop and tablet media queries match; this is a source/layout risk, not proof of a visual failure by itself.

## Original opening reference

- [Desktop samples](hero-desktop/frames.json): 32 sequential JPEG samples over about 14 seconds after reload, at 1440x900.
- [Phone-sized samples](hero-mobile/frames.json): 20 samples over about 3 seconds after reload, at 390x844.
- [Playback viewer](hero-reference.html): normal sample timing, quarter speed, layout selector, and manual frame slider. Desktop and phone manifests loaded in the browser; desktop playback advanced. Quarter-speed selection was exercised; a complete slow replay has not been reviewed.
- The source SHA and file manifest identify the exact implementation. Main references: `src/hooks/motion/intro.ts`, `src/components/Hero.tsx`, `src/app/layout.tsx`, `src/app/globals.css`, `src/hooks/usePortfolioMotion.ts`.
- Source timeline: portrait HOLD=.2s, DUR=.95s; text settle starts at 1.055s; character reveal and staged blocks then overlap. These are source timings, not measured visual timing.

**Capture limitation:** these are sparse browser screenshot sequences, not continuous video. Desktop frame 0 is blank, subsequent samples include portrait/name states and final composition. They cannot establish every entrance keyframe or smoothness. Preserve these samples, obtain a suitable continuous desktop/mobile reference and complete normal/slow review before modifying the opening. P1-03 remains open.

## Findings supported by this baseline

1. **Hero resume access is missing at phone/tablet widths (A29).** The only hero PDF anchor has no layout at 320/390/768/900px. Other resume links exist lower down, so the PDF is not missing from the whole site.
2. **The opening can begin blank (A01).** Desktop frame 0 records the paper background before the portrait/name settle. Keep the creative opening while addressing progressive visibility later.
3. **900px matches competing layout ranges (A26).** Both media queries match there. Boundary measurements and source identify the risk; no general overflow pass is claimed because overflow-x is hidden.
4. **Source risks remain in motion cleanup, preference changes, magnetic targets and timers.** See individual audit entries. They have not all been reproduced as runtime failures.
5. **Original navigation behavior is worth preserving.** Hash navigation, active markers, a sampled Back/Forward path, and skip-to-main passed the checks listed above.
6. **The PDF is public and lacks X-Robots-Tag in the sampled production response (A64).** Its index policy is an owner decision; omitting it from sitemap does not block indexing. No PDF contents or personal phone number were copied into this report.
7. **Script-blocked core reading/navigation works in the fixture, but copy remains an inert control.** This is not the same as an actual browser JavaScript-disabled audit.
8. **Project landing endpoints respond; their functionality is unverified.** A 200 response does not prove sign-in, AI, uploads, queues, or database behavior.

## Proposed urgent patch — review before implementation

This is a concrete scope proposal, not completed work or release approval.

| Candidate | Files likely affected | Intended behavior | Required checks |
|---|---|---|---|
| Permanent small-screen hero resume action | Hero.tsx | Resume available beside primary actions on phone/tablet without changing desktop opening composition | 320/390/600/768/900 widths, focus/label/target, PDF response, visual comparison |
| Clipboard timer and failure feedback | CopyEmailButton.tsx | Repeated copy resets the feedback timer; unmount cleans up; failure message remains truthful | Success/denial, rapid repeats, unmount, keyboard and mailto fallback |
| Nonblank, nonblocking opening implementation | layout.tsx, intro.ts, globals.css and controller as needed | Preserve approved portrait/name choreography while keeping essential identity/actions usable and input responsive | Continuous original capture and owner comparison first; slow resources, interruption, direct hashes, reduced motion, StrictMode |
| Role, availability, and experience summary | portfolioData.ts/site.ts and future Experience data | Accurate current professional information | Owner-provided title, dates, resume version, permission and scope; publish no assumptions |

Prefer the resume/clipboard fixes as a focused patch after scope review; opening changes stay gated by reference capture. No deployment, merge, push or commit has been performed.

## Checks still open

- Continuous desktop/mobile original recording and full normal/slow-motion review; owner comparison approval.
- Full keyboard traversal, focus while reveals are hidden, all intro interruption methods, history on every entry path, hover/cursor/magnet rapid transitions, and repeated clipboard clicks/denial.
- Actual JS-disabled browser setting (CSP fixture is partial evidence), reduced motion at load/runtime, coarse/hybrid pointer, 200% zoom and 400% reflow, physical iOS/Android, Safari/Firefox/Edge, screen reader and axe.
- Exact 601/901px behavior (backend rounds); all screen-height/orientation/DPR combinations and content expansion.
- Resource timing, slow CPU/network, Lighthouse/CWV/field data, mid-transition contrast, GPU traces and security/dependency review.
- Project signed-in workflows and metrics reproduction, employer permissions/current role/dates/availability, latest resume contents and PDF metadata.
- Private preview protection, deployment SHA mapping, CI, rollback drill and release approvals. These are not satisfied by a local server.

These gaps mean “everything passed” and “Phase 1 complete” would be inaccurate. Browser coverage and proof requirements remain explicit in the task list and audit register.

## Reproduce the baseline tools

From the repository root:

```text
node improve/record-baseline.mjs
npm run build
npm run start -- --hostname 127.0.0.1 --port 3100
node improve/check-baseline-endpoints.mjs
node improve/baseline-failure-preview.mjs
python -m http.server 3101 --bind 127.0.0.1 --directory improve/evidence/phase-1
```

Tools use existing Node/Python; no dependencies were added. The inventory/endpoint scripts overwrite their current snapshot: preserve dated copies before rerunning against a later source version. Fixtures bind only to loopback, do not modify application responses on port 3100, and must not be deployed. Script-blocked preview is on 3102; image-failure preview is on 3103. Open the frame viewer or moodboard through 3101. End local servers when finished.
