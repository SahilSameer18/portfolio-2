# Redesign task list

## Status rules

- **Not started:** Work has not begun.
- **Planning:** Execution plan is being prepared or reviewed; implementation has not begun.
- **In progress:** Actively being worked on; record the owner.
- **Blocked:** Record the missing requirement and what will unblock it.
- **Ready for review:** A concrete result exists and is awaiting review.
- **Verified:** Acceptance checks ran, results are recorded, and evidence is linked.
- **Deferred:** Record the reason and applicable decision. A launch-blocking requirement cannot be silently deferred.

For each started task record owner, changed files, checks/results, evidence links, and any approval needed. Use master-plan IDs (A, E, M, T, D, S) when they apply. Links to issues/PRs are optional until the user authorizes those external actions.

## Latest focused result

D028: restored eight existing skills categories with responsive lists; removed repeated capability paragraphs; existing file journey now compact and collapsed below. Lint/build and eight-category SSR/order/default-state checks passed. Browser visual checks remain outside this result.

## Current authorized action

Experience disclosure follow-up — **Implemented; actual-page checks passed (Codex)**. D040 applies Experience-specific 120ms open / 100ms close / 80ms icon timings; working Expertise unchanged. Both leave-rule and shared-file controls open/close correctly in actual localhost desktop/touch runs, with stable sampled scroll positions. [Results](evidence/phase-5/batch-2/final/experience-timing.json). CSS-only change; no full suite/build rerun.

Disclosure timing refinement — **Implemented; focused CSS browser checks passed (Codex)**. Experience/Expertise and nested flow now open in 180ms and close in 140ms with ease-out; +/− uses a 120ms vertical-stroke fade/shrink. Keyboard/reduced motion remains immediate. [Desktop/touch fixture results](evidence/phase-5/batch-2/final/disclosure-timing.json); D039. No full application/build rerun for this CSS-only refinement. Uncommitted work reviewed for a combined handoff; nothing committed.

Desktop/touch correction through Batch 2 — **Implemented; locally verified; latest visual review ready (Codex)**. Complete disclosure/menu family, compact step design, image-stage curtain, stronger entries, actual touch route/depth treatment, script/website-click/reverse fixes and versionable case routes. [33-check focused result](evidence/phase-5/batch-2/RESULTS.md), [recordings](evidence/phase-5/batch-2/review.html), D038. Build/types/lint/diff pass. Original hero/identity/evidence preserved, no packages or later batch. Next: Batch 3 real PrepStack workflows; physical-device/performance and owner latest-visual gates remain open.

Latest playback repair: Back scroll policy is applied before leaving the home history entry; cached hidden routes are excluded. Final-source build/types/lint and two passing affected Back/touch checks accompany the original 33-case result. See current results for the latest return clip and historical diagnostic attempts.

## Previous checkpoints (historical; current implementation above supersedes open corrective statuses)

Touch/motion defect audit — **Research complete; report ready; corrective implementation open (Codex)**. Owner asks for phone research/report before further edits. [Findings](research/MOBILE_MOTION_AUDIT.md) grounded in touch-enabled 390×844/320×568/844×390 observations and primary guidance. Normal touch was incorrectly treated as mostly static; file/nested/menu disclosures lack transitions and the example is over-tall. Preserve working About reveal and original hero. Batch 1 owner approval recorded, then perceived strength/mobile coverage reopened. Batch 2 is not complete: latest script/image-action/reverse corrections need updated acceptance; prior 18 checks apply to the earlier forward revision only. No later batch started.

Motion Batch 2 — **In progress (Codex)**. Owner approves Batch 1 and authorizes end-to-end M19/M34 case continuity. Keep Next links/router; enhance eligible visible-image pointer journeys with bounded native same-document transitions, immediate keyboard/reduced/unsupported fallback, owned cancellation, correct URL/history/focus. No package, experimental framework flag or later-batch work. Record concrete navigation results.

Motion Batch 1 — **Implemented; local checks passed; owner visual review open (Codex)**. M27 media parallax, M24 post-intro photo exit, M28 fixed-target product tilt, M26 one decorative Work curtain and M32 native smooth disclosures. Separate transform layers preserve the original opening/reveal ownership. Production 53 checks pass (one dev-only skipped); that development check passes separately. Build/lint/types pass. [Results](evidence/phase-5/batch-1/RESULTS.md), [desktop/phone recordings](evidence/phase-5/batch-1/review.html), D036. No packages, later batch, pin or 3D. Next: Batch 2 case continuity; owner/physical-device/performance acceptance remains open.

