# Audit register

Source: [master plan Appendix A](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register). Keep original requirements and acceptance wording there; this file owns current state. This is a local issue tracker; no remote issues or PRs have been created.

Owner: Codex for Phase 1 review. Implementation owner remains unassigned until a task starts. Issue/PR: not created for every row unless linked later. Acceptance: corresponding A-ID in the source register. Evidence is historical unless a row explicitly says it was inspected or tested in this session. An observed working subcheck does not complete a larger redesign requirement. Source risks are not reproduced user-facing failures.

## Evidence and resolution rules

**Baseline observation** records a visual/geometry result under stated conditions. **Source finding** records inspected code without asserting a runtime failure. **Reproduced issue** requires saved steps/results. **Proposed fix** has scope/tests but no code applied. **Implemented fix** requires a diff. **Tested resolution** additionally requires relevant passing checks at the changed revision. These labels must not be interchanged.

Corrective review at `22b42d8`: no application defect is marked resolved. A56 records a successful historical local baseline, not redesign/CI completion. A01/A06/A29/A55 have saved runtime evidence; A26 has confirmed inclusive-query overlap, without proof that every 900px layout is visually broken. P3 concept defects are documented in [comparison](design/concepts/comparison.md), not substituted for original A-ID acceptance criteria. All A01–A76, D01–D06 and S01–S08 remain below; the linked V4 register retains their acceptance criteria unchanged.

