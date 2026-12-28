# Signature Edition visual handoff

**State:** Current design accepted by owner (D029); Phase 4 local functional acceptance verified with 29 browser checks and build/lint/types. [Current application exports/results](../evidence/phase-4/RESULTS.md). Missing original reference PNG comparison and continuous hero film remain open, along with later motion/device/evidence/release gates. [V3](../PORTFOLIO_3_0_PHASE_3_SIGNATURE_EDITION_SPECIFICATION_V3.md) controls creative detail subject to recorded owner refinements; [V5](../PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md) is the master. Earlier concepts remain history. No new creative direction, production package, commit, push or deployment.

## Open the work

Actual app: `npm run build`, then `npm run start -- --port 3130 --hostname 127.0.0.1`.

- [Six-chapter homepage](http://localhost:3130/)
- [PrepStack](http://localhost:3130/work/prepstack), [InForge](http://localhost:3130/work/inforge), [VaultDrive](http://localhost:3130/work/vaultdrive)
- Generate design documentation: `node improve/design/build-deliverables.mjs`.
- Start artifact server: `node improve/design/concepts/serve.mjs`.
- [Design index](http://127.0.0.1:3120/layouts/index.html), [system](http://127.0.0.1:3120/layouts/system.html), [states](http://127.0.0.1:3120/layouts/states-v3.html), [35 motion cards](http://127.0.0.1:3120/layouts/storyboards.html), [PrepStack shots](http://127.0.0.1:3120/layouts/flagship.html).

These board files document required Phase 3 states and motion; the homepage/cases themselves are implemented in the application, following D024. No review iframe was copied into production. The old standalone A+ homepage/cases remain historical prototypes, not the latest output.

## Exact implementation/design sources

| Concern | Source / evidence |
|---|---|
| Six sections and seven anchors | `src/app/page.tsx`; Education nested in About; actual HTTP structure checked |
| Tokens, responsive type, surfaces, grid, layers, controls | [System specification](system.md); `src/app/signature.css`; generated snapshot hash in [manifest](deliverables-manifest.json) |
| Original hero | Hero typography updated under D027; `src/hooks/motion/intro.ts` and original portrait unchanged against HEAD; film still open |
| Navigation | `src/components/Navigation.tsx`, `src/hooks/motion/activeSection.ts`; all anchors, native compact More, section-aware theme/current, independent Education, focus guard |
| Product imagery | Public PrepStack 1434×896 and InForge/VaultDrive 1920×1200 WebPs; intrinsic proportions, full-image link, source-qualified captions. Public landing imagery is not authenticated proof |
| About photograph | Existing 1086×1322 personal photograph; natural aspect ratio, distinct from hero. No generated likeness |
| Case copy and boundaries | `src/data/caseStudies.ts`; real `/work/[slug]` SSR routes, next/back/source, static workflow text and evidence limits |
| Contact / diagram / disclosures | Existing stack, narrow client islands; native disclosures/text alternative, copy status/timer handling, visible email and links |
| 35 motion cards | [Readable specification](motion-storyboard.md), [JSON](motion-cards.json), [three-frame board](layouts/storyboards.html). Start/mid original-hero footage remains missing; cards explicitly say so |
| Five shots / six progress boundaries | [Storyboard](layouts/flagship.html), [data](flagship-shots.json); authentic poster at every boundary, no generated workflow screen |
| Resource targets and failure modes | Each motion card plus flagship board; one optional pin/Canvas, eligible desktop only, static poster equivalent, cleanup/T25–T40 |
| Verification | [Design-quality record](quality-review.md), [13 functional/static checks](verification.json), [opaque contrast](contrast.json) |
| Exports | [Capture manifest](layouts/captures/manifest.json); initial export only, final responsive set incomplete |

## Responsive and state contract

Desktop 1440×900 and phone 390×844 are the main review targets; 320×568, 768×1024, 1366×768, navigation boundaries 900/1199/1200 and 719/720 heights require actual captures. Side dock only with ≥900 width, ≥520 height and fine hover; compact five actions otherwise. Phone uses title/benefit/actions before media, native stacked workflow and no compulsory pin/3D. About/Education remain one light chapter. Exact reference-board heights are not CSS requirements.

All links and reading content exist in SSR. Native routes/disclosures/text equivalents are the baseline; actual disabled-JavaScript testing is still open. Immediate focus and stable click bounds are specified; see quality record for tests actually run. Copy outcomes, media/scene loading and failure, route error/retry and 404 have dedicated state definitions; speculative accounts/forms are excluded.

## Current owner approval

Owner accepted the current design at commit 8b7814d after the manual checklist and authorized continuing remaining Phase 4 work (D029). This supersedes approval-pending wording below. Missing formal viewport/export/reference/film and project proof remain open; no independent checklist or release pass is inferred.

## Earlier review and approval notes

- Selected foundation: D022. Signature V3 direction/execution: D023. Actual application authorization: D024. V5 master: D025. Font/hero/laptop SS navigation updates: D027.
- **Complete design approval: pending.** No final visual sign-off inferred from “build it,” successful build, source preservation or the existence of these artifacts.
- Blocked inputs: both Signature PNG references. Selected font files and licenses are now installed, including the explicitly requested hero font change (D027); new glyph metrics/CLS and full visual review remain open. Preloaded font bytes are 114,468; total font files 133,108, not a measured wire-budget pass.
- Other open evidence: valid complete desktop/phone/case/state exports; full runtime/input/zoom/motion matrix; continuous protected hero comparison; project proof/permission limits.
- Existing application edits remain uncommitted. No optional 3D or new cinematic sequence has been installed, integrated or called verified. No further phase expansion or release is implied by this handoff.

## Expertise update (D028)

Current Skills.tsx renders all eight categories directly from the unchanged portfolio data. The native collapsed FileJourney follows, with its existing interactive nodes and static text equivalent. Two-column desktop / one-column phone skills; no repeated capability paragraphs. Lint/build and generated SSR category/order/default-state checks pass. No new dependency or claim; browser checks not rerun.

## Phase 5 core follow-through

[Core implementation/results](../evidence/phase-5/RESULTS.md) and [motion outcomes](../evidence/phase-5/motion-outcomes.md) now record connected Signature hooks, safe lifecycle and before/after hero films. Local checks pass; owner visual/pacing approval and later device/performance gates stay open. P5-04/05 remain separately evidence-deferred under D031; this does not replace design history or grant publication approval.
