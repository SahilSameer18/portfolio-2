# Audit register

Source: [master plan Appendix A](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register). Keep original requirements and acceptance wording there; this file owns current state. This is a local issue tracker; no remote issues or PRs have been created.

Owner: Codex for Phase 1 review and Phase 4 implementation. Later unstarted work remains unassigned. Issue/PR: not created for every row unless linked later. Acceptance: corresponding A-ID in the source register. Evidence is historical unless a row explicitly says it was inspected or tested in this session. An observed working subcheck does not complete a larger redesign requirement. Source risks are not reproduced user-facing failures.

## Evidence and resolution rules

**Baseline observation** records a visual/geometry result under stated conditions. **Source finding** records inspected code without asserting a runtime failure. **Reproduced issue** requires saved steps/results. **Proposed fix** has scope/tests but no code applied. **Implemented fix** requires a diff. **Tested resolution** additionally requires relevant passing checks at the changed revision. These labels must not be interchanged.

Historical corrective review at `22b42d8`: no application defect was marked resolved. A56 records a successful historical local baseline, not redesign/CI completion. A01/A06/A29/A55 have saved runtime evidence; A26 has confirmed inclusive-query overlap, without proof that every 900px layout is visually broken. P3 concept defects are documented in [comparison](design/concepts/comparison.md), not substituted for original A-ID acceptance criteria. All A01–A76, D01–D06 and S01–S08 remain below; the linked V4 register retains their acceptance criteria unchanged.