| ID | Priority | Primary phase | Implementation state | Current evidence classification and result | Reference |
|---|---|---|---|---|---|
| A01 | P0 | 5 | Not started | Observed failure: Blank first desktop opening sample; later samples show finished composition. | [Evidence](evidence/phase-1/hero-desktop/frame-000.jpg) |
| A02 | P0 | 5 | Not started | Source risk plus partial runtime: Wheel/Work ended opening; immediate Escape left intro active at observation. | [Evidence](evidence/phase-1/intro-interruption.json) |
| A03 | P1 | 5 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A04 | P0 | 1 | Not started | Reference captured; review pending: Timestamped desktop/phone-sized JPEG sequences exist. Sampled captures are not continuous video. | [Evidence](evidence/phase-1/hero-desktop/frames.json) |
| A05 | P0 | 5 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A06 | P0 | 5 | Not started | Observed failure: Full forward Tab cycle reached three links with zero-opacity ancestors. | [Evidence](evidence/phase-1/keyboard-traversal.json) |
| A07 | P1 | 5 | Not started | Source risk: About parent and heading both animate. | [Evidence](../src/hooks/motion/reveals.ts) |
| A08 | P1 | 5 | Not started | Source risk: Rise delays use global index times .09 by default. | [Evidence](../src/hooks/motion/reveals.ts) |
| A09 | P1 | 5 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A10 | P0 | 5 | Not started | Source risk: Scoped contexts are absent around observer-created tweens. | [Evidence](../src/hooks/usePortfolioMotion.ts) |
| A11 | P0 | 5 | Not started | Source risk: Background-only interpolation; foreground is fixed light text. Runtime contrast sampling pending. | [Evidence](../src/hooks/motion/darkMorph.ts) |
| A12 | P1 | 5 | Not started | Source risk: Cursor creates gsap.to on each pointer move. | [Evidence](../src/hooks/motion/cursor.ts) |
| A13 | P1 | 5 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A14 | P1 | 5 | Not started | Source risk: Magnetic handler measures geometry on each move. | [Evidence](../src/hooks/motion/magnetic.ts) |
| A15 | P0 | 5 | Not started | Source risk: GSAP x/y applies to the actual anchor. | [Evidence](../src/hooks/motion/magnetic.ts) |
| A16 | P1 | 5 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A17 | P0 | 5 | Not started | Source risk: Pointer/initial motion flags captured once; only section matchMedia reverts dynamically. | [Evidence](../src/hooks/usePortfolioMotion.ts) |
| A18 | P0 | 5 | Not started | Source risk: Cleanup kills every ScrollTrigger globally. | [Evidence](../src/hooks/usePortfolioMotion.ts) |
| A19 | P1 | 5 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A20 | P0 | 5 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A21 | P1 | 5 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A22 | P0 | 5 | Not started | Observed working, partial: 18 section navigations at three widths and Back/Forward passed; planned Experience anchor absent. | [Evidence](evidence/phase-1/section-navigation.json) |
| A23 | P1 | 5 | Not started | Source reviewed: Progress uses Lenis; resize/end runtime checks pending. | [Evidence](../src/hooks/motion/progress.ts) |
| A24 | P1 | 5 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A25 | P1 | 5 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A26 | P0 | 4 | Not started | Source risk: Both desktop min-width and tablet max-width include 900px; runtime measurements saved. | [Evidence](../src/app/globals.css) |
| A27 | P0 | 4 | Not started | Source risk: Phone portrait is fixed at 460px; screenshots captured. | [Evidence](../src/components/Hero.tsx) |
| A28 | P0 | 4 | Not started | Source risk: Phone surname top is fixed at 370px. | [Evidence](../src/components/Hero.tsx) |
| A29 | P0 | 4 | Not started | Observed failure: Hero resume has no layout at 320,390,768,900px; links elsewhere remain. | [Evidence](evidence/phase-1/responsive-measurements.json) |
| A30 | P0 | 4 | Not started | Observed existing layout: Six dock actions retained; target rectangles saved; touch usability not proven. | [Evidence](evidence/phase-1/responsive-measurements.json) |
| A31 | P0 | 4 | Not started | Source risk: No safe-area environment padding in existing dock. Physical iOS untested. | [Evidence](../src/components/Navigation.tsx) |
| A32 | P1 | 4 | Not started | Observed working, partial: Dock fits at 1366x600; wider height/zoom matrix pending. | [Evidence](evidence/phase-1/responsive-measurements.json) |
| A33 | P0 | 4 | Not started | Observed geometry: Dock element bounds recorded; pseudo-element touch extensions require separate evaluation. | [Evidence](evidence/phase-1/responsive-measurements.json) |
| A34 | P0 | 4 | Not started | Source risk: Overflow is globally hidden and scrollbars removed; sampled document width alone cannot disprove clipping. | [Evidence](../src/app/globals.css) |
| A35 | P1 | 4 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A36 | P0 | 4 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A37 | P0 | 4 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A38 | P0 | 1 | Not started | Partially tested: Six viewport overrides and chapter captures; actual touch, iOS and Android untested. | [Evidence](evidence/phase-1/responsive-measurements.json) |
| A39 | P1 | 6 | Not started | Measured; review pending: Natural and rendered image widths recorded at six sizes; DPR quality needs review. | [Evidence](evidence/phase-1/responsive-measurements.json) |
| A40 | P1 | 4 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A41 | P0 | 2 | Not started | Content draft ready: Resume-based experience wording prepared; section is not implemented. | [Evidence](content/copy.md) |
| A42 | P1 | 2 | Not started | Structure draft ready: Six chapters/seven anchors mapped; About/Education share light canvas in proposal. | [Evidence](content/content-map.md) |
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
| A53 | P1 | 4 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A54 | P1 | 4 | Not started | Source risk: Year, colors and labels repeated in JSX/config. | [Evidence](../src/components/Hero.tsx) |
| A55 | P0 | 4 | Not started | Observed failure: Denial message correct; repeat copy resets early. Tool clipboard mismatch remains inconclusive. | [Evidence](evidence/phase-1/followup-interactions.json) |
| A56 | P0 | 7 | Verified | Verified local baseline: Lint, TypeScript and production build exited 0; CI is separate. | [Evidence](evidence/phase-1/build.log) |
| A57 | P0 | 7 | Not started | Confirmed absent: No committed interaction regression suite; baseline artifacts now exist. | [Evidence](../package.json) |
| A58 | P0 | 7 | Not started | Partially tested: 27 forward Tab samples; three hidden targets. Corrective Edge checks sampled reduced-motion load, actual JS-disabled reading and 200% zoom; runtime preference, full reflow and SR remain open. No resolution. | [Evidence](evidence/phase-1/FOLLOWUP.md) |
| A59 | P0 | 7 | Not started | Untested: No Lighthouse, performance traces, or field CWV results collected. | [Evidence](evidence/phase-1/BASELINE.md) |
| A60 | P0 | 7 | Not started | Confirmed absent: No CI workflow in starting commit. | [Evidence](evidence/phase-1/inventory.json) |
| A61 | P1 | 7 | Not started | Source reviewed: Sitemap date remains 2026-10-03; update policy pending. | [Evidence](../src/app/sitemap.ts) |
| A62 | P1 | 7 | Not started | Confirmed source dependency: OG generator fetches Google font; current build passed online. | [Evidence](../src/app/opengraph-image.tsx) |
| A63 | P1 | 6 | Not started | Case content planned: Three case routes/content outlines exist; metadata implementation remains later. | [Evidence](content/case-study-outlines.md) |
| A64 | P0 | 7 | Not started | Owner decision needed: PDF header checked; indexing policy needs owner choice, not an automatic privacy fix. | [Evidence](evidence/phase-1/endpoint-results.json) |
| A65 | P1 | 7 | Not started | Headers recorded: Response headers saved; absence is not an exploit finding. | [Evidence](evidence/phase-1/endpoint-results.json) |
| A66 | P0 | 1 | Not started | Partially tested: HTTP results and native anchors tested; project auth workflows not tested. | [Evidence](evidence/phase-1/endpoint-results.json) |
| A67 | P0 | 4 | Not started | Partially tested: Actual Edge JavaScript-disabled load retained name/role/Work/résumé/project headings; copy inert. Earlier CSP/image-failure fixtures retained; complete fallback coverage unverified. | [Evidence](evidence/phase-1/FOLLOWUP.md) |
| A68 | P1 | 5 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A69 | P1 | 5 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A70 | P0 | 2 | Not started | Resume scope retained: No private employer records/source/screens accessed; working public-safe content authorized; no private employer access. | [Evidence](content/copy.md) |
| A71 | P1 | 7 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A72 | P1 | 1 | Not started | Partially complete: Existing redesign branch verified; preview protection/rollback remain later release work. | [Evidence](evidence/phase-1/inventory.json) |
| A73 | P2 | 8 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A74 | P0 | 4 | Not started | Partially tested: Skip link focus confirmed; redesigned More menu not yet implemented. | [Evidence](evidence/phase-1/keyboard-results.json) |
| A75 | P1 | 5 | Not started | Carried forward; unverified: Recheck original finding before implementation. | [Evidence](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md#11-traceable-audit-to-fix-register) |
| A76 | P1 | 6 | Not started | Claim ledger prepared: Sources, review dates, limits and next checks recorded; full verification/maintenance remains. | [Evidence](content/evidence.md) |

## New implementation tasks, separate from original audit findings

Owner: unassigned. Status: Not started for all tasks below. Evidence/PR: pending. Acceptance is in the master plan Appendix C and referenced motion/QA specifications. These are feature tasks, not newly discovered defects.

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

See [quality record](design/quality-review.md) and [handoff](design/handoff.md). Actual page/case/state work and 35 motion cards exist; lint/type/build and 12 functional/static checks pass. This does not close any original audit item without its acceptance test. Original hero film, full reflow/input/motion coverage, project evidence, exact fonts/reference comparison and owner approval remain open. Existing A/D/S identifiers and historical findings are retained.
