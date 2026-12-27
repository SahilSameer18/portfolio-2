# Signature Edition current brief

[Signature Edition V3](../PORTFOLIO_3_0_PHASE_3_SIGNATURE_EDITION_SPECIFICATION_V3.md) controls remaining Phase 3 (D023). Preserve the approved A+ foundation and refine existing review-only drafts. Use Bodoni Moda, Newsreader and Courier Prime outside the isolated original hero. V4, all evidence gates and historical reference artifacts remain intact. Desktop/mobile Signature PNGs have not yet been supplied; no comparison is claimed. No new creative research or direction.

## Historical A/B/C and A+ preparation (superseded scope, preserved evidence)

# Concept-study brief

**Scope:** P3-01/P3-02 and the P3-03 selection gate, authorized by the owner asking to start Phase 3 and show three concept pictures. No chosen direction, complete layout system or production implementation is implied.

## Question

Which original wider editorial direction best presents Sahil's actual work while preserving the portrait/name identity?

Build three structurally different review-only studies with the same approved content, real PrepStack screenshot, selected resume experience, and original hero end-state. Compare Home, Work and Experience at 1440x900, 390x844 and 1366x768: 27 frames. Phone frames show the initial viewport of a normally scrolling layout; full sections remain available in the preview.

## Inputs

- [Master plan](../PORTFOLIO_3_0_ENGINEERING_ATELIER_MASTER_PLAN.md), Phase 3/specifications 3.1–3.2 and chapter briefs.
- [Working copy](../content/copy.md), [content map](../content/content-map.md), [evidence ledger](../content/evidence.md), [case outlines](../content/case-study-outlines.md) and [asset brief](../content/assets.md).
- Original hero SSR markup and generated CSS/font files from the existing local build. [Reference manifest](concepts/reference/manifest.json) records source revision, hero hash and font files.
- Actual assets served read-only from public/assets. No generated person, fake product UI, external stock assets, new font downloads or new npm dependency.

## Common constraints

- Home preserves the original final name/photo layout and original portrait source in every concept. The exported static hero contains no intro JavaScript, new timing or WebGL. Static reference does not verify motion or satisfy the original-video comparison gate.
- The frozen Home shows the existing source text/navigation as a protected reference; new working copy/navigation is represented in Work/Experience and remains subject to later selected-design integration. No live site content was changed.
- Work and Experience use the same facts across concepts. No performance/test counts, fake four-row experience set or unsupported InForge guarantees.
- Work is dark; Experience is light. Brand palette and original project font families remain shared. Differences are composition, hierarchy, framing and density, rather than just recoloring cards.
- A/B/C are review artifacts outside src/app, as the user's master plan requires. This takes precedence over the prototype skill's generic advice to mount variants in the production route or commit a throwaway branch. No commit/push action is performed.
- Existing Barlow Condensed, Italiana and DM Sans files are copied from the local build for reference rendering. Font license/subsetting and final self-hosted production packaging remain P3-04/handoff work; no new distribution rights are asserted by this reference copy.

## Concepts

**A — Engineering Atelier:** a large inset product field beside serif explanatory copy, with condensed display headings and a copper timeline. This extends the existing editorial identity.

**B — Systems in Motion:** a persistent project index, flat screenshot field and measured grid, with a column-based experience composition. Technical-feeling hierarchy uses real product/experience text, not fabricated architecture or a terminal.

**C — Cinematic Dossier:** a large cover-like product field, narrow narrative rail and spacious serif hierarchy. Experience includes the existing About portrait in a supporting role; the new supporting crop/treatment is a review proposal, not a change to the original hero.

## Running and reviewing

From repository root:

```text
node improve/design/concepts/serve.mjs
```

Open http://127.0.0.1:3120/?variant=A&section=work. Switch A/B/C with the review bar or left/right keys; choose Home/Work/Experience from its select. Text inputs/selects keep their own arrow-key behavior. Capture mode (`&capture=1`) hides only the review controls. No form mutations/persistence are connected. Resume/demo links are real destinations; Read case study is a noninteractive visual label until the future route exists.

The existing generated reference snapshot is committed only if the owner explicitly chooses to commit the artifacts. `build.mjs` can regenerate that snapshot from the current .next build; doing so changes the reference and must be intentional. `serve.mjs` exposes only this artifact directory and public/assets on loopback.

## Current gate

Render/review the concepts and record actual viewport dimensions, fonts, image state and overflow; fix unintended defects before presenting. Provide comparison pictures in chat and a reasoned rubric. Owner selects a concept before P3-04 through P3-10. P1 original recording/motion/zoom and later production testing remain open.


## Corrective A+ slice

Current scope is one original Work/Experience refinement using the owner's four supplied references as inspiration. A+ preference is confirmed (D020); complete rendered design approval is pending. [Slice](concepts/refined/index.html), [review gallery](concepts/refined/review.html), [comparison](concepts/comparison.md). Current public captures replace the old product references; unsuccessful planner preview and missing authenticated workflows remain labeled. No extra portrait in Experience, no large empty timeline, no thick product mat, earlier phone actions and literal spaces around hidden line breaks. Exact source/media/capture limits are in the existing registers. Original frozen hero and app are untouched. Owner paused further design work; all ten JPEGs now include the final whitespace changes; refreshed 320px frames also include the narrow action-placement correction. No P3-04 onward or Phase 4 work.
