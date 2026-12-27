# Signature Edition visual system

Authority: [V3 §2](../PORTFOLIO_3_0_PHASE_3_SIGNATURE_EDITION_SPECIFICATION_V3.md) and [V5 §10.A](../PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md). This specifies the selected direction, not another concept. [Rendered light/dark guide](layouts/system.html), [states](layouts/states-v3.html), [measured color pairs](contrast.json).

## Source and reproducibility

The actual application's canonical styles are [signature.css](../../src/app/signature.css). `node improve/design/build-deliverables.mjs` snapshots that exact CSS for the boards, computes contrast, and generates all 35 motion cards and flagship boundaries. [Manifest](deliverables-manifest.json) records its SHA-256. The earlier `system.css` and `layouts/homepage.html` belong to the historical A+ prototype; do not use them as current Signature implementation tokens. Current homepage/cases run in the real Next application, without the review iframe.

## Type and font availability

| Role | Selected face | Weight / target | Current local rendering |
|---|---|---|---|
| Original hero | Existing Barlow Condensed / original supporting faces | Exact existing metrics and source | Original Next font setup preserved |
| Display | Bodoni Moda | 500, real italic for emphasis, optical sizing auto | Georgia / Times fallback; selected file unavailable |
| Reading / controls | Newsreader | 400–450 reading, 500–600 controls | Georgia / Times fallback; selected file unavailable |
| Metadata | Courier Prime | 400 | Courier New fallback; selected file unavailable |

The official font download was declined. No download was retried through another channel, no font package was added, and no exact-font sample or font budget pass is claimed. Family source/version/axes/WOFF2 bytes and license files remain **blocked until actual licensed files are supplied or a new download is authorized**. Expected upstream references, not locally verified asset licenses: [Bodoni Moda](https://github.com/google/fonts/tree/main/ofl/bodonimoda), [Newsreader](https://github.com/productiontype/Newsreader), [Courier Prime](https://github.com/quoteunquoteapps/CourierPrime). Retain copyright/OFL notices alongside any eventual files; hash and record the exact fetched revision. The explicit maintenance downloader is not called by build or application runtime.

| Scale | Desktop | Phone | Leading |
|---|---|---|---|
| Closing | Up to 150px | Fluid 46–65px | 1.1 |
| PrepStack | Up to 122px | Fluid 52–70px | 1.1 |
| Chapter display | Up to 108px | Fluid 38–51px | 1.1 |
| Supporting project | Up to 79px | Fluid 45–58px | 1.15 |
| Secondary / tertiary | 28–40px | 22–28px where appropriate | 1.2–1.3 |
| Body | 19–21px | 18–19px | 1.6 |
| Controls | 18px | 18px, compact dock 13px | 1.3–1.4 |
| Metadata / captions | 13 / 14px | 13 / 14px | 1.5 |

Measures cap at 65ch (technical notes up to 72ch). Normal letter spacing for reading, display approximately −.025em. Art-directed breaks yield to natural wrapping. No text is baked into a production bitmap. Original hero typography and animation source are untouched; full visual equivalence still needs filmed comparison. Fallback fonts require another wrap/CLS/readability pass when replaced.

## Color and hierarchy

| Role | Paper theme | Noir theme |
|---|---|---|
| Surface | #EEEAE1 | #151612 |
| Foreground | #23231F | #EEEAE1 |
| Secondary | #625D54 | #C2BDB1 |
| Accent / focus | #99402F | #D8AD94 |
| Panel | #E3DED3 | #24241F |
| Decorative separator | #B8B0A3 | #66645B |

Opaque sRGB results: ink/ivory **13.14**, ivory/noir **15.14**, copper/ivory **5.59**, rose/noir **8.94**, secondary light **5.44**, secondary dark **9.70**, rose/panel **7.66**. All seven measured text pairs exceed 4.5:1. V3's approximate rose/panel 7.51 is corrected to the calculation from its actual hex values, **7.66**. Light decorative separator is **1.79** and must never be the sole necessary control boundary; dark separator **3.06**. Controls and selected nodes use accent outlines, text and underlines.

Warm stage light (#554237 / #302923 / #191A17), floor and #95715B seam stay around the product object, never over important screenshot text. Real pages currently switch palettes discretely; no untested interpolation is presented as contrast-safe. Photo overlays, disabled states, actual focus and future transition samples still require browser review.

## Grid, rhythm, media and layers

- Alignment: 12/8/4 design columns. Main content cap 1440px; desktop fluid inset 48–76px, additional side-dock clearance where eligible; tablet 32px, phone 20px. Content-specific 7/5 and 5/7 compositions reflow rather than compress.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px; chapter rhythm 112/80/64px. Intro/stage spacing 32–80px; supporting exhibits separated 80–128px. No mandatory chapter viewport height or board-height imitation.
- Non-overlapping layout ranges: phone <600, tablet 600–899, compact 900–1199, desktop ≥1200. Width alone never establishes device/pointer eligibility. Dock also becomes compact below 720px height, coarse pointer or no hover.
- PrepStack: full spread after title/benefit/actions; authentic 1434×896 public poster; screen approximately 82% desktop / 89% phone. Supporting projects use distinct 5/7 and 7/5 spreads, with text/actions before media on phone. Caption and full-image access stay separate.
- Portrait: original hero unchanged; secondary About photograph 1086×1322, natural proportion. No generated likeness or unapproved hero crop. Education remains on the same light canvas.
- Layers: normal content/image 0–1, relative stage media 1, dock 50, skip 100. Existing hero intro-lift 60 and original cursor 80 retained; test their interaction rather than claim it resolved from source.
- Loading media reserves intrinsic dimensions; actual product image error has a readable fallback and surrounding links remain available. No authenticated UI is reconstructed.

## Component behavior contract

| Component | States and semantics |
|---|---|
| Actions | 48px project target, stationary outer bounds, near-square corners, immediate 2px focus / 5px offset; hover accent, native activation |
| Editorial link | Persistent underline, arrow, native route/history; new-tab accessible label |
| Dock / More | All seven anchors desktop; five compact actions; native details menu, Escape returns to summary, outside dismissal, selection transfers focus; current underline + text |
| Experience | Exactly two résumé-supported stories, native disclosures, distinct labels, plus/minus, content in normal flow |
| Expertise | Three real lifecycle buttons with aria-pressed, visible selection and explanation; full ordered text alternative |
| Copy | Idle/busy/success/denied; no pretend success; visible email/mailto; repeat resets timer, cleanup on unmount, focus stays on enabled button |
| Media / scene | Reserved geometry, authentic poster, image failure fallback; optional 3D not required for content, context loss returns to poster |
| 404 / route error | Actual branded return links; actual route boundary provides retry; no theatrical recovery delay |

Motion targets, ownership, interruption and touch/reduced/static alternatives are individually specified in [all 35 cards](motion-storyboard.md). Future implementation must use existing CSS/GSAP/ScrollTrigger/Lenis and scoped cleanup; no new motion or 3D packages were installed here.

## Remaining acceptance limits

Exact selected-font rendering, both Signature PNG comparisons and continuous hero film are unavailable. Browser captures, keyboard/input checks and physical-device/cross-browser/performance coverage are tracked in [design quality](quality-review.md); the existence of this guide does not pass them or approve the complete design.