Award-level motion benchmark research — **Research complete; implementation queue documented (Codex)**. [Primary-source comparison and all-effect recommendations](research/MOTION_BENCHMARK_AND_UPGRADE_RECOMMENDATIONS.md), [reference notes](research/award-motion-reference-notes.md), D035. Inspected actual localhost at 1440×900 / 390×844 normal motion, six major chapters, current controller/reveals/components and V5; [saved observations](evidence/phase-5/motion-benchmark/current-observations.json). All 12 supplied rows / 13 IDs remain intended implementation work. Source/settled-layout research is not live reference-site performance validation or a new functional acceptance pass. No application/dependency change. Next: unblocked depth/disclosure/boundary batch, preserving original hero and approved identity; evidence-dependent flagship follows D031.

Hero/media correction and hybrid sidebar — **Implemented; local checks passed; owner visual review open (Codex)**. Head/startup text guard, readable product finishing wipe and original main About 0.95s wipe restored, with owner-requested blur added to that wipe. Rounded hybrid dock keeps Signature SS/active state and current responsive/native behavior. [Results and limitations](evidence/phase-5/reveal-corrections/RESULTS.md). [Missing-effects audit](evidence/phase-5/remaining-motion.md) identifies unfinished M27; P5-04/05 remain gated. Earlier image follow-up passes below did not establish visual acceptance and its blur-only About behavior is superseded.

Image startup / About reveal follow-up — **Verified locally (Codex)**. Hero prepaint pose/handoff, offscreen image preparation and decode-aware About blur-to-sharp implemented. Fourteen targeted/regression checks, production build, lint and types pass. [Results](evidence/phase-5/image-startup/RESULTS.md). Design/choreography retained; owner/device review and deferred flagship remain open.

GSAP empty-target warning follow-up — **Verified locally (Codex)**. Reproduced in the development regression; cleanup now clears root/line styles before SplitText reversion, and empty heading/group targets settle without tween creation. Warning-capture test, lint and TypeScript pass. [Evidence](evidence/phase-5/warning-regression.json). No design/timing/dependency change.

**Phase 5 core — Implemented, local checks passed; owner review pending (Codex).** [Results](evidence/phase-5/RESULTS.md), [M01–M35 outcomes](evidence/phase-5/motion-outcomes.md), D032. Integrated 36 checks plus final 10 targeted checks pass (overlap), with build/lint/types. Before/after hero films saved; localhost:3000 StrictMode issue reproduced/fixed and tab refreshed. P5-04/05 remain deferred to Phase 6 evidence. Next: owner visual/pacing/hero comparison review; no full Phase 5 or release closure.

**Phase 4 — Verified local functional acceptance (Codex).** Focused fixes and 29 browser checks complete; build/lint/types pass after owner dependency updates and approved unused-asset removal. [Task results](PHASE_4.md) · [Evidence](evidence/phase-4/RESULTS.md). Phase 5–8 and earlier missing film/reference gates are not closed by this result.

D029: owner accepted the current design at 8b7814d and authorized moving forward after the manual checklist. Continue remaining Phase 4 static implementation/verification; do not repeat completed design. Owner-reported acceptance is separate from formal missing exports/reference/hero-film and runtime evidence.


D024 authorizes actual application implementation now; prior review-only/Gate B start restriction is superseded. Owner: Codex. Functional static homepage/navigation/cases first, preserving original hero. Selected fonts are now locally installed under D027; reference PNGs and remaining design/motion/evidence checks stay open. No deployment/push/commit.

## Roadmap

| Phase | Outcome | Status |
|---|---|---|
| 1 | Baseline, verified findings, references, urgent-fix proposal | In progress |
| 2 | Working preparation complete; revised copy/evidence ready for review | Ready for review |
| 3 | Visual concepts, layouts, motion storyboards | Design accepted; evidence follow-up open |
| 4 | Stable responsive implementation | Verified local functional acceptance |
| 5 | Protected intro, cinematic motion, bounded flagship scene | Core ready for review; flagship deferred |
| 6 | Case studies and professional proof | Not started |
| 7 | Performance, accessibility, SEO, complete QA | Not started |
| 8 | Reviewed preview, approved release, maintenance | Not started |