| ID | Priority | Primary phase | Implementation state | Current evidence classification and result | Reference |
|---|---|---|---|---|---|
| A01 | P0 | 5 | Implemented; local scope checked | Pre-JS hiding removed; initialized-client staging only, SSR/no-JS/resource-failure checks pass. Owner opening review remains. | [Core results](evidence/phase-5/RESULTS.md) |
| A02 | P0 | 5 | Implemented; local scope checked | Lenis no longer stops for intro; pending/active input settles opening. Keyboard/click checks pass; real trackpad/touch review remains. | [Core results](evidence/phase-5/RESULTS.md) |
| A03 | P1 | 5 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A04 | P0 | 1 | Reference review open | Current approved desktop/phone continuous before/after films saved; historical reference and owner normal/slow review remain open. | [Core results](evidence/phase-5/RESULTS.md) |
| A05 | P0 | 5 | Implemented; local scope checked | Pending resource race, timeout/rAF and timeline cleanup are owned; failed-resource and StrictMode checks pass. | [Core results](evidence/phase-5/RESULTS.md) |
| A06 | P0 | 5 | Implemented; local scope checked | Chapter body/actions stay visible; focus/anchor settles visual masks. Keyboard checks pass; manual screen-reader review remains. | [Core results](evidence/phase-5/RESULTS.md) |
| A07 | P1 | 5 | Implemented; local scope checked | Explicit Signature registry replaces legacy nested parent/heading reveals; grouped targets distinct. | [Core results](evidence/phase-5/RESULTS.md) |
| A08 | P1 | 5 | Implemented; local scope checked | Groups use bounded .06 stagger / .18 total spread rather than global index delay. | [Core results](evidence/phase-5/RESULTS.md) |
| A09 | P1 | 5 | Implemented; local scope checked | Blanket blur removed; masked heading lines .65s with descender padding and split reversion. | [Core results](evidence/phase-5/RESULTS.md) |
| A10 | P0 | 5 | Implemented; local scope checked | Owned contexts/observer/async cleanup implemented; StrictMode pending-reveal bug reproduced and fixed; deeper leak profiling remains. | [Core results](evidence/phase-5/RESULTS.md) |
| A11 | P0 | 5 | Implemented; local scope checked | Background-only morph removed; discrete opaque chapter/dock palettes and sampled button contrast. Full release color review remains. | [Core results](evidence/phase-5/RESULTS.md) |
| A12 | P1 | 5 | Implemented; local scope checked | Cursor quickTo tweens reused, killed on cleanup; live preference tests pass. | [Core results](evidence/phase-5/RESULTS.md) |
| A13 | P1 | 5 | Implemented; local scope checked | relatedTarget/closest delegation preserves nested interactive hover state; targeted test passes. | [Core results](evidence/phase-5/RESULTS.md) |
| A14 | P1 | 5 | Implemented; local scope checked | Magnet bounds cached on entry and invalidated for scroll/resize; trace-level profiling remains. | [Core results](evidence/phase-5/RESULTS.md) |
| A15 | P0 | 5 | Implemented; local scope checked | Only decorative inner arrows move; outer link bounds tested stable and global press scaling removed. | [Core results](evidence/phase-5/RESULTS.md) |
| A16 | P1 | 5 | Implemented; local scope checked | Lenis only in eligible full desktop; touch/reduced native without instance. Physical input tuning remains. | [Core results](evidence/phase-5/RESULTS.md) |
| A17 | P0 | 5 | Implemented; local scope checked | Live reduced/pointer/viewport mode listeners implemented; repeated preference and resize tests pass. | [Core results](evidence/phase-5/RESULTS.md) |
| A18 | P0 | 5 | Implemented; local scope checked | Global trigger killing removed; owned context/timer/tween/observer disposal. Route re-entry checked. | [Core results](evidence/phase-5/RESULTS.md) |
| A19 | P1 | 5 | Implemented; local scope checked | Global a/button press scaling removed; inner-arrow-only feedback preserves actual hit regions. | [Core results](evidence/phase-5/RESULTS.md) |
| A20 | P0 | 5 | Implemented; local scope checked | Shared JS mode policy and reduced CSS settle/remove effects; live reduced cleanup passes. | [Core results](evidence/phase-5/RESULTS.md) |
| A21 | P1 | 5 | Implemented; local scope checked | Existing native hover/focus retained; related control contrast hardened; targeted tests pass. | [Core results](evidence/phase-5/RESULTS.md) |
| A22 | P0 | 5 | Implemented; local scope checked | Native history/anchors retained; Phase 4 regressions pass with new motion. | [Core results](evidence/phase-5/RESULTS.md) |
| A23 | P1 | 5 | Implemented; local scope checked | Native geometry/resize progress independent of Lenis; actual bottom and route checks pass. | [Core results](evidence/phase-5/RESULTS.md) |
| A24 | P1 | 5 | Implemented; local scope checked | Phase 4 activeSection retained; one layout refresh coordinator added. Seven-section scans remain; profile before any further optimization. | [Core results](evidence/phase-5/RESULTS.md) |
| A25 | P1 | 5 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A26 | P0 | 4 | Tested locally | Non-overlapping 899/900 boundaries; width and dock samples pass. | [Current evidence](evidence/phase-4/RESULTS.md) |
| A27 | P0 | 4 | Tested locally | Fluid phone portrait height; approved 390 geometry preserved, 320 bounds pass. | [Current evidence](evidence/phase-4/RESULTS.md) |
| A28 | P0 | 4 | Tested locally | Surname offset derives from portrait height; sampled bounds pass. | [Current evidence](evidence/phase-4/RESULTS.md) |
| A29 | P0 | 4 | Tested locally | Persistent native hero/menu resume; PDF response and no-JS access pass. | [Current evidence](evidence/phase-4/RESULTS.md) |
| A30 | P0 | 4 | Tested locally | Compact dock has five actions plus native More; keyboard and touch-layout emulation pass. | [Current evidence](evidence/phase-4/RESULTS.md) |
| A31 | P0 | 4 | Implemented; device QA open | Safe-area env and content clearance implemented; emulated focus clearance passes. Physical iOS remains Phase 7. | [Current evidence](evidence/phase-4/RESULTS.md) |
| A32 | P1 | 4 | Tested locally | Dock fits 519/520 and 719/720 height boundaries; correct side/compact mode. | [Current evidence](evidence/phase-4/RESULTS.md) |
| A33 | P0 | 4 | Tested locally | Visible dock control boxes at least 44x44 across matrix; physical tap testing remains. | [Current evidence](evidence/phase-4/RESULTS.md) |
| A34 | P0 | 4 | Tested locally | Native scrollbars restored; no document overflow in matrix and enlarged-text reflow. Actual zoom remains. | [Current evidence](evidence/phase-4/RESULTS.md) |
| A35 | P1 | 4 | Tested locally | Content-based stacked layouts tested at 320, 390, 600 and 768; reading order preserved. | [Current evidence](evidence/phase-4/RESULTS.md) |
| A36 | P0 | 4 | Tested locally | Bounded closing type and wrapping pass narrow/enlarged-text reflow. | [Current evidence](evidence/phase-4/RESULTS.md) |
| A37 | P0 | 4 | Tested locally | Closing actions in normal layout, no absolute arrow collision in saved exports. | [Current evidence](evidence/phase-4/RESULTS.md) |
| A38 | P0 | 1 | Not started | Partially tested: Six viewport overrides and chapter captures; actual touch, iOS and Android untested. | [Evidence](evidence/phase-1/responsive-measurements.json) |
| A39 | P1 | 6 | Not started | Measured; review pending: Natural and rendered image widths recorded at six sizes; DPR quality needs review. | [Evidence](evidence/phase-1/responsive-measurements.json) |
| A40 | P1 | 4 | Verified | Owner approved removing two unused images; no code references found; post-removal build passes. | [Current evidence](evidence/phase-4/RESULTS.md) |
| A41 | P0 | 2 | Implemented; proof limits retained | Two permitted Experience stories implemented; employer confirmed D022. No confidential or expanded claims. | [Current evidence](evidence/phase-4/RESULTS.md) |
| A42 | P1 | 2 | Tested locally | Six alternating chapters, seven anchors; Education shares About canvas. | [Current evidence](evidence/phase-4/RESULTS.md) |
| A43 | P0 | 2 | Not started | Owner availability confirmed: Open to both roles; chosen resume facts in draft; PDF policy/contact currency review remains. | [Evidence](content/content-map.md) |
| A44 | P1 | 6 | Not started | Flagship content brief ready: PrepStack proposed as flagship; media/scene implementation remains later work. | [Evidence](content/assets.md) |
| A45 | P1 | 6 | Not started | Outlines ready, routes absent: Three case outlines prepared, not published or implemented pages. | [Evidence](content/case-study-outlines.md) |
| A46 | P0 | 2 | Not started | Evidence preparation ready: E01-E11 ledger complete; numerical claims omitted; no benchmark/project tests reproduced. | [Evidence](content/evidence.md) |
| A47 | P1 | 6 | Not started | Capability draft ready: Evidence-linked groups drafted; no proficiency percentages or new personal rank inferred. | [Evidence](content/copy.md) |
| A48 | P2 | 2 | Not started | Editorial proposal: Degree-first homepage, school detail remains in resume; working content authorized; app implementation pending. | [Evidence](content/content-map.md) |
| A49 | P1 | 2 | Not started | Copy draft ready: Plain, specific draft replaces repeated generic lines in proposal only; app text unchanged. | [Evidence](content/copy.md) |
| A50 | P1 | 3 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A51 | P1 | 3 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A52 | P1 | 3 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A53 | P1 | 4 | Verified | Existing focused SelectedWork/ProjectMedia reused; exhaustive typed project/case IDs; type/build pass. | [Current evidence](evidence/phase-4/RESULTS.md) |
| A54 | P1 | 4 | Implemented | Navigation labels centralized; shared site year replaces fixed hero year and footer duplication; visual tokens retained. | [Current evidence](evidence/phase-4/RESULTS.md) |
| A55 | P0 | 4 | Implemented; local scope checked | Existing truth/cleanup retained; 2s feedback timeout. Repeat/reset, denial and native mailto tests pass. | [Core results](evidence/phase-5/RESULTS.md) |
| A56 | P0 | 7 | Verified | Verified local baseline: Lint, TypeScript and production build exited 0; CI is separate. | [Evidence](evidence/phase-1/build.log) |
| A57 | P0 | 7 | Phase 4 coverage added | Committed Playwright/axe fixtures; 29 local checks pass. Later motion/cross-browser suite remains open. | [Current evidence](evidence/phase-4/RESULTS.md) |
| A58 | P0 | 7 | Partial local verification | No axe violations in tagged scans; keyboard traversal passes. Manual screen reader/physical devices remain. | [Current evidence](evidence/phase-4/RESULTS.md) |
| A59 | P0 | 7 | Not started | Untested: No Lighthouse, performance traces, or field CWV results collected. | [Evidence](evidence/phase-1/BASELINE.md) |
| A60 | P0 | 7 | Not started | Confirmed absent: No CI workflow in starting commit. | [Evidence](evidence/phase-1/inventory.json) |
| A61 | P1 | 7 | Not started | Source reviewed: Sitemap date remains 2026-10-03; update policy pending. | [Evidence](../src/app/sitemap.ts) |
| A62 | P1 | 7 | Not started | Confirmed source dependency: OG generator fetches Google font; current build passed online. | [Evidence](../src/app/opengraph-image.tsx) |
| A63 | P1 | 6 | Not started | Case content planned: Three case routes/content outlines exist; metadata implementation remains later. | [Evidence](content/case-study-outlines.md) |
| A64 | P0 | 7 | Not started | Owner decision needed: PDF header checked; indexing policy needs owner choice, not an automatic privacy fix. | [Evidence](evidence/phase-1/endpoint-results.json) |
| A65 | P1 | 7 | Not started | Headers recorded: Response headers saved; absence is not an exploit finding. | [Evidence](evidence/phase-1/endpoint-results.json) |
| A66 | P0 | 1 | Not started | Partially tested: HTTP results and native anchors tested; project auth workflows not tested. | [Evidence](evidence/phase-1/endpoint-results.json) |
| A67 | P0 | 4 | Tested locally; release scope open | No-JS text/native links/disclosures and blocked media/font fallbacks pass. Forced error-boundary retry/offline remain untested. | [Current evidence](evidence/phase-4/RESULTS.md) |
| A68 | P1 | 5 | Implemented; local scope checked | Signature chapter/control/file-stage motion implemented; owner pacing and full performance review remain. | [Core results](evidence/phase-5/RESULTS.md) |
| A69 | P1 | 5 | Implemented; local scope checked | Closing line mask and subtle 1.015→1 frame implemented; contact immediately usable; owner visual review remains. | [Core results](evidence/phase-5/RESULTS.md) |
| A70 | P0 | 2 | Not started | Resume scope retained: No private employer records/source/screens accessed; working public-safe content authorized; no private employer access. | [Evidence](content/copy.md) |
| A71 | P1 | 7 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A72 | P1 | 1 | Not started | Partially complete: Existing redesign branch verified; preview protection/rollback remain later release work. | [Evidence](evidence/phase-1/inventory.json) |
| A73 | P2 | 8 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A74 | P0 | 4 | Tested locally | More menu Escape, selection, outside pointer, focus return, skip link and dock focus clearance pass. | [Current evidence](evidence/phase-4/RESULTS.md) |
| A75 | P1 | 5 | Implemented; local scope checked | Full/touch/reduced/live-change modes checked locally; physical devices and complete motion matrix remain open. | [Core results](evidence/phase-5/RESULTS.md) |
| A76 | P1 | 6 | Not started | Claim ledger prepared: Sources, review dates, limits and next checks recorded; full verification/maintenance remains. | [Evidence](content/evidence.md) |

