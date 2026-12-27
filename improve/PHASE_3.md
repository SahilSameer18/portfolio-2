# Phase 3 — Creative direction and complete visual design

**Status:** A+ foundation approved at `8ebe222` (D022); review corrections In progress, then P3-04–P3-10 in order. Complete visual handoff not approved.
**Purpose in plain words:** Decide exactly how the portfolio looks, behaves on different screens, and tells its story through motion before building the new site.
**Authority:** [Master plan Phase 3 and visual specifications](PORTFOLIO_3_0_ENGINEERING_ATELIER_MASTER_PLAN.md#phase-3--creative-direction-and-complete-visual-design), chapter briefs, responsive specification, motion 7.5–7.13, and [working content package](content/copy.md).

## Scope, inputs and protected elements

- The owner has authorized Phase 3 execution and specifically requested three concepts and pictures in chat. Current work covers the brief, concept studies and comparison/selection gate; production implementation remains later work.
- Use the completed content map, homepage copy, case outlines, evidence ledger and asset brief. Design around actual text and verified project material; unsupported claims stay out of design frames.
- Keep six chapters in light/dark order: Home, Work, Experience, Expertise, About/Education, Contact. Preserve seven anchors and the three planned case routes.
- Preserve original SAHIL/SAMEER typography, portrait source, opening composition and recognizable choreography in every concept. No new hero loader, replacement portrait, WebGL hero, typography sequence or silent retiming.
- The three concepts explore the wider editorial system, Work/Experience presentation, spacing and reading hierarchy. The master plan's C concept mentions larger portrait treatment; that does not authorize changing the protected opening/crop. Explore it outside the protected sequence or obtain specific creative approval.
- Keep the ivory/charcoal/copper identity. Existing fonts/palette are starting references, not permission to assume every size/color pairing passes contrast or every future font file is licensed/available locally.
- Company/title/dates follow the selected resume and current content decision, not the master plan's superseded Mobiyantra employer assumption.
- Review current baseline evidence and exact source before execution. Existing timed JPEG samples are partial references, not continuous original video. Static layouts can be explored with the protected settled composition; hero motion comparison/sign-off remains capture-gated. Do not mark P1-03/P1-07 passed to advance this plan.

## Work order and completion checks

Owner: Codex unless explicitly assigned otherwise. Current state: foundation selected; review corrections active; visual-system work follows them. P3-00 covers planning only. Full implementation remains Phase 4; advanced motion/3D integration is Phase 5; production QA is Phase 7.

| Task | What we will do | Concrete result and completion check | Status |
|---|---|---|---|
| P3-00 | Prepare this plan | Sequence, outputs, source requirements, review gates and limits documented; local links/diff checked | Verified |
| P3-01 | Assemble the design brief | Approved working content, source/asset inventory, reference frames, known baseline issues, viewport targets and pending gates indexed; no missing material treated as ready | Verified |
| P3-02 | Create three original concept studies | A/B/C each show Home, Work and Experience at desktop, phone and short desktop sizes; same protected opening; real text/media or explicitly labeled missing assets | Ready for review |
| P3-03 | Compare concepts and obtain a direction | Owner approved A+ foundation at 8ebe222; twelve corrections tracked below, not final visual-design approval | Verified |
| P3-04 | Define the visual system | Typography, grid, spacing, palette/contrast, borders, icons, images, layering and component states specified with actual values and examples; font source/license/availability recorded | Not started |
| P3-05 | Design the full homepage | All six chapters at desktop/phone, tablet reflow and 320px/short-height examples; content hierarchy, anchors and obvious resume/contact actions preserved | Not started |
| P3-06 | Design deep pages and interaction states | Three project-case designs using one coherent template; navigation/menu, disclosures, copy states, diagram alternatives, 404/error and applicable empty/loading/failure states shown | Not started |
| P3-07 | Storyboard motion and input behavior | M01-M35 each accounted for as protected/build/conditional/rejected; reference frames, triggers, start/end, timing, interruption, touch/reduced/failure and cleanup intent recorded | Not started |
| P3-08 | Design the flagship product scene and fallback | PrepStack five-shot storyboard uses verified states; 3D/DOM/poster relationship, one bounded desktop pin, normal-flow phone version and provisional budgets documented; no hero Canvas | Not started |
| P3-09 | Review the design against real constraints | Review readable content, focus/targets, safe area/height, contrast, image detail, reflow, no-motion/failure states and budget feasibility; capture results without claiming production QA | Not started |
| P3-10 | Export the complete handoff and obtain sign-off | Reproducible previews/exports, dimensions, type/tokens, asset crops, responsive rules and motion cards linked; owner approves complete desktop/mobile direction or records specific revisions | Not started |

Dependency order: inputs → three concepts → owner selection → visual system → complete homepage/deep pages → storyboards and flagship detail → constraint review → complete handoff approval. Motion ideas can inform concepts, but advanced scene implementation waits for later phases. Do not polish three entire sites or treat a textual description as a rendered concept.

## Three-concept comparison

| Concept | What changes in the wider design | What to watch |
|---|---|---|
| A — Engineering Atelier | Warm editorial rhythm, restrained copper details, dark product exhibition and precise technical captions | Avoid decorative luxury language or generic floating cards; engineering evidence remains clear |
| B — Systems in Motion | More structured alignment, charcoal/ivory emphasis and disciplined technical annotation; copper remains a restrained identity cue | Avoid a cold dashboard, unreadable diagrams or decorative fake architecture |
| C — Cinematic Dossier | More generous space, portrait-led supporting compositions and scene-like editorial pacing | Avoid oversized empty sections, hidden evidence or an unauthorized hero crop/choreography change |

The master plan recommends A; all three studies are rendered, but **no concept is selected**. The corrective brief requests one A+ refinement using A's editorial identity, B's hierarchy and selected cinematic scale from C. Keep the previous studies as history; do not build three more complete alternatives. Recommendation is not owner approval.

For each concept, prepare Home/Work/Experience frames at **1440x900**, **390x844** and **1366x768**: a minimum comparison set of 27 frames (three concepts x three chapters x three screen targets). Shared protected hero elements must remain consistent. Record requested and actual viewport dimensions, since the baseline browser rounded some boundary sizes. Use rendered previews/screenshots and simple motion reference frames; no continuous new hero animation is required just to present the static concepts.

Score with the master-plan concept rubric: identity **25%**, recruiter clarity/readability **20%**, story/proof **20%**, mobile **15%**, motion potential **10%**, implementation risk **10%**. Give reasoned scores, not a global ranking, award claim or prediction of hiring outcomes. Owner selection is Gate A, before detailed design and major coding. If direction changes later, record the decision and affected work rather than silently mixing incompatible concepts.

## Visual system to specify after selection

| Area | What the handoff must define |
|---|---|
| Type | Existing hero face retained; actual heading/body/label sizes, weights, line heights, line breaks, tracking, fallbacks and readable text measures |
| Color | Paper/ink/night/copper roles, light/dark muted text, borders, focus/selection and state pairs. Recompute contrast for actual sizes/opacity; soft copper is not assumed valid small body text |
| Grid and spacing | Proposed 12/8/4-column layouts, content width, fluid margins, gutters, vertical rhythm and content-driven section heights. Final values are verified choices, not blindly copied reference numbers |
| Controls | Link/button variants, arrow behavior, stable click bounds, focus/current/hover/press, relevant busy/disabled/error/success and menu/disclosure states |
| Images | Approved sources, intrinsic sizes, chosen aspect ratios and focal points, caption/alt relationships, mobile crops and poster fallback. Never generate a fake product screenshot |
| Layers | Explicit hierarchy for content, decorative layers, dock, menu/dialog and cursor; no link hidden behind a scene or fixed bar |
| Responsiveness | Where each layout changes and why; width/height-aware navigation, safe areas, 320px fit, tablet reading order and wide-screen content caps |

Use the master plan's brand/type/grid ranges as starting candidates. Keep token values in one design specification rather than independent copies across every mockup. Production CSS variables, imports, font installation and code abstractions are implementation work. Any creative crop or portrait-treatment change still needs the relevant owner approval.

## Full page and state coverage

- **Homepage:** all six chapters use the working copy and preserve readable progression. Work stays a curated exhibition with PrepStack larger than its two supporting projects. Experience uses only the resume-supported scope; no fake four-row contribution set. About/Education share a continuous light canvas. Contact remains immediately usable.
- **Navigation:** desktop dock, compact short-height alternative and phone five-action bar/More menu. Show open/closed/current/focus states, safe-area spacing and access to Resume/Education; no seven tiny phone icons.
- **Case pages:** PrepStack, InForge and VaultDrive designs demonstrate the real content differences while sharing a coherent system. Show user problem, role, workflow, actual architecture/proof slots, limits, source/demo links and next/back navigation. Pending evidence is not disguised as real diagrams or numbers.
- **Interactive content:** experience disclosures, a selected architecture node/text explanation if justified, and contact copy success/failure. Meaningful content remains usable without motion; no hover-only reading path.
- **Error/fallback:** 404/route error, failed screenshot/portrait treatment, unavailable optional scene and relevant loading/empty states. Design states that the product actually needs; no speculative forms/accounts or irrelevant dashboard states.
- **Constraints:** selected full layouts at 1440x900 and 390x844; tablet 768x1024 and 320x568 examples; short desktop 1366x768 plus height-limited navigation checks where relevant. Review old 600/900 boundaries and the broader matrix in master specification 8 without pretending design comps are physical-device tests.

## Motion storyboard and flagship brief

For each M01-M35 motion card, record: purpose/location, protected/mandatory/conditional status, visual start/end frames, trigger, timing/easing/stagger or scroll distance, property/input ownership, interruption/focus behavior, desktop/touch/reduced/static/failed modes, dependencies, cleanup intent, provisional budget, relevant test IDs, reference/approval state. Existing M IDs remain stable. The master plan owns detailed effect requirements; cards translate them into this chosen composition.

The protected opening uses original captured references rather than a replacement motion idea. Exact keyframe/timing comparison remains pending continuous original recordings. Review static readability before motion. Three major moments are the original entrance, flagship discovery and contact closing; reading sections stay quieter.

For PrepStack, plan five shots from specification 7.9: **entrance → learning journey → intelligence → engineering → release**. Show meaningful boundary frames at 0/15/40/65/85/100% using actual available product states. If a state lacks proof/capture, use another verified workflow or label the storyboard requirement pending; do not fabricate UI.

The scene brief must include:

- A useful HTML/static poster first, same reserved dimensions for later lazy scene readiness/failure, and links/text outside Canvas.
- One eligible desktop pin only, proposed short/reversible scroll distance per master specification 7.8, no forced snapping or extra homepage pins.
- A normal-flow phone/short-screen/reduced-motion layout. A 2D version communicates the same story; WebGL support is not required to understand the product.
- Camera/plane/lighting reference frames for the approved 3D pilot. No heavy model/texture import, new renderer or shader experiment is implemented during design preparation.
- Provisional resource, DPR, frame and draw-call budgets carried from specification 7.5, with a simplify/opt-in/poster decision if implementation measurements fail. These are targets, not measured passes.
- Scope for loading/error/context loss and visibility changes, plus reverse/fast-scroll/anchor/focus behavior for later tests T25-T40.

Extra 3D, shared-element transitions and shaders remain conditional; no requirement to include them merely to make concepts look more advanced. No autoplay music/audio is added.

## Deliverables to create during design execution

Create these only when actual work exists; do not add empty files in this planning task.

| Planned location | Responsibility |
|---|---|
| improve/design/brief.md | Inputs, baseline/capture constraints, content/media sources and design objectives |
| improve/design/concepts/ | Original review-only boards/previews, frame exports and comparison scores for A/B/C |
| improve/design/system.md | Canonical visual token/specification values and component examples |
| improve/design/layouts/ | Selected full homepage, three case designs, responsive and state previews/exports |
| improve/design/motion-storyboard.md | M01-M35 cards and PrepStack 3D/2D/fallback story |
| improve/design/handoff.md | Artifact index, exact dimensions/crops, review results, decisions, approval and Phase 4 implementation notes |

Preferred review medium: local HTML/CSS design boards using existing assets, with rendered screenshot exports and explicit viewport/font metadata. They are design artifacts outside src/app, not production implementation. Use an equivalent supported design surface if it produces a clearer reviewable result, and record the actual method. Choose relevant design skills/tools when execution begins; no new package or generator is implied by this plan. Artificial portraits/product UI and copied reference layouts are excluded.

## Review points and what we need from the owner

1. **Gate A — choose a concept.** Compare the three rendered studies and their reasons/risks; select one or give specific changes. Do not ask for a style choice before showing concrete work, and do not assume the content-phase “just do” selected a visual concept.
2. **Targeted creative review.** Ask about a changed portrait treatment/crop or other consequential visual departure when there is an actual proposal. Routine alignment/control details are handled within the chosen system.
3. **Gate B — approve complete design.** Review full desktop/phone layouts, key tablet/short-height examples, case pages, fallback states and motion storyboard together. Record approval or exact remaining changes before Phase 4 implementation.

We do not need another questionnaire about target roles, availability, company or writing tone. Pending original recordings remain in the baseline tracker; mention the precise capture gap only where it affects protected-hero sign-off. Do not repeat requests for private employer material or source access already declined.

## Exit gate

- [ ] Three original concepts rendered at the specified comparison targets and evaluated with the weighted rubric.
- [ ] Owner-selected direction recorded; no generic template or unapproved replacement opening.
- [ ] Canonical visual/type/grid/component specifications exist, with actual contrast/font/source notes.
- [ ] Entire six-chapter homepage, three cases, navigation and relevant states designed for desktop/phone with tablet/320px/short-height rules.
- [ ] M01-M35 decisions/cards and PrepStack 3D/2D/poster storyboard complete, with useful touch/reduced/failure alternatives.
- [ ] Protected opening comparison/reference requirement satisfied for any hero motion sign-off; pending capture is not called a pass.
- [ ] Readability, content truth, accessibility design, image detail and performance feasibility reviewed with documented limits.
- [ ] Reviewable handoff exported, owner approves complete direction, docs updated and next implementation tasks clear.

Planning this phase does not complete its design gate. The 27 exploratory frames exist; chosen direction, complete design approval and production runtime quality remain unverified.

Planning checks completed: all local links in the affected tracking/plan files resolve; P3-00 through P3-10 each appears once; the concept comparison count is 27; application/configuration/media hashes match the saved baseline; git diff --check passed. No application lint/type/build rerun for this Markdown-only change. Previously staged content work was not modified or unstaged by this task; no Git staging or commit command was executed by the agent.

Corrective handoff: [brief](design/brief.md), [concept comparison](design/concepts/comparison.md), [original 27-frame manifest](design/concepts/captures/manifest.json). Owner rejected implementing the studies unchanged and authorized A+ refinement. P3-04 onward has not started. Phase 4 is prohibited until explicit complete Phase 3 approval. See D019; original app/config/assets remain protected.


## Corrective milestone handoff

Owner paused further work. A+ is now the explicitly preferred direction, using the supplied visual references as inspiration rather than replicated layouts. [Slice](design/concepts/refined/index.html), [review gallery](design/concepts/refined/review.html), [ten viewport exports](design/concepts/refined/captures/manifest.json). Source uses new real public-product captures; hosted workflow failures and missing authenticated states are labeled. Existing hero is unchanged. Display/story spacing, earlier phone actions and restrained Experience contributions are rendered; no cinematic motion or production site is implemented.

All ten exports now include the final literal-space correction and are retained as JPEGs. Both 320px frames were also refreshed after a local narrow-viewport spacing correction. Disclosure/menu keyboard/state testing, full matrix/overflow review and successful workflow media remain open. The subjective rubric does not meet the aspirational quality target and does not authorize advancement. P3-03 stays In progress; P3-04–P3-10 not started. No further work until the owner resumes.


Housekeeping completed at owner request: removed 13 redundant PNG versions and one unused initial zoom snapshot, retaining ten JPEG previews, three optimized product WebPs and five unique corrective evidence images. Updated desktop JPEGs from the newest already-captured PNGs before deleting duplicates. Gallery/manifest reflect the mixed capture revisions; no additional browser session, production implementation or approval is implied. Next sequence remains P3-03 review → P3-04 visual system → P3-05 homepage → P3-06 cases/states → P3-07/P3-08 storyboards → P3-09/P3-10 review/handoff.

Latest P3-03 handoff: owner resumed the four-step Phase 3 sequence. All remaining previews refreshed; <=359px Work spacing/type tightened after the 320×568 capture showed the dock partly covering project actions. Re-capture places actions above it. Ten canonical JPEG dimensions/hashes verified, source maps recorded in the manifest, duplicate PNGs removed. This is visual-slice review, not approval of the full design or a complete accessibility test. Await owner approval before P3-04; no production or hero changes.


## Active owner review corrections — D022

In progress, Codex: fix nav gap (900–1199), scroll-derived theme/current chapter, targets/clearance, image fitting, complete Work exports, repetitive labels/thin supporting typography and disclosure controls. Preserve Experience composition. Employment is owner-reconfirmed; technical claims follow E01–E11. Successful planner capture depends on real access; diagnostics remain separate evidence work. No application defect is resolved. Original continuous hero recording remains blocked. Continue P3-04–P3-10 after corrections; complete handoff approval required before Phase 4. Earlier paused/foundation-pending handoffs above are history, superseded here.