Full requirements and acceptance gates: [master plan](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md). Phase 2 tasks and exit gate: [PHASE_2.md](PHASE_2.md). Planning can proceed while Phase 1 gates remain open; no incomplete test is reclassified as passed. Later phase tasks will be expanded when their inputs are ready.

Phase 3: [canonical design records](PHASE_3.md) and [handoff](design/handoff.md). Owner acceptance recorded in D029; boards/cards/boundaries retained. Phase 4 now adds actual current responsive exports and input tests. Missing Signature PNG comparison, original continuous film and later runtime/evidence gates stay open; no whole release-test completion inferred.

Phase 2 handoff: the owner confirmed availability for both backend and full-stack roles. The five content artifacts are prepared and internally checked; owner authorized proceeding with the proposed copy/map package. P2-00 through P2-08 are complete for content preparation. See [PHASE_2.md](PHASE_2.md) for results and [homepage copy](content/copy.md) to begin the review.

## Phase 1 execution

Owner for Phase 1 tasks: Codex (benchmark subtask: research agent). Owner for later unstarted work: unassigned. Read Phase 1 and Appendix A/C before execution. The IDs below organize work; they do not replace the original audit register.

| Task | Work in plain language | Done when | Status | Result / evidence |
|---|---|---|---|---|
| P1-01 | Save our exact starting point | Current branch/SHA, installed versions, environment, routes, assets, configuration, and deployment identity or its unavailable status are recorded | Verified | [Inventory](evidence/phase-1/inventory.json); source SHA 9f3ea0e; production deployment SHA unavailable and recorded |
| P1-02 | Open a reliable browser preview | Correct local or deployed version is identified; available capture tools and device limits are recorded | Verified | Local production browser access works; [baseline](evidence/phase-1/BASELINE.md) |
| P1-03 | Save the opening we want to protect | Desktop and mobile-layout recordings, normal/slow review, key frames, timings, and source references exist; emulation is labeled (A04) | Ready for review | Historical sampled references retained; current approved desktop/phone continuous before/after films and speed-control player now saved in [Phase 5 evidence](evidence/phase-5/review.html). Original comparison/owner review remain open; not Phase 1 closure. |
| P1-04 | Save the current page layouts | Every chapter and navigation state has settled screenshots at representative phone/tablet/desktop and short-height sizes; actual conditions recorded | Ready for review | 18 chapter captures at three widths, six home layouts, full scroll captures; [baseline](evidence/phase-1/BASELINE.md) |
| P1-05 | Record code-quality checks | Actual package scripts run; lint/type/build outputs, environment, failures, and workarounds are saved (A56) | Verified | [Lint](evidence/phase-1/lint.log), [types](evidence/phase-1/type-check.log), [build](evidence/phase-1/build.log): exit 0 |
| P1-06 | Check the main visitor actions | Anchors, Back/Forward, project/resume/contact links, copy success/failure, and current content checks have results; unrun paths are labeled (A22, A29, A66; E10-E11; T02-T07) | Ready for review | [Follow-up](evidence/phase-1/FOLLOWUP.md): denial, repeat timer, actual clipboard mismatch (inconclusive), 404 and resume/company checked; product auth remains later work |
| P1-07 | Check reading, keyboard, and small-screen access | Initial keyboard/focus, reduced-motion, no-JS, zoom, overflow, touch-target, and resource-failure checks are recorded with limits (A01, A06, A26-A38, A58, A67, A74) | Blocked | [Follow-up](evidence/phase-1/FOLLOWUP.md): 27-step Tab loop exposes three hidden focus targets; reduced-motion load, actual JS-disabled and effective 200% zoom sampled in corrective follow-up; full runtime/reflow/input coverage still incomplete |
| P1-08 | Turn the plan's audit into a usable worklist | A01-A76 each has current evidence classification, priority, owner/status, planned phase, acceptance reference, and evidence/PR fields; D01-D06 and S01-S08 are tracked separately | Verified | [Audit tracker](AUDIT.md): A01-A76 plus D01-D06 and S01-S08, states and evidence classifications |
| P1-09 | Choose useful design principles from references | Focused benchmark matrix and original moodboard explain what applies; copied assets/layouts are excluded | Ready for review | [Eight-source research](evidence/phase-1/benchmark-review.md), [original board](evidence/phase-1/moodboard.html); owner review pending |
| P1-10 | Prepare the urgent-fix proposal and phase review | Confirmed visitor blockers have concrete proposed scope and checks; missing owner facts listed; baseline, capture, tracker, and reference outputs reviewed | Ready for review | [Findings, proposed urgent patch, and open checks](evidence/phase-1/BASELINE.md); no application fixes or release action |

