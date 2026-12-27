# PORTFOLIO 3.0 — THE ENGINEERING ATELIER · SIGNATURE EDITION
## Remaining Phase 3: Complete visual system, homepage, case studies, motion storyboards and design approval

**Owner:** Sahil Sameer  
**Version:** 3.0 · 27 December 2026 · Signature Edition refinement of the complete V2 specification  
**Status:** Owner selected the Signature Edition direction in chat. This document is the authoritative remaining Phase 3 design handoff, subject to actual review exports and explicit Gate B approval; not production implementation or final acceptance.  
**Repository:** https://github.com/SahilSameer18/portfolio-2/tree/redesign  
**Latest reviewed:** `fb4149926656b33270f63e03d670e14ca545be21` (commit “finalyze the phase 3”); previous creative baseline `8ebe222`  
**Authority:** Existing V4 master plan, AGENTS.md, PHASE_3.md, evidence ledger, owner decisions D010/D015/D019/D020/D021/D022; no replacement of the eight phases.  
**Companion visual previews:** `PORTFOLIO_SIGNATURE_EDITION_DESKTOP.png` (1440 × 9258) and `PORTFOLIO_SIGNATURE_EDITION_MOBILE.png` (390 × 9182). These are the new primary static art-direction references, superseding V2 homepage compositions; not screenshots of committed implementation. Preserve the V2 and earlier concept boards as historical evidence. Original hero is a frozen baseline reference; media eligibility and actual responsive rendering remain required. Attach both PNGs to the laptop-agent handoff.

## 0. Executive instruction to the laptop agent

Read AGENTS.md, the V4 master plan, PHASE_3.md, STATUS.md, TASKS.md, DECISIONS.md, AUDIT.md, content map/copy/evidence/assets/case outlines, baseline evidence and the A+ prototype before starting. Check branch and working tree, preserve user changes, reconcile a newer commit with this specification. This specification makes the remaining creative decisions; **do not repeat the research or generate another three unrelated creative directions**. Use actual render and feasibility checks, not another abstract survey. If an approved requirement conflicts with evidence or accessibility, explain the conflict and propose the smallest correction; do not silently change direction.

D022 explicitly approves A+ as the creative foundation and reconfirms the employment details. The owner subsequently selected Signature Edition in chat: retain the foundation but substantially elevate composition, scale, materials, contrast, typography and choreography. Record that direction in DECISIONS.md using the next available decision ID after checking the branch; do not invent a pre-existing decision ID or imply Gate B approval. Do not ask the owner to select A/B/C again. The latest push contains implementation-independent design drafts for P3-04–06, so refine those existing files rather than rebuild from zero. Execute the remaining work in order: finish the corrections and canonical serif system → refine/export homepage → refine/export cases and states → motion boards → flagship storyboard → real design QA → complete handoff and owner approval. Phase 4 production implementation, Phase 5 motion/3D, Phase 6 evidence implementation, Phase 7 full QA, Phase 8 release and the separate post-eight-phase studio refinement stay distinct. Do not install new production dependencies, modify the protected opening, commit, push, merge or deploy without authorization. Keep V4 intact; record refinements in decisions.

**Protected creative DNA:** genuine portrait, original SAHIL/SAMEER opening composition and timing relationship, recognizable original Barlow Condensed name reveal; ivory, charcoal and copper; six alternating chapters; existing valid anchors plus Experience; four audiences (recruiter, senior engineer, creative professional, general visitor). Avoid a generic AI-generated aesthetic, over-animation, fake evidence and inaccessible theatrical delays. No compulsory audio or music.

**Reality check:** Latest GitHub comparison shows one new commit, 20 changed files, exclusively inside improve/. No application implementation or animation changes. This is a material improvement, but a commit title is not evidence of completion. A+ foundation is approved and Signature Edition direction is selected; final Phase 3/Gate B is not. The GitHub audit below is carried forward from V2, not a fresh branch inspection; reconcile the latest push before making changes. The new public PrepStack image is genuine, not a successful authenticated planner capture. The new recorded public backend evidence reports 503 and Render routing “suspend-by-user” for two PrepStack endpoints and InForge /api/me on 27 Dec; this is a recorded check, not a fresh live recheck by this reviewer. Never represent backend availability as newly verified or hide the limitation.

### 0.A Creative north star — Signature Edition
The earlier A+ draft is a competent editorial website, but polished composition alone does not make it exceptional. The intentional change is from repeated portfolio cards to a continuous **architectural exhibition of a software engineer's work**. Luxury should come from proportion, restraint, typography, authentic materials and quality of craft; cinema from sequencing, visual scale, light and carefully timed movement; engineering from understandable real systems, accessible interaction and evidence.

- Direction balance (descriptive, not a measurement): 35% luxury editorial, 35% cinematic storytelling, 30% engineering precision.
- Three signature moments: original portrait/name opening (protected), PrepStack product exhibition (new primary dramatic scene), large typographic closing. Every other chapter creates breathing room and communicates evidence.
- Art direction: Architectural Noir & Warm Ivory, a restrained warm print-like paper, gallery-dark rooms, burnished copper rules, warm metallic rose accent, expressive serif typography and authentic photography/product UI. Dramatic does not mean black everywhere, slow, glittery or overloaded.
- Recruiter: role, current experience, résumé and contact effortless; senior engineer: real decisions, architecture boundaries, failure modes, source/test evidence; creative professional: original image direction, decisive scale, asymmetric balance and quality motion; general visitor: understandable product value and personal narrative.
- The mobile composition is a first-class editorial adaptation: title/benefit/action before media, no dependence on hover/pin/3D, intelligently wrapped display typography, stable native scrolling and persistent access. Typography and images, not GPU effects, carry the luxury.
- Keep actual content and source order semantic. No decorative chapter numbering, repeated labels, mock statistics, generated likeness, invented product screens, generic card grids, generic AI slogans, status theatre or inaccessible theatrical delay.
- Prioritize intentional asymmetry and fewer, larger image compositions. Visual grammar repeats fine rules, warm color, aligned baselines and generous gaps, not identical section templates. Each chapter should have a focal point, a calm reading layer and a natural exit.
- Gate B remains a design-quality gate, not a worldwide percentile certification. Do not paste these concept boards into the production site as images or use them as evidence of a working UI.
- Priority: preserve hero and evidence first, resolve usability/contrast/reflow second, refine art direction third, then design enhanced motion. No unnecessary research loop or package additions in Phase 3.

## 0.1 Latest-commit audit and correction order (authoritative as of fb41499)

| Work item | Source evidence | Actual status and next action |
|---|---|---|
| P3-03 foundation | D022; PHASE_3.md table marks Verified | Foundation accepted, twelve requested corrections partially addressed in review source; visual/boundary/input verification still required. No second concept-selection gate. |
| Review compact nav | system.css max-width 1199px OR max-height 719px; safe area clearance and 44px+ targets; review.js scroll-derived theme | Structurally improved; verify all widths/short heights, keyboard focus and overlap with browser. |
| Project media | new refined/media/prepstack-public.webp, authentic 1434×896 public landing; other public captures retained | Error screenshot replaced in design. Successful authenticated PS-01–04/IF-02+ still blocked/pending. Show honest product statuses, no fabricated actual workflows. |
| P3-04 visual system | design/system.css, layouts/layouts.css | Draft exists, contrary to “Not started” tracker. Still DM Sans/Italiana/Barlow via baseline classes and --nf-sans/--nf-serif/--nf-display. Apply Bodoni Moda, Newsreader, Courier Prime to review-only nonhero scope; preserve original Barlow and isolated hero. Canonical system.md, font sources, token samples, contrast measurements and viewport QA missing. |
| P3-05 homepage | design/layouts/homepage.html, build.mjs, review.js, protected-hero.html | Full six chapters drafted, including current Experience, authentic secondary portrait and Education. Refine navigation, hierarchy, actual typography, all chapter layouts and responsive exports. No new full-page screenshots present in comparison. |
| P3-06 case pages/states | prepstack.html, inforge.html, vaultdrive.html, states.html | Draft shared templates exist. Preserve honest narrative and workflow summaries; add substantive personal role/decision trade-offs, evidence/limits, next/back, real captured states where permitted. Review source links, route error/retry, focus/disclosures, copy success/error states, tablet/mobile and responsive exports. |
| P3-07 motion | layouts.css contains generic .motion-row/.motion-frame styles; index link exists | No storyboards.html or motion-storyboard.md at commit (404); styles and index link do not count as M01–35 delivery. Build real motion cards and chapter-specific frames. |
| P3-08 flagship | CSS .shot/.frame draft styles and poster example | No five-shot storyboard file yet. Execute section 6; do not generate counterfeit product states. |
| P3-09 constraints | no new full layout browser exports in comparison; docs report incomplete tests | Not verified. Run real browser captures and tests; report actual results and limitations. |
| P3-10 handoff | handoff.md missing (404) | Not complete; final approval and Phase 1 unresolved gates still apply. |
| Phase 1/E01–E11 | improve/evidence/phase-1/corrective/public-backend-recheck.json | Runtime issues not fixed by review prototypes; retain continuous hero capture, full motion/reflow and proof gates. |
| Production | changed files all improve/ | Production code and dependencies untouched in this commit; no deployment inference. |

### 0.2 Required source-level fixes (do before visual approval)