## New implementation tasks, separate from original audit findings

Phase 4 owner: Codex. D01: runtime stack audited; optional 3D compatibility/chunk integration deliberately remains gated to the Phase 5 pilot, with no 3D package installed. D02/S02: authentic normal-flow poster and accessible 2D example implemented and locally checked; no pin or renderer. Other task states remain with their respective phase records. Evidence/PR: pending. Acceptance is in the master plan Appendix C and referenced motion/QA specifications. These are feature tasks, not newly discovered defects.

| ID | Phase | Scope |
|---|---|---|
| D01 | 4 | Dependency compatibility and isolated 3D chunk |
| D02 | 3/4 | Static poster and product art direction |
| D03 | 5 | Scene gate, rendering and cleanup |
| D04 | 6 | Authentic product proof and meaningful diagram |
| D05 | 7 | Device, fallback and performance gates |
| D06 | 8 | Owner review, feature flag and rollback |
| S01 | 3 | Motion identity/storyboard and design sign-off |
| S02 | 4 | Poster/2D scene, sticky and control structure |
| S03 | 5 | Bounded pin and scroll coordination |
| S04 | 5 | Reveals, masks, parallax and hero comparison |
| S05 | 5 | Micro-feedback, SVG flow, conditional continuity/shader |
| S06 | 6 | Real feature shots and evidence |
| S07 | 7 | T31-T40, devices and motion-off |
| S08 | 8 | Preview sign-off, feature flag and rollback |

E01-E11 proof checks remain unverified; use the master plan evidence queue in Phase 2/6. M01-M35 implementation/motion cards and T01-T40 complete release QA remain later work. Phase 1 partial tests are linked above and do not count as passing entire release scenarios.


## Signature delivery checkpoint

See [quality record](design/quality-review.md) and [handoff](design/handoff.md). Actual page/case/state work and 35 motion cards exist; lint/type/build and 12 functional/static checks pass. This does not close any original audit item without its acceptance test. Current design approval is D029, fonts are installed, and Phase 4 exports/input checks are saved in evidence/phase-4. Original continuous hero film, missing reference-image comparison, full motion/device/performance coverage and project evidence remain open. Existing A/D/S identifiers and historical findings are retained.