P1-01 and P1-05 can proceed independently of browser access. P1-03/P1-04/P1-06/P1-07 depend on the relevant browser/device capability. Source review for P1-08 can proceed while captures are pending, keeping risks distinct from reproduced failures. P1-10 follows the baseline findings and reference work.

## Phase 1 exit checklist

- [x] Baseline commit and environment recorded.
- [ ] Original desktop and mobile-layout hero reference captured and reviewable.
- [x] Page screenshots and core interaction results saved with test conditions.
- [x] Prior findings classified accurately; working behavior retained as regression checks.
- [x] Audit register mapped to phases with statuses and evidence locations.
- [x] Benchmark principles and original moodboard prepared.
- [x] Urgent patch scope and facts needing owner confirmation clearly recorded.
- [x] Remaining gaps explicitly documented; no missing required capture or test reported as passed.
- [ ] User receives an easy-worded phase review and the next concrete step.

## Task result format

Use this under a task when work begins; create a separate evidence report only when useful.

```text
Task ID:
Owner:
Status:
Source commit / environment:
Files changed:
Checks run and results:
Evidence links:
Blockers / approval needed:
Next action:
```

## Phase 1 result record

Source: 9f3ea0e, Windows/Node 24, local production build. Files: evidence/phase-1, AUDIT.md, three baseline helper scripts, and tracking updates. No application source or dependencies changed. See [baseline report](evidence/phase-1/BASELINE.md) for commands, conditions, results, limits and urgent-patch proposal. No issue/PR/commit/push/deploy action. Next: resolve continuous recording and remaining baseline test gaps; review urgent scope before fixes. Phase 1 remains In progress.

Follow-up: user chose the local resume as company source (Wazirz SM Pvt. Ltd., Full Stack Intern, October 2026-Present). Clipboard denial, repeated timer, full forward keyboard loop, immediate intro interruption and rendered 404 checks are saved in [FOLLOWUP.md](evidence/phase-1/FOLLOWUP.md). Original opening and app files are unchanged. Remaining Phase 1 inputs are continuous recordings, motion/zoom baseline checks on a suitable test surface, and urgent-patch review.

Current handoff: Phase 2 content preparation complete. Codex prepared map/copy/outlines/assets; the research agent prepared E01-E11 source review. Owner responded “just do” to content approval; no further preference gate is invented. Full technical verification, asset captures and all site implementation remain later work. No deployment. Full results remain in [PHASE_2.md](PHASE_2.md).

Corrective work (owner: Codex): documentation reconciliation and content corrections In progress; P1-03 remains Blocked; P1-07 checks resume where tools permit; P3-02 rendered studies retained as Ready for review, not accepted design; P3-03 In progress. See [comparison](design/concepts/comparison.md). No urgent application patch has been applied. P3-04 onward not started.


Corrective milestone paused by owner (“this much is enough”): records/README reconciled, working copy refined, current public project media captured/qualified, A+ slice and ten viewport exports saved. P3-03 remains In progress; draft refinement and export refresh are unfinished. A+ is the preferred direction (D020), not approval of complete frames or handoff. P3-04–P3-10 and Phase 4 remain Not started. The desktop JPEGs now include the last whitespace fix; the remaining eight exports still need a refresh. No application code, dependency, protected hero, commit or deployment changed. See STATUS and FOLLOWUP for explicit checks/blockers.


Cleanup task — Verified (Codex): removed 14 redundant/unreferenced image files (7.71 MiB), kept all unique records/evidence and ten canonical JPEG captures, updated desktop JPEGs/manifest/gallery notes, checked retained image dimensions and replacement assets. No production source/dependency or protected-hero change. All uncommitted work remains in README.md and improve/; no staging/commit performed.

P3-03 preview refresh — Ready for review: all eight remaining exports refreshed; two 320px frames recaptured after correcting narrow first-viewport action/dock overlap in review CSS. Ten JPEG sizes/hashes and source/asset links checked; no duplicate PNG retained. Owner visual approval still pending before P3-04. Source comparison confirms no production/hero changes. Earlier export-refresh blockers above are historical and now resolved; baseline/media/input gates remain open.