1. **Fix the font scope:** current HTML imports baseline.css, refined.css, system.css and layouts.css; root class references DM Sans/Italiana/Barlow. system.css aliases font-reading to --nf-sans and font-editorial to --nf-serif, and many layouts selectors use --sans. Define explicit local review font-face assets with verified OFL licenses, set reading to Newsreader, editorial to Bodoni Moda, metadata to Courier Prime, remove generic nonhero DM Sans/Italiana use. Retain existing root and exact font styles only inside the isolated hero. Keep all generated review pages reproducible via build.mjs, not manual edits to generated HTML. Do not add a production package or modify Next font config in this design phase.
2. **Token gaps:** system.css currently body 16px, smaller 14px/13px controls and 1240px cap, desktop chapter spacing max 96px. Reconcile with section 2 (19–23px desktop body, fluid 18–20px phone, typographic hierarchy, up to 1440px content, 12/8/4 grid, deliberate spacing). Actual tested readability wins over arbitrary numerical match. Add system.md plus rendered type/color/grid/components board, font license/version, actual contrast and touch/focus specimens. Test font metrics before choosing wrap.
3. **Navigation bug:** homepage desktop nav has only Home/Work/Experience/Contact. Skills/About/Education are omitted (compact More includes them). Provide desktop links or a discoverable desktop More, every anchor reachable. Review active/aria-current for nested #education; review.js currently selects only main>section[id][data-theme], so Education never independently becomes active. If About represents both, make that policy explicit. Case pages must preserve an understandable current location and reliable Home/Work and back links. Verify actual nav theme through all six scenes and focus when More closes after choice; Escape focuses summary, but click closure on anchor may hide focus, so deliberately transfer it to destination heading or menu summary, as appropriate. Close on outside pointer and preserve keyboard/scroll.
4. **Protected hero:** current iframe in homepage is a sensible review-only isolation, not production architecture. Check actual reserved height, scroll/focus order, resume label and anchor navigation; no second nested vertical scroll, duplicate nav or clipped text. postMessage validates origin/source/type and clamps height; test file/server contexts. Preserve original hero and continuous capture gate. Ensure meaningful main skip target persists (#main-content is current draft; preserve original anchor/skip accessibility, do not rename blindly).
5. **Selected Work:** keep new public capture, improve mobile project title/benefit/actions ahead of media, ensure each card has an understandable case, demo and source access (source link may live in case to avoid clutter). Actual product/backend state noted; replace “Open product” with accurate public landing/demo label if unavailable. Remove redundant metadata (“Planning / Email / Storage”, repeat labels) where it adds no meaning. Avoid current project screenshot text being confused with portfolio metrics. Retain complete three-project composition and separate flagship scene.
6. **Experience:** retain approved D022 role/employer/period (Full Stack Intern, Wazirz SM Pvt. Ltd., October 2026–Present as reconfirmed 27 Dec); two public-safe stories only. Current details largely disclaim what isn't claimed, rather than add a useful explanation. Replace with concrete allowed contribution specifics or keep concise visible copy; do not invent confidential architecture or metrics. Keep scope caveats in evidence/technical context, not repetitive main-page filler. Show disclosure keyboard/focus/expand and responsive before sign-off.
7. **Expertise:** current four static articles are readable baseline but no selected diagram/text interaction. Implement accurate 2D VaultDrive lifecycle example in review-only prototype (reservation → direct transfer → server confirmation, source-qualified), clickable/focusable evidence nodes or ordered text equivalent. No 3D by default. Add evidence-linked controls and visual selection states, not invented topology.
8. **About/Education:** current new genuine sahil-about.png (1086×1322) is visibly more editorial than prior illustrated asset; keep actual approved photograph and preserve its aspect ratio. Education in About light chapter, keep institution/narrative succinct, no repetitive résumé disclaimers. Ensure degree anchor and direct navigation including mobile. Confirm copy and photo with owner before final design approval.
9. **Contact:** current contact page omits LinkedIn, planned unless owner confirms removal; verify existing profile destination and restore it as a direct link, not a guessed URL. Keep copy/email/resume/GitHub, clear success/failure and status, stable click target. review.js uses timer cleanup; verify repeated attempts, denied Clipboard, focus when control is disabled then enabled. Back-to-top and native links without JS. No silent claims that all copy functionality works.
10. **Case pages:** current case templates include source- and evidence-qualified text and static workflow ordered lists. This is good; preserve substantive content. Add identifiable individually owned scope where established, actual workflow media when authorized, user-facing decision/trade-off/evidence not merely claims denied; current labels describing design assumptions must not become production copy. Show real media fallback and actual controls/states in review, not only prose specimens. Make them visually distinct per project while consistent design system. Include 404 and error/retry links where meaningful.
11. **Storyboards:** review index links /layouts/storyboards.html, which does not exist at reviewed commit; do not hide the dead link. Create the missing review board alongside motion-storyboard.md and five-shot flagship frames. Reference every M01–M35 individually. No false claims of animation running.
12. **Records:** PHASE_3.md and STATUS.md contain current and historical contradictory “Not started” and “await approval” wording. D022 supersedes foundation pause. Mark drafts actually created as In progress/Ready for review as evidence allows, not Verified. Keep historical records under explicitly dated headings. Separate canonical current task status and open gates. Add updated export manifest and handoff.md, update AUDIT/STATUS/TASKS/DECISIONS consistently; preserve all historical A/E/M/T identifiers and V4 content. No production changes or unauthorized commit/push/deploy.

### 0.3 Review-only verification procedure on the laptop

- On the latest checked-out redesign branch, check git status and diff to reference commit before editing. Run the existing build script from repo root: node improve/design/layouts/build.mjs. Ensure generated homepage/case/states/index and proposed storyboard links resolve through existing review server: node improve/design/concepts/serve.mjs (loopback port 3120). No new production package. Add storyboard generation to the build path if appropriate.
- Open /layouts/index.html, /layouts/homepage.html and each case/states/storyboards page. Capture actual viewport and full scroll images at desktop, phone, 320px, 768px, 900/1199/1200 boundary, short heights 719/720, landscape and other matrix in section 7. Use genuine rebuilt media and actual font bytes; verify full-page content, nav, scroll, controls, screenshot sharpness and no clipping/overflow. Preserve old exports as history unless owner explicitly authorizes cleanup.
- Check keyboard Tab/Shift+Tab, More click/Enter/Escape/focus return and navigation, direct hash #education, back/forward, iframe height and focus, reduced motion, clipboard success/denied, no JS fallback, media error, 404/retry. Capture observed findings; do not label library visual boards or source inspection as runtime tests.
- Do not attempt authenticated project workflows without owner permission. The public diagnostics already record suspension; the owner should decide whether to restore their backend services separately. Use public landing poster until working-state proof available. No live deployment or backend changes as part of design review.
- Keep Phase 4 gated until complete design and owner approval, and document outstanding baseline/proof questions with responsible phase rather than treating them as passes.

## 1. Research synthesis and decisions

| Reference | Principle extracted | Application to Signature Edition |
|---|---|---|
| Locomotive — Editorial New | Editorial typography, meaningful interactive type specimen and disciplined art direction | Original serif-led personality and typographic motion, not copied layout |
| Instrument — Oura | Complex technology becomes understandable through user-centered visual storytelling | Actual product workflows first, architecture and proof progressively |
| Production Type — Newsreader | Serif developed for continuous screen reading; caption/text/display variants | Use Newsreader for long copy and interface hierarchy |
| Bodoni Moda | Variable optical size and weight, dramatic high contrast | Luxury headlines/project title, carefully sized |
| Courier Prime | Screenplay/typewriter-derived, readable serifed monospaced type | Engineering annotations, dates, code; do not overuse terminal styling |
| Material Design layout | Responsive columns, gutters, margins, spacing rhythm | 12/8/4 grid and shared scale, not Material visual styling |
| IBM Carbon | Expressive editorial vs productive interface type strategies | Strong chapters, quiet functional controls |
| Nielsen Norman Group | Portfolio should explain process and decisions beyond final polish | Credible case studies, individual scope, technical trade-offs |
| GSAP/ScrollTrigger | Scoped, reversible pin/scrub/reveal timelines and media-specific setups | One flagship pin, finite reveals, scoped cleanup |
| Lenis | Coordinated GSAP ticker and scroll update | One eligible desktop smooth-scroll instance |
| R3F | Demand rendering, adaptive quality and avoiding unnecessary frame work | Optional poster-first lightweight 3D product scene |
| W3C/WCAG, web.dev | Reflow, contrast, focus, motion preferences and measurable performance | Inclusive design and testable acceptance gates |

Locomotive's Editorial New case study documents an expressive type experience and Awwwards Site of the Day and Site of the Month recognition; Instrument's Oura case discusses communicating complex technology with research-informed storytelling. These support principles, not copying third-party layouts or claiming our project will win awards. Professional designers also use sans-serif fonts; frequency is not evidence of an AI-only choice. The owner preference here is a serif-led identity. No independent global percentile is claimed.

### 1.1 Signature Edition research refinement
The new specification applies the research already completed, in addition to the V2 register. These are principles interpreted for Sahil's own work, never templates to clone.

| Research observation | Concrete implementation direction |
|---|---|
| Arqui9 / N4: architectural art direction, spatial rhythm and controlled premium project imagery | Dark gallery stage, wider flagship canvas, quieter supporting exhibits, directional lighting rather than glowing UI panels |
| Eduard Bodak portfolio / Codrops: choreographed movement behind a personal portfolio | Keep the established name/portrait signature; reserve larger gestures for real scene introductions, not every line |
| Dondré Green / Codrops: human portrait, visual narrative and personal identity | Genuine secondary portrait, thoughtful story and deliberate crop; human content remains distinct from product exhibits |
| Podium / Codrops and The Spark / Codrops: narrative-driven scroll experience | Scroll progression should tell a story; exactly one optional bounded flagship pin, readable normal-flow alternative; no scroll hijacking |
| Two Portfolios, One Process / Codrops: design, motion and code developed together | Actual type/asset render, motion boards and accessible states are reviewed as a system before Phase 4 |
| Layered Zoom / Codrops: depth conveyed through sequential layered elements | Restrained 12–24px media depth and selective visual transitions, not mandatory shader/scroll effects; existing Lenis + ScrollTrigger, do not install ScrollSmoother as a second engine |
| Bodoni Moda optical-size variable font; Newsreader screen-reading design; Courier Prime screenplay heritage | Distinctive high-contrast headlines, comfortable serif reading and restrained technical annotations; actual optical metrics and licensed files, not generic sans default |
| NN/g dark mode research and WCAG contrast guidance | Keep alternating paper/noir chapters, avoid pure-black/white glare, test real contrast and surface transitions; no claim dark mode universally superior |

The serif-only new system reflects an art-direction preference, not a claim that sans-serif is inherently inferior. Original Barlow Condensed is the deliberate protected exception. Considered Instrument Serif (expressive narrow display), Cormorant (classical high-contrast), Source Serif 4 (versatile reading/display); Bodoni Moda + Newsreader best fit this specific selected direction. Their exact font performance remains to be measured on the laptop. Full new source links in section 9.

## 2. P3-04 — Final typography and visual system

### 2.1 Font decision (no further font exploration by default)

| Role | Typeface | Weight / style |
|---|---|---|
| Original animated name | Barlow Condensed | Existing exact file, weight/metrics and choreography; protected exception |
| Chapter headings / main product names | Bodoni Moda | 500 regular |
| Cinematic emphasis | Bodoni Moda | 500 italic; one selected phrase, no all-italic paragraphs |
| Secondary project name | Bodoni Moda | 500 regular or italic when composition warrants |
| Role and employer | Newsreader | 600 |
| Subheadings | Newsreader | 500–600 |
| Paragraphs and case reading | Newsreader | 400–450 (450 starting point) |
| Navigation | Newsreader | 500 |
| Buttons | Newsreader | 600 |
| Technical annotations/dates/metadata | Courier Prime | 400 |
| Code samples | Courier Prime Code only if truly needed, otherwise Courier Prime | 400 |

No new generic sans-serif family; remove DM Sans/Italiana from nonhero system; do not substitute Inter, Poppins, Geist. Italiana was not selected for this design. Barlow Condensed remains specifically for the protected original SAHIL/SAMEER visual. Courier Prime is the restrained serifed mono annotation voice, not a terminal theme. Use real font axes and no artificial italic or bold.

Actual preview font instances: Bodoni Moda regular/italic wght 500, opsz 44 desktop and 24 phone; Newsreader wght 450 and 600, opsz 18; Courier Prime 400. These are static-board instances, not claims of production settings. In browser use variable font optical sizing auto initially, with deliberate calibrated opsz override if needed to match stroke and legibility; test 320px and image/font load, no exaggerated hairlines. Use weight 500/600 or less high-contrast Newsreader for small headings when thin strokes disappear. Do not treat Courier Prime 12px as an essential CTA.

| Type token | Desktop | Tablet | Mobile | Line height |
|---|---:|---:|---:|---|
| Closing display | 150px | 96px | 65px | 1.06–1.12 |
| Flagship project display | 122px | 80px | 70px | 1.06–1.12 |
| Major cinematic chapter display | 96–108px | 68–76px | 49–51px | 1.08–1.14 |
| Supporting project title | 79px | 60px | 58px | 1.08–1.15 |
| Secondary heading | 40px | 34px | 28px | 1.15 |
| Tertiary heading | 28px | 26px | 22px | 1.25 |
| Lead paragraph | 23px | 21px | 20px | 1.45–1.55 |
| Body | 19–21px | 18–20px | 18–19px | 1.5–1.65 |
| Navigation | 17–19px | 17px | 17px (compact label can be smaller if legible) | 1.3–1.5 |
| Buttons | 17–19px | 17px | 17px | 1.3–1.5 |
| Metadata | 13–14px | 13px | 12–13px (nonessential only) | 1.5 |
| Captions | 15–16px | 14–15px | 14px | 1.5 |

Large sizes above are reference composition starting points at 1440 and 390 CSS px; adjust with clamp and actual width: never force giant 70px text into an overflowing 320px line. Keep headline descender/italic overhang clearance in masks; preserve normal optical spacing, avoid excessively thin strokes or tracking. Key section headline normally 2–3 deliberate lines; content and zoom override art-directed breaks.

The scale gives design anchors, fluid clamp between them where useful (exception: original hero uses original sizing). Use rem minimums, content-driven wrap, display tracking about -0.025em, normal body tracking, 65ch reading width and at most 72ch technical documentation. Use `font-optical-sizing: auto` for variable faces supporting opsz. Confirm actual letter shapes, font metrics, contrast and reading at 320px and 200% zoom; no clipped accents, missing spaces from hidden BRs, fake font weights or excessively spaced uppercase. One semantic H1 per page, meaningful heading order, text not baked into image for production. Do not force identical line wraps across widths.

**Font engineering:** self-host licensed WOFF2 Latin subset (plus needed glyphs), preserve original hero font file/metrics, record exact source version, selected axes/weights/licenses and fallback. Use next/font/local or appropriately configured next/font/google in later application implementation; no new font management package. Use automatic optical size, subset only required glyphs, preload only critical fonts, defer noncritical italic/mono where practical. Check FOUT/CLS, fallback availability and real encoded transfer. Master V4 critical font budget ≤120KB combined, not raw TTF size. If over budget, optimize files/weights first, then consider one Newsreader family for nonhero display and text only with owner review. Do not silently lose desired identity. Render real fonts in style guide, not fake labels.

### 2.2 Color system — Architectural Noir & Warm Ivory

| Role | Light theme | Dark theme |
|---|---|---|
| Background | #EEEAE1 warm ivory | #151612 architectural noir |
| Primary text | #23231F ink | #EEEAE1 ivory |
| Secondary text | #625D54 | #C2BDB1 |
| Interactive accent | #99402F burnished copper | #D8AD94 warm metallic rose |
| Subtle surface | #E3DED3 warm limestone | #24241F gallery panel |
| Decorative separator | #B8B0A3 | #66645B |
| Focus indicator | #99402F | #D8AD94 |

Stage-only palette: #554237 warm directional illumination, #302923 middle shade, #191A17 outer shade, #1B1A17 floor, #95715B fine metallic seam. A very restrained radial light belongs on the physical display/matte backdrop, not across text. Diagram: #20211D surface, #34342E subtle grid, #292A25 nodes, accessible separately measured outlines/text. Decorative seams and grids are not the only cues for controls. Photography neutral and true; optional barely perceptible original static texture only if contrast and transfer remain acceptable.

Contrast values (opaque sRGB, WCAG luminance; actual blended/transition states still require testing):
| Pair | Ratio |
|---|---:|
| Ink / ivory | 13.14:1 |
| Ivory / noir | 15.14:1 |
| Burnished copper / ivory | 5.59:1 |
| Metallic rose / noir | 8.94:1 |
| Secondary light / ivory | 5.44:1 |
| Secondary dark / noir | 9.70:1 |
| Metallic rose / dark warm panel | 7.51:1 |
| Decorative light separator / ivory | 1.79:1 |
| Decorative dark separator / noir | 3.06:1 |

Decorative rules may be below 3:1; never the sole boundary of essential controls. Use accent/strong outline. WCAG normal AA 4.5:1, large 3:1, necessary UI visual contrast 3:1 where applicable. Color never the sole state signal. Sample transitions 0/25/50/75/100%; safe discrete foreground switch if interpolation fails. Test hover, focus, disabled, error and text overlays. Do not use pure black/white everywhere, decorative neon, glow or heavy shadow. Reserve stage atmosphere for Work, not every dark chapter.

### 2.3 Grid, spacing, breakpoints

Spacing scale (CSS px design tokens): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Use consistent tokens; chapter padding can be derived (e.g. 112px desktop) rather than arbitrary per component. Use fluid spacing as appropriate and remove redundant space rather than forcing every chapter to fill a viewport.

| Grid rule | Desktop | Tablet | Phone |
|---|---|---|---|
| Columns | 12 | 8 | 4 |
| Main content max | 1440px | Fluid | Fluid |
| Outer margin | 48–72px | 28–36px | 18–24px |
| Gutter | 32px | 24px | 16px |
| Chapter vertical padding | 112px | 80px | 64px |
| Major content separation | 64px | 48px | 32px |
| Paragraph separation | 16px | 16px | 12px |

Non-overlapping responsive ranges: phones 320–599, tablet portrait 600–899, compact desktop/tablet landscape 900–1199, standard desktop 1200–1599, wide desktop ≥1600 CSS pixels. Below 320 allow natural reflow without global clipping. At 900–1199 keep compact horizontal/bottom navigation or compact side dock based on height; never hide both desktop and mobile navigation. Use width AND height AND pointer capability, not viewport width as device identity. Side dock only when real space; use a compact 5-action dock alternative on constrained desktop and touch. Reserve stable content clearance including safe-area inset. Keep 12/8/4 editorial alignment; sections have different content-driven heights; no mandatory 100vh for every chapter, no artificial blank gaps. Reserve image dimensions, purpose-driven camera crop. Wide screens cap measure, avoid overly stretched paragraphs.

**Signature composition refinements:** 1440 board uses a 1288px exhibition width (76px margins). Use 72–76px at this reference width, 48–72px where constrained; normal content 1280–1440px cap, exceptional stage/image bleed can use the full available width. Large chapter transitions can breathe 112–160px on desktop, 64–88px phone, only when purposeful. Project title-to-support spacing 16–32px, title row to stage 40–56px desktop / 24–32px phone; major exhibits 96–128px apart desktop / 64–88px phone. Full-bleed imagery on mobile may align to viewport edge while adjacent prose retains 18–24px inset. Preserve room for keyboard dock and 44px targets. Never copy full-board height literally. Editorial text measure 45–65 characters; technical explanation max ~72. Asymmetry must look intentional, not accidental empty columns.

### 2.4 Component design and state matrix

| Component | Visual direction | State requirements |
|---|---|---|
| Primary CTA | Contrasting solid ivory/ink, restrained 2–4px radius, generous horizontal spacing | Default, hover, focus-visible, pressed, disabled only if real, busy if needed |
| Secondary CTA | Thin stronger contrasting outline, no heavy decoration | Same, stable target |
| Editorial link | Underline and modest arrow, visual distinction from text | Hover/focus parity, external/new-tab labelling where used |
| Project exhibition | Editorial spread, borderless or thin 1px image frame; no thick mat | Image failure, poster, actual case/source/live links, cropped mobile alternative |
| Experience contribution | Full-width native disclosure row, fine separator, specific label | Closed/open, focus, clear plus/minus, no hidden focusable content |
| Capability selector | Simple labeled tab/list or details pattern; no logo-wall | Visible selected state, keyboard/touch, text fallback |
| Technical diagram | Labeled nodes, honest directed edges, useful caption | Interactive/focus/selected, semantic equivalent, no hover-only information |
| Dock and More menu | Theme-aware, concise, stable click bounds, clean geometry | Open/closed/current/focus, Escape, focus return, safe area, no scroll lock trap |
| Copy feedback | Visible confirmation/failure and status announcement, mailto fallback | Idle/success/denied/repeat/timer cleanup |
| Media | Original portraits and actual screenshot; thin or no border | Intrinsic proportions, purposeful focal crop, alt/caption, missing media replacement |
| Error/404 | Plain explanation, immediate return path | No animation blocking recovery |
| Tooltip | Only useful supplemental details | Keyboard/touch equivalent |
| Status | Accurate static text | No continuous pulse, false availability or fabricated outcome |

All interaction hit areas internal target 44×44 CSS px, immediate 2px theme-aware focus outline (offset where helpful), no obscured keyboard focus, distinguish WCAG minimum from more generous project target. Motion affects inner visual only, not hit area. Prefer original typographic composition, fine rules, subtle texture only if original/static/performance-safe. Reject glassmorphism, gratuitous gradient/neon, indiscriminate pill badges, giant rounded cards, fake terminals, decorative metrics/labels, random icons, heavy shadows and wasted whitespace. Layer hierarchy: structural 0; image 1; text 2; decorative 3; dock 4; menu/dialog 5; cursor decorative top, pointer-events none. Specify real z-index values/tokens and test collision.

**Signature component refinement:** primary buttons should feel like precision-made editorial controls, not oversized pills: 44–52px high, 20–28px horizontal padding, near-square corners, legible Newsreader and subtle directional arrow. Secondary actions thin rule/underline rather than every action a filled button. Gallery frame: matte dark surfaces, copper seam, no shiny device mockup hiding real UI; optional shadow confined to physical object. Timeline: hairline and small anchored markers, no pulsing badge. Proof strip: three concise evidence-linked items separated by fine rules, not generic statistics. Contact arrow remains separate from letterforms and hit target. Use consistent stroke weight and arrow orientation. Design cards as actual useful components, never box every paragraph.

**P3-04 deliverables:** rendered style sheet in both themes, font samples and source/licenses, exact scale, palette/contrast table, grid examples, component/state sample and responsive rules. No production code integration yet. The provided homepage previews are composition references, not a pass for P3-04. Owner reviews actual fonts and legibility; no new generic type direction.

## 3. P3-05 — Complete six-chapter homepage

Narrative: Identity → Creation → Impact → Intelligence → The Person → Invitation. Preserve light/dark/light/dark/light/dark. Seven anchors: #home, #work, #experience, #skills, #about, #education, #contact. Retain #main skip target. Use original heading hierarchy and clear accessible navigation. Build complete desktop/mobile mockups together so sections are one story, not standalone card sections.

### 3.1 Hero / Identity (light, #home)

Original portrait entrance and SAHIL/SAMEER name reveal are protected; use original settled reference alongside all concept previews; continuous desktop/mobile recordings and normal/slow replay before intro edits. Keep existing photo, baseline composition, name face, recognizable timing relationships and stable framing. The hero is not a redesign target; retain its existing opening sequence exactly. The supporting role/actions and final navigation may be refined outside the protected name/portrait choreography. Do not swap the photo for generated photography, reinterpret name reveal in Bodoni, add entrance overlay or replace the opening with a generic loader. Add/retain role “Software engineer · Backend-focused” (open to backend and full-stack opportunities), concise human proposition, immediately reachable Work and Resume CTA. Newsreader supporting text in design; do not change original name glyph metrics. Keep layout usable during intro with skip/interruption (including Escape, anchors, keyboard) and immediate final state on reduced motion/JS failure. No new loader or hero Canvas. User owns any creative crop/retiming change.

### 3.2 Selected Work / Creation (dark, #work)

Selected draft heading: **Useful products. Considered engineering.** Supporting line: “A collection of products built around real user problems, with the engineering decisions behind them.” Use clear copy rather than multiple decorative overlines; one necessary section label where useful. Work shows user value before technical details.

**Work composition (new, supersedes V2 card-like arrangement):**
- Entry: large editorial heading spanning the desktop spread with shorter supporting sentence under or to the right; phone reads title then line. An ink-dark gallery with warm copper accents, not a generic grid of cards.
- PrepStack title spread: left monumental project name + concise study-planning summary; right plain-English product promise, Case study and Public demo actions. Keep source link within case or visible when useful. 122px title desktop, ~70px phone; no text overlap on narrow screens. The full-width gallery comes **after** title/summary/actions, not a small picture alongside generic card text.
- Stage at 1440 reference: approximately 1288 × 800 CSS px; large front-facing genuine public product screenshot about 82% stage width with preserved original aspect ratio, centered, thin matte metallic copper seam; mild warm directional light and floor perspective, grounded studio display, no illegible extreme tilt, reflections or fake UI. Keep screenshot independently accessible and sharp. Use actual dimensions/assets to avoid unnecessary enlargement; revise frame if source fidelity suffers. Phone reference: ~390 × 300 stage, ~89% wide front-facing screen, no pinned scene; stage can bleed edge-to-edge, title/actions retain reading margins. Desktop height adapts to actual viewport and media, no fixed mini-stage on narrow tablet. Poster-first; optional 3D in Phase 5 only, section 6.
- Beneath stage, three proof items: **Plan logic** (separate application rules from AI assistance), **Preview** (review changes before saving), **Role analysis** (connect AI-assisted insights to study material). Review exact statements against E02/E03 and code before public copy; do not publish unavailable or unverified workflow as confirmed. Three evenly spaced desktop columns with fine rules, stack vertically phone. No fake counters or claims of scale.
- InForge: separate large asymmetric editorial spread, text left and genuine product media right, one compelling user-value sentence plus verified technical detail/case links. VaultDrive: reverse layout, authentic media left / text right. Roughly 5/7 then 7/5 desktop; do not increase gaps with filler or pretend these are two interchangeable cards. Keep product CTA/caption distinct. Phone and constrained tablets use title, summary, actions, then full-width image in semantic order (even for reversed desktop). No hover-only access or horizontal carousel.
- Maintain a clear route to all three case studies and accurate demo/source access. No continuous pulse, fake project numbers or unverified “live” label.
- PrepStack new genuine public landing capture is only the poster reference; not authenticated success capture. InForge public landing and VaultDrive sample are not proof of authenticated functionality. Obtain verified workflow captures if authorized and service available; recorded suspension remains separate from current availability. Until verified, stage can tell public context and link to explanation without staging fake product state.

**Visual transition:** allow stage to conclude into supporting exhibits using a decisive editorial rule and ample breathing room; M29 pin only on eligible desktop, never pin subsequent projects. Subtle selected image wipes (M10) and bounded media-depth (M27/M28), not simultaneous curtain, tilt, parallax and zoom on every image. The normal-flow presentation must still feel complete.

### 3.3 Experience / Impact (light, #experience)

Heading: **The rules behind everyday work.** Professional dossier rather than résumé pasted onto page: wide 5/7 split, employer/role/period/summary/résumé on left, right two substantial contribution rows connected by a fine copper timeline line. Use broad expressive headline above, clear typographic hierarchy and useful negative space. Restrained copper rule, two specific disclosures; no giant decorative timeline or competing portrait for one internship. Role: Full Stack Intern; employer Wazirz SM Pvt. Ltd. from selected résumé; October 2026–Present was reconfirmed by the owner on 27 December 2026 (D022); refresh again before publication if needed. Node.js, Express.js, MongoDB referenced only within source-supported scope.

Two public-safe stories currently supported:
1. Leave approval rules — checks for overlapping leave requests and paid-leave balances during submission/approval.
2. Shared file handling — shared upload validation and access checks for documents and equipment photos across HR modules.

Disclose problem, responsibility, actual engineering decision, limitation and public evidence. No invented concurrency, employer-wide results, additional modules, confidential architecture, employee records, payslips or company logos without approval. More stories only on owner confirmation with safe evidence. Use meaningful labels (e.g. “How validation works” where verified), not repeated “Contribution scope” if it adds nothing. Reduce lower-left whitespace through composition, not filler. Desktop sticky role only if it fits; mobile natural flow. Visible role, company, date and summary before disclosures.

**Workflow treatment:** each story includes a short, readable conceptual workflow strip (not a verified service topology or reconstructed company UI): Leave: Request → Check overlap & balance → Approval; Shared files: Upload → Validate & check access → HR module. Label as conceptual summary, check ordering against permitted source before presenting as implementation; text and plain explanation available outside graphics. Use readable serif node labels, quiet mono annotations only where useful, fine directional rule, no animated fake metrics. On phones, resume and role first, then stories, with strips wrapping or becoming vertical; native disclosure state, no clipping. Fine line progresses once as rows enter (M17), never runs continuously; optional native sticky left only when all content/focus fit.

### 3.4 Expertise / Intelligence (dark, #skills)

Heading: **The system behind the screen.** Use four capability groups: backend/application logic; data/reliability; AI application engineering; product engineering. Real examples: APIs, permissions and business rules; databases consistency and validation; verified PrepStack/InForge AI assistance; end-to-end interface and product work. Label capabilities with supporting project links, meaningful technologies and explanations, not 30 decorative logos or proficiency percentages. One keyboard-operable real 2D system diagram with static text equivalent; select node to clarify actual flow. Optional 3D architecture default off (M22). Signature layout: a broad chapter display and short explanatory sentence, then a full-width technical exhibition titled **A file’s journey**. A source-qualified VaultDrive example with three actual conceptual stages: Reserve capacity → Direct upload → Confirm upload. On desktop three labeled nodes form a clear left-to-right path on restrained dark grid; each node keyboard/touch actionable, selection describes stage and evidence, with an ordered text alternative. On phone stack nodes and connectors vertically, with explanation visible below/alongside; no sideways scroll. Below the exhibit show four evidence-linked capability groups in a balanced 2×2 typographic grid (not four generic cards); stack on mobile. Group names can be APIs & application rules, Data & file lifecycles, AI-assisted products, Complete interfaces, mapped to the existing four capabilities. No fake system topology or unverified deployment. On selection animate relevant edge/node only; no constant moving particles. Do not claim full skills mastery absent evidence.

### 3.5 About & Education / The Person (light, #about and #education)

Heading: **Thoughtful systems. Human purpose.** Genuine secondary owner-approved portrait, visually distinct from hero, left 5–6 columns editorial title/narrative, right genuine tall portrait 6–7 columns (preserve natural 1086×1322 asset ratio); arrange into a unified spread rather than repeated hero. On desktop let the large type carry the left and full-height portrait anchor the right; mobile title, edge-to-edge portrait with purposeful crop, then story. Education resides beneath a fine rule on same paper, dates separated from readable degree/institution, 2021–2025 only if confirmed in approved content. No seventh alternation. Simple language, personal curiosity, philosophy, motivation and ambitions; use existing approved biography, no invented personal narrative. Education below in same light surface; concise degree, institution and dates from approved content. Separate semantic subsections/anchors, meaningful resume link; remove unnecessary school detail only after content review. Controlled portrait crop, no competing hero-style introduction. Mobile: reading order purposeful, portrait with appropriate focal point, no fixed crop that clips face.

### 3.6 Contact / Invitation (dark, #contact)

Heading: **Let’s build something useful.** A full dark final frame: oversized 150px reference desktop / 65px phone Bodoni display, deliberate two or three lines and selected italic copper phrase, clear negative space and fine separator. Large type may approach edge but never collide with dock/arrow; visible email and contact CTA immediately, before animation ends. Dramatic but bounded line-mask reveal. Clear immediate visible email, copy action, GitHub, LinkedIn, résumé, back-to-top. Use verified destinations and current availability; no mandatory form, false urgency or fake status. Keep email usable if clipboard denied or scripts unavailable. Link and button hit areas stable; no overlaid arrow overlapping heading. Magnetic CTA only on eligible fine-pointer; no extra 3D by default, no autoplay audio.

### 3.7 Navigation and state

Desktop: floating dock, all seven anchors (light/dark aware according to actually visible chapter, not URL target); active state and screen-reader current indicator; progress optional and unobtrusive. Direct anchors, back/forward, browser find, keyboard navigation. Width/height-aware compact mode at 900–1199 and short desktop.

Phone/compact touch: five main actions Home, Work, Experience, Contact, More. More contains Expertise, About, Education, Résumé; show all menu states and current section. 44px stable hit targets, safe-area-inset-bottom, reserve dock clearance and scroll-margin; menu Escape, focus return, no hidden keyboard targets, sensible close on selection. Use verified source/resume/social URLs. Preserve native mobile scroll. No UI gap at 900px through 1199px.

**P3-05 deliverables:** full long-page desktop and phone (rather than six unrelated screenshots), per-chapter frames, 768 tablet, 320 narrow, 1366×768 short desktop, compact navigation 900–1199, representative landscape. Show actual hero reference + all chapters with approved content, capture full supporting-project composition and menu state. Design placeholder notes are clearly segregated from publishable copy.

## 4. P3-06 — Complete three case studies and states

All are real routes in later implementation: /work/prepstack, /work/inforge, /work/vaultdrive. Design one coherent editorial template with project-specific compositions. Desktop 12 columns; intro 7/5 story/metadata, media spanning 10–12, body 7–8 columns with optional 3-column table of contents; phone natural one-column flow, 16px side padding at 320px, sticky only when it fits (no second pin requirement). Dark cinematic opener, light reading chapter, dark evidence/technical exhibit when useful, light reflection and dark next-project closure. Do not alternate surfaces just for decoration. Use actual evidence captions and native links. No dead public case links until routes exist.

**Signature Edition case art direction (design full desktop and mobile, not merely content outlines):**
| Case | Opener / media | Distinctive evidence exhibit | Reading / closing |
|---|---|---|---|
| PrepStack | Warm-noir monumental title and centered front-facing planning gallery, actual public screenshot until authorized workflow captures | Clearly distinguish deterministic planning rules and AI assistance; real workflow sequence with preview-before-save, visible limitations | Ivory editorial reading, large evidence captions, restrained warm rose; next InForge |
| InForge | Asymmetric dark editorial split, readable product context, actual landing media; no generated inbox | Real policy/review/queue/error path only after source and authorization. Quiet sequential strips rather than unverified animated cluster | Ivory narrative, short factual case if evidence sparse; next VaultDrive |
| VaultDrive | Calm refined dark product title and genuine file UI, emphasizing clarity not a device glamour shot | Reserve / upload / confirm diagram and trust boundary where verified; accessible decision nodes, failure/recovery explanation | Ivory technical story and clearly separated trade-offs; next PrepStack |

All cases inherit same font and palette but not cloned hero layouts. Desktop intro uses 7/5 or asymmetric 5/7; phone title, value, scope, actions, then media; generous but content-driven spacing. Use 80–108px desktop case name / 49–58px phone as starting points, readable case body 19–21/18–19px. Actual screenshots with legible frame and caption, readable enlarged link if needed. No fabricated graphs/test metrics. Optional small shared-element or line reveal only if native route semantics, history, keyboard and speed remain intact. Each must include meaningful back/next link, complete narrative, visible current state and actual rendered desktop/mobile exports.

### 4.1 Shared page sequence
1. Breadcrumb / Back to work; project name H1, a plain-English product promise, current verified scope/status, demo/source actions.
2. Authentic image/video poster with caption and alternative text, stated revision or historical context.
3. Problem, users, constraints, individual role and collaborators (confirm actual ownership). Stack and verified dates in quiet metadata.
4. Three-step user journey with real screenshots and captions. Avoid generated product mockups, invented users or edited factual UI.
5. System context: actual components, arrows with semantic explanation and ordered text equivalent. Distinguish confirmed deployment vs local.
6. Three engineering decisions where support exists: real problem → implemented choice → why → trade-off → limitation → evidence source/commit/test; missing reasoning is an owner question, not fabricated rationale.
7. Reliability, permissions, validation, failure paths and recovery only where implemented and checked. Show failures and limits rather than absolute guarantees.
8. Results with verified evidence only: dated environment, workload, configuration, reproducible command/result, distribution/error rate where relevant. No invented metrics, zero placeholder numbers or claims of production capacity from local tests. Show qualitative verified functionality if metrics unavailable.
9. Reflection and future direction: owner-confirmed learning and clearly labeled planned work, not feature claims.
10. Next case and back to work, persistent clear contact route. Case-specific metadata, Open Graph and sitemap planned for Phase 4/6/8; no premature production routes.

### 4.2 PrepStack — flagship
**Title:** A study plan that fits the time you have.  
**User promise:** Interview preparation organized around available time, rather than a pile of unrelated material.
- Intro shows real plan/dashboard state only if verified; historical screenshot may be a marked design reference. Live https://prepstack-ss.vercel.app/ ; source https://github.com/SahilSameer18/prepstack
- Journey: set goal/time → review generated daily or weekly plan and study material → adjust plan or explore role analysis if supported. Capture PS-01/02 first; PS-03/04 require authorized verified states.
- Architecture: browser → API → actual data store; verified AI boundary. Show where deterministic schedule/scoring ends and AI assistance begins. No invented service topology.
- Decision 1 deterministic planning: verified task generation constraints; decision 2 preview before save: confirmation/history behavior and actual limitations; decision 3 role analysis: distinguish extraction/model output from code-derived score and validation. E02/E03 gate.
- Reliability: investigate stale preview, permission boundaries, validation, conflict, unavailable model; source/test actual response; no hallucination-free or hiring-probability guarantee. Fictional examples only.
- E01 benchmark numbers excluded until method, workload, commit, environment and outputs checked. Local test not production capacity.
- Distinguish shipped, experimental, pending. Reflection reviewed by owner. Next → InForge.

### 4.3 InForge — focused inbox workflow
**Title for current evidence:** AI-assisted Gmail triage. Proposed deeper heading “Gmail triage with a human review step” only when E04 confirms.  
**User promise:** AI assistance for organizing email workflows. Live https://inforge-s.vercel.app/ ; source https://github.com/SahilSameer18/InForge
- Public landing capture is product context, not proof of OAuth or inbox changes. IF-01 current; IF-02/03 need authorized fictional/sample inbox and evidence.
- Candidate journey (not publication copy): proposed inbox action → rule and approval → audit/recovery only after checking sources.
- Candidate topology: Gmail notification/sync → rule/AI proposal → approve/allow/block → background work → audit/recovery; verify actual ordering, components, permissions and boundaries. In past source-content access was declined; do not retry without authorization.
- Decision slots E04/E05: policy outside model output; actual queued work/retry/backoff/duplicates; exact audit and compensating/undo boundaries. Do not assert these before verification.
- Investigate OAuth/network/model output failure, retries and irreversible actions only with permission; no real private inbox or credentials. Confidence thresholds not accuracy or proof of safety. Historical ~2.3s and 41 suites excluded until verified. Cold-start caveat only after current observation.
- Use a deliberately shorter factual case if evidence remains pending. Next → VaultDrive.

### 4.4 VaultDrive — trustworthy file workflows
**Title:** File storage with organization and recovery.  
**User promise:** Organize uploads in folders and recover supported deleted content. Live https://vaultdrive-s.vercel.app/ ; source https://github.com/SahilSameer18/vaultDrive
- VD-01 public context; VD-02/03/04 actual upload, folder/sharing, trash/restore only from authorized disposable content. Never publish active signed/private links.
- Journey: upload fictional files → organize folders/access → trash and restore supported items.
- Architecture: actual client/application server/storage-provider interaction, trust boundaries, metadata update and quota accounting; verify exact components.
- Decisions E06/E07: direct upload keeping file bytes off app server where implemented; confirmation checks/reservation/provider metadata and duplicate/error cases; explicit folder/trash restoration rules. Show exact scenario and limitation; no universal recovery or exactly-once promise.
- Failure review: oversized/quota input, invalid metadata, failure/duplicate confirmation, separately removed children, permanent deletion. No invented rollback behavior.
- E08 100MB and 70 tests excluded until current config/output verified; do not publish batching/chunk details without source context. Next → PrepStack.

### 4.5 Interaction/state boards to deliver
- Desktop dock default/hover/focus/current/light/dark/compact, mobile More closed/open/active; keyboard Escape, focus return, touch targets and safe area.
- Disclosure closed/open, rapid toggle, keyboard; if disabled state legitimately needed explain why. Expanded content normal flow.
- Diagram initial, selected node, visible explanation and static text version; no automatic focus shift on scroll. Button semantics instead of hover-only.
- Copy email idle, success “Email address copied.” and failure “Could not copy. Please copy it manually.” Readable address always, no pretend success; status announcement and reset/timer cleanup.
- Image loading geometry, failed image with meaningful alt/fallback and source link; intentional placeholder not fake UI.
- Poster initial/loading scene/ready/failed or context loss with no layout jump; reduced/touch/no-JS static version. No loader that blocks content.
- Incomplete evidence state is an internal design note, not a public feature teaser. 404: calm branded heading, explanation, Home/Work; route error: retry if meaningful, back navigation; no speculative authentication/forms.
- Case navigation ordinary link on keyboard/touch/reduced/unsupported, immediate Back/forward and preserved scroll/focus. Deep link works without animation.
- Export all three complete cases desktop and phone plus representative tablet/320px and interaction states; link exact source/frames from handoff.

## 5. P3-07 — Motion system and all 35 motion cards

Motion is coordinated choreography, not a collection of effects. Priority moments: original opening, flagship product discovery, closing. Reading remains calm. Use a single motion preference policy for full desktop, lightweight touch, reduced and static/failure. Do not change M01–M35 identifiers.

| Token | Starting target |
|---|---:|
| Press feedback | 100ms |
| Current indicator / underline / arrow | 180–220ms |
| Hover / project zoom | 250–350ms |
| Magnetic settle | 380ms (250–450ms bounded) |
| Group / paragraph reveal | 400–500ms |
| Heading line mask | 550–700ms |
| Image mask / wipe | 650–900ms |
| Theme boundary | 250–450ms |
| Hero original | original exact timing, not replacement target |
| Contact composition | up to 900–1400ms, CTA usable from beginning |
| Scene poster crossfade | 200–300ms |
| Optional route enhancement | 250–400ms, no navigation wait |

Easing: use ease-out (power2.out/power3.out for finite entrances), power2.inOut for coordinated transition, near-linear scrub, simple CSS ease-out for hover/press. Avoid overshoot unless purposefully reviewed and small. Stagger 45–70ms within a small group (max four to six related elements, total entry under ~800–1000ms); never global index delay. Reveal once, avoid opacity zero for essential interactive content in baseline. Prefer transform/opacity; reserve clipping for selected masks; no blanket blur or persistent filter. Keep layout reserved; isolate inner transforms. Trigger around top 85% viewport as starting default, adapt to short height, anchor and fast scroll. No animation on initial failure/JS disabled; reduced motion immediate state. No repeated forced layout in pointer event.

### 5.A Signature choreography — how effects serve each scene
| Scene | Enter / scroll | Everyday interaction | Exit / fallback |
|---|---|---|---|
| Hero | M01/M02 original; M24 only after settled and approved comparison | original name/portrait preserved, M04–07 and M25 unobtrusive | M03 coordinated chapter palette change, native skip and immediate static fallback |
| Work | M11 title; M29 one bounded flagship scroll progression; M30 verified shots; M21 optional lazy depth | M09 zoom on selected media, M05/M25 CTA, M19/M34 conditional case navigation | M10 selective masks for supporting project images, normal flow and complete poster trace |
| Experience | M11 heading, M17 fine copper line and grouped two stories | M32 native disclosure enhancement, optional M31 sticky role only on comfortable desktop | no pin, no perpetual animated timeline, normal mobile flow |
| Expertise | M11 heading and M12 grouped capability reveal, M18/M33 relevant path on user selection | focusable nodes, static semantic alternative, M13 selected state | no duplicate network animation or WebGL by default (M22 off) |
| About/Education | M10 controlled portrait mask, M27 small depth if desired, M14 quiet education line | direct résumé and anchor | leave portrait settled; no competing name intro, theme boundary |
| Contact | M15 large closing line reveal; M03 theme | M06/M25 on eligible CTA, M20 copy/back to top immediate | final readable composition; M23 and M35 off by default |

Use a storyboard timeline for every chapter: starting state (settled baseline for no-JS), first frame, focus-visible state, reveal midpoint, end, fast-scroll/interrupt and mobile alternatives. Sense of cinema comes from clear visual sequence, foreground/background transition timing and screen composition; do not layer all plausible effects together. Pin scrub is a narrative tool only; scroll reveal is selective, grouped and finite; CSS line wipes, masks, restrained parallax and hover are accents. Do not add scroll snapping, full-page page-turn, image distortion, cursor replacement or mandatory horizontal scroll. Leave quiet zones for reading. GSAP/ScrollTrigger/Lenis are the approved shared motion controls; Three.js/R3F/Drei remain optional progressive rendering stack, not three additional compulsory effects.

### 5.1 Complete inventory (design decisions; detailed reference frames to be produced)
| ID | Effect/location | Decision and concrete behavior | Verify |
|---|---|---|---|
| M01 | Portrait opening | Protected, original crop/scale/keyframes; interrupt to settled state on user input; no new hero Canvas or scroll lock | continuous original comparison/input |
| M02 | SAHIL/SAMEER reveal | Protected original face/timing; single accessible name; preserve layout; no new split effect unless needed to preserve original | keyboard, SR, resize, font load |
| M03 | Theme morph | Build coordinated surfaces/foreground/accent/nav/focus, 250–450ms; use instant safe foreground if interpolation fails contrast | sampled colors |
| M04 | Floating dock | Build active movement 180–220ms; scroll-aware, width/height modes; stable key targets | anchors/history/keyboard |
| M05 | Link/nav hover | Build underline and inner arrow +2–4px 180–220ms; focus equivalent; no hover-only text | rapid hover/focus |
| M06 | Magnet | Refine max small displacement (~4–8px), reusable spring/quickTo, cached bounds; stationary hit target; reset on leave/blur | T37 touch/edge |
| M07 | Cursor | Conditional fine hover only, native semantics; quickTo, relatedTarget delegation, clear leave/blur; no dependence | nested links, runtime preference |
| M08 | Progress | Build unobtrusive native scroll range, responsive document length; no pushing history; reduced static/instant | end/short/resize |
| M09 | Project zoom | Build inner image 1.02–1.045, 250–350ms, keep caption/CTA stable, sharp source | DPR/hover/focus |
| M10 | Image wipe | Build selective 650–900ms mask; settled media visible if no JS; reserve frame | T34/T35 |
| M11 | Heading reveal | Build masked lines y to neutral 550–700ms, 45–70ms stagger; single semantic heading; no clipping at zoom | font-load/SR |
| M12 | Copy reveal | Selective grouped 400–500ms, small travel 8–16px, no parent/child double reveal; readable baseline | fast scroll/anchors |
| M13 | Skills | Build meaningful node/selection feedback 180–300ms; no fake hover click | keyboard/touch |
| M14 | Education | Quiet row/border reveal once; plain reading content, no false click affordance | focus/order |
| M15 | Closing | Build line masks, scale 1.015→1 maximum, up to 900–1400ms composition; immediate contact | phone, copy |
| M16 | Status pulse | Reject continuous pulse. Static accurate status only if verified | no misleading availability |
| M17 | Experience line | Build copper stroke 0→1 as relevant rows enter; 400–600ms groups, static complete line otherwise | reduced/focus |
| M18 | Architecture flow | Build user-driven highlights ~180–300ms, real node data with text | keyboard/touch |
| M19 | Case transition | Conditional 250–400ms shared continuity, no wait before navigation; native fallback | deep link/back/error |
| M20 | Copy/back to top | Immediate semantics/copy result, 150–220ms feedback; native scroll if reduced, timer cleanup | repeat/no Clipboard |
| M21 | 3D flagship | Pilot only; poster first, lazy scene, 200–300ms crossfade, shared progress, 3–5° pointer cap | T25–T30 |
| M22 | 3D expertise | Conditional off; only if clarity beats 2D and passes independent budget; explicit opt-in | T25–T30/T38 |
| M23 | Contact atmospheric 3D | Conditional off, prefer CSS/static, never interferes with CTA | T25–T30 |
| M24 | Hero exit depth | Conditional after original settles, y −12 to −20px, max 1.015 scale during first 25–35% exit, scrub ~0.3s; no new pin | T31/T35 |
| M25 | Press/fill/arrow | Build stable button, 100ms press, 180–220ms arrow, 250–300ms fill; focus immediately | T37 |
| M26 | Curtain/SVG | Selective wipe M10, one optional boundary mask if safe; no blocking or clipping interactive text | T34/T35 |
| M27 | Layered parallax | Measured fine desktop only; inner layer ±12–24px across viewport, neutral mobile | T35 |
| M28 | Media tilt | Conditional inner media ≤3°, 250–350ms settle; stable hit target; disable if quality suffers | T35/T37 |
| M29 | Bounded pin scrub | Build one PrepStack stage only; 0.8–1.2 viewport heights, reverse, natural scroll, no snapping | T31–T33 |
| M30 | Verified screenshot sequence | Five shots, real states, 2D equivalent; only verified counter numbers, visible immediately | T33/T40 |
| M31 | Experience sticky | Native desktop sticky only where height and zoom fit; mobile linear; not a GSAP pin | T36 |
| M32 | Disclosure | Immediate aria-expanded/details state; optional measured height transition 200–300ms, finish/cancel on fast toggle | T36/T37 |
| M33 | SVG path | Real node activation, optional finite 500–750ms stroke; accessible controls and text | T38 |
| M34 | Layout/shared element | Conditional GSAP Flip or supported route transition if history/focus stable; 250–400ms no wait | T39 |
| M35 | Velocity shader | Experimental off by default; decorative only, never distort text or product screenshot; strict GPU gate | T35/T40 |

M01/M02 preserve existing code/creative timing; do not replace with arbitrary 1400ms intro. Original opening comparison is an outstanding baseline requirement. Nonblocking behavior, repeat visit policy, and fixes must preserve the signature; short rerun or once-per-session only with owner approval after comparing original. Skips and interruption always settle, including anchor navigation.

### 5.2 Animation engineering handoff (implementation later)
- CSS for simple hover/focus/press; GSAP for complex choreographed timeline; ScrollTrigger for measured viewport triggers and single bounded pin; Lenis only when desktop full-motion eligible and demonstrable benefit. No second competing DOM motion library; no new package in phase 3. Approved future stack: GSAP, ScrollTrigger, Lenis, Three.js, React Three Fiber, Drei.
- One GSAP context per owning section/root, scoped matchMedia with runtime media changes and cleanup. Revert owned timelines/triggers, remove ticker/observer/listener/RAF/timers, restore inline styles; never kill global ScrollTriggers. Protect StrictMode/remount and route changes.
- Lenis native mobile/reduced/no-JS fallback; one instance, normalized ticker seconds→ms, scroll update integration, anchor/history honored, no scroll locking during intro, native speed for important navigation; test runtime changes. Stop and unregister on cleanup.
- Separate theme and active nav based on actual section position. Avoid independent background vs foreground morph that produces low contrast.
- Use GSAP quickTo reusable cursor/magnet tweens, pointer capability queries, geometry cached on resize/font changes, stable outer click target; never intercept default input. Cursor never replaces native functionality. Reset on route/blur.
- Separate outer layout, mask, inner transform and pointer wrapper; one owner per transform; avoid nesting animated headings/paragraphs. Use measured ScrollTrigger refresh after assets/fonts/resize (debounced), not on every frame; no forced layout loop.
- Static SSR content fully visible and navigable. Decorative enhancement sets initial state only once mounted/ready; recover visible settled state on initialization errors, reduced preference, route interruption. Focus not obscured, no duplicate announcements or reading order changes.
- No continuous offscreen effects. Keep 60Hz target where feasible, trace 16.7ms frame budget, p95 frame times and dropped frames; do not promise FPS from screenshot.

### 5.3 Deliverable: one card per M ID
Record title/ID, purpose, chapter, protected/build/conditional/rejected, baseline reference and still frames (start/intermediate/end), trigger/start/end, timing/easing/stagger or scroll range, target property/owner and other layers, input interruption and focus stability, desktop/touch/reduced/static/error, accessibility semantics, dependencies, cleanup, test IDs, provisional resource/trace budget, owner review status. Test reverse, fast scroll, deep links, viewport change and reload. Export short actual design recordings or storyboard strips; static homepage preview is not motion verification.

## 6. P3-08 — PrepStack flagship cinematic exhibit

“The Product in Motion” / Signature gallery: purpose is to explain a real workflow, not to advertise Three.js. Static HTML initial layout, authentic high-resolution product poster with reserved aspect ratio, accessible title/benefit/actions outside optional Canvas, then 2D flow and optional 3D enhancement. No fake product screens. Use PS-01–04 only as available/verified (E01–E03); substitute another verified actual state or document pending evidence, not invented UI.

| Progress | Shot | Frame / composition | Motion |
|---|---|---|---|
| 0–15% | Entrance | Product name/promise already readable, poster/gallery frame matte noir/copper, grounded on dark floor, directional warm light, screenshot sharp/front-facing | mask 650–900ms where suitable; ready Canvas crossfade 200–300ms; slight camera approach |
| 15–40% | Learning journey | Real plan/practice state frontal, one second verified plane | modest dolly/pan; secondary layer 12–24px; readable crop |
| 40–65% | Intelligence | Two verified actual states (Role Analyzer / regeneration only if verified); AI vs deterministic distinction | restrained masks and depth changes, no rapid cuts |
| 65–85% | Engineering | Real architectural/trade-off/evidence panel, no invented metrics | copper relationship trace, camera settles, label highlight, semantic explanation outside scene |
| 85–100% | Release | Return to frontal frame opening into InForge/VaultDrive rows; CTA already available | natural release from pin, no snap/delay |

Capture boundary screenshots 0/15/40/65/85/100% in both supported and poster modes. Storyboard camera/plane/material/light geometry, exact camera positions only after measured mockup; initial reference perspective restrained, pointer rotation max 3–5°, 250–450ms settle, no automatic orbit, giant spin, shader spectacle or shadow-heavy materials. Use same normalized progress for DOM and optional R3F; refs not React setState every frame. One transform owner per object. Camera and shot markers reversible. High-res product plane must face front enough for text. Avoid screenshot distortion.

**Signature gallery design and storyboard frames:** At 1440 reference stage width ~1288, height ~800; in mobile ~390×300. Use actual responsive dimensions, poster plane about 82% desktop / 89% mobile, true aspect ratio, no re-rendering the product interface. Five shots must feel like one continuous directed product exhibit, not unrelated presentation slides. At progress 0/15% show full product/context and accessible actions; 40% feature shot with actual verified workflow if available (otherwise keep public poster and show only verified explanatory text); 65% carefully highlight confirmed feature boundaries; 85% settle into real engineering explanation with accessible HTML label; 100% return to a clear frontal screen, release toward InForge. Show matching static stills in order. Depth is restrained camera approach and modest light/material response, no 360° turn, forced dramatic angles, dynamic blur, fake glass or cinematic lighting over important UI. Keep screen text high fidelity and use a click-to-enlarge authentic capture where needed. Store storyboard refs with real image provenance. Produce desktop progress strip, short-height behavior, mobile static gallery and failure/reduced mode, not just a single renderer screenshot.

**Pin engineering:** exactly one eligible homepage pin, PrepStack only, natural scroll and reversible, start desktop ~1024px wide / 720px high with fine pointer+hover, full motion, normal text fit; verify actual viewport/dock. Prototype range 0.8–1.2 viewport heights, scrub ~0.3s starting point, no snap, no forced scroll/wheel/touch interception or extra pins. Measure layout/spacer/focus/anchor behavior. Deep links/back/forward/fast scroll should resolve correct shot and content. Resize/route cleanup must remove spacer/restore focus. Short/zoomed/touch/reduced/low capability → natural flow. Prefer sticky media plus normal scrolling text, or no pin, if the pin fails accessibility/performance.

**Mandatory 2D alternative:** optimized meaningful poster plus 2–3 real feature stills/captions in reading order. Phone native stacked, optional explicit previous/next controllable gallery only if it genuinely helps; no auto/play drag-only. Content/links present regardless of loading; optional DOM pin with same story if WebGL unavailable and pin suitable. No accessibility duplication, no live announcements per scroll. Loading scene optional, geometry reserved, failed/context lost returns to poster instantly and keeps links.

**Resource and performance gates:** one active Canvas max, lazy mount near viewport after core content usable; no hero or full-page Canvas, no remote HDR by default. R3F demand rendering; invalidate only when progress or input changes, stop while hidden/offscreen, release textures/geometries/materials/listeners on teardown/context loss. Start DPR cap 1.5 desktop; 1.0 tested low tier/opt-in touch; adapt down. ≤30 draw calls/≤50k visible triangles starting constraints; use simple planes/material/lighting, no real-time shadows/postprocessing/reflections initially. Optional scene compressed JS ≤500KB and additional optimized scene assets ≤500KB, separate from initial core budget; measure encoded transfers and decoded texture memory. 60Hz aspiration / 16.7ms frame; if sustained below ~45 FPS on tested tiers, simplify, opt-in or static. Compare with scene off and protect CWV, scroll and original intro; no claim of pass until real trace. No compulsory mobile 3D.

**Execution sequence:** Phase 4 static scene and fallbacks → Phase 5 DOM pin first, then lazy R3F pilot after scroll tests → Phase 6 verified capture/content/evidence → Phase 7 real device/scroll/3D tests T25–T40. Extra R3F experiences (M22/M23) and velocity shader M35 remain conditional, not required to launch. Drei only for helpers genuinely needed; no new package install during design. Poster equivalent is fully acceptable final outcome if scene fails.

## 7. P3-09 — Review and acceptance criteria

Design review targets, not production pass. Capture exact requested and actual dimensions, font versions, screenshot source/crops, selected states and measured contrast. Record fail/blocker with impact, fix/owner, evidence and retest; preserve A01–A76, E01–E11, M01–M35 and T IDs from master rather than renumber. Check audit and Phase 1 outstanding gates (continuous original hero recording, full reflow/motion). Do not advance Phase 4 until full creative approval.

### 7.1 Viewport and interaction matrix

- Phones 320, 360, 375, 390, 430, 480px. Primary 390×844, narrow 320×568.
- Tablet 600/601, 768×1024, 899/900/901px; compact nav 900–1199, 1024 widths; landscape and short heights.
- Desktop 1280, 1366×768, 1440×900, 1920, 2560px; height-limited dock, DPR 1/2/3.
- Chrome/Firefox/Safari/Edge, representative mid-range Android/iOS; touch, mouse, keyboard, screen reader; native browser zoom 200%, reflow at 320 CSS px. OS preference change, browser UI/keyboard, safe area, slow network and CPU, no JS/failed media, back/forward, direct route/anchor and fast scroll.
- These are design targets; actual production proof in Phase 7. Review 600/900 boundary overlap, fixed mobile portrait/surname offsets, resume missing on mobile, too-dense dock, safe area, tall desktop dock, horizontal overflow masking, too-small link targets, contact heading/arrow overlap and two-column compression. Protected hero changes need approval after baseline comparison.

### 7.2 Quality and feasibility budgets

- WCAG 2.2 AA target: normal text ≥4.5:1, large text ≥3:1, relevant UI graphical/non-text ≥3:1; meet applicable reflow, focus not obscured, keyboard, accessible name and motion controls. Internal hit target ≥44×44, not misrepresent WCAG AA's 24px criterion and exceptions. Do not use color alone or animate through illegible intermediate colors.
- Real assets crisp at intended DPR. Check image natural/rendered widths, intrinsic proportions, alt, actual crops; avoid overcompressed screenshot text, update stale photos only with approval.
- Core Web Vitals good thresholds: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at 75th percentile field data when available (lab separately labeled). No fabricated field data. Production budget starting targets: compressed first-load JS ≤200KB or justified no regression vs measured baseline, CSS ≤50KB, LCP portrait ≤250KB desktop/≤130KB mobile where quality allows, critical fonts ≤120KB, initial transferred above-fold ≤650KB desktop/≤450KB mobile. Lazy route/media and optional 3D measured separately. Next/image correct sizes, avoid duplicate portrait loads; verify 749px vs 982px historical PrepStack mismatch. Actual optimized WOFF2 not preview TTF. No global overflow-x hidden as substitute for fixing reflow.
- Test visually that motion does not obscure essential text/actions or compromise reading; no hidden focus, repetitive blur, continuous offscreen effects, unnecessary animations, broken identity, layout shift or stuck overlays. Track frame budgets; compare static fallback.
- Four audience journeys: first 3s visual quality; 10s role/resume; 30s product purpose; 60s real scope/technical decisions; direct contact. Run representative tasks: find resume, explain project value, locate contribution and code, reach email, explore case, navigate on mobile/no motion. Times are design intentions not verified visitor behavior.
- Score rubric already approved for comparison: identity 25%, recruiter clarity/readability 20%, story/proof 20%, mobile 15%, motion potential 10%, implementation risk 10%. Subjective ambition ≥9.5/10 per discipline, no global top 0.1% claim or guarantee of reaction/hiring. Score actual frames and note evidence limitations; use external feedback in post-eight-phase refinement.

### 7.3 Signature Edition artistic and interaction acceptance gates
Review actual layout exports alongside both new concept boards (not pixel-perfect blind imitation). Record concrete comparison by chapter: hierarchy, letter shape/weight/optical size, wraps/descenders, focal point, grid/proportion, image sharpness, density, surface and accent, alignment, helpful content/action and transition to next chapter. Hero baseline comparison is stricter than all other design reference comparisons.
- Desktop 1440: clearly recognizable original opening; full gallery distinct from supporting asymmetric spreads; dossier Experience; full-width system exhibit; editorial genuine portrait; dramatic readable close.
- Phone 390 and 320: all sections recognizable, no clipped serif descenders/italic, meaningful reading order; no stage requiring drag or pin; sufficient safe-area and stable touch hit zones. Test 200% zoom and short landscape; no hidden controls or squeezed multi-column cards.
- Verify font render at 1×/2× DPR, high contrast and reduced preferences; compare actual screen visual quality, not font name alone. Confirm editorial copper does not reduce CTA readability.
- Full-page composition must feel paced and deliberate: no filler gaps, repetitive giant headings or identical grid cards, no ornamental UI without a purpose. Compare quiet reading versus three dramatic scenes.
- Storyboard review covers time, scroll, rapid interaction, reverse, breakpoints, failure and static variants. Native links, footer, contact and resume are immediately reachable. Prohibit animation from hiding the only text or control.
- Use review-only real browser recordings and frame checks to adjudicate the “super smooth” ambition; static PNG cannot prove it. Where a richer effect doesn't outperform simple HTML, choose simpler. If tests unavailable, mark blocked, not passed.
- Invite the owner to evaluate whether each audience can complete representative tasks and whether the whole site looks like Sahil's own product identity; use post-eight-phase studio plan for independent comparative feedback, not as excuse to defer Phase 3 basics.

## 8. P3-10 — Handoff, deliverables and sign-off

| Path / artifact | Contents |
|---|---|
| improve/design/brief.md | Existing brief, baseline, evidence inputs and owner-approved A+ foundation plus selected Signature Edition refinement |
| improve/design/concepts/ | Preserve original 27 concepts and A+ corrective slice/export history |
| improve/design/system.md | Canonical tokens, type samples, licensed sources, color checks, grid/component examples |
| improve/design/layouts/ | Review-only local HTML/CSS or design boards; full homepage, three cases, state and responsive exports with dimension/source manifest |
| improve/design/motion-storyboard.md | M01–M35 cards with frame refs, flagship five-shot 2D/3D/poster, original filmed references |
| improve/design/handoff.md | Index, font/crop/size details, decision log, review results and explicit approval |
| improve/PHASE_3.md, STATUS.md, TASKS.md, DECISIONS.md | Truthful progress, selected/rejected options, task acceptance evidence, approvals |
| improve/content/evidence.md and assets.md | Verified claims, ownership, capture sources/revisions/permission, excluded evidence and follow-up |

Review-only work outside src/app; no production styling edits, new packages, deployments or unsolicited commits. A local HTML preview must be reproducible and use actual fonts/assets, no external tracking. Full design approval Gate B includes desktop/mobile homepage, three cases, representative tablet/short-height and narrow frames, all state boards, motion storyboards and technical feasibility notes. Keep remaining blocker and next action obvious.

### 8.1 Completion checklist (do not mark from this document alone)
- [x] A+ creative foundation approved (D022).
- [x] Signature Edition direction selected in chat (record actual decision in repository).
- [ ] Signature desktop/mobile art-direction boards compared against real rebuilt previews; not automatically a Gate B pass.
- [ ] P3-03 twelve corrective items reviewed with updated exports; acceptance not implied by foundation approval.
- [ ] Original 27 concepts preserved and evaluated; baseline and current branch pinned.
- [ ] Hero unchanged, continuous original desktop/mobile recording retained, any creative changes separately approved.
- [ ] Actual Barlow/Bodoni/Newsreader/Courier font samples rendered, versions/license/fallback documented.
- [ ] Light/dark palette and all actual text/UI contrast checks recorded.
- [ ] Spacing/grid/size/reflow/layer hierarchy and component-state guide complete.
- [ ] Full six-chapter desktop homepage export.
- [ ] Full six-chapter phone homepage export, mobile resume and safe-area actions.
- [ ] 320px, tablet, short desktop and compact nav previews reviewed.
- [ ] All seven anchors, navigation and More states planned.
- [ ] PrepStack public landing vs authenticated media distinguished; successful verified states queued.
- [ ] Full gallery width, front-facing real PrepStack poster, qualified three-part proof strip, separately composed InForge and VaultDrive editorial exhibits.
- [ ] Signature typography scales, architectural noir palette, stage-only light/material/edge details, image bleed and chapter rhythm tested.
- [ ] Experience actual role/date/employer/scope reviewed, no unsupported claims.
- [ ] Expertise capabilities and accurate semantic 2D diagram/text alternative.
- [ ] About/Education correct facts, portrait and contact copy reviewed.
- [ ] Three distinct Signature Edition case study layouts/responsive exports; real evidence and source/role/trade-off specifics preserved.
- [ ] Menu/disclosure/copy/focus/error/media/scene states rendered.
- [ ] M01–M35 motion cards complete and explicitly categorized, Signature chapter choreography with quiet reading areas, no unapproved new intro or additional mandatory pins.
- [ ] Five-shot flagship frames at all six boundaries, 2D/poster alternative.
- [ ] Pin range/eligibility/interrupt/reverse/cleanup and 3D budgets documented.
- [ ] Full touch/reduced/static/failure storyboards and keyboard behavior.
- [ ] Real contrast, readability, layout and budget feasibility checked; limitations recorded.
- [ ] Handoff manifest/source/revisions/asset rights/test IDs all linked.
- [ ] Explicit Gate B approval or exact changes recorded; Phase 1 open issues not silently passed.
- [ ] Clear Phase 4 handoff with remaining content/production tests assigned; no premature launch.

### 8.2 What we deliberately do not do in Phase 3
| Choice | Decision |
|---|---|
| GSAP / ScrollTrigger / Lenis | Existing/approved toolchain, design timelines now, code in assigned phase |
| Three.js / R3F / Drei | Approved future pilot stack, not mandatory everywhere, install/integrate in later authorized phase |
| New motion library or component kit | No; use CSS and existing stack |
| Shader distortion, new contact 3D, 3D expertise | Optional quality gates, off by default |
| Recreate award-winning layout | No; apply research principles with original composition |
| Change original portrait/name animation | No unless explicit owner approval and comparison |
| New high-impact numbers, employer material, private inbox | No; evidence and permissions first |
| Repeat research/three unrelated concepts | No, this is the research handoff; validate actual design and sources as necessary |
| New studio-level refinement plan | Already separate post-eight-phase plan; do not collapse into Phase 3 |
| Claim completed Phase 3 or publish | No; current doc and previews are proposed review artifacts |

## 9. Research reference register

Research references below support recommendations, not copied layouts or universal design rules. External source URLs retained from research; GitHub documents control portfolio-specific truth. Library master and studio-level refinement are separate authoritative plans. These are the references for the laptop agent; it should consult specific official docs for implementation/version differences as needed, not redo the creative research.

| Reference | URL | Relevant decision |
|---|---|---|
| Locomotive, Editorial New | https://locomotive.ca/en/work/editorial-new | Award-recognized editorial type experience, restrained identity |
| Instrument, Oura | https://www.instrument.com/work/oura-smart-ring | Communicate complex technology through user value |
| Production Type, Newsreader | https://productiontype.com/font/newsreader | Screen-oriented serif reading family |
| Newsreader source/license | https://github.com/productiontype/Newsreader | Variable font, OFL and assets |
| Google Fonts, Bodoni Moda source | https://github.com/google/fonts/tree/main/ofl/bodonimoda | Display serif and variable optical size |
| Bodoni project source | https://github.com/indestructible-type/Bodoni | Typeface origins and license |
| Courier Prime | https://quoteunquoteapps.com/courierprime/ | Readable screenplay-derived mono |
| Courier Prime source | https://github.com/quoteunquoteapps/CourierPrime | License and files |
| Typewolf, Dirty Vine | https://www.typewolf.com/site-of-the-day/dirty-vine | Editorial type pairing inspiration |
| Typewolf, Elena Scott | https://www.typewolf.com/site-of-the-day/elena-scott | Serif character and personal editorial identity |
| Typewolf, Every | https://www.typewolf.com/site-of-the-day/every-2025 | Typography-led publication composition |
| Dokle, Huy Phan | https://dokle.design/awards/huy-phan-portfolio-typography-one-red-serif | Distinctive typography-led portfolio reference |
| Instrument Serif | https://github.com/Instrument/instrument-serif | Considered alternative, not selected |
| Source Serif | https://adobe-fonts.github.io/source-serif/ | Considered alternative, not selected |
| Cormorant | https://github.com/CatharsisFonts/Cormorant | Considered alternative, not selected |
| IBM Plex | https://github.com/IBM/plex | Considered alternative, not selected |
| Fontsource Italiana | https://fontsource.org/fonts/italiana/about | Classification, display role; not selected |
| Adobe Barlow Condensed | https://fonts.adobe.com/fonts/barlow-condensed | Protected original hero, not new body face |
| Material layout | https://m2.material.io/design/layout/understanding-layout.html | Responsive column/grid concepts |
| IBM Carbon typography | https://www.carbondesignsystem.com/building-blocks/foundations/typography/style-strategies | Productive vs expressive hierarchy |
| Nielsen Norman Group UX portfolios | https://www.nngroup.com/articles/ux-design-portfolios/ | Process, responsibility, decisions beyond output |
| GSAP ScrollTrigger | https://gsap.com/docs/v3/Plugins/ScrollTrigger/ | Pin, scrub, trigger options and refresh |
| GSAP matchMedia | https://gsap.com/docs/v3/GSAP/gsap.matchMedia%28%29/ | Scoped responsive/reduced motion setup/revert |
| GSAP quickTo | https://gsap.com/docs/v3/GSAP/gsap.quickTo%28%29/ | Reusable pointer tweens |
| GSAP Flip | https://gsap.com/docs/v3/Plugins/Flip/ | Conditional layout continuity |
| Lenis | https://github.com/darkroomengineering/lenis | Smooth scrolling integration and native alternatives |
| R3F performance | https://r3f.docs.pmnd.rs/advanced/scaling-performance | Demand rendering, resource and adaptive quality |
| R3F docs | https://r3f.docs.pmnd.rs/ | React integration |
| Drei | https://github.com/pmndrs/drei | Selective utility helpers |
| Three.js manual | https://threejs.org/manual/ | Rendering and resource lifecycle |
| WCAG | https://www.w3.org/TR/WCAG/ | Accessibility targets and requirements |
| Web Vitals | https://web.dev/articles/vitals | LCP, INP, CLS |
| Font best practices | https://web.dev/articles/font-best-practices | Subsetting and critical fonts |
| Next.js fonts (Pages) | https://nextjs.org/docs/pages/getting-started/fonts | Research reference; check App Router equivalent |
| Next.js fonts (App) | https://nextjs.org/docs/app/getting-started/fonts | Self-hosting implementation reference |
| MDN optical sizing | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-optical-sizing | Variable font opsz sizing |

### Signature Edition additional research register
| Reference | URL | Relevant decision |
|---|---|---|
| N4 Studio — Arqui9 award | https://www.n4.studio/feed/arqui9-wins-awwwards-site-of-the-day | Architectural gallery art direction, distinct large media |
| Codrops — Eduard Bodak | https://tympanus.net/codrops/2025/07/29/built-to-move-a-closer-look-at-the-animations-behind-eduard-bodaks-portfolio/ | Choreographed portfolio motion |
| Codrops — Dondré Green | https://tympanus.net/codrops/2025/01/07/case-study-dondre-green/ | Personal storytelling and genuine portrait identity |
| Codrops — Podium | https://tympanus.net/codrops/2026/06/23/podium-building-a-website-where-running-becomes-storytelling/ | Story-driven scroll sequencing |
| Codrops — Two Portfolios, One Process | https://tympanus.net/codrops/2025/12/02/two-portfolios-one-process-where-design-motion-and-code-come-together/ | Art direction, motion and code together |
| Codrops — The Spark | https://tympanus.net/codrops/2026/01/09/the-spark-engineering-an-immersive-story-first-web-experience/ | Story-first immersive engineering |
| Codrops — Layered Zoom | https://tympanus.net/codrops/2025/10/29/building-a-layered-zoom-scroll-effect-with-gsap-scrollsmoother-and-scrolltrigger/ | Layer depth/zoom idea; retain Lenis, no duplicate scroll engine |
| Bodoni Moda upstream info | https://github.com/google/fonts/blob/main/ofl/bodonimoda/upstream_info.md | Variable font source |
| Bodoni Moda OFL | https://github.com/google/fonts/blob/main/ofl/bodonimoda/OFL.txt | Verify and retain font license |
| Cormorant README | https://github.com/CatharsisFonts/Cormorant/blob/master/README.md | Considered classical alternative |
| Adobe Source Serif 4 Display | https://fonts.adobe.com/fonts/source-serif-4-display | Considered alternative |
| NN/g dark mode | https://www.nngroup.com/articles/dark-mode-users-issues/ | Avoid universal preference claims; test contrast, reading and glare |
| W3C contrast minimum | https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum | Validate actual text pairs and states |

Research is carried over from the earlier Signature Edition study; not a new live source verification for this file revision. Use principles, not copies of protected design assets.

### Repository reference index
- Latest branch reviewed: https://github.com/SahilSameer18/portfolio-2/tree/fb4149926656b33270f63e03d670e14ca545be21
- Previous approved foundation: https://github.com/SahilSameer18/portfolio-2/tree/8ebe222faf96c651bac1b91c512e243382c51154
- Latest design drafts: https://github.com/SahilSameer18/portfolio-2/tree/fb4149926656b33270f63e03d670e14ca545be21/improve/design/layouts
- New review tokens: https://github.com/SahilSameer18/portfolio-2/blob/fb4149926656b33270f63e03d670e14ca545be21/improve/design/system.css
- Owner decision D022: https://github.com/SahilSameer18/portfolio-2/blob/fb4149926656b33270f63e03d670e14ca545be21/improve/DECISIONS.md
- Recorded backend recheck: https://github.com/SahilSameer18/portfolio-2/blob/fb4149926656b33270f63e03d670e14ca545be21/improve/evidence/phase-1/corrective/public-backend-recheck.json
- Phase 3 source: https://github.com/SahilSameer18/portfolio-2/blob/redesign/improve/PHASE_3.md
- Master plan V4: https://github.com/SahilSameer18/portfolio-2/blob/redesign/improve/PORTFOLIO_3_0_ENGINEERING_ATELIER_MASTER_PLAN.md
- Draft copy: https://github.com/SahilSameer18/portfolio-2/blob/redesign/improve/content/copy.md
- Content map, evidence, assets and cases: https://github.com/SahilSameer18/portfolio-2/tree/redesign/improve/content
- Case outlines: https://github.com/SahilSameer18/portfolio-2/blob/redesign/improve/content/case-study-outlines.md
- Existing A+ refined concept: https://github.com/SahilSameer18/portfolio-2/tree/redesign/improve/design/concepts/refined
- Existing public portfolio: https://sahil-sameer-portfolio.vercel.app/

**Final instruction:** Build the selected design, not another generic mood board. Make every design choice concrete, preserve the hero and evidence, and review all six chapters, cases and motion together. Stop for Gate B owner approval before Phase 4. The attached static design references propose the full homepage composition and do not constitute finished responsive, animation, accessibility or performance tests.

## 10. Signature Edition homepage concept boards — review notes

- Desktop 1440 × 9258 PNG and phone 390 × 9182 PNG. Primary Signature Edition art direction; these are static concept boards, not screenshots of the committed HTML or the live site. Neither the longer board heights nor exact word wrapping are production requirements. Browser render, motion, accessibility and performance must be verified separately.
- `PORTFOLIO_SIGNATURE_EDITION_DESKTOP.png` — new full homepage art direction. Library reference: https://chatgpt.com/library?file_id=libfile_95b58b25de4c819194419f06cdcd769a&account_id=a6c658c2-c289-451f-9751-941ec22d3c38
- `PORTFOLIO_SIGNATURE_EDITION_MOBILE.png` — intentional phone composition. Library reference: https://chatgpt.com/library?file_id=libfile_a26ebeca4d04819189a0590127a22713&account_id=a6c658c2-c289-451f-9751-941ec22d3c38
- Actual local Bodoni Moda, Newsreader and Courier Prime instances used for the boards; original Barlow Condensed hero frozen frame retained. Phone preserves portrait/name and illustrates proposed supporting role/actions and five-action dock. Old desktop nav in frozen frame is not final nav. Do not reconstruct animation from a still; compare original continuous sequence.
- Authentic new About photo public/assets/sahil-about.png; actual D022 scope, role and date remain subject to final content confirmation. Workflow strips are conceptual, not a verified implementation ordering.
- New real PrepStack public landing poster from refined/media/prepstack-public.webp; InForge/VaultDrive genuine public media. No authenticated proof from these images; backend recorded suspension is not a fresh live result; no new metrics or outcomes.
- VaultDrive reservation → transfer → confirmation is source-qualified conceptual representation, not a verified complete service topology. All action labels are intended design only; PNG has no functioning animations or controls.
- Historical A+ V2 concept exports (1440 × 6198 and 390 × 7594) remain archived; current document supersedes old visual composition and color/scale decisions, preserves underlying evidence, cases, M IDs, audit and engineering requirements.
- No GitHub code, repository documentation, production dependencies or deployment changed in this revision. Laptop agent must implement review-only boards, capture real responsive designs and states, storyboards and feasibility checks. Gate B approval still required. Keep V4 eight-phase master and post-eight-phase studio refinement separate.

## 11. Laptop agent execution contract — do not skip

1. Read AGENTS.md, master plan, current phase files, decisions, evidence, current branch diff and this entire specification. Use both Signature PNGs; do not repeat creative research or concept-selection.
2. Record current branch/commit; preserve user's dirty work. Update design brief/decision log with Signature direction (not final sign-off). Keep V2 reference history.
3. Correct P3-03 and P3-04 as described; actual licensed type specimens, palette tests, responsive grid, component/state board, reproducible build. Resolve old style aliases outside protected hero; do not silently change hero to a serif name.
4. Implement full new review-only homepage composition, all six alternations, seven anchors, complete Work/Experience/Expertise/About/Contact details; verify desktop and mobile together. Export browser frames and compare them to the two Signature boards with explicit differences and rationale.
5. Complete actual three full case-study layouts/states including supported evidence and concise limitations; no invented proof. Render mobile and desktop, fix layout/focus/links.
6. Create M01–M35 individual storyboards and five-shot flagship board with six progress boundaries, all modes and exact timings/constraints. Keep original opening recording gate; document optional effects and performance fallback. No installation/production integration in Phase 3.
7. Run all design/browser/reflow/accessibility/contrast/interaction/feasibility checks applicable here; record real output/failures, source paths, screenshots and outstanding Phase 1/4/5/6/7 gates. Do not mark pass from this document or static mockup.
8. Update handoff and current task records, preserving historical IDs and old approved documents. Present full actual desktop/mobile homepage, cases, states and motion for owner review. Explicitly stop at Gate B; do not advance Phase 4, commit/push, deploy or alter production without authorization.

**Quality rule:** If something looks visually generic, improve composition and real content in the selected direction, not by adding decoration or effects. If motion reduces usability, preserve the artistic idea through a simpler accessible version. If evidence is missing, say so and retain credible public material. The target is exceptional original craftsmanship, not an unverifiable “top 0.1%” claim.
