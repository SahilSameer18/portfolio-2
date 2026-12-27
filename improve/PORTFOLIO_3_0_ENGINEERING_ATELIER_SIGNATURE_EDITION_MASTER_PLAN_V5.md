# PORTFOLIO 3.0 — THE ENGINEERING ATELIER · SIGNATURE EDITION
**Eight-phase implementation master plan · Version 5 — Signature Edition execution roadmap**
**Owner:** Sahil Sameer | **Date:** 27 December 2026 | **Status:** Phases 1–3 planning preserved; Phase 3 design execution and Gate B pending; Phases 4–8 aligned to Signature Edition, not implemented  
**Existing site:** https://sahil-sameer-portfolio.vercel.app/  
**Repository:** https://github.com/SahilSameer18/portfolio-2  
**Primary goal:** Become an unmistakable, deeply credible personal engineering brand through luxury editorial design, cinematic storytelling and software engineering precision.

---

## Executive decision and protected design DNA

This is the controlling document for Portfolio 3.0. It combines the previous audits supplied in this conversation with global benchmark research and documented web engineering standards. It is a plan, not a claim that changes have shipped. The ambition is top 0.1% craftsmanship, not a statistically established percentile. Do not market it as an award winner or independently ranked portfolio.

**NON-NEGOTIABLE: preserve Sahil's existing opening animation of his portrait and name.** The owner explicitly likes it. Keep its composition, visual identity, recognizable choreography, and name/portrait relationship. Record the current sequence on desktop and mobile before editing; capture key frames and timing. Refactor only the implementation and adapt framing to devices. Do not substitute a generic loader, new typography sequence, different portrait, WebGL scene, or simplified reveal without Sahil's creative approval. Accessibility alternatives are required and must retain the finished composition. Full motion remains the default where appropriate.

Preserve the existing ivory/charcoal/copper brand and six-chapter light–dark rhythm. Keep genuine project proof, avoid fake numbers, keep backend-focused career positioning, and make the entire portfolio useful without animation. Design every frame around the visitor's task, not a list of effects.

### 0.A Version 5 authority, scope and current checkpoint (read first)

This is a complete cumulative replacement for V4, not an addendum. Preserve completed work, audit history, evidence, original hero and all eight phases. The owner selected the Signature Edition refinement of A+ in chat. The detailed creative specification is **PORTFOLIO_3_0_PHASE_3_SIGNATURE_EDITION_SPECIFICATION_V3.md**, with **PORTFOLIO_SIGNATURE_EDITION_DESKTOP.png** (1440×9258) and **PORTFOLIO_SIGNATURE_EDITION_MOBILE.png** (390×9182). The V3 specification controls exact art direction, review deliverables, M01–M35 detailed behavior and Gate B; this master governs the full implementation and release sequence. V5 explicitly aligns Phase 4 onward. The prior Phase 1–3 plan remains intact except status/authority clarifications; do not repeat completed research, three concepts or content planning.

| Authority / checkpoint | Required action |
|---|---|
| Repository AGENTS.md, current branch, PHASE_3.md, STATUS.md, TASKS.md, DECISIONS.md, AUDIT.md and evidence ledger | Read actual current state and preserve working tree. Last reviewed commit in V3: fb4149926656b33270f63e03d670e14ca545be21; not a fresh code review. Reconcile newer commits. |
| Phase 1 | Prior work retained; open baseline, continuous original hero recording/reflow and runtime evidence gates not silently passed. |
| Phase 2 | Prior information architecture and evidence preparation retained; verify owner-approved content and permissions before publication; do not repeat planning. |
| Phase 3 | A+ foundation D022 and Signature direction selected; actual design execution, corrective items, three full case layouts, state boards, M01–M35 and five-shot storyboard, responsive exports, feasibility and explicit Gate B approval remain. |
| Phases 4–8 | Substantial V5 updates below. Begin Phase 4 only after Gate B and relevant earlier blockers satisfied. No premature production refactor, package install, commit, push/merge or deploy without authorization. |
| Post-8-phase Studio-Level Refinement Plan | Separate, preserved; independent comparative refinement after the eight-phase workflow, not an extra homepage chapter or substitute for mandatory QA. |

Reference files (saved, static design references, not runtime proof):
- [Signature Edition Phase 3 V3](https://chatgpt.com/library?file_id=libfile_c00952469b0c819188e662a1d9d3b278&account_id=a6c658c2-c289-451f-9751-941ec22d3c38)
- [Desktop](https://chatgpt.com/library?file_id=libfile_95b58b25de4c819194419f06cdcd769a&account_id=a6c658c2-c289-451f-9751-941ec22d3c38)
- [Mobile](https://chatgpt.com/library?file_id=libfile_a26ebeca4d04819189a0590127a22713&account_id=a6c658c2-c289-451f-9751-941ec22d3c38)

Decision precedence: protected original hero, truthful/authorized evidence, accessible usable content and hard release gates are non-negotiable. For changed visual/implementation details V5 + Signature V3 supersede earlier provisional values; reconcile conflict in DECISIONS rather than silently choosing. Exact reviewed browser design and owner approval override a static board's illustrative crop/height; do not copy an image as HTML or claim animation performance from PNGs. Record any newly requested decision at the next actual repo decision ID. This revision uses previously researched work, not a new benchmark or fresh live backend test.

#### 0.1 Launch strategy (protect the immediate job search)
- **Phase 1: 2–3 focused days.** Fix urgent lead loss: accessible content, actual resume access on every viewport, links, identity and verified experience summary; establish baseline recordings and tests. Release a small verified patch separately if the owner approves. The live site continues serving job applications.
- **Full rebuild: approximately 26–41 focused days total including the 3D and advanced motion pilot**, including assets, writing, review and QA; optional experiments beyond that. Estimate assumes one developer and ~5 focused days per week. Do not delay job applications until release.
- Use a protected redesign branch and private preview. No main merge or deployment without owner approval.
- Design before adding new effects. Establish visual and motion tokens, write authentic content, test the new layouts, then add motion.
- If time is constrained, cut optional diagrams/notes/route transitions before cutting proof, mobile, accessibility or testing.

#### 0.2 Four audiences, four success criteria

| Visitor | First 10 seconds | Next 30–90 seconds | Successful outcome |
|---|---|---|---|
| Recruiter | Name, role, backend focus, experience, resume | Project and experience scope, contact | Can find resume/contact/experience in two clicks or less |
| Senior engineer | Real products and demonstrated specialization | Architecture, failure modes, trade-offs, evidence and ownership | Can identify two concrete engineering decisions and verify their provenance |
| Designer/creative | Signature portrait, beautiful editorial grid | Consistent art direction, controlled choreography, detail | Recognizes coherent and original execution, not a template |
| General visitor | Understands who Sahil is and what he makes | Understands what the products help people do | Can explain one product and remember Sahil's identity |

Target journey: 0–3s aesthetic confidence; 3–10s professional clarity; 10–30s compelling work; 30–60s credible evidence; exploration leads to contact. These are design hypotheses to validate, not measured visitor behavior.

#### 0.3 Definition of excellence
A 9.5/10 target on independent rubric: visual identity, originality, typography, story, motion, micro-interactions, mobile, accessibility, speed, engineering proof, content, recruiter conversion, maintainability. Hard release gates outrank ratings. One inaccessible or broken core journey blocks shipment even if the page looks outstanding. No feature gets added merely because it is trendy.

## Eight-phase roadmap

Eight implementation phases are NOT eight homepage chapters. The home remains exactly six light/dark chapters. Start each phase only once its dependencies are ready; some content and evidence work can run in parallel. All 76 original audit IDs, 11 proof checks, 23 previous motion IDs and 30 previous QA tests are retained. V4 added M24–M35, T31–T40 and R40–R54. V5 retains all 35 motion IDs, 40 QA scenarios, 76 audit IDs, 11 evidence checks and 54 original research references; adds a Signature-specific implementation/QA overlay and supplemental research references without renumbering earlier IDs.

| Phase | Time | Main outcome |
|---|---|---|
| 1. Research, baseline and urgent quality fixes | 2–3 days | Understand exactly what exists, what is good, and what needs repair before changing the design. |
| 2. Information architecture, content and evidence preparation | 2–3 days | Make the portfolio clear and credible for four audiences before deciding how it looks. |
| 3. Creative direction and complete visual design | 3–4 days | Design a distinctive luxury editorial identity around the original cinematic signature. |
| 4. Technical foundation and responsive chapter implementation | 4–5 days | Build all content and interactions in a stable, usable, responsive form before complex motion. |
| 5. Cinematic motion, scroll storytelling and interactive experience system | 8–13 days | Preserve signature hero, build bounded flagship pin/scrub, advanced reveals, 3D pilot and tactile interactions. |
| 6. Engineering case studies, project exhibition and professional proof | 3–5 days | Turn impressive products and experience into verifiable evidence of engineering ability. |
| 7. Performance, accessibility, SEO and exhaustive quality assurance | 4–7 days | Test production-quality behavior across devices, browsers, inputs and adverse conditions. |
| 8. Private preview, launch approval, deployment and maintenance | 1–2 days plus follow-up | Release only after final verification, preserve the current live site until approval, and keep quality over time. |

**Total planning estimate (original V4 full-program forecast, not remaining days):** 27–42 focused days if fully sequential, approximately 26–41 if independent content/visual/QA preparation overlaps. Compared with V3, advanced motion adds an estimated 3–5 build days and 1–2 additional QA days; subsequent optional scenes need separate estimates. These remain provisional, not promises. Follow-up monitoring is outside the focused build estimate. No optional experiment may delay essential job-search usability.

**V5 sequencing after Gate B:** Re-estimate actual remaining work from the branch and verified task status; do not charge completed tasks again. Original Phase 4–8 estimates remain planning anchors (20–32 focused days sequential before follow-up; actual effort depends on design approval, proof availability and optional 3D). Timebox optional effects rather than delay job-search functionality. No date or completion is inferred from the plan itself.

**How to use this plan:** Read the phase objective, numbered execution steps and exit gate, then its full technical specifications. Use Appendix A's audit register as the tracked task list; Appendix B provides research sources. Specification numbers are deliberately stable to preserve cross-references from the original plan. For each task record implementation files, issue/PR, tests, screenshots or logs, and status. Do not treat a requirement as completed simply because this document exists.

## Phase 1 — Research, baseline and urgent quality fixes

**Estimated effort:** 2–3 days

**Objective:** Understand exactly what exists, what is good, and what needs repair before changing the design.

### Execution checklist and acceptance gate

1. Pin the current repository commit, production deployment, package versions and configuration. Create an inventory of routes, assets, sections, motion files, current breakpoints and external links.
2. Record the hero animation in normal speed and slow motion: start, portrait entrance, name entrance, overlap, final frame. Store original desktop and mobile references and the exact code that produces them. Capture stable screenshots of every chapter and navigation state. Mark failures separately from source risks.
3. Run the existing scripts and document the original output. Test direct anchors, menu, keyboard, copy email, browser history and external links; record actual device, browser and conditions. If a test cannot run, explicitly mark it untested.
4. Review the benchmark table and identify the specific design principle to apply. Do not browse for visual assets to copy. Create a moodboard using references and original compositions.
5. Address urgent job-search blockers on a separate patch if approved: make resume accessible, verify contacts, remove hidden focusable content, verify role and experience summary. Record before/after. Do not publish an unverified employment claim.
6. Establish the redesign branch and the issue tracker. Record each audit ID, severity, owner, evidence, planned phase, and state (not started/in progress/verified/deferred). No finding may disappear.

Output: baseline report, original hero recording, benchmark matrix, branch, issue register and approved urgent-patch scope.
Exit: original hero reference exists; current commit recorded; each finding is categorized and linked to a phase. Any urgent deployment requires owner approval.

### 1. Global benchmark research

Research is comparative: use principles, never copy a protected layout, illustrations, text, brand, interaction assets or proprietary interface. The benchmarks below span creative portfolios, studios, luxury/product experiences, engineering communication and award criteria. Research used public indexed sources, official documentation and creator case studies; not every benchmark was manually interacted with or measured on devices. Awards establish peer recognition, not proof of usability or performance.

| Reference | Pattern worth studying | Application to Sahil | What not to import |
|---|---|---|---|
| Bruno Simon [R1–2] | Distinct personal signature; technical process and implementation explained | Preserve signature portrait opening; optional engineering lab separate from homepage | 3D car game, mandatory WebGL, delay before credentials |
| Niccolò Miranda [R3] | Editorial newspaper identity, scale, controlled composition | Strong typography, disciplined grids, image/caption relationships | His paper layout, masthead, textures or other original design |
| Dennis Snellenberg [R4] | Strong identity and project-forward presentation | Clear role, tactile navigation, purposeful CTA feedback | Copying cursor or transitions wholesale |
| Mesura [R5–6] | Architectural editorial sequencing and thoughtful presentation | Large image fields, negative space, narrate work as a collection | Architecture-studio imagery unrelated to real projects |
| Studio Freight / Optro [R7] | Case study communicates strategic challenge and decisions | Explain product problem, responsibility, strategy and outcome | Agency marketing claims or unverified outcomes |
| Devialet Dione [R8] | Product benefits supported by technical explanation | Show what PrepStack solves before architecture specifications | Product photography, ornamental hardware renders |
| Unseen Studio [R9] | Immersive visual project exploration | Curated project exhibition with optional interactions | Drag-only navigation or ornamental loading |
| Devansh (India) [R10] | Regional creative portfolio example recognized by CSS Design Awards | Competitive local benchmark; cohesive typography and motion | Automatic 3D/animation adoption |
| Shoya Kajita (Japan) [R11] | Experimental interaction paired with navigation | One memorable experimental detail, separate from essentials | Gesture-only or hidden primary actions |
| Studio OFF-BEAT (Korea) [R12] | Minimal typographic identity | Use restraint, strong hierarchy and original portrait art direction | Reproducing its specific design |
| Eduard Bodak / Codrops [R13] | Behind-the-scenes animation implementation | Prototype tricky effects, measure and document trade-offs | Adding expensive motion without justification |
| Josh W. Comeau [R14] | Interactive explanations of technical concepts | Real, small engineering demos that teach; useful fallbacks | Making every paragraph into a widget |
| Lee Robinson [R15] | Profile plus writing discoverability | Optional real engineering notes and transparent thinking | Empty articles or a generic personal blog |
| Linear changelogs [R16] | Product changes described with specificity | Authentic project status, brief updates and changes | Pretend roadmap, exaggerated versioning |
| Stripe engineering/editorial [R17] | Clear technical communication with concrete examples | Diagrams plus concise explanatory narrative | Borrowed corporate claims or visual identity |
| CSS Design Awards criteria [R18] | UI, UX and innovation judged separately | Independent rubric; balance artistry and usability | Equating award badges with proof |
| Awwwards mobile guidelines [R19] | Mobile usability and performance are creative quality | Real device gates and touch-specific interaction | Outdated historical performance thresholds |
| NN/g UX hiring research [R20] | Process and rationale matter in portfolio evaluation | Show responsibility and reasoning; apply cautiously to SWE hiring | Claiming UX hiring study directly proves software hiring behavior |
| Charley Signature [R21] | Luxury digital design positioning and restraint | Refined spacing, editorial photography, quiet interface controls | Luxury signifiers without personal relevance |
| Lily Hanna production portfolio [R22] | Product storytelling production with separated visual layers | Plan masks, crops and scroll sequences as staged assets | Reproducing Apple's screens/creative materials |

#### 1.1 Research synthesis: design decisions
1. **Signature beats volume.** Preserve the hero, elevate the PrepStack presentation, and make the closing deliberate. Three moments of drama with quieter interludes. Do not place a novel effect in every scroll region.
2. **Editorial hierarchy is a system.** A typographic scale, fixed alignment grid, consistent margin rhythm, asymmetry with rules, restrained color and captions convey quality more reliably than gradients, shadows and visual noise.
3. **Product storytelling follows a human problem.** First what the product does, next why the design matters, then engineering proof. One clear action for each level of interest.
4. **Engineering evidence is the differentiator.** Real architecture, explicit ownership, design decisions, validation, failures and trade-offs. Never pass off a decorative node graph as architecture.
5. **Motion has a cost.** Prefer transform/opacity, profile clip masks and expensive filters, retain native interactions and reduced-motion alternatives [R23–31].
6. **Mobile is a separate composition, not a shrunk desktop.** Retain the signature portrait-and-name experience at narrow sizes with less movement, proper tap targets and safe areas.
7. **Luxury is responsiveness.** Instant input acknowledgement and reliable links; slow animations should never hold the user hostage.
8. **Credibility is traceable.** Every number linked to reproducible evidence/context; accurate dates and project status; no public internal company data.

#### 1.2 Feature research verdicts
| Feature | Value | Cost/risk | Decision |
|---|---|---|---|
| Original cinematic hero | Unique existing brand | Blocking intro, LCP, scroll | KEEP; optimize without creative replacement |
| Scroll chapter transitions | Connect scenes | Contrast and scroll-jacking | KEEP; foreground/background coordinated |
| Masked images | Editorial product entrance | Paint costs | KEEP selectively; profile |
| Project hover zoom | Tactile depth | Blur on undersized images | KEEP; limited 1.02–1.045 scale |
| Cursor ring | Character on desktop | Pointer noise, accessibility | KEEP only decorative/fine pointer |
| Magnetic CTA | Physical feedback | Hit-area moving | KEEP inner layer; fixed hit target |
| Timeline | Real experience narrative | Artificial milestones | BUILD with verified details |
| Counters | Draw attention to proof | Fake precision, delayed readability | CONDITIONAL only measured values; text always available |
| Architecture interaction | Helps senior engineers | Scope, false representation | BUILD one real demo first; diagram + text |
| Route transitions | Continuity | Focus, history, blank states | CONDITIONAL after stable routes; browser support fallback |
| Original articles | Long-term authority | Filler, maintenance | OPTIONAL after launch; only actual notes |
| Selective lightweight WebGL 3D | Product presentation and meaningful depth | GPU, bundle, accessibility | APPROVED progressive pilot in Selected Work; other scenes conditional |
| Heavy WebGL, forced horizontal scroll, video hero, auto audio | Spectacle | Cost and exclusion | REJECT for homepage |
| Motion preference toggle | User agency | Extra controls | OPTIONAL if discoverable; OS setting always respected |

### 2. Audit baseline and evidence boundaries

Prior audit source snapshot: main commit `2974cbe068a13c99d3f120326002bd275bce0b8d` (reported Dec 8 update). The previous audit inspected 38 source/config files. Baseline values below are carried forward from that audit, not newly reproduced in this planning turn. Re-record exact current commit and deployed version in Phase 1 before coding. Findings are observed (O), source risk (S), reported/provisional (P), or untested (U). Do not treat an S finding as a verified user-facing failure.

- O: desktop viewport 1363 × 936, document approx. 8273px. Existing chapter heights around 981/3008/999/1597/898/790px. Long Work chapter dominates.
- O: initial content temporarily blank during intro; direct work anchor briefly blank except some labels; initially invisible but focusable links identified.
- O: navigation hover/active states, Back anchor navigation, direct section anchor, scroll progress, cursor state, copy-email feedback worked in previous desktop checks. Preserve these successes.
- O: desktop navigation links approx. 26px wide effective observed element; test actual interactive region.
- O: all five observed images loaded; PrepStack delivered image approx. 749px natural width vs 982px rendered; viewport sizes mapping underestimated.
- O: home, three project demos, resume PDF, robots, sitemap, OG endpoint returned HTTP 200. This is endpoint reachability only, not internal functionality or up-to-date document content.
- O: sitemap lastmod Oct 3 in previous audit; public PDF lacked explicit X-Robots-Tag noindex; HSTS present. Absence of other headers in that sample warrants review, not a vulnerability diagnosis.
- U: physical phones, Safari/Firefox/Edge runtime, Lighthouse, field CWV, complete production compile, regression suite, internal project flows. Earlier automated mobile viewport matrix was blocked by missing Chromium executable. Never label these passed.
- S: existing Next/React/TS/Tailwind + GSAP ScrollTrigger/SplitText/Lenis architecture is a strong starting point. Keep server-first rendering; no framework migration for novelty.

#### 2.1 Ratings carried forward (subjective, not benchmarked)
| Area | Previous approximate | Target |
|---|---:|---:|
| Visual design | 8.5 | 9.8 |
| First impression | 8.3 | 9.7 |
| Branding | 8.4 | 9.7 |
| Originality | 7.8 | 9.5 |
| Overall motion | 7.5 | 9.7 |
| Micro-interactions | 7.0 | 9.5 |
| Navigation | 7.1 | 9.5 |
| Projects | 7.5 | 9.8 |
| Content | 6.8 | 9.7 |
| Engineering depth | 6.5 | 9.8 |
| Experience chapter | Missing | 9.5 |
| Recruiter effectiveness | 6.0 | 9.7 |
| Code | 8.0 | 9.5 |
| Accessibility | 7.1 preliminary | 9.5 + WCAG gate |
| SEO | 8.2 | 9.5 |
| Performance architecture | 7.4 preliminary | 9.5 + measured gates |
| QA maturity | 5.0 | 9.5 |
| Mobile runtime | Unrated | 9.5 |
| Overall | ~7.2 | 9.5+ aspirational |

## Phase 2 — Information architecture, content and evidence preparation

**Estimated effort:** 2–3 days

**Objective:** Make the portfolio clear and credible for four audiences before deciding how it looks.

**Status clarification only (V5):** Preserve all existing Phase 2 artifacts. Mobiyantra was the historical project/experience reference, not the confirmed employer display name. D022/V3 records Wazirz SM Pvt. Ltd., Full Stack Intern, October 2026–Present as reconfirmed 27 Dec 2026; refresh before publishing. Only two currently public-safe contribution stories. Historical candidate modules and optional routes remain evidence-gated; do not create a misleading new route/name. Do not reopen completed Phase 2 planning.

### Execution checklist and acceptance gate

1. Define the six contrasting chapters and seven anchor IDs. Preserve the old section links, add Experience and keep About and Education on the same light canvas.
2. Create a visitor journey for recruiter, engineer, designer and general visitor. Document the answer each section must provide.
3. Write role, pitch, experience, project summaries, education and CTA copy in simple natural English. Replace generic self-praise with specific work; separate personal contribution from employer/team outcomes.
4. Obtain owner-approved resume, dates, title, social URLs, availability and public permissions. Use only approved material; no confidential company data.
5. Prepare an evidence ledger for PrepStack, InForge, VaultDrive and Mobiyantra using the E01–E11 queue in specification 6. Each claim has a source, method, date, limitations and permission. Mark pending claims unavailable for publication.
6. Prepare case-study outlines, project screenshots to capture, diagrams to verify and routes. Approve content order and navigation labels before creating polished layouts.

Output: approved sitemap, copy sheet, evidence ledger, asset shot list, project outlines, owner-confirmation queue.
Exit: everyone can understand who Sahil is, what he builds and how to contact him; unverified content stays unpublished.

### 4. Information architecture and chapter rhythm

| Chapter | Phase | Theme | ID | Purpose |
|---|---|---|---|---|
| 1 Identity | Opening | Light | #home | Name, portrait, role, actions |
| 2 Creation | Selected Work | Dark | #work | Flagship and two supporting projects |
| 3 Impact | Experience | Light | #experience | Real professional contributions |
| 4 Intelligence | Expertise | Dark | #skills | Capabilities tied to evidence |
| 5 Person | About & Education | Light | #about and #education | Personality and education in one visual canvas |
| 6 Invitation | Contact | Dark | #contact | Conversation and closing |

The new Experience chapter takes the previous light About position. About joins Education in the fifth light chapter: six major contrasting visual chapters, seven valid section IDs. Keep old hash IDs, links, Back/Forward semantics and section navigation. Do not add another colored chapter for an optional blog, lab or project archive. Each deep page is independently navigable and does not affect the homepage rhythm.

Routes:
- / (six chapters); /#home, /#work, /#experience, /#skills, /#about, /#education, /#contact.
- /work/prepstack, /work/inforge, /work/vaultdrive (static detail pages).
- /experience/mobiyantra only if approved and enough public-safe evidence exists; otherwise inline detail.
- /engineering optional real articles or experiments; link from Expertise not extra chapter.
- /resume or existing PDF URL; preserve old public URL or permanent redirect when updating; choose indexing/privacy policy.
- Standard 404, error, and copy/email fallback; canonical URLs and sitemap include published pages only.

Navigation: desktop vertical dock with labels and active indicator, icon+accessible label if icons used; desktop short view switches compact top/bottom control. Mobile: bottom bar maximum five actions (Home, Work, Experience, More, Contact); More exposes Expertise, About, Education, Resume, social links. Alternative full-width menu if testing shows dock poor; no tiny seven-icon row. Resume visible as CTA in hero and menu. Safe area + padding; menu closes on selection, Escape, outside pointer where appropriate; focus returns. Active chapter via IntersectionObserver/deterministic nearest section or scroll position, with top and bottom handling, direct hashes and no history pollution from passive scrolling. Actual click changes hash; Back returns to previous anchor/route. Use native anchors enhanced by motion; responsive nav adapts to contrast and height. Include skip-to-content and labels, keyboard focus, current location and progress. Progress should be optional, decorative or properly labeled; native scrollbars remain available.

## Phase 3 — Creative direction and complete visual design

**Estimated effort:** 3–4 days

**Objective:** Design a distinctive luxury editorial identity around the original cinematic signature.

**Phase 3 checkpoint:** The three concepts and A+ foundation selection are historical planned tasks with existing work; Signature Edition now selected. Do not repeat concept selection. The remaining execution is governed by Signature Edition V3 P3-03–P3-10 (12 source fixes, font and component system, full homepage and cases, 35 motion cards, five shots, review and handoff). No claim that actual responsive/interactive exports or Gate B are complete. The original checklist and comparison rationale below are retained for traceability; use the updated approved design instead of generating the old three concepts again.

### Execution checklist and acceptance gate

1. Produce three original concept studies: A Engineering Atelier, B Systems in Motion, C Cinematic Dossier. Each must retain the original portrait/name animation.
2. Compare the concepts against the weighted concept rubric in specification 3. Include hero, work, experience, mobile and short-height examples; owner selects one before major coding.
3. Build typography, grid, spacing, palette, contrast, icon, image and component tokens. Approve original portrait crop and image treatment. Document exact colors, sizes, alignment and type hierarchy.
4. Design the entire six-chapter page on desktop and mobile, including tablet reflow, 320px constraints, nav menu, disclosures, copy states, reduced motion final state, three case-study templates, error/404 screen and empty/failure states where applicable.
5. For every interaction create a storyboard: start, end, trigger, timing, easing, input interruption, touch/no-motion fallback. Use the original hero recording as the reference, not a new design.
6. Export a design handoff with layout dimensions, breakpoints, asset crops, typography, state diagrams and review notes. Include the PrepStack 3D storyboard, the same poster fallback, a performance budget and a proposed no-WebGL equivalent. The original hero has no 3D canvas. Owner approves the concept and complete layouts.

Output: original concept studies, approved desktop/mobile art direction, tokens, responsive comps, motion storyboard.
Exit: no generic template; readable hierarchy, consistent six-chapter rhythm, protected hero visually unchanged, owner-approved aesthetic.

### 3. Creative direction and design approval

#### 3.1 Three original concept studies, not three sites
A — **The Engineering Atelier (recommended):** warm ivory, copper, editorial portrait and headline; industrial dark product exhibition; technical diagrams integrated as precise captions. Closest to existing DNA, best balance of four audiences.
B — **Systems in Motion:** monochrome charcoal/ivory; more grid-driven engineering compositions, annotated systems, disciplined line animations. Risk: cold and impersonal if overdone.
C — **The Cinematic Dossier:** larger portrait crop, generous margins, scene-like layouts and restrained serif. Risk: too many full-screen scenes may hide evidence.
For each create original full desktop hero, Work and Experience frames at 1440×900, mobile 390×844, and short-screen 1366×768. Keep current opening shot choreography in ALL three. Score identity 25%, readability/recruiter clarity 20%, story/proof 20%, mobile 15%, motion potential 10%, implementation risk 10%. Owner-approved A+ foundation (D022) and selected Signature Edition now supersede the original provisional default. Earlier three-concept evaluation remains historical; actual final design approval is still pending.

#### 3.2 Brand system — historical V4 baseline (retained, not implementation tokens)
The following original V4 brand options are preserved as baseline/history, not current design decisions. V3 Signature Edition selects Architectural Noir & Warm Ivory, Bodoni Moda, Newsreader, Courier Prime with protected original Barlow hero only. See the complete current system in Phase 4 §10.A below and V3 §2. Do NOT implement the historical palette/DM Sans/Italiana choices below, repeat font exploration or change the original hero.
Retain paper/charcoal/copper. Baseline values below are existing palette references; final tokens require contrast and visual verification.
| Role | Initial hex | Usage |
|---|---|---|
| Paper | #EEEAE1 | Light chapters and elegant surfaces |
| Ink | #23231F | Primary light text |
| Night | #191A17 | Dark chapters |
| Terracotta | #9A4030 | Light accent, significant links |
| Soft copper | #A2654F | Decorative lines or large text only if tested |
| Rose copper | #D7A68F | Dark accent |
| Warm stone | #E3DFD5 | Subtle border/surface |
| Muted ink | #636057 | Secondary copy on paper |
Existing approximate contrast ratios: muted/ivory 5.24, terracotta/ivory 5.55, rose/night 8.11, soft copper/ivory 3.88. Recompute all actual pairs (including opacity/transitions). Do not use soft copper as normal-size text on ivory without an accessible pairing. Dark theme needs its own muted text and borders. Color never sole carrier of state.

Type: existing Barlow Condensed (impact), Italiana (editorial), DM Sans (utility) are a sensible starting set. **Protect current hero name face and baseline composition**. Use expressive display for headlines, serif as deliberate accent not every heading, readable sans for body/code captions. Self-host subset WOFF2 and fallbacks; verify licenses. One H1, sensible heading order, typography never image-only. Proposed fluid scale: body 16–18px line-height 1.55–1.7; metadata 13–15px; section labels 14–16px; heading 36–80px clamp; hero display fluid per existing art direction. Max text line 60–75 characters. Avoid ultra-thin body text and gratuitous all caps.

Grid: 12 columns desktop (content max 1440–1600), 8 tablet, 4 phone. Margins fluid 20–72px, gap 16–32px. Spacing scale 4/8/12/16/24/32/48/64/96/128. Large chapter padding 96–144 desktop, 56–80 mobile, adapted to content. No full-screen minimum for every chapter. Borders crisp and thin; avoid generic card grids, gratuitous rounded panels, shadows or decorative numbers. Use restrained texture only if original/subtle/static and performant. Image treatments: authentic portrait, real project screenshot, clear annotations, useful captions; no stock person representing Sahil. Copper line, editorial alignment and typography become recognizability cues.

## Phase 4 — Technical foundation and responsive chapter implementation

**Estimated effort:** 4–5 days

**Objective:** Build all content and interactions in a stable, usable, responsive form before complex motion.

### Execution checklist and acceptance gate

1. Audit dependencies against the package table; keep the existing runtime stack. Confirm scripts, lockfile, versions and package compatibility. Add only justified missing development tools. Validate compatible Three.js/R3F/Drei versions for the isolated Phase 5 pilot; defer installation/integration until poster-first static core is verified and pilot authorized. Do not import them into the shared layout or hero.
2. Set up typed project, experience, evidence and capability data; centralize route IDs, theme and motion tokens. Keep server components as default. Add reusable layout section, buttons and media primitives only where justified.
3. Implement navigation, native anchors, menu and resume access first. Verify focus, escape, safe area, short heights, mobile targets, history and scroll restoration.
4. Implement the hero static end-state using the existing name/portrait layout. Avoid fixed mobile offsets. Keep CTA and title visible even if animation never runs. Do not redesign the hero opening.
5. Implement Work editorial gallery, Experience timeline content, Expertise evidence groups, About/Education continuous light chapter and Contact closing structure in that order. Connect all links; ensure all content works without JavaScript.
6. Build case route shell, 404, metadata helpers, media error fallback, CSS fluid sizing and responsive grid. Capture all breakpoints and resolve overflow rather than hiding it.
7. Run accessibility, keyboard, contrast, anchor, layout and build smoke checks before moving on. Add regression fixtures for the current successful behaviors.

Output: functional desktop/mobile static portfolio in redesign branch, accessible navigation and content, typed architecture.
Exit: every chapter/route has meaningful usable content, no major overflow, resume and contact available, no dependency on animation for core content.

### Phase 4 Signature execution order and artifacts (mandatory)

- **4.0 Preflight:** verify Gate B, exact design handoff, permitted evidence ledger, original hero recording, installed package/lockfile and latest branch. Keep improve/ review artifacts, historic concepts and decisions; do not copy review-only iframe, bitmap or HTML into framework as production architecture. No package installed by this document.
- **4.1 Foundation:** centralize themed CSS and typed tokens, local licensed font loading, semantic server content, native routes/anchor/dock and theme state; build accessible component state specimens against approved review (including focus/error/no JS).
- **4.2 Identity:** implement the existing settled name/portrait composition and original layout constraints, supporting role/actions and native resume; priority LCP resource. Before any motion refactor, compare original static and continuous recordings.
- **4.3 Work:** build authentic, reserving-size poster gallery and asymmetric spreads; content/CTA above media phone order. Establish normal-flow equivalent and DOM scene progress model, no pin, Canvas or screenshot transitions necessary yet. No unverified proof.
- **4.4 Professional and technical chapters:** actual two-topic experience dossier, 2D accessible VaultDrive workflow and four evidence groups; About/Education continuous light canvas; Contact final dark display, visible email/actions.
- **4.5 Case shell and states:** real case routes with template slots for approved copy/media/decisions, error boundaries, next/back, native link and focus; full evidence completion Phase 6. No unimplemented demo links or public placeholder evidence.
- **4.6 Verification:** screenshots/smoke of full 1440 and 390 layouts, 320, 768, 900/1199/1200 and 719/720 height boundary, 1366×768, no horizontal overflow, keyboard/no JS, media/font failures, dock state and content contrast. Run production build/lint/typecheck and baseline accessibility; record actual result. Phase 4 exit is a complete usable static Signature Edition, not a generic wireframe waiting for effects. Compare actual browser views with approved Phase 3 exports, not arbitrary full-board height; owner review deviations.
- Deliverables: real SSR page, case shell, typed sources, token and asset inventories, control state and responsive regression fixtures, measured baseline for Phase 5, code paths/test logs and issue/gate status. No early 3D spectacle.

### Dependency decisions: existing vs new packages

Do not assume current installed versions; inspect package.json and lockfile first. **Owner-approved production enhancement:** Three.js, React Three Fiber and Drei for the isolated progressive Phase 5 pilot, not mandatory Phase 4 runtime dependencies or launch requirements; static core remains independent. Keep Next.js, React, TypeScript, Tailwind CSS, GSAP (including ScrollTrigger and SplitText) and Lenis. CSS handles simple transitions; GSAP handles cinematic choreography; Lenis is bounded to the appropriate desktop mode. Avoid adding Framer Motion as a second engine, a UI kit that changes the visual identity, or 3D scenes just for spectacle.

| Package | Kind | Decision and purpose |
|---|---|---|
| @playwright/test | dev | Essential if absent: interaction, browser, anchor, visual and device regression tests. |
| @axe-core/playwright | dev | Essential if absent: automate a subset of accessibility checks; manual testing remains required. |
| @lhci/cli | dev/CI | Recommended if needed: reproducible Lighthouse checks with controlled configuration. |
| @next/bundle-analyzer | dev | Recommended when investigating route bundle size; verify compatibility with installed Next version and build mode. |
| vitest | dev | Optional; only if data validators, helpers or non-DOM logic need a unit runner and existing tooling cannot cover them. |
| @xyflow/react | runtime | Optional only for complex interactive graph beyond simple native HTML/SVG; first build static accessible diagram. |
| web-vitals | runtime | Optional if Next's existing reporting is insufficient; collect only approved privacy-respecting metrics. |
| three | runtime, lazy scene only | Approved: renderer, meshes, materials, shaders, lights and camera. |
| @react-three/fiber | runtime, lazy scene only | Approved: declarative React renderer for Three.js, Canvas lifecycle and frame scheduling. |
| @react-three/drei | runtime, lazy scene only | Approved: cherry-pick useful camera, loading and adaptive-quality helpers; avoid unnecessary helpers and assets. |
| @types/three | dev | Add only if needed for the installed TypeScript/Three.js combination. |

Before adding: verify official docs for current versions, license, compatibility, bundle impact and known security findings. Install only justified missing packages using the repo's existing package manager. Commit lockfile; test production build and measure before/after. No new packages have been installed in this planning revision. Additional effects use existing GSAP plugins Flip and DrawSVG where justified; verify installed version and register selectively. No additional runtime package required beyond the previously approved optional 3D stack, except a specifically justified dependency with gate review.

### 10. Source architecture and maintainability

Keep existing Next 16 / React 19 / TypeScript / Tailwind 4 / GSAP / Lenis stack as identified in earlier audit; confirm exact package versions in baseline. Use server components for content and metadata, narrow client components for navigation enhancements, copy, motion, disclosures and diagrams. CSS for responsive composition. Avoid migrating stable code just for a new folder name. Proposed logical structure (align with existing paths after inventory):
```
src/
  app/
    layout.tsx
    page.tsx
    globals.css
    work/[slug]/page.tsx
    experience/mobiyantra/page.tsx  # conditional
    engineering/                  # optional published notes
    sitemap.ts
    robots.ts
    not-found.tsx
  components/
    layout/       # Chapter, Container, Navigation, Footer
    sections/     # Hero, SelectedWork, Experience, Expertise, AboutEducation, Contact
    work/         # ProjectEditorial, ProjectMedia, Evidence, CaseStudy
    experience/   # Role, ContributionDisclosure
    ui/           # Button, Link, CopyEmail, AccessibleDiagram
    motion/       # MotionRoot, Reveal, Cursor, Magnet (client only)
    three/        # SceneGate, ProductScene, PosterFallback, scene quality (lazy client only)
  config/         # site, routes, theme + motion tokens
  data/           # projects, experience, education, capabilities, proof
  hooks/motion/   # intro, reveals, darkMorph, cursor, magnetic,
                   # smoothScroll, progress, activeSection, controller
  lib/            # metadata, content validation, accessible helpers
  types/          # schema for claims, media, projects, experience
public/assets/    # versioned approved portfolio media
tests/
  unit/
  e2e/
  a11y/
  visual/
.github/workflows/ci.yml
docs/
  audit-baseline.md
  motion-storyboard.md
  evidence-register.md
  release-checklist.md
```
Types (proposed): Theme, ChapterId (including subanchors), MotionMode, Project (slug/title/summary/role/status/asOf/links/media/stack/capabilities/decisions/evidence), Evidence (id, claim, type, verificationStatus, source, method, environment, date, limitations, permission), Experience (employer, title, start/end/current, verified, contributions), MediaAsset (src, alt, size, crop, allowed), Capability (name, explanation, evidenceIds). Validation fails published claims lacking verified source/permission, dangling internal slugs and invalid URLs. One source of data for home + detail pages; avoid duplicate year/hardcoded colors/labels. Split existing approx. 288-line SelectedWork into reusable editorial pieces only where useful. Consolidate header/dock metadata and route IDs; don't create abstract components for single line. CSS vars for paper/night palettes; class variants and data attributes; no duplicative hex values across JSX. Explicit server/client boundaries, error states, stable keys, typed media query cleanup. Lint/prettier consistent with repo, strict types, lockfile committed.

### 10.A Signature Edition production visual system (from approved direction in V3 §2)

The following values override V4 historical visual values in §3.2. Implementation must use actual Phase 3 rendered/approved style guide, preserve user-approved differences and record any deviation; visual planning is not reopened. Names of CSS tokens and components may adapt to repository conventions, but roles/constraints must survive. In review-only Phase 3 the next/font and production dependency changes are forbidden; apply them here only after approval.

#### 10.A.1 Font decision (no further font exploration by default)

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

**Font engineering:** self-host licensed WOFF2 Latin subset (plus needed glyphs), preserve original hero font file/metrics, record exact source version, selected axes/weights/licenses and fallback. Use next/font/local or appropriately configured next/font/google during Phase 4 application implementation; no new font management package. Use automatic optical size, subset only required glyphs, preload only critical fonts, defer noncritical italic/mono where practical. Check FOUT/CLS, fallback availability and real encoded transfer. Master V5 critical font budget ≤120KB combined, not raw TTF size. If over budget, optimize files/weights first, then consider one Newsreader family for nonhero display and text only with owner review. Do not silently lose desired identity. Render real fonts in style guide, not fake labels.

#### 10.A.2 Color system — Architectural Noir & Warm Ivory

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

#### 10.A.3 Grid, spacing, breakpoints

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

#### 10.A.4 Component design and state matrix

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

#### 10.A.5 Token, component and ownership integration
- One canonical CSS definition for semantic surfaces/text/muted/accent/rules/focus, spacing/grid, headline/body/annotation types, layer, motion and input modes; data-theme or class variants scoped to explicit six chapters. Use independent theme values on actual text and background; theme transition managed by Phase 5. Baseline hero remains isolated from font cascade and visual revision. Do not restyle product screenshots or source UI.
- Define reusable content primitives only when genuinely used: Chapter/Container, EditorialHeading, GalleryStage/Poster, EditorialProject, ContributionDisclosure, WorkflowNode/Diagram, ProofStrip, CaseLayout, NavigationDock/More, CopyEmail, MediaFallback. DOM semantic stage, stable hit wrapper, inner visual and mask layers distinct; motion attaches after static acceptance. Avoid overabstracting minor sections.
- Server data schema must distinguish verified/qualified/candidate/unpublished claims, current public demo vs authenticated evidence, revision and permission, case CTA status. Validate claim references and publishability; explicit text alternative and asset dimensions; no fake numbers or fake availability. One source for nav, project data and crosslinks; actual anchor #education remains independently reachable.
- Compact navigation uses five actions (Home, Work, Experience, Contact, More); More contains Expertise, About, Education, Résumé and verified social links as needed. Desktop has all seven anchor destinations directly or a discoverable More. Theme/current indicator reflects actual visible chapter; explicitly handle nested Education (or document active About group). Native links, direct hash/history, scroll-margin, safe area, no lost focus on dismiss/selection. Use desktop dock only when width/height/input allow. Maintain original hero polish without duplicate nav.

### 8. Complete responsive specification

Mobile-first CSS and content-specific container constraints. Proposed non-overlapping ranges: base <600; from 600 tablet-small; from 900 tablet/desktop composition where width/height permits; from 1200 full desktop; from 1600 wide (1500 is retained as a legacy regression width). Use min-width queries without inclusive competing max values; test the old 600/900 boundaries and new layout thresholds. Never infer pointer from width. Exact project column change based on text and image fit (often ≥768/900). Width clamp and max content cap for 1920–2560. Height-aware compact navigation at e.g. <720px; account for browser chrome, landscape, zoom, safe areas.

| Region | Phone 320–599 | Tablet 600–899 | Desktop ≥900 (if room) |
|---|---|---|---|
| Hero | art-directed portrait/name layer, accessible actions | flexible portrait and balanced title | existing signature cinematic composition |
| Work | 1 column, UI image width fits | split only if readable | editorial spreads, flagship full composition |
| Experience | vertical rail, full-width disclosure | stacked or 2-column | date/role/contribution editorial grid |
| Expertise | stacked evidence, vertical node flow | 2 groups if enough space | grouped capability layout and real diagram |
| About/Education | narrative and picture, compact degree | responsive two columns | photo/text offset grid, degree strip |
| Contact | fluid wrapped title, inline arrow | larger type, action group | dramatic type closing composition |
| Navigation | bottom/top or compact menu; safe areas | adaptive dock/menu | vertical dock / compact short height |

Use env(safe-area-inset-bottom) with base padding; viewport-fit only after testing iOS. Apply scroll-margin-top/bottom as relevant, ensure focus not obscured by fixed bar. Body scrollbars available; fix actual overflow rather than globally masking. Test content reflow 320 CSS px equivalent at 400% zoom, 200% text/browser zoom, long project title, longest role and email, device font enlargement, 30% text expansion. Images width:100%, reserved ratios, object-position intentionally, no fixed mobile portrait heights. Use text wrap and min-width:0 in flex/grid. Avoid hover-only UI on touch, no tap vs drag ambiguity. No horizontal overflow except explicitly scrollable code snippet with accessible controls/label. Phone performance not desktop animation with duration zero; eliminate inactive heavy components and code paths.

#### Device matrix (must rerun; earlier runtime incomplete)
- Widths: 320, 360, 375, 390, 412/430, 480, 600, 601, 768, 899, 900, 901, 1024, 1280, 1366, 1440, 1920, 2560. Heights: phone short 568, 667, 720, 844, 932; tablet portrait/landscape; desktop 600, 720, 768, 900, 1080, 1440. Test targeted boundary combinations instead of every Cartesian pair.
- Chromium/Chrome desktop/mobile, actual Safari iPhone + desktop where available, Firefox, Edge; Playwright WebKit assists but isn't physical Safari. At least one mid/low range Android and one actual iOS phone; touch, mouse, trackpad, keyboard, hybrid pointer.
- DPR 1/2/3; portrait and landscape; browser chrome open/closed, dynamic keyboard if inputs, reduced motion and OS runtime change, 200% zoom and WCAG reflow, slow network/CPU and offline return, text-only/JS-off.
- Capture before/after screenshots of settled state and hero reference frames; compare layout, typography, overflow, dock, CTAs, contrast. Test every chapter, menu, cases, deep links and footer not just home hero.

### 5. Chapter-by-chapter implementation briefs

#### 5.1 Opening — Identity (light)
**Protect the original portrait and name animation.** Capture existing shot and timing. Document original mask, translation, scale, layer order, easing, name placement, photo treatment and end state. Use screenshot and video comparison as regression fixture. Only implementation-level changes unless owner explicitly approves a visual change.

Desktop composition: same recognizable portrait/name relationship, a concise role label (recommended: Software Engineer · Backend-focused), one-line proposition (draft: “I build reliable software systems and thoughtful digital products.”), primary View selected work, secondary Resume, optional small current availability only if current. Avoid fake seniority, noisy hero badges, automatic rotating titles. Visible identity and role even before motion finishes. Keep nav out of the portrait area. Let portrait dominate emotionally while role and actions remain effortless to find.

Mobile: portrait mask relative to container (not fixed 460px or surname at 370px). Art-direct the crop using approved image focal coordinates, fluid aspect ratio and name typography. Use layered grid layout preserving the name-photo interplay, not squeezed desktop absolute offsets. Use svh as useful constraint with content-driven fallback; landscape has short layout with CTAs not behind dock. On 320px the name must not clip; allow meaningful line break. Tablet and ultra-wide specify crop and alignment, not arbitrary stretching. Resume never hidden.

Motion: preserve choreography; suggested optimization budget ~1.4s, NOT authorization to retime signature. Reference timeline 0–200 surface/portrait, 200–800 photo movement, 500–1100 name reveal, 750–1200 role/CTA settle, 900–1400 nav settle. Compare current original and keep visual timing if better; tune only with approval. Build an immediate visible static end-state, then enhance decorative layers when ready. Never blank for fonts/images or block scroll; pointer/wheel/touch/keyboard/navigation interrupt to final frame. On hash/deep entry skip intro. Same-session replay only optional owner preference (recommend full once per session, short settle on refresh; explicit replay optional). Storage failure must not block display. Reduced motion: final composition immediately, optionally gentle 120ms opacity not required. Touch: retain recognizable original sequence with reduced travel/no scroll takeover. If script, image or fonts fail, usable text and final layout remain. Visibilitychange hides/stops unnecessary work; back/forward cache restores final state. Do not create duplicate screen-reader names from split text.

Acceptance: original sequence is recognizably the same in owner side-by-side review; no blank screen; role/resume/links ready from first usable paint; input skip immediately; layout no overlap at matrix widths; no LCP regression attributable to intro.

#### 5.2 Selected Work — Creation (dark)
A curated exhibition, not a three-identical-card grid. Hero project PrepStack larger visual field and richer story; InForge and VaultDrive use cohesive but distinct compositions. Display project title, simple benefit, responsibility, 2–3 engineering proof points, current status (verified), live demo, case study and source when public. Captions are readable. No green perpetual “live” pulse unless service health is actually measured; use neutral status text. No forced horizontal scroll. Keep three primary products; optional archive link after them if verified.

PrepStack flagship: one strong real screenshot (capture latest approved interface), short human story (“An interview preparation platform that helps learners build structured plans and practice.” verify wording), flagship project case study. Show the planning workflow, role analysis and other verified core capabilities through three steps, then architecture. Use actual state, not fake terminal/holographic UI. Optional screenshot sequence with manual controls, full text alternative and no autoplay by default. Make the first demo link obvious. A compact evidence panel may show throughput/latency only after reproduction and methodology. Role Analyzer and plan regeneration illustrate deterministic reasoning plus AI boundaries; verify in code before publication. Distinguish existing functionality from roadmap.

InForge: describe user workflow clearly before queues; show rules → approval/block/allow → queue → audit → recovery. Real screenshot or approved synthetic demonstration labeled. Explain retries, duplicate prevention and undo only after verifying implementation. Cold-start warning if observed in demo; do not promise response time.
VaultDrive: secure file management story; show upload reservation, direct upload, verify/finalize, recovery and nested folders/trash constraints after verification. Explain total allowed size vs actual measured throughput. No public secrets, personal files or fabricated transfer stats.
HireOrbit or other products: optional lightweight archive only if project is ready, verified and owner requests. Do not add placeholders diluting flagship.

Layout: desktop full-width flagship spread plus supporting staggered editorial rows, alternating media/text alignment only when reading order remains logical. Keep case details links in DOM, useful image alt, explicit external link labels. Medium tablet use full-width hero and content-first pairs when room, single column ≤~768 as testing determines. Phone single-column project order title→benefit→actions→authentic visual→proof; no aspect overflow, CTA targets 44px. Screenshot source dimensions suit rendered width × DPR. Capture high quality WebP/AVIF, crop with aspect ratio not blur. Text overlays never hide product UI.

Motion: image mask 650–900ms (one per vignette), text group 400–500ms with 45–70ms stagger max 4 items, reveal once, max subtle parallax 12–24px fine pointer/desktop only if profiling passes, hover 1.02–1.045 zoom (250–350ms), title underline/arrow 180–220ms. Work progress may be a static index not another scrollbar. Route transitions optional progressive enhancement 250–400ms with native fallback. No pinning multi-screen product sections on phones. See 7.8–7.9 for the approved single desktop PrepStack pin-and-scrub and native stacked equivalent; no extra homepage pins. Reduced motion shows all content and no clipping/parallax.

#### 5.3 Experience — Impact (light)
Give real professional engineering work prominent placement immediately after projects. One real employer entry rather than fake multi-year timeline. Final direction “The rules behind everyday work.” (historical draft “Engineering beyond the interface.” retained as context). Employer Wazirz SM Pvt. Ltd., Full Stack Intern, October 2026–Present as D022 reconfirmed 27 Dec 2026; refresh with owner before publication. Mobiyantra was a historical reference, not the confirmed employer display name. Role summary + two currently supported public-safe contributions; all four original candidate modules remain below for evidence verification only, not automatic publication. Show individual responsibility rather than employer-wide claims.

| Contribution candidate | Engineering story | Verify before public use |
|---|---|---|
| Leave management | Rules, historical correctness, concurrent approvals | Actual invariants, concurrency behavior, personal role |
| Private storage | External API consistency, operation journal, retry/recovery | Public-safe architecture and implementation scope |
| Asset management | State transitions, equipment assignment invariants, transactions | Valid transitions and personal contribution |
| Payslip management | Authorization, immutable revisions, concurrent publication | Permission to describe; no employee/pay data |
Other modules (calendar, holidays, reports) may be mentioned after verification, not inflate scope. Use company name/logo only with suitable permission. Never show real employee records, confidential source, internal URLs or credentials. Use anonymized abstract diagrams or fictional inputs clearly identified. No invented metrics, employer testimonials or confidential business data.

Desktop visual: editorial timeline on one side, actual role/date and short story on other, two supported contribution rows, not generic cards; more only with verified permission and ownership. Use native sticky role/date introduction only if it fits in available height; no full-screen Experience pin. See 7.10. Copper vertical rule progresses through viewport, drawn only once; static complete line under reduced motion. Module expansions as accessible disclosure (button+aria-expanded+controlled region) or details/summary, no content reliant on motion. Show user-friendly problem then technical decision plus evidence if shareable. Mobile single-axis timeline with left rail, full labels and collapsible details. Education remains a separately navigable subsection in the About light chapter, not a seventh visual chapter. No massive empty light chapter.

Motion: chapter foreground+theme transition coordinated, line foreground draw 400–600ms when relevant rows enter, contribution groups 400–500ms, open height transition only if cheap; keep focus, allow Escape if overlay used, no accordion auto-closing while reading. Status not pulsing. Body text fully readable before and after reveal.

#### 5.4 Expertise — Intelligence (dark)
Replace a sea of tech logos with capability evidence. Group by “Backend & APIs”, “Data & consistency”, “Async workflows & reliability”, “Product & AI integrations”, “Frontend & delivery” where evidence supports. Languages/platforms only if real experience; ongoing Java/Spring learning explicitly distinguished from proven production work. Every capability maps to one project or public-safe experience module. Avoid proficiency percentages, inflated years, fake code animation and decorative connected nodes.

Prototype one interactive architecture diagram showing a small real workflow (e.g. upload verification or InForge rule→queue→audit). Include titled nodes, directional edges, labels, short description, accessible keyboard buttons with panels, equivalent ordered HTML text. SVG used for technical diagram (functional not decorative hero imagery). If interactions would confuse visitors, diagram remains static. Mobile stack flow vertically; no drag-only pan. Provide optional “engineering notes” link once real content exists. No giant endless skill lists.

Motion: line/node highlighting only after intentional input, 180–300ms response and optional 500–750ms flow, selected-state indicator and text not only color, static default, no idle blinking. On keyboard focus no excessive parallax. Hover on non-clickable items is visual only and should not look clickable. Show focus styles for interactive chips.

#### 5.5 About & Education — The Person (light)
One continuous theme with two semantic subsections and preserved anchors. About: original real portrait with distinct editorial crop (not automatically changing opening portrait), concise natural story: backend interest, product building, learning, motivation. A short draft: “I enjoy turning complicated workflows into software that people can actually use. My focus is backend systems, reliability and building complete products.” Personalize only using approved facts. No “architect of the future”, generic visionary paragraphs or exaggerated title. Optional signature graphic only if original/approved; not required. Education: B.Tech CSE, institution/date verify (prior audit lists I.I.T.M., Sonipat 2021–2025), one useful sentence or no description; school detail goes to resume if useful, not homepage focal point.
Desktop asymmetrical portrait + text, education below as compact editorial panel continuous paper background. Mobile text and portrait in logical order, readable width. No separate dark divider/chapter. Accessible deep link to #education even when nav is grouped. Motion: portrait mask 650–900ms, restrained group reveal 450–500ms, signature stroke optional 400–600ms if original, education row reveal only once. Avoid duplicating hero animation or excessive blur.

#### 5.6 Contact — Invitation (dark)
One memorable final frame using bold original typography and deliberate whitespace. Signature headline “Let’s build something useful.” (prior draft alternatives “Let's build something meaningful.” and “Let's talk.” are historical). Primary email action, secondary copy email, GitHub/LinkedIn and resume; other social links secondary and verified. Clear availability if approved and current. Contact info wrapped safely; mailto remains native when Clipboard unavailable. Avoid mandatory form (spam/maintenance; only add if real need), fake typing status, external widgets. Closing arrow stays in layout grid, no overlay collision. Back to top accessible and native with optional smooth motion; preserve history intent.
Motion: mask headline lines 450–700ms (no delayed reading), 250–380ms magnetic CTA inner visual only, 100ms press, copy status immediate then reset 1.5–2s, stable icon/text and live region. Timer cleanup on route change, repeated clicks reset. No endless marquee. Mobile headline clamp with explicit line breaks where sensible and arrow inline/adjacent, safe bottom room. Footer year generated correctly or omit copyright year if not needed.

### 5.7 Signature Edition layout contract — actual chapter compositions

This supplements §5.1–5.6 with the selected, cohesive creative direction from V3 §3. Wherever a legacy draft description differs, this selected layout governs. The existing hero and proven interactions stay protected. Use genuine portrait/product media from the approved asset manifest; do not draw fabricated UI. All text/action accessibility and Phase 4 acceptance apply.

Narrative: Identity → Creation → Impact → Intelligence → The Person → Invitation. Preserve light/dark/light/dark/light/dark. Seven anchors: #home, #work, #experience, #skills, #about, #education, #contact. Retain #main skip target. Use original heading hierarchy and clear accessible navigation. Build complete desktop/mobile mockups together so sections are one story, not standalone card sections.

#### 5.7.1 Hero / Identity (light, #home)

Original portrait entrance and SAHIL/SAMEER name reveal are protected; use original settled reference alongside all concept previews; continuous desktop/mobile recordings and normal/slow replay before intro edits. Keep existing photo, baseline composition, name face, recognizable timing relationships and stable framing. The hero is not a redesign target; retain its existing opening sequence exactly. The supporting role/actions and final navigation may be refined outside the protected name/portrait choreography. Do not swap the photo for generated photography, reinterpret name reveal in Bodoni, add entrance overlay or replace the opening with a generic loader. Add/retain role “Software engineer · Backend-focused” (open to backend and full-stack opportunities), concise human proposition, immediately reachable Work and Resume CTA. Newsreader supporting text in design; do not change original name glyph metrics. Keep layout usable during intro with skip/interruption (including Escape, anchors, keyboard) and immediate final state on reduced motion/JS failure. No new loader or hero Canvas. User owns any creative crop/retiming change.

#### 5.7.2 Selected Work / Creation (dark, #work)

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

#### 5.7.3 Experience / Impact (light, #experience)

Heading: **The rules behind everyday work.** Professional dossier rather than résumé pasted onto page: wide 5/7 split, employer/role/period/summary/résumé on left, right two substantial contribution rows connected by a fine copper timeline line. Use broad expressive headline above, clear typographic hierarchy and useful negative space. Restrained copper rule, two specific disclosures; no giant decorative timeline or competing portrait for one internship. Role: Full Stack Intern; employer Wazirz SM Pvt. Ltd. from selected résumé; October 2026–Present was reconfirmed by the owner on 27 December 2026 (D022); refresh again before publication if needed. Node.js, Express.js, MongoDB referenced only within source-supported scope.

Two public-safe stories currently supported:
1. Leave approval rules — checks for overlapping leave requests and paid-leave balances during submission/approval.
2. Shared file handling — shared upload validation and access checks for documents and equipment photos across HR modules.

Disclose problem, responsibility, actual engineering decision, limitation and public evidence. No invented concurrency, employer-wide results, additional modules, confidential architecture, employee records, payslips or company logos without approval. More stories only on owner confirmation with safe evidence. Use meaningful labels (e.g. “How validation works” where verified), not repeated “Contribution scope” if it adds nothing. Reduce lower-left whitespace through composition, not filler. Desktop sticky role only if it fits; mobile natural flow. Visible role, company, date and summary before disclosures.

**Workflow treatment:** each story includes a short, readable conceptual workflow strip (not a verified service topology or reconstructed company UI): Leave: Request → Check overlap & balance → Approval; Shared files: Upload → Validate & check access → HR module. Label as conceptual summary, check ordering against permitted source before presenting as implementation; text and plain explanation available outside graphics. Use readable serif node labels, quiet mono annotations only where useful, fine directional rule, no animated fake metrics. On phones, resume and role first, then stories, with strips wrapping or becoming vertical; native disclosure state, no clipping. Fine line progresses once as rows enter (M17), never runs continuously; optional native sticky left only when all content/focus fit.

#### 5.7.4 Expertise / Intelligence (dark, #skills)

Heading: **The system behind the screen.** Use four capability groups: backend/application logic; data/reliability; AI application engineering; product engineering. Real examples: APIs, permissions and business rules; databases consistency and validation; verified PrepStack/InForge AI assistance; end-to-end interface and product work. Label capabilities with supporting project links, meaningful technologies and explanations, not 30 decorative logos or proficiency percentages. One keyboard-operable real 2D system diagram with static text equivalent; select node to clarify actual flow. Optional 3D architecture default off (M22). Signature layout: a broad chapter display and short explanatory sentence, then a full-width technical exhibition titled **A file’s journey**. A source-qualified VaultDrive example with three actual conceptual stages: Reserve capacity → Direct upload → Confirm upload. On desktop three labeled nodes form a clear left-to-right path on restrained dark grid; each node keyboard/touch actionable, selection describes stage and evidence, with an ordered text alternative. On phone stack nodes and connectors vertically, with explanation visible below/alongside; no sideways scroll. Below the exhibit show four evidence-linked capability groups in a balanced 2×2 typographic grid (not four generic cards); stack on mobile. Group names can be APIs & application rules, Data & file lifecycles, AI-assisted products, Complete interfaces, mapped to the existing four capabilities. No fake system topology or unverified deployment. On selection animate relevant edge/node only; no constant moving particles. Do not claim full skills mastery absent evidence.

#### 5.7.5 About & Education / The Person (light, #about and #education)

Heading: **Thoughtful systems. Human purpose.** Genuine secondary owner-approved portrait, visually distinct from hero, left 5–6 columns editorial title/narrative, right genuine tall portrait 6–7 columns (preserve natural 1086×1322 asset ratio); arrange into a unified spread rather than repeated hero. On desktop let the large type carry the left and full-height portrait anchor the right; mobile title, edge-to-edge portrait with purposeful crop, then story. Education resides beneath a fine rule on same paper, dates separated from readable degree/institution, 2021–2025 only if confirmed in approved content. No seventh alternation. Simple language, personal curiosity, philosophy, motivation and ambitions; use existing approved biography, no invented personal narrative. Education below in same light surface; concise degree, institution and dates from approved content. Separate semantic subsections/anchors, meaningful resume link; remove unnecessary school detail only after content review. Controlled portrait crop, no competing hero-style introduction. Mobile: reading order purposeful, portrait with appropriate focal point, no fixed crop that clips face.

#### 5.7.6 Contact / Invitation (dark, #contact)

Heading: **Let’s build something useful.** A full dark final frame: oversized 150px reference desktop / 65px phone Bodoni display, deliberate two or three lines and selected italic copper phrase, clear negative space and fine separator. Large type may approach edge but never collide with dock/arrow; visible email and contact CTA immediately, before animation ends. Dramatic but bounded line-mask reveal. Clear immediate visible email, copy action, GitHub, LinkedIn, résumé, back-to-top. Use verified destinations and current availability; no mandatory form, false urgency or fake status. Keep email usable if clipboard denied or scripts unavailable. Link and button hit areas stable; no overlaid arrow overlapping heading. Magnetic CTA only on eligible fine-pointer; no extra 3D by default, no autoplay audio.

#### 5.7.7 Navigation and state

Desktop: floating dock, all seven anchors (light/dark aware according to actually visible chapter, not URL target); active state and screen-reader current indicator; progress optional and unobtrusive. Direct anchors, back/forward, browser find, keyboard navigation. Width/height-aware compact mode at 900–1199 and short desktop.

Phone/compact touch: five main actions Home, Work, Experience, Contact, More. More contains Expertise, About, Education, Résumé; show all menu states and current section. 44px stable hit targets, safe-area-inset-bottom, reserve dock clearance and scroll-margin; menu Escape, focus return, no hidden keyboard targets, sensible close on selection. Use verified source/resume/social URLs. Preserve native mobile scroll. No UI gap at 900px through 1199px.

#### 5.7.8 Signature interaction and error states — implement from approved boards
- Desktop dock default/hover/focus/current/light/dark/compact, mobile More closed/open/active; keyboard Escape, focus return, touch targets and safe area.
- Disclosure closed/open, rapid toggle, keyboard; if disabled state legitimately needed explain why. Expanded content normal flow.
- Diagram initial, selected node, visible explanation and static text version; no automatic focus shift on scroll. Button semantics instead of hover-only.
- Copy email idle, success “Email address copied.” and failure “Could not copy. Please copy it manually.” Readable address always, no pretend success; status announcement and reset/timer cleanup.
- Image loading geometry, failed image with meaningful alt/fallback and source link; intentional placeholder not fake UI.
- Poster initial/loading scene/ready/failed or context loss with no layout jump; reduced/touch/no-JS static version. No loader that blocks content.
- Incomplete evidence state is an internal design note, not a public feature teaser. 404: calm branded heading, explanation, Home/Work; route error: retry if meaningful, back navigation; no speculative authentication/forms.
- Case navigation ordinary link on keyboard/touch/reduced/unsupported, immediate Back/forward and preserved scroll/focus. Deep link works without animation.
- In Phase 6 export all three complete cases desktop and phone plus representative tablet/320px and interaction states; link exact source/frames from handoff.

**Phase 4 important check:** V3 controls layout; phase 5 adds motion only after static HTML, responsive reflow and states verified. The primary mobile reading order is title/promise/actions before media (including reversed desktop spreads), portrait/name protected, current experience employer/date confirmed; no added decorative chapter labels, fake topology, heavy gradients, repeated card rows or seventh chapter. Actual production links verified, no placeholder internal destinations. Review 1440 entire long page and 390 entire long page alongside actual approved Phase 3 exports.

## Phase 5 — Cinematic motion, scroll storytelling and interactive experience system

**Estimated effort:** 8–13 days (3–4 existing motion, 2–4 3D pilot, 3–5 advanced motion and scroll sequence)

**Objective:** Upgrade every existing animation and add meaningful motion without sacrificing usability.

### Execution checklist and acceptance gate

1. Establish a single scoped motion controller and shared tokens. Support full, touch-light and reduced/static modes, including runtime media changes and cleanup.
2. Refactor the protected hero implementation against recorded frames. Preserve visual choreography, remove blocking behavior, avoid pre-hidden SSR and settle on interaction. Get owner approval for any visible creative timing change.
3. Implement chapter theme transitions, group reveals and image masks. Verify colors mid-transition, stagger caps, split typography and async cleanup. Test fast scrolling and direct hashes.
4. Rebuild cursor tracking with reusable quickTo, magnetic inner layers with stable click targets, navigation active/hover/focus states, native progress, contact press/copy/back-to-top feedback.
5. Add experience timeline line, project hover and purposeful architecture interactions. Prefer visual feedback on intentional actions. No continuous status pulse, forced scroll or idle animation.
6. Profile hero, rapid scroll, repeated hover, resize and route lifecycle. Test mouse, trackpad, touch, keyboard, hybrid inputs, reduced motion and failed JS/images. Remove expensive effects if they miss budgets, not essential content.
7. Compare original and revised hero recording, review original M01–M20 individually, record each state/timing and sign-off.
8. Build static, normal-flow PrepStack presentation before animation; prototype one bounded, reversible DOM pin-and-scrub sequence M29/M30 (specifications 7.8–7.9), then integrate one lazy 3D pilot M21 using same progress. All accepted scenes pass T25–T30 and scroll tests T31–T40. Add M22/M23 only if meaningful and independently budgeted.
9. Implement advanced scroll reveal, layered image parallax, native sticky Experience intro, technical path drawing and micro-state specification 7.10–7.12. Conditional M24/M34/M35 only after core passes. No forced scrolling, no extra homepage pins and no new hero effect without approval.
10. Build motion cards and screenshot/video evidence for M01–M35, test reverse/fast scroll, no-JS, touch, runtime motion change, focus and actual pin cleanup. Apply effect decision registry and pacing; use owner review and visual/performance gates before Phase 6.

Output: scoped motion engine, 35 motion specifications implemented or documented conditional, bounded PrepStack shot sequence with 2D fallback and qualified 3D pilot, chapter-specific motion cards, recordings and performance traces.
Exit: signature animation still recognizable, no input block or permanent hidden content; pin reverses and releases without extra spacers, all mandatory motion and fallback tests pass, optional effects remain disabled if unqualified.

### Phase 5 Signature implementation contract

Use the Phase 3 V3 specified individual cards as the target after actual Gate B approval, including all 35 IDs: no new choreography to replace the opening. Full desktop, lightweight native touch, reduced motion, and static/failure must independently be coherent experiences. Signature visual drama is distributed into three focal moments, with calm reading sections. Static poster + DOM story is mandatory; one eligible reversible pin maximum; no default mobile Canvas, other 3D scenes or velocity shaders. All six technologies have distinct responsibilities; no new competing animation/smooth-scroll library. If final storyboard timing differs from earlier starting ranges, record the approved value; never apply the old generic 1.4s intro to the protected animation.

#### Signature choreography — how effects serve each scene
| Scene | Enter / scroll | Everyday interaction | Exit / fallback |
|---|---|---|---|
| Hero | M01/M02 original; M24 only after settled and approved comparison | original name/portrait preserved, M04–07 and M25 unobtrusive | M03 coordinated chapter palette change, native skip and immediate static fallback |
| Work | M11 title; M29 one bounded flagship scroll progression; M30 verified shots; M21 optional lazy depth | M09 zoom on selected media, M05/M25 CTA, M19/M34 conditional case navigation | M10 selective masks for supporting project images, normal flow and complete poster trace |
| Experience | M11 heading, M17 fine copper line and grouped two stories | M32 native disclosure enhancement, optional M31 sticky role only on comfortable desktop | no pin, no perpetual animated timeline, normal mobile flow |
| Expertise | M11 heading and M12 grouped capability reveal, M18/M33 relevant path on user selection | focusable nodes, static semantic alternative, M13 selected state | no duplicate network animation or WebGL by default (M22 off) |
| About/Education | M10 controlled portrait mask, M27 small depth if desired, M14 quiet education line | direct résumé and anchor | leave portrait settled; no competing name intro, theme boundary |
| Contact | M15 large closing line reveal; M03 theme | M06/M25 on eligible CTA, M20 copy/back to top immediate | final readable composition; M23 and M35 off by default |

Use a storyboard timeline for every chapter: starting state (settled baseline for no-JS), first frame, focus-visible state, reveal midpoint, end, fast-scroll/interrupt and mobile alternatives. Sense of cinema comes from clear visual sequence, foreground/background transition timing and screen composition; do not layer all plausible effects together. Pin scrub is a narrative tool only; scroll reveal is selective, grouped and finite; CSS line wipes, masks, restrained parallax and hover are accents. Do not add scroll snapping, full-page page-turn, image distortion, cursor replacement or mandatory horizontal scroll. Leave quiet zones for reading. GSAP/ScrollTrigger/Lenis are the approved shared motion controls; Three.js/R3F/Drei remain optional progressive rendering stack, not three additional compulsory effects.

**Implementation sequence:** protected original hero + scoped lifecycle; coordinated surfaces and native navigation; finite masks/reveals and tactile controls; poster and DOM pin with 2D fallback; only then lazy M21 pilot; experience line/disclosure + technical workflow; portrait/closing; opt-in conditional effects only after measurements. Compare M01–M35 individually to V3 cards and actual recordings, not just source existence. All advanced effects stay off when unqualified. M03 color harmony, M11 high-contrast Bodoni descender clearance, M10 selective authentic image masks, M17 two supported stories, M18/M33 three-step real file path, M15 quiet final reading state. Existing timings below remain ranges; V3's 400–500ms groups, 550–700 heading, 650–900 image, 250–450 theme; closing up to 900–1400ms overall composition but CTA immediately usable. GSAP contexts own their transforms; no repeat/global blur, no perpetual offscreen work. Compare fast reverse, anchor, focus, mode switch, actual frames and optional scene off/on.

### 7. Motion design system — cinematic without obstruction

#### 7.1 Shared vocabulary
Use CSS transitions for immediate simple interactions, GSAP for hero choreography/timeline/reveals, ScrollTrigger only for viewport-linked scenes, Lenis only for eligible full-motion fine-pointer desktop if its benefit survives testing. No second competing DOM motion library. The approved separate Three.js/R3F/Drei rendering subsystem is controlled by the same motion policy; see specification 7.5. No blanket infinite animation. Define CSS custom properties and typed motion tokens; exact values initial tuning targets.

| Token | Default | Easing/behavior |
|---|---:|---|
| press | 100ms | ease-out, scale 0.985–1 only for actual button inner visual |
| focus | 0ms/120ms visual | immediate visible focus; never animated away |
| underline/arrow | 220ms | ease-out, translation 2–4px |
| hover | 300ms | ease-out cubic, cancel/reverse cleanly |
| magnet | 380ms settle | critically damped feel, no bounce unless tested |
| content | 450–500ms | ease-out, y 8–16px max, readable baseline |
| heading | 550–700ms | masked line/word group, no repeated 6px blur |
| image | 650–900ms | clip only on performant compositions |
| chapter theme | 250–450ms target | synchronized token change or proven readable discrete switch |
| hero | original | owner-approved original look; reference timing budget in 5.1 |
Group stagger 45–70ms max four/six related items, total entry ≤800–1000ms where appropriate. No global index delay across long lists. Layer depth: 0 structural; 1 image; 2 text; 3 decorative overlays; 4 dock; 5 menus/dialogs; cursor decorative highest but pointer-events:none and hidden outside appropriate contexts. Set explicit z-index tokens and test clipping. Design at 60Hz nominal 16.7ms frame budget; inspect actual slow frames, repeated layout and dropped frames on target hardware, not a guaranteed FPS claim.

#### 7.2 Existing animation inventory + change/control
| ID | Motion | Previous subjective | Proposed correction | Verification |
|---|---|---:|---|---|
| M01 | Portrait cinematic intro | 8.5 | Preserve signature; nonblocking/interruptible responsive framing | Keyframe visual comparison + input |
| M02 | Name reveal | 8.0 | Preserve identity; accessible text, stable layout | Screen reader + resize |
| M03 | Background morph | 7.0 | Sync foreground, accents, focus, nav; safe contrast throughout | Sample transition colors |
| M04 | Floating dock | 8.0 | Theme-aware active state, compact mode, responsive targets | Anchor/history/keyboard |
| M05 | Nav hover | 7.5 | Consistent underline and focus equivalent | Rapid pointer movement |
| M06 | Magnetic buttons | 7.0 | Move inner visual only; cache geometry, reset cleanly | Edge hit area, touch disabled |
| M07 | Cursor ring | 6.5 | quickTo reusable tween, stable state, hide on coarse/reduced | Nested target/leave/window blur |
| M08 | Scroll progress | 7.5 | Native scroll + resize + theme; chapter-aware optional | End/short page/resizing |
| M09 | Project zoom | 7.5 | 1.02–1.045 scale, sharp image, no content clipping | DPR + hover/focus |
| M10 | Image wipe | 8.0 | Selective mask, no hidden content on failure | JS-off and trace |
| M11 | Heading word reveal | 7.0 | Line mask preferred, accessible single heading | Font reload, SR, zoom |
| M12 | Paragraph reveals | 6.5 | Group reveal; no nested duplicate transforms or delay | Fast scroll and anchors |
| M13 | Skills hover | 6.5 | Evidence-linked interactions or static noninteractive | Keyboard/touch |
| M14 | Education hover | 6.5 | Simple timeline/row transition, no fake clicks | Focus/reading order |
| M15 | Contact close | 8.0 | Distinct composition, immediate CTA | Small screen and copy |
| M16 | Continuous status pulse | 5.0 | Remove, use accurately verified static status | No false availability |
| M17 | Experience timeline (new) | — | Draw rule once, module disclose | Reduced motion/focus |
| M18 | Architecture flow (new) | — | User-driven highlighting, static textual alternative | Keyboard/touch |
| M19 | Case study transition (optional) | — | No navigation wait; fallback when unsupported | Deep link/Back/errors |
| M20 | Back-to-top and copy feedback | — | Immediate action + optional motion, timer cleanup | Repeated clicks/no Clipboard |
| M21 | PrepStack 3D product exhibition | — | Approved pilot: subtle camera/lighting and screenshot plane composition, poster baseline | T25–T30 |
| M22 | Expertise 3D architecture visualization | — | Optional only if it improves understanding; semantic 2D diagram remains | T25–T30 + diagram accessibility |
| M23 | Contact atmospheric/small sculptural accent | — | Optional restrained accent; no CTA interference; prefer CSS/static if equivalent | T25–T30 + contact usability |
| M24 | Hero exit decorative depth | — | Conditional only: after original intro, photo layer subtle exit; no new pin | T31, T35 |
| M25 | Button fill, link/arrow motion | — | Refine with fixed hit target, hover/focus and press | T37 |
| M26 | Editorial curtain/SVG masks | — | Selective finite wipe; optional single boundary mask | T34, T35 |
| M27 | Layered parallax | — | Small decorative inner layer travel on eligible desktop | T35 |
| M28 | Controlled project tilt/depth | — | Optional ≤3° on media inner wrapper, no moving link | T35, T37 |
| M29 | PrepStack bounded pin and scrub | — | Signature one pin; 0.8–1.2 viewport heights starting distance, reversible, no snap | T31–T33 |
| M30 | Verified screenshot workflow sequence | — | Five shots, real product/evidence, 2D equivalent; verified metrics only | T33, T40 |
| M31 | Experience native sticky introduction | — | Desktop fit-qualified sticky, regular scroll contributions | T36 |
| M32 | Disclosure expansion and indicator | — | Interactive state immediate, optional measured transition | T36, T37 |
| M33 | SVG path draw and real node activation | — | Intentional controls and semantic 2D flow | T38 |
| M34 | Layout/shared-element continuity | — | Conditional Flip or supported route transition, immediate navigation fallback | T39 |
| M35 | Velocity-responsive shader accent | — | Experimental off by default; decorative only, GPU gate | T35, T40 |

#### 7.2.A Signature card-specific execution detail (same M01–M35, not extra IDs)
| ID | Effect/location | Decision and concrete behavior | Verify |
|---|---|---|---|
| Card M01 | Portrait opening | Protected, original crop/scale/keyframes; interrupt to settled state on user input; no new hero Canvas or scroll lock | continuous original comparison/input |
| Card M02 | SAHIL/SAMEER reveal | Protected original face/timing; single accessible name; preserve layout; no new split effect unless needed to preserve original | keyboard, SR, resize, font load |
| Card M03 | Theme morph | Build coordinated surfaces/foreground/accent/nav/focus, 250–450ms; use instant safe foreground if interpolation fails contrast | sampled colors |
| Card M04 | Floating dock | Build active movement 180–220ms; scroll-aware, width/height modes; stable key targets | anchors/history/keyboard |
| Card M05 | Link/nav hover | Build underline and inner arrow +2–4px 180–220ms; focus equivalent; no hover-only text | rapid hover/focus |
| Card M06 | Magnet | Refine max small displacement (~4–8px), reusable spring/quickTo, cached bounds; stationary hit target; reset on leave/blur | T37 touch/edge |
| Card M07 | Cursor | Conditional fine hover only, native semantics; quickTo, relatedTarget delegation, clear leave/blur; no dependence | nested links, runtime preference |
| Card M08 | Progress | Build unobtrusive native scroll range, responsive document length; no pushing history; reduced static/instant | end/short/resize |
| Card M09 | Project zoom | Build inner image 1.02–1.045, 250–350ms, keep caption/CTA stable, sharp source | DPR/hover/focus |
| Card M10 | Image wipe | Build selective 650–900ms mask; settled media visible if no JS; reserve frame | T34/T35 |
| Card M11 | Heading reveal | Build masked lines y to neutral 550–700ms, 45–70ms stagger; single semantic heading; no clipping at zoom | font-load/SR |
| Card M12 | Copy reveal | Selective grouped 400–500ms, small travel 8–16px, no parent/child double reveal; readable baseline | fast scroll/anchors |
| Card M13 | Skills | Build meaningful node/selection feedback 180–300ms; no fake hover click | keyboard/touch |
| Card M14 | Education | Quiet row/border reveal once; plain reading content, no false click affordance | focus/order |
| Card M15 | Closing | Build line masks, scale 1.015→1 maximum, up to 900–1400ms composition; immediate contact | phone, copy |
| Card M16 | Status pulse | Reject continuous pulse. Static accurate status only if verified | no misleading availability |
| Card M17 | Experience line | Build copper stroke 0→1 as relevant rows enter; 400–600ms groups, static complete line otherwise | reduced/focus |
| Card M18 | Architecture flow | Build user-driven highlights ~180–300ms, real node data with text | keyboard/touch |
| Card M19 | Case transition | Conditional 250–400ms shared continuity, no wait before navigation; native fallback | deep link/back/error |
| Card M20 | Copy/back to top | Immediate semantics/copy result, 150–220ms feedback; native scroll if reduced, timer cleanup | repeat/no Clipboard |
| Card M21 | 3D flagship | Pilot only; poster first, lazy scene, 200–300ms crossfade, shared progress, 3–5° pointer cap | T25–T30 |
| Card M22 | 3D expertise | Conditional off; only if clarity beats 2D and passes independent budget; explicit opt-in | T25–T30/T38 |
| Card M23 | Contact atmospheric 3D | Conditional off, prefer CSS/static, never interferes with CTA | T25–T30 |
| Card M24 | Hero exit depth | Conditional after original settles, y −12 to −20px, max 1.015 scale during first 25–35% exit, scrub ~0.3s; no new pin | T31/T35 |
| Card M25 | Press/fill/arrow | Build stable button, 100ms press, 180–220ms arrow, 250–300ms fill; focus immediately | T37 |
| Card M26 | Curtain/SVG | Selective wipe M10, one optional boundary mask if safe; no blocking or clipping interactive text | T34/T35 |
| Card M27 | Layered parallax | Measured fine desktop only; inner layer ±12–24px across viewport, neutral mobile | T35 |
| Card M28 | Media tilt | Conditional inner media ≤3°, 250–350ms settle; stable hit target; disable if quality suffers | T35/T37 |
| Card M29 | Bounded pin scrub | Build one PrepStack stage only; 0.8–1.2 viewport heights, reverse, natural scroll, no snapping | T31–T33 |
| Card M30 | Verified screenshot sequence | Five shots, real states, 2D equivalent; only verified counter numbers, visible immediately | T33/T40 |
| Card M31 | Experience sticky | Native desktop sticky only where height and zoom fit; mobile linear; not a GSAP pin | T36 |
| Card M32 | Disclosure | Immediate aria-expanded/details state; optional measured height transition 200–300ms, finish/cancel on fast toggle | T36/T37 |
| Card M33 | SVG path | Real node activation, optional finite 500–750ms stroke; accessible controls and text | T38 |
| Card M34 | Layout/shared element | Conditional GSAP Flip or supported route transition if history/focus stable; 250–400ms no wait | T39 |
| Card M35 | Velocity shader | Experimental off by default; decorative only, never distort text or product screenshot; strict GPU gate | T35/T40 |

M01/M02 preserve existing creative timing and choreography; refactor implementation only as approved. The wording in the V3 card inventory protects the original animation, not necessarily every old line of code. M01/M02 preserve creative timing; do not replace with arbitrary 1400ms intro. Original opening comparison is an outstanding baseline requirement. Nonblocking behavior, repeat visit policy, and fixes must preserve the signature; short rerun or once-per-session only with owner approval after comparing original. Skips and interruption always settle, including anchor navigation.

The Signature card details above govern any differing historical starting ranges; actual Phase 3 reviewed frames and user-approved timing take precedence. Test both versions only where a visible difference needs approval.

#### 7.3 Micro-state specification
For all actionable elements implement default, hover only on suitable pointer, focus-visible, active, selected/current, disabled only when meaningful, busy/error/success where relevant. Use stable hit target and minimum 44×44 CSS px internal target; WCAG AA minimum target rules distinct [R28]. Hover and focus cannot be the only way to reveal essential content. Underlines start/end predictably; arrows shift minimally, don't move the clickable region. Native pointer/caret remains available; custom cursor never hides keyboard focus. Cursor states: ambient, link, media/interactive only; reset on pointerleave, blur, scroll modal, unmount, media changes. No custom cursor on forms or text selection if it interferes. Magnetic inner layer displacement cap ~4–8px, geometry read once on enter/resize/scroll invalidation; no per-event layout read; reset on leave/blur. Use active feedback selectively, not all links. Menu backdrop and panel can animate 180–250ms; no focus during hidden transition; skip animation if reduced. External links open predictably, labelled if new tab. Copy feedback visible and announced; no fake success on failure.

#### 7.4 Lifecycle engineering and fallback contract
- Content is visible by default (SSR/no-JS). Apply enhancement class only once runtime initialized; never mark focusable content inaccessible with opacity only. If hiding purely decorative fragments, preserve semantic text. On focus, direct anchor, hydration error, missed observer callback or animation exception, reveal final state immediately. Avoid a global pre-JS hidden class or long timeout.
- Central MotionProvider/controller computes OS prefers-reduced-motion and fine/coarse/hover, listens to runtime media changes and disposes/recreates only owned animations. Optional per-site Off preference respects OS. Full mode vs touch-light vs reduced/static. Mobile native scroll, no smooth-scroll interception.
- GSAP context/matchMedia scoped per route/section, revert on unmount; store owned ScrollTriggers, never call global getAll().kill(). Use cleanup for IntersectionObservers, rAF, event listeners, split DOM, timelines, timers, Lenis ticker and async decode/font promises. React StrictMode double mount must be safe; route navigation does not leak. Keep one ScrollTrigger refresh coordinator after fonts/images/layout, debounce resize with cancellation. Revert SplitText on reflow, no duplicated accessible labels. Version-check APIs [R23–25].
- One Lenis instance/ticker; use official API at installed version, not future roadmap blindly. Native anchor and wheel fallback. Do not lock scroll during hero; if original effect relies on scroll lock, change to interruptible timeline that visually settles. Trackpad, keyboard, browser find, selection, scroll restoration, hash, reduced mode all work. Tune 0.6–1.05s only after testing; do not force a duration on native mobile.
- Coordinate theme foreground/backdrop, CSS vars and nav tokens. For any interpolated color pairs check contrast at 0/25/50/75/100%; if fails, use staged discrete switch with a stable readable foreground. Never animate body text into low contrast.
- Observe content in viewport; use grouped triggers, don't create dozens of independent timelines for nested nodes. No offscreen continuous effects; pause when document hidden. Limit will-change to active animations and remove. Profile masks/filters and backdrop-filter; drop expensive ones selectively.
- Keep desktop and touch motion distinct, not just breakpoint based (hybrid devices). Reduced mode: no parallax, scrub, smooth scrolling, magnet, custom cursor, scaling travel or delayed reveal; instant final state. WCAG motion preference is baseline design even beyond AA. No flashing/strobing or autoplay audio; optional media manually controlled and captioned.

#### 7.5 Approved six-technology stack — cinematic motion + isolated 3D

The owner approved the six-technology stack; Signature Edition requires core motion technologies where justified and a bounded optional 3D pilot only after static and DOM gates. Approval is permission to use, not a requirement to ship failing effects. Their responsibilities must not overlap unnecessarily. GSAP, ScrollTrigger and Lenis already serve the current portfolio; Three.js, React Three Fiber and Drei are approved additions for a carefully bounded 3D subsystem. SplitText remains a GSAP plugin for typography. The site must still be complete with 3D disabled.

| Technology | Responsibility | Implementation boundary |
|---|---|---|
| GSAP | Choreography, timelines, micro-interactions, animate numeric 3D targets when useful | Single owner for each animated property; scoped contexts |
| ScrollTrigger | Scroll-linked storytelling and chapter triggers | No forced long pins; use one coherent scroll source |
| Lenis | Smooth eligible desktop scroll | Preserve native mobile/keyboard/reduced behavior; one ticker |
| Three.js | Scene, GPU renderer, meshes, materials, lighting, camera, optional shader | Only inside lazy scene modules |
| React Three Fiber | React integration, Canvas lifecycle, render scheduling | Stable version matching React; no extra manual renderer or RAF loop |
| Drei | Reusable scene controls/helpers and adaptive quality | Only imported helpers that are actually used; no blanket heavy effects |

**Compatibility:** verify React and Next from the lockfile. Official R3F documentation pairs stable v9 with React 19 (v8 with React 18); inspect actual stable release and Drei/Three peer ranges before installing. Avoid alpha releases and forced peer-dependency overrides. Verify whether Next transpilation configuration is required for actual imports. See [R35]. Example only, after validating the package manager and compatible pinned versions: npm install three @react-three/fiber @react-three/drei (or equivalent package manager). Add @types/three if required. Commit lockfile, run production build, check dependency/license/security changes and scene-only chunk cost. No new package installed in this plan revision.

| Chapter | 3D decision | Art direction and fallback |
|---|---|---|
| Hero | PROHIBITED | Existing picture/name choreography preserved, same real portrait and composition; no WebGL replacement, no 3D load on hero. |
| Navigation | None | DOM/CSS/GSAP only; native links and menu. |
| Selected Work | APPROVED pilot | PrepStack flagship: real screenshot on original sculptural planes, muted charcoal/copper, realistic restraint; poster image and functional links remain in HTML. InForge/VaultDrive initially editorial stills; extra 3D only after pilot passes. |
| Experience | None | Light editorial timeline and meaningful module disclosure. |
| Expertise | Conditional | Real engineering flow may gain optional 3D depth only if it conveys something better than 2D; readable SVG/HTML flow always present. |
| About & Education | None | Real portrait, typography and original editorial composition. |
| Contact | Conditional | Small atmospheric copper accent or sculptural visual if it genuinely strengthens the final frame; default CSS/static and never obscure CTA. |
| Chapter transitions | Conditional | Small borrowed-from-own-scene accent only if measured; never a sitewide WebGL overlay or 3D transition prerequisite. |

**M21 storyboard (selected design direction, actual design approval and technical gates pending):** settled editorial poster immediately; load scene only near viewport after primary content is usable and when eligible; crossfade poster to ready scene ~200–300ms without geometry shift. On desktop, subtle camera/plane depth changes tied to scroll progress from 0 to 1 over its own bounded pin stage as specified in 7.8–7.9 (natural page scroll, never lock) and optionally small pointer rotation within ~3–5 degrees, with 250–450ms settling. No automatic orbit, giant spin, particle swarm or repetitive idle animation. Use real captured interface, original geometric objects and licensed/own textures. Product title, benefit, demo and case-study links remain outside Canvas. Low-power/touch/reduced/unsupported mode: poster only by default; mobile may opt in to a simple non-scroll-blocking scene after testing. Use semantic buttons for any meaningful scene interaction, never raycast-only controls. M22/M23 are not mandatory for launch.

**Architecture and implementation sequence:**
1. Create a server-rendered ProductExhibition with reserved aspect-ratio, optimized static poster, content and CTAs. Client SceneGate listens to viewport, visibility, motion preference and chosen device policy. A per-scene dynamic import from a client boundary keeps expensive modules out of the initial route payload; do not statically import the 3D stack anywhere in shared layout, main motion provider or hero.
2. SceneGate defaults to poster. Only request the lazy bundle/assets within a measured proximity of the viewport (initial candidate rootMargin 100–200px), after core LCP resources are prioritized, on eligible inputs and not reduced motion. Respect save-data where detectable. Explicit activation is an acceptable performance fallback. WebGL support alone does not prove adequate GPU speed. On no support, failure, loading timeout, context loss or low quality, keep/restore poster. Use an error boundary and same-size fallback, never blank.
3. Render one active Canvas maximum on homepage at any moment. Keep scene small: no duplicate renderer, global 3D background or permanent full-screen canvas. Use local camera, real screenshot textures, simple material and lighting; avoid real-time shadows/postprocessing/reflections initially. Use Drei helpers selectively (e.g. controls only if needed; adaptive DPR if measured, [R39]); no remote HDR downloads by default.
4. Use demand rendering for settled scenes; schedule frames only during deliberate animation. For GSAP mutations of Three refs, request frames using R3F invalidate on relevant updates; schedule initial frame before synchronous animation if necessary (see [R36]). Use one owner per property; no fighting scroll tween vs orbit controls, no redundant manual RAF. Pause or unmount when outside viewport/document hidden; if unmounting would thrash, retain paused local instance and evict when appropriate. Use Canvas frameloop supported by stable installed version.
5. Keep pointer handling localized. Decorative canvas pointer-events:none; interactive canvas must never steal native page scrolling, text selection, navigation, screen-reader or keyboard access. Use DOM buttons and visible focus, ensure touch scrolling works, no drag-only actions. No fake cursor over canvas on coarse input. Never use WebGL for text, navigation or critical links.
6. On unmount or mode change: kill owned GSAP tweens/triggers, remove event listeners/observer, cancel asset loading where possible, clean up controls and resources according to ownership; dispose explicitly owned Three.js geometries, textures and materials, but do not dispose shared cached resources still in use. Test context loss and recovery, route/back navigation and repeated mount. See [R37–R38].
7. Profile production builds on desktop and representative mid-range Android/iOS. Record initial network, post-load bundle and decoded texture memory, draw calls, triangle count, frame timing, scroll input, GPU throttling, battery/heat qualitative observations. Compare 3D enabled versus static. Recheck original hero and all existing motion gates.
8. If scene misses gate, first reduce DPR, geometry/textures/materials and animation duration; then turn off expensive effects or require explicit opt-in; if still poor, publish poster instead. No 3D feature excuses a broken recruiter journey or worsened mobile. Document decision and preserve source as optional feature flag rather than silently enabling poor quality.

**Initial pilot-specific budgets (provisional, measured not universal):**
- No 3D JavaScript or texture fetch needed to show hero or its LCP. Inspect actual network waterfall cold and reduced-motion loads; resource prefetch must not compete with hero.
- Target optional scene compressed JS <= 500KB and additional optimized scene assets <= 500KB; record actual sizes separately from existing core budgets in specification 9.2. If larger, simplify or require explicit activation; do not weaken original initial payload/CWV goals.
- One canvas, DPR cap 1.5 on capable desktop; start 1.0 on tested touch/low tier if opt-in. Adaptive lower tier if needed; 1x fallback and eventually static poster. Prefer a few meshes and <= 30 draw calls / <= 50k visible triangles as starting pilot constraints; not guarantees of speed. No persistent render loop while idle/offscreen/hidden.
- Maintain 60Hz target on capable desktop during active interaction where practical (16.7ms frame budget); measure p95 frame times and dropped frames. If sustained frame rate falls below ~45 on tested tiers, lower quality or switch to static. Real mobile does not need 3D to be premium. Maintain official CWV targets, accessibility and current original hero quality.
- 3D QA T25–T30 is required on the pilot and on every subsequent scene. Keep initial core budgets and independent reviewer rubric unchanged; a static fallback still counts as valid functional experience.

#### 7.6 Advanced motion research and creative decisions

This revision formally adopts the researched motion direction requested by Sahil. The previous 3D system (7.5) stays intact. The following extends it with pin-and-scrub, advanced scroll reveals, layered editorial parallax, native sticky experience storytelling, real technical motion, shared-element case transitions, and micro-interaction detail. These are creative requirements, not instructions to reproduce another portfolio.

Research: Dondre Green's creator case study discusses pinned titles and shutter-style reveals [R40]; Stas Bondar describes WebGL project thumbnails, parallax and FLIP-style continuity [R41]; Jonas Reymondin centralizes text and scroll effects and develops a consistent pixel-based identity [R42]; Eduard Bodak [R13] and Stefan Vitasović [R43] explain controlled card/typography motion. Codrops' Sticky Grid Scroll [R44] demonstrates a timeline mapped to scroll inside a stationary scene, and its SVG mask article [R45] illustrates staged masked image changes. Goodgrowth [R46] discusses pointer-driven shader distortion. These patterns are inspiration, not evidence that every effect is appropriate for this site. NN/g emphasizes feedback and state communication rather than excessive motion [R47]. GSAP's ScrollTrigger, SplitText, Flip and DrawSVG documents [R48–R51], Lenis integration [R52], MDN scroll timelines [R53] and W3C motion guidance [R54] inform the implementation. Not every example was manually measured or visually tested; research is based on published breakdowns and official docs.

**The recognizable motion language:**
- A three-act emotional journey: entrance (existing portrait/name), discovery (flagship PrepStack scene), invitation (closing headline). The three signature moments should be unmistakably different yet share one visual language.
- Motion motifs: precise vertical typography masks, horizontally opening editorial image curtains, slim copper strokes, quiet depth/lighting, contrast shifts between light/dark chapters. Keep original hero composition and exact choreography as the reference. No replacement opening, no canvas in hero.
- Dynamic energy: chapter boundaries, image reveal and flagship scene can be dramatic. While reading paragraph text, resume links, experience dates, engineering proof or forms, motion stays quiet.
- Effects are chosen by meaning: reveal establishes hierarchy; depth signals product dimensionality; lines explain progression; a shared element communicates destination; micro-feedback confirms action. Never use animation to fabricate evidence or make software look like something it isn't.

| Chapter | Intensity (creative scale, not rating) | Signature motion | Restraint |
|---|---:|---|---|
| Opening — light | 95/100 | Existing portrait and name sequence | No new pinned hero/3D/forced preloader; optional exit only after approval |
| Selected Work — dark | 100/100 | PrepStack pinned, scrubbed 3D/2D product exhibition | InForge/VaultDrive use simpler editorial vignettes |
| Experience — light | 60/100 | Native sticky introduction and copper timeline | No full-screen pin or long animated career sequence |
| Expertise — dark | 80/100 | Interactive flow and technical diagram strokes | No mandatory 3D and no unreadable graph |
| About & Education — light | 40/100 | Masked portrait, restrained depth and text | Calm reading; no duplicate hero intro |
| Contact — dark | 90/100 | Bold closing type and tactile CTA | Immediate contact; no blocking final sequence |

#### 7.7 Complete effect decision register

The original M01–M23 IDs remain authoritative. M24–M35 extend the register from 23 to 35 motion specifications. This table is the creative/implementation mapping, not a requirement to install every possible library. “Build” means prototype and implement the appropriate version; “Conditional” requires an explicit design/measurement gate; “Reject” means not part of homepage launch. Optional effects must never compete with the protected hero or PrepStack.

| Effect | Related motion ID | Location | Decision, trigger and purpose |
|---|---|---|---|
| Cinematic portrait movement/name character reveal | M01, M02 | Hero | PROTECTED; original sequence and keyframes, no replacement |
| Subtle exit parallax | M24 | Hero departure | Conditional; decorative photo layer only, not copy/CTA/name |
| Scroll-triggered masked line reveal | M11 | Major headings | Build; once entering viewport; text hierarchy, no extra repeated blur |
| Grouped word stagger | M12 | Brief introductory headline | Selective build; limited groups; body stays readable |
| Vertical text/arrow slide | M05, M25 | Project links, dock and CTA | Build; hover/focus counterpart, not hidden destination labels |
| Contact heading scale/line mask | M15 | Contact | Build; bounded scale, no moving clickable surface |
| Curtain wipe / clipping | M10, M26 | Project images and About portrait | Build selectively; image container reserved; reveal on view |
| Layered parallax | M27 | InForge/VaultDrive visuals and About | Build measured, low distance; adds depth |
| Image zoom/limited perspective tilt | M09, M28 | Work visual on hover | Build only if sharp and stable; keyboard/touch fallback |
| Pin and scrub | M29 | PrepStack only | Signature; short reversible scroll-driven timeline, no forced snap |
| Real screenshot sequence | M30 | PrepStack | Build; sequential verified workflow steps and poster alternative |
| Scroll-driven 3D camera/plane depth | M21 | PrepStack | Build pilot per 7.5; optional WebGL enhancement of the same story |
| Sticky editorial storytelling | M31 | Experience | Build desktop native sticky where content fits; linear mobile |
| Timeline line and contribution reveals | M17 | Experience | Build; progress stroke and once-only grouped entry |
| Expand/collapse / disclosure indication | M32 | Experience and meaningful technical details | Build; immediate semantics and optional smooth transition |
| SVG line drawing and node activation | M18, M33 | Real engineering diagrams | Build; intentional action and optional decorative entrance |
| Shared element / FLIP transition | M19, M34 | Work-to-case study | Conditional; preserve navigation, history, focus, normal link fallback |
| Coordinated light/dark theme | M03 | Chapter boundaries | Preserve/refine; test text contrast at intermediate frames |
| One decorative SVG transition | M26 | Selected Work boundary if justified | Conditional; same motion motif, never block content |
| Pointer/scroll velocity shader distortion | M35 | Optional decorative layer only | Experimental; disabled by default; no readable screenshot or text distortion |
| Context cursor/magnet/press | M05–M07, M25 | Fine-pointer desktop and actions | Preserve/refine; fixed hit area, no cursor dependence |
| Chapter-aware progress | M08 | Dock or unobtrusive progress | Preserve refine; native scrolling, passive not history-pushing |
| Metric counter | M30 | Verified case evidence only | Conditional; number readable immediately, actual final value never hidden |
| Copy email/back to top | M20 | Contact | Build refined, honest feedback, native alternative |
| Atmospheric closing 3D | M23 | Contact | Conditional; small original sculpture/texture, not necessary |
| Optional 3D technical node view | M22 | Expertise detail | Conditional only if it improves comprehension over 2D |
| Horizontal gallery | — | Optional future archive | Experimental off homepage; native horizontal controls, no forced scroll axis |
| Stacked contribution cards | — | Experience | Optional static editorial layering; reject if overlapping text/focus or redundant |
| Ghost trails, text scramble | — | Optional future experimental lab | Not launch; a decorative demo must not replace real headings |
| Glitch, terminal typewriter, flashing text, pixel dissolve | — | Main editorial site | Reject; mismatched brand or reading disruption |
| Continuous marquee, infinite scroll, auto orbit, forced snapping | — | Homepage | Reject; distracts, impairs task completion |
| Forced scroll-jacking, compulsory loading scene, autoplay audio/video | — | All chapters | Reject; breaks agency, speed or accessibility |

#### 7.8 Scroll engineering: pin, scrub, reveal, sticky and progress

**Distinguish the mechanisms precisely:**
- Triggered reveal: enters view → plays a finite time-based animation, normally once. It does not have to track each scroll pixel.
- Scrub: scroll progress controls a timeline; back-scrolling reverses state. A numeric scrub smooths convergence; it is not an animation duration. Use it only when the visuals represent chronological progress.
- Pin: a chosen stage stays visually stationary while natural page scroll advances. GSAP reserves space for following sections; pinning alone does not imply scrub. Pin *stage wrapper*, animate its children, never the pinned element's transform.
- Sticky: CSS sticky holds available content within its own parent; the rest of the page scrolls normally. Suitable for Experience's role/date introduction, not an extra full scene.
- Parallax: different decorative layers travel at different rates, without hiding real text or forcing scroll.
- Layout transition: changes actual component state and uses a short visual transition to explain change; not an extra scroll sequence.

**Pin budget:** exactly one primary pin on homepage (PrepStack). Desktop starting qualification: fine pointer + hover + viewport roughly 1024px wide and 720px tall or above, normal zoom/layout fit, full-motion mode, fit within available safe header/dock space. Do not infer touch or device class exclusively from width. A large touchscreen/tablet uses linear layout by default. Short desktop/landscape, magnified text, reduced-motion, no JS, low capability or failed layout measurement → no pin. Recalculate actual layout and available height. Prefer a sticky visual with normally scrolling text if GSAP pin introduces spacer/focus/navigation problems.

**PrepStack duration:** additional scroll distance approximately 0.8–1.2 viewport-height units to start; do not exceed 1.2 without owner review and actual reading/task testing. Use dynamic function-based end based on usable stage size; pinSpacing reserved, refresh in document order after fonts/media settle. Start when entire scene comfortably fits after navigation (candidate top top with offset) and release before the next editorial project. No nested pins, no pinned hero, no repeated pin-spacer accumulation. If the story requires more reading distance than the budget, split detailed content into unpinned supporting rows or case-study page instead of lengthening the trap.

**ScrollTrigger configuration guidance:** use a scoped matchMedia/revert context, one timeline with normalized labels/segments for M29/M30/M21, ease none for linear progress/camera travel plus local easing of transitions only. Start with scrub 0.3–0.5s; compare true/direct scrub to avoid compounded Lenis lag. Do not enable snap. Use invalidateOnRefresh where appropriate, function-based end/positions, only use anticipatePin if fast-scroll flash actually occurs. Refresh after media/font size changes, disclosure layout shifts or viewport orientation, avoid per-scroll measurements and duplicate refresh listeners. Debug markers only in development. For independent non-scrub reveals, settle on fast scroll/focus and validate any preventOverlaps/fastScrollEnd setting rather than applying indiscriminately to a scrub timeline. Reference [R48].

**Lenis coordination:** a single scroll coordinator, one Lenis instance for eligible desktop. Connect Lenis scroll event to ScrollTrigger.update; choose exactly one RAF source (existing GSAP ticker with autoRaf off, or verified installed version equivalent), not both. Dispose named ticker/listener references. Do not introduce another scroll engine. Native sidebar/menu/keyboard/anchors must still work. Set optional page progress from scroll geometry rather than the scrub timeline, so the active chapter and progress remain correct through pins. R3F uses its own demand frame scheduling with invalidate; do not add an independent always-running clock. Use one numeric scene progress ref on updates; React state only at discrete step changes; don't re-render the whole section on every scroll. [R52, R36]

**Reveal rules:** keep existing default-visible SSR approach. Initial hidden state only applied to decorative visual layers once scoped animation has initialized; actionable links and essential text visible on first render, and never an opacity-zero focus target. Reveal start around top 80–85% of viewport as an initial tuning value (more suitable threshold for tall content); reveal only once, max 4–6 group children, stagger 45–70ms, complete in ~800–1000ms. Direct deep-link, keyboard-focus, fast scroll, back/forward restoration and failed script settle immediately. Don't animate the same parent and its children for the same entry. Heading reveal uses a single semantic heading with masked line wrappers; validate SplitText autoSplit/onSplit options for installed version, clean up on resize/font changes. Do not split links or body paragraphs. [R49]

**Device policy table:**

| Mode | Hero | Pin / scrub | Reveals | Parallax and 3D | Navigation and feedback |
|---|---|---|---|---|---|
| Eligible desktop | Original | One bounded flagship pin | Full, finite | Restrained, lazy pilot | Native anchors plus scoped Lenis; magnetic inner visual |
| Small/short/zoom desktop | Fit original composition | No pin | Short group | Optional or static | Compact dock, native first |
| Touch/phone | Original mobile-adapted | Native stacked story; no artificial scroll distance | Short 200–350ms opacity/translate on decorative layers only if useful | No parallax or default 3D | Large targets, tap feedback, native scrolling |
| Reduced motion or motion off | Finished static composition | No pin/scrub/spacer | Immediately readable | Static poster and diagram; no 3D load | No magnetic/custom cursor/scroll smoothing |
| Failed JS/WebGL/network | SSR final content | Normal document flow | No hidden content | Same-size image fallback | Links, mailto, resume, essential content work |

Reduced-motion is an explicit user-controlled experience, not merely an animation duration set to zero; remove pin spacers and nonessential effects when preference changes while scrolled, preserve position and focus where feasible. WCAG 2.3.3 is AAA guidance deliberately adopted for this premium experience, and WCAG 2.2.2 applies to qualifying auto-moving content. Respect OS motion preference per [R54] and original accessibility requirements.

#### 7.9 Shot-by-shot flagship sequence — PrepStack, “The Product in Motion”

One continuous timeline, five shots, one storytelling purpose. All displayed feature names, actual screenshots, data and architecture must pass E01–E03 and the case evidence workflow first. If a proposed step isn't shipped, replace it with a verified capability rather than fake a UI. Keep title, role, concise product value, live/demo and case-study links readable in the normal HTML flow above or beside the scene. Essential content is not made dependent on a progress percentage.

| Progress | Shot | Visual direction | Content/proof | Motion and transition |
|---|---|---|---|---|
| 0–15% | Entrance | Hero screenshot materializes against an original restrained dark gallery composition; copper edge, clean whitespace | Product name and plain-language purpose visible before pin | From poster to ready Canvas ~200–300ms if eligible; masked screenshot entrance, slight camera approach; no blind waiting for assets |
| 15–40% | Learning journey | Main screen becomes front-facing; one supporting screenshot plane shows a real next step | Verified actual learning workflow (e.g. structured plan or practice) | Camera pan/dolly slightly, secondary layer translates 12–24px, short overlay crossfade; no illegible tilted UI |
| 40–65% | Intelligence | Two clearly framed actual product states with deliberate separation | Verified Role Analyzer/plan regeneration or other actual functionality; distinguish AI from deterministic logic | Depth shifts at controlled camera angles; crossfade screenshot states with restrained masks, no rapid cuts |
| 65–85% | Engineering | Quiet composition, actual diagram or verified evidence panel next to screen | Architecture, trade-off or measured result only if reproducible | Copper line traces real relationship if needed; camera settles, label highlights; all details also available unpinned/case page |
| 85–100% | Release | Main visual returns to near-frontal settled position; frame opens into next editorial row | Case study and demo CTA already available; no manufactured urgency | Gradually settle; remove pin naturally, no snapped scroll or delayed navigation |

Art direction: use authentic, high-res screenshots on original restrained planes, matte charcoal, ivory/copper accents, limited material highlights. No fake dashboard, counterfeit terminal, invented metric, irrelevant sci-fi network or distracting moving particle cloud. Keep UI as front-facing as needed for readability. Starting desktop pointer rotation cap 3–5 degrees, modest scene perspective and scale; exact camera positions/lighting derived from prototype geometry, documented after design approval. Camera changes driven by normalized progress, stored as refs; group overlays and geometry independently but synchronize to one timeline. Don't multiply the same transform via R3F and GSAP. Real screenshot image should show an accurate view as captured, not be generated to resemble a product.

**2D equivalent is mandatory and is the normal initial render.** Use fixed aspect ratio optimized poster and 2–3 explicit, real feature thumbnails with short captions in regular document flow. On phone, stack in reading order or allow an explicitly controlled gallery (Previous/Next buttons, no autoplay, not drag-only) only if it makes content clearer; keep important text/static proof outside slides. On desktop if 3D fails but pin is suitable, a lightweight DOM screenshot sequence can use the same scroll timeline; if pin fails, show normal stacked content. No duplicated accessibility announcements when a visual-only Canvas overlays a semantic description; protect focus and avoid aria-live updates on every scroll.

**Integration sequence:** implement static scene first (Phase 4), prototype DOM-only bounded pin (Phase 5), validate native interaction and reverse state, integrate lazy R3F demand rendering (Phase 5), add real case study evidence and screenshots (Phase 6), run 3D + pin tests (Phase 7). Test 0%, 15%, 40%, 65%, 85%, 100% progress, scrolling forwards/backwards and jumping directly via anchor. Take reference screenshots at each in full and poster modes. If the scroll budget cannot convey the story, keep the narrative as naturally scrolling rows; never force users to wait.

#### Signature gallery material, framing and capture overlay (V3 §6)

**Signature gallery design and storyboard frames:** At 1440 reference stage width ~1288, height ~800; in mobile ~390×300. Use actual responsive dimensions, poster plane about 82% desktop / 89% mobile, true aspect ratio, no re-rendering the product interface. Five shots must feel like one continuous directed product exhibit, not unrelated presentation slides. At progress 0/15% show full product/context and accessible actions; 40% feature shot with actual verified workflow if available (otherwise keep public poster and show only verified explanatory text); 65% carefully highlight confirmed feature boundaries; 85% settle into real engineering explanation with accessible HTML label; 100% return to a clear frontal screen, release toward InForge. Show matching static stills in order. Depth is restrained camera approach and modest light/material response, no 360° turn, forced dramatic angles, dynamic blur, fake glass or cinematic lighting over important UI. Keep screen text high fidelity and use a click-to-enlarge authentic capture where needed. Store storyboard refs with real image provenance. Produce desktop progress strip, short-height behavior, mobile static gallery and failure/reduced mode, not just a single renderer screenshot.

- Build normal-flow stage before pin. If entire tall composition cannot fit, reserve sufficient viewport height, use a smaller measurable inner stage with content outside or disable pin. Never force 800px stage into 720px viewport with CTA/dock overlap. All six boundaries 0/15/40/65/85/100 captured with real eligible screenshots and poster/2D equivalent. Proof strip is separate, not an animated fake metric. Until authenticated states are available, public landing poster and verified readable explanation only; no fabricated replacement scene.
- Use matte noir, warm direction, copper seam and crisp front-facing genuine UI. Keep title/actions and essential callouts HTML; no product interface transformed illegible by shaders. Keep M22/M23/M35 disabled by default. Any further scene must independently justify clarity, performance and owner consent.

#### 7.10 Chapter-by-chapter motion implementation sheet

Apply this in conjunction with 5.1–5.6. Each effect is an enhancement to the approved original visual layout; all timings are proposed starting values, not proven optimal. Design review must show still frames and recorded motion, not just screenshots.

| Chapter / effect | Trigger, start and end | Timing, distance, easing | Input / fallback / acceptance |
|---|---|---|---|
| Hero portrait/name M01/M02 | Original page entrance and original intermediate/end keyframes | Preserve original timing; optimize only under approval | Interrupt to settled layout on input; no blocked Lenis, no hidden action, compare original video |
| Hero exit M24 | After intro settled; first ~25–35% of hero leaving viewport | Decorative photo inner layer y −12 to −20px, 1.00→1.015 scale max, scrub ~0.3s | Conditional desktop only; no moving name/CTA, disable on fast interaction/reduced/touch; no second hero pin |
| Global dock M04/M05 | Section change, hover, focus | Active rail 180–220ms; underline 180–220ms; inner arrow x +2–4px | Active text/state always readable, focus immediate; use real anchor/Back |
| Chapter theme M03 | Approaching boundary of light/dark section, once actual context changes | 250–450ms starting transition; stable foreground if interpolation fails contrast | Nav and focus theme synchronized; verify sampled colors; reduced immediate |
| Work title M11 | Heading enters viewport | Masked lines y from partial/full line to neutral 550–700ms; 45–70ms line stagger | Semantic heading visible without enhancement, no clip at small widths |
| Work image M10/M26 | Image enters stage | Clip/wipe 650–900ms, original framing; independent inner scale 1.025→1 | Hero untouched; no multiply transforms; poster still if performance poor |
| PrepStack M21/M29/M30 | Bounded pin range, natural scroll, scene progress updates | Spec 7.8–7.9 | No scroll capture; reversible; poster and content present; no pin on touch/reduced |
| InForge image M27/M28 | Natural viewport traversal and optional hover | Decorative inner translate up to ±12–24px, hover scale 1.02–1.045 and tilt ≤3° only if useful, 250–350ms | Do not move card link/hit target; no text clipping, sharp captured image; native touch |
| VaultDrive image M10/M27 | Enter view and pass scene | Alternate restrained directional curtain based on composition, depth ≤24px | Distinct from InForge but same motion tokens; no repetitive full-screen masks |
| Work-to-case M34 | Explicit link action; destination available | Optional shared visual morph/crossfade ~250–400ms; not a navigation delay | URL, focus, history, deep links and native link fallback; no blocking overlay |
| Experience introduction M31 | Within its own chapter on eligible desktop | CSS sticky top offset measured from dock/header; no animation needed for sticking | If intro exceeds available height or zoom, use normal flow; never cover cards or overlap next chapter |
| Experience rail M17 | Enter chapter; decorative rail maps to contribution viewport progression | Copper progress line with measured length; once-only 400–600ms group draw as appropriate | One coherent choice, not both drivers; text/module list always available; static complete rail when reduced |
| Experience module entry M12/M17 | Actual row enters view | 400–500ms grouped reveal, y 8–16px or opacity on decorative elements; stagger max 4 | Stop pending animation on focus; avoid hiding technical copy |
| Experience detail M32 | User activates disclosure | 200–300ms expand/collapse; icon 90°/180° as appropriate, no bounce | Immediate aria-expanded, real button/use details; focus remains trigger; no auto-collapse, no live region spam |
| Expertise entry M11/M12 | Heading and group visible | Line mask ~550–700ms, short group entry ~400–500ms | Static capability proof links available, no fake skill levels |
| Expertise flow M18/M33 | Intentionally select node/Run example | 180–300ms feedback; optional finite path draw 500–750ms; one ordered step/edge | Equivalent text; allow reset/replay by user; no perpetual pulse, no drag-only action |
| Expertise optional 3D M22 | Explicit activation only if meaningful | Apply 7.5 resource and fallback budgets; limited scene motion | Static SVG/HTML remains primary; no generic node decoration |
| About M10/M27 | Approved second portrait enters view | Mask 650–900ms; subtle layer parallax max ±12–24px; on phone simple entry | Real portrait; no hero re-run, no zoom into face that changes crop at small width |
| About type M11/M12 | Intro enters view | 450–550ms restrained group/line transition | Long biography plaintext, no letter splitting |
| Education M14 | Degree row enters view / focusable related link | One entry 300–450ms, thin rule accent; hover only useful linked items | Actual credentials, semantic heading, no moving timeline when reading |
| Contact closing M15 | Contact headline enters viewport | 550–700ms line masks within up to 900–1400ms total composition, optional scale 1.015→1.00 | Dramatic composition, immediate CTA; no pinned final scene |
| Contact glow M23 | Conditional decoration upon first view | Subtle matte/copper material accent; no automatic continuous movement | CSS/static preferred; no essential info inside scene |
| Contact magnet/copy M06/M20/M25 | Pointer over CTA, deliberate copy, native back-to-top action | Inner visual ≤8px, settle ~380ms; press ~100ms; copy state 1.5–2s then reset | Actual mailto and readable email; truthful success/failure, keyboard focus, cancel timers |
| Page progress M08 | Native scroll movement/resize | CSS transform scaleX or equivalent, no lengthy lag | Progress derived from actual document position including pin spacing; reduced static or direct updates |

**Selected Work motion details:** no 3D in all projects at once. PrepStack is the large signature shot. InForge and VaultDrive each use actual project screenshots, distinct crop/direction and understated depth. Reserve screenshot layout ratios; optimize source size and verify each screenshot remains clear at device DPR. Do not add explanatory labels inside WebGL if DOM can do it better.

**Experience details:** sticky left role/date heading only on sufficiently wide/tall desktop; right side brings the two currently supported public-safe engineering contributions through ordinary page flow (additional historical candidates only after evidence/permission). Copper rail progress is a complementary decorative indication, not a progress requirement to unlock content. Native disclosure default may be expanded for important details; no hover-only reveal. No payroll or staff data in diagrams. Touch/keyboard can open/close each item, rapid clicks settle correctly, transition adapts to content height, no unusual aria-live announcements for decorative motion. Sticky is disabled when it would exceed safe available height.

**Expertise details:** default static complete diagram shows labeled nodes and arrows. An HTML control selects a real scenario (e.g. “Verify upload,” if supported, or “Route approved event” after code validation). Active node and corresponding description update immediately, then optional SVG stroke animates the chosen edge; use selected state beyond color alone. A user can advance/replay/reset without needing precise dragging or timing. Avoid claiming a simulation is a live backend run; label illustrative workflow and cite evidence. If user activation stops mid-sequence, settle or reset clearly; do not start another hidden animation. Mobile vertical ordered list/diagram. Any 3D representation must add useful understanding of relationships; it must not replace labels or the 2D version.

#### 7.11 Micro-interaction craft system

The micro-state constraints in 7.3 apply unchanged. Expand details here to make the portfolio tactile without compromising intent. Every control has default, hover (fine pointer), keyboard focus-visible, active/pressed, current/selected if appropriate, disabled only if genuinely unavailable, busy/success/error when relevant. Motion never substitutes for textual/semantic status.

| Component | Hover / enter | Press / activation | Focus, touch and reduced state |
|---|---|---|---|
| Primary button | Inner indicator fill from one edge, 180–280ms, maintain text contrast; icon moves 2–4px | 100ms inner visual scale 0.985 and return; immediate actual action | Fixed ≥44px project hit target; focus visible immediately; no magnet on touch/reduced |
| Text link | Underline grows from edge then retreats consistently 180–220ms; arrow may translate | Native navigation or actual click callback, no delay | Underline/outline focus equivalent; never motion-only destination |
| Dock link | Active indicator slides/scales between slots ~200ms; no hover-driven active chapter change | Real anchor updates hash only on click, not passive scroll | Menu and direct links keyboard accessible; active aria-current appropriate |
| Project media | Image depth or zoom M28, optional contained cursor cue; actual screenshot remains sharp | Real link to case/demo identified; no disguised clickable area | Focus-visible outline and visible CTA, no hover-only labels; tap first click opens intended destination |
| Disclosure | Indicator accent and text contrast | aria-expanded updates immediately; optional 200–300ms measured height, icon rotates to state | Button keyboard usable; region visibility/focus semantics correct; motion off instant |
| Architecture node | Brief highlight on interactive node | State updates and relevant text panel; animate actual edge if requested | DOM buttons and visible state; selection works independently of SVG/3D |
| Email copy | Simple underline/icon cue | Await clipboard result, show success or failure, use brief visual check only after success | Announce meaningful outcome once; visible email and mailto fallback; reset on repeated action |
| Resume / external | Stable labeled link with understated arrow | Actual link opens approved target, label new-tab behavior where appropriate | Always accessible, no interstitial loading gate |
| Back to top | Arrow 2–4px inner movement | Native anchor or approved smooth scroll if motion enabled; don't reset hash unexpectedly | Keyboard focus remains sensible; reduced native instantaneous |
| Active chapter progress | Direct progress with no overlaid misleading number | Scroll only, no faux clickable meter | Progress optional and decorative if redundant, accessible current location separately |
| Menu open/close | None until deliberate action | Panel opacity/translation 180–250ms, semantics immediate, Escape closes | Focus return, no hidden tab targets, body lock only if actual modal and safely restored; reduced instant |

**Cursor and magnet:** use reusable quickTo/ref updates (existing audit fix A12), cached geometry updated on relevant resize/scroll/enter (A14), fixed outer clickable bounds (A15). Cursor ring neutral by default, modest size/label state only for real interaction; reset on pointerleave, focus, blur, touch mode, window blur, modals and nested links. Native cursor remains a sensible fallback; no pointer trails. One animated wrapper transform does not fight image parallax or CSS hover; nest controlled transform layers and assign one owner per property. Apply magnet only to a few primary CTAs, not every inline link. Press and focus never rely on animation completion.

**Optional verified metric animation:** if a real metric is published, SSR exposes full value and method immediately. A decorative duplicate animated number may count once for 500–750ms after entry, aria-hidden to screen readers, static under reduced motion; avoid counting decimals/unstable layout. Never animate unverified performance, fake uptime or a skill percentage. Evidence source always adjacent or directly linked.

#### 7.12 Additional motion tools and component architecture

Keep all six approved technologies and original SplitText. No new npm production package is required for the additional scroll/effect system. GSAP Flip and DrawSVG are plugins within the existing GSAP package (verify installed version and availability, import/register only if used); use native CSS transforms/SVG dash offset first when simpler. [R50–R51]

| Technique | Best tool for this plan | Avoid |
|---|---|---|
| Finite reveal/staged timeline | GSAP + ScrollTrigger, SplitText for heading masks | A second DOM animation engine, hidden global SSR |
| Scroll progression and pin | ScrollTrigger with Lenis synchronized desktop only | Scroll interception, nested pin, global snap |
| Local sticky role | CSS position: sticky in natural flow | Extra pin timeline for same role |
| Basic arrow/underline/icon/press | CSS transition, transform, opacity | JS loop for trivial hover |
| Complex masked SVG wipe | CSS clip-path/mask or scoped SVG and GSAP as measured | GPU-heavy full-page paint on every chapter |
| Layout/shared image transition | GSAP Flip for same-document layout, optional route continuity with supported platform/framework; native navigation fallback | Assuming cross-route DOM survives; delayed routing or fake overlay copy |
| SVG copper rule/architecture edge | stroke-dasharray/dashoffset or DrawSVG | Animating whole diagram continuously |
| Scroll-driven decorative progress | Existing ScrollTrigger or progressive CSS scroll/view timeline for isolated effect where supported [R53] | Two drivers for same property |
| Real 3D gesture/camera | Three.js + R3F with demand frames, selective Drei, normalized timeline scalar | Extra rendering loop, large multi-canvas homepage |

Proposed names, adapt to existing code: motion/ScrollScene.ts (scoped timeline and pin), motion/RevealGroup.ts (finite group), motion/TextMask.ts (SplitText wrappers for headings), motion/LayeredMedia.ts (decorative independent transform layers), motion/ThemeTransition.ts, motion/PathProgress.ts, motion/SharedElement.ts (conditional), motion/InteractionFeedback.ts, three/SceneGate.tsx, three/ProductScene.tsx. Existing functionality stays in the current hooks/motion files where appropriate; don't duplicate controllers simply to match proposed names. Use TypeScript effect IDs and configuration data, motion tokens, cleanup return, and a shared MotionMode. Review split between server layout and lazy client islands. Critical links and copy remain SSR. Avoid importing 3D or optional Flip/DrawSVG in global entry unless necessary.

**Experimental gates:** M35 shader velocity distortion only on a nonessential decorative object/surface, never readable text, photo face or actual UI. A prototype may map clamped pointer/scroll velocity to slight shader deformation and decay over 150–300ms; default no effect when idle. No chromatic aberration on screenshot, no active continuous loop. If it competes for GPU budget, drop it. M34 cross-route shared element is conditional: test current Next Router behavior and actual browser support before design commitment; if not reliable, use a CSS enter transition on destination or native navigation with no animation. One optional SVG wipe at a chapter boundary only if consistent with existing theme and no color/text contrast regression. Avoid stacking multiple experiments by default.

#### 7.13 Motion storyboard deliverables, recording and sign-off

For each M01–M35 create a motion card in docs/motion-storyboard.md (or equivalent) containing: ID, chapter/location, visual purpose, trigger, from/to transform/opacity/mask and visual reference frames, duration/easing/stagger or scroll distance, input ownership, desktop/touch/reduced/failed modes, initial and final semantic state, dependencies, cleanup, performance budget, test IDs, approval and recording path. Mark original hero protected, mandatory versus conditional versus rejected. Record original and new hero at matching viewport/framing; compare before/after rather than relying solely on “looks smooth.” Record flagship at six progress points and forward/reverse real-speed scroll. Use separate still and motion regression tests; animations disabled for settled screenshot fixtures but explicitly enabled in motion tests. Use production build and actual device (not just browser emulation) to assess smoothness. Verify actual number of render loops/triggers and no detached nodes/timers after repeated transitions.

**Review order:** (1) original hero and static accessibility, (2) stable chapter layouts, (3) finite reveals and theme, (4) hover and navigation, (5) DOM-only PrepStack pin/scrub + normal fallback, (6) optional 3D integration to same normalized progress, (7) sticky Experience and technical paths, (8) closing, (9) conditional transition/shader experiments, (10) whole-page motion pacing. No experimental effect ships if core gates fail. Keep approved big moments; trim redundant effects, not evidence or accessible content.

## Phase 6 — Engineering case studies, project exhibition and professional proof

**Estimated effort:** 3–5 days

**Objective:** Turn impressive products and experience into verifiable evidence of engineering ability.

### Execution checklist and acceptance gate

1. Verify each E01–E11 claim with approved code, tests, screenshots or owner-supplied evidence. Remove unsupported metrics instead of inventing numbers.
2. Create PrepStack flagship page first: human problem, actual workflows, architecture, deterministic and AI boundaries, engineering decisions, benchmark methodology if reproducible, limits.
3. Create InForge case page with current evidence-qualified AI-assisted Gmail triage; rules, queue, audit/recovery and exact guarantees only if E04/E05 verified with permission. Create VaultDrive page with upload quota/verification/finalization and storage/folder recovery only where verified.
4. Complete Experience contribution disclosures with approved scope, role and dates; anonymize examples. No employer confidential screens, records or source. Optionally add detail page only if enough safe evidence.
5. Build one small real interactive diagram, with textual equivalent and stable touch/keyboard controls. Do not add a graph library unless complexity justifies it. Connect every capability group to a project or experience evidence entry.
6. Verify live demo flows and link destinations; record cold starts and known limits truthfully. Optimize actual screenshots for DPR, write captions and metadata. Ensure the homepage's selected work summarizes but does not duplicate case pages.
7. Read each case as a nontechnical visitor and as a senior engineer; ensure both understand the product and the engineering decision.

Output: 3 case studies, evidence ledger, genuine project media, professional contributions, capability map and verified links.
Exit: each published technical statement is traceable; every case works directly, from home and with Back; no private/unverified information.

### 6. Case study and engineering evidence system

Every project page is a credible technical exposition, not a marketing landing page. Build reusable template:
1. Hero: real screenshot, one-sentence user problem, role, dates/status, stack, live/source links.
2. User journey: 3 steps in plain English plus an optional short capture with controls/captions.
3. Scope: personal responsibility vs team work; distinguish shipped functionality, experimental and roadmap.
4. System context and architecture: actual client, API, storage, DB, queues, external providers, trust boundaries and arrows. Include why each component exists and a readable textual equivalent.
5. Two or three non-trivial engineering decisions: problem, options considered, chosen trade-off, limitation.
6. Reliability/security: real failure flow, retry strategy, authorization, idempotency, testing, monitoring and known gaps where applicable.
7. Evidence: exact method, code reference or sanitized demo; benchmark before/after only if reproduced. Use appropriate axes/units, sample sizes and limitations.
8. Reflection: what was learned, next improvement, known limits; not every project needs every pattern.
9. Navigation: next project and back to selected work; direct route and browser history work.
Use real screen captures, approved synthetic data, code snippets linked to exact public commit where safe. Never expose private data or internal source.

### 6.A Signature Edition project-by-project execution (three distinct cases, V3 §4)

**Signature Edition case art direction (design full desktop and mobile, not merely content outlines):**
| Case | Opener / media | Distinctive evidence exhibit | Reading / closing |
|---|---|---|---|
| PrepStack | Warm-noir monumental title and centered front-facing planning gallery, actual public screenshot until authorized workflow captures | Clearly distinguish deterministic planning rules and AI assistance; real workflow sequence with preview-before-save, visible limitations | Ivory editorial reading, large evidence captions, restrained warm rose; next InForge |
| InForge | Asymmetric dark editorial split, readable product context, actual landing media; no generated inbox | Real policy/review/queue/error path only after source and authorization. Quiet sequential strips rather than unverified animated cluster | Ivory narrative, short factual case if evidence sparse; next VaultDrive |
| VaultDrive | Calm refined dark product title and genuine file UI, emphasizing clarity not a device glamour shot | Reserve / upload / confirm diagram and trust boundary where verified; accessible decision nodes, failure/recovery explanation | Ivory technical story and clearly separated trade-offs; next PrepStack |

All cases inherit same font and palette but not cloned hero layouts. Desktop intro uses 7/5 or asymmetric 5/7; phone title, value, scope, actions, then media; generous but content-driven spacing. Use 80–108px desktop case name / 49–58px phone as starting points, readable case body 19–21/18–19px. Actual screenshots with legible frame and caption, readable enlarged link if needed. No fabricated graphs/test metrics. Optional small shared-element or line reveal only if native route semantics, history, keyboard and speed remain intact. Each must include meaningful back/next link, complete narrative, visible current state and actual rendered desktop/mobile exports.

#### 6.A.1 Shared page sequence
1. Breadcrumb / Back to work; project name H1, a plain-English product promise, current verified scope/status, demo/source actions.
2. Authentic image/video poster with caption and alternative text, stated revision or historical context.
3. Problem, users, constraints, individual role and collaborators (confirm actual ownership). Stack and verified dates in quiet metadata.
4. Three-step user journey with real screenshots and captions. Avoid generated product mockups, invented users or edited factual UI.
5. System context: actual components, arrows with semantic explanation and ordered text equivalent. Distinguish confirmed deployment vs local.
6. Three engineering decisions where support exists: real problem → implemented choice → why → trade-off → limitation → evidence source/commit/test; missing reasoning is an owner question, not fabricated rationale.
7. Reliability, permissions, validation, failure paths and recovery only where implemented and checked. Show failures and limits rather than absolute guarantees.
8. Results with verified evidence only: dated environment, workload, configuration, reproducible command/result, distribution/error rate where relevant. No invented metrics, zero placeholder numbers or claims of production capacity from local tests. Show qualitative verified functionality if metrics unavailable.
9. Reflection and future direction: owner-confirmed learning and clearly labeled planned work, not feature claims.
10. Next case and back to work, persistent clear contact route. Case-specific metadata, Open Graph and sitemap implemented across Phase 4/6/8; no premature production routes.

#### 6.A.2 PrepStack — flagship
**Title:** A study plan that fits the time you have.  
**User promise:** Interview preparation organized around available time, rather than a pile of unrelated material.
- Intro shows real plan/dashboard state only if verified; historical screenshot may be a marked design reference. Live https://prepstack-ss.vercel.app/ ; source https://github.com/SahilSameer18/prepstack
- Journey: set goal/time → review generated daily or weekly plan and study material → adjust plan or explore role analysis if supported. Capture PS-01/02 first; PS-03/04 require authorized verified states.
- Architecture: browser → API → actual data store; verified AI boundary. Show where deterministic schedule/scoring ends and AI assistance begins. No invented service topology.
- Decision 1 deterministic planning: verified task generation constraints; decision 2 preview before save: confirmation/history behavior and actual limitations; decision 3 role analysis: distinguish extraction/model output from code-derived score and validation. E02/E03 gate.
- Reliability: investigate stale preview, permission boundaries, validation, conflict, unavailable model; source/test actual response; no hallucination-free or hiring-probability guarantee. Fictional examples only.
- E01 benchmark numbers excluded until method, workload, commit, environment and outputs checked. Local test not production capacity.
- Distinguish shipped, experimental, pending. Reflection reviewed by owner. Next → InForge.

#### 6.A.3 InForge — focused inbox workflow
**Title for current evidence:** AI-assisted Gmail triage. Proposed deeper heading “Gmail triage with a human review step” only when E04 confirms.  
**User promise:** AI assistance for organizing email workflows. Live https://inforge-s.vercel.app/ ; source https://github.com/SahilSameer18/InForge
- Public landing capture is product context, not proof of OAuth or inbox changes. IF-01 current; IF-02/03 need authorized fictional/sample inbox and evidence.
- Candidate journey (not publication copy): proposed inbox action → rule and approval → audit/recovery only after checking sources.
- Candidate topology: Gmail notification/sync → rule/AI proposal → approve/allow/block → background work → audit/recovery; verify actual ordering, components, permissions and boundaries. In past source-content access was declined; do not retry without authorization.
- Decision slots E04/E05: policy outside model output; actual queued work/retry/backoff/duplicates; exact audit and compensating/undo boundaries. Do not assert these before verification.
- Investigate OAuth/network/model output failure, retries and irreversible actions only with permission; no real private inbox or credentials. Confidence thresholds not accuracy or proof of safety. Historical ~2.3s and 41 suites excluded until verified. Cold-start caveat only after current observation.
- Use a deliberately shorter factual case if evidence remains pending. Next → VaultDrive.

#### 6.A.4 VaultDrive — trustworthy file workflows
**Title:** File storage with organization and recovery.  
**User promise:** Organize uploads in folders and recover supported deleted content. Live https://vaultdrive-s.vercel.app/ ; source https://github.com/SahilSameer18/vaultDrive
- VD-01 public context; VD-02/03/04 actual upload, folder/sharing, trash/restore only from authorized disposable content. Never publish active signed/private links.
- Journey: upload fictional files → organize folders/access → trash and restore supported items.
- Architecture: actual client/application server/storage-provider interaction, trust boundaries, metadata update and quota accounting; verify exact components.
- Decisions E06/E07: direct upload keeping file bytes off app server where implemented; confirmation checks/reservation/provider metadata and duplicate/error cases; explicit folder/trash restoration rules. Show exact scenario and limitation; no universal recovery or exactly-once promise.
- Failure review: oversized/quota input, invalid metadata, failure/duplicate confirmation, separately removed children, permanent deletion. No invented rollback behavior.
- E08 100MB and 70 tests excluded until current config/output verified; do not publish batching/chunk details without source context. Next → PrepStack.

#### 6.A.5 Actual evidence readiness and professional story
- V3 review recorded 503 and Render routing “suspend-by-user” for PrepStack public backend endpoints and InForge /api/me on 27 December 2026. This is previously recorded evidence, not a newly verified current result. Verify public reachability at release; do not restart services, access authenticated demos or private inbox/company source without permission. Public landing captures PS/IF/VD establish visual context only, not successful authenticated workflow. No fake status, private data or fabricated test numbers.
- E09 confirmed current public-safe topics: leave approval (overlapping leave requests and paid-leave balance checks during submission/approval) and shared file handling (shared upload validation and access checks for documents/equipment photos across HR modules). Conceptual Request → Check overlap & balance → Approval and Upload → Validate & check access → HR module strips need permitted ordering/source verification. Do not promote older concurrency, immutable payroll revisions, operation journals, recovery or asset state-machine candidates to public claims without verified permission/role/source. Confirm employer/period again at publication.
- Capability names and evidence links: APIs & application rules, Data & file lifecycles, AI-assisted products, Complete interfaces. Architecture exhibition is the actual source-qualified A file’s journey Reserve capacity → Direct upload → Confirm upload, not a live backend simulation or complete topology. Node controls and text alternative; 2D default. Use accurate source links and constrain claims to confirmed scope. No extra skill graphs/logos for decoration.
- End-to-end case acceptance: actual case routes and metadata in framework, readable desktop/tablet/phone, meaningful user story, individual scope, trade-offs and limitations, real media captions, source links when public, no dead next/back. Evidence register links each published claim to code/test/date/permission. Keep unavailable metrics out of copy. Compare actual rendered layouts to Phase 3 handoff, then confirm Phase 7 regression baselines.

#### Evidence verification queue (do not publish these as newly verified)
| ID | Candidate claim in previous audit/user context | Required check |
|---|---|---|
| E01 | PrepStack 24→122 req/s (~5.1×), 3457→679ms (~80%) at 100 concurrent local requests | Re-run identical environment, commit, workload, duration, percentiles, warm/cold, error rates; specify metric type; preserve script/output |
| E02 | PrepStack plan regeneration preserves completed work and preview | Test actual feature and data path; capture approved demo |
| E03 | PrepStack Role Analyzer deterministic score, AI reasoning/evidence | Verify calculation and model boundary; no fake accuracy |
| E04 | InForge allow/block/approval rules, BullMQ retries, duplicate notification protection | Code and end-to-end tests; show failure/retry and exact guarantee, no unproven exactly-once claim |
| E05 | InForge audit history, undo, ~2.3s generation and 41 suites reported | Verify undo boundaries, measurement date/method and test command/output; don't repeat latency without evidence |
| E06 | VaultDrive direct Cloudinary upload + quota reservation + verification, retry/idempotence | Verify personal scope and real constraints with demo/tests |
| E07 | VaultDrive nested folders, independent trash operations, recovery | Verify cases and invariants; use fictional files |
| E08 | VaultDrive 100MB limit and 70 tests reported | Confirm current configured cap and test count/command; size cap is not speed |
| E09 | Professional contributions in section 5.3 (Mobiyantra historical project reference; Wazirz SM Pvt. Ltd. employer per D022) | Verify personal role, exact title/date, company publication permissions and public-safe details |
| E10 | All resume, education, social URLs, work status | Owner-approved current version, accurate anchors and destinations |
| E11 | Project demo reachability/cold starts | Check initial load, main workflow, mobile, error states; record date, no uptime guarantee |
If proof unavailable: remove number, qualify statement or put limitation in case study; never turn a plan into a shipped feature.

## Phase 7 — Performance, accessibility, SEO and exhaustive quality assurance

**Estimated effort:** 4–7 days

**Objective:** Test production-quality behavior across devices, browsers, inputs and adverse conditions.

### Execution checklist and acceptance gate

1. Run all T01–T40 scenarios with fixtures (T25–T30 for 3D including fallbacks; T31–T40 for advanced scroll and motion). Record pass/fail/skipped and evidence paths; fix all hard blockers. Run automated tests in Chromium, Firefox and WebKit; physical Android/iOS checks are separate.
2. Inspect entire device matrix: phone widths from 320px, boundary 600/601 and 899/900/901, tablet landscape, short desktop, wide display, 200% zoom and WCAG reflow. Check every chapter, dock, menu, links and routes.
3. Run axe and manual keyboard/VoiceOver/NVDA checks as available. Verify contrast at theme transitions, clear labels, reduced-motion, diagram alternatives and focus never obscured.
4. Measure production-build mobile and desktop Lighthouse repeated runs, asset sizes, LCP, CLS, traces and lab TBT. Field CWV requires actual data; mark insufficient rather than claiming compliance. Compare baseline and budgets; optimize offending assets or motions.
5. Verify production-intended canonical URLs, sitemap, robots, OG and resume headers; audit dependency/security/privacy and content permissions. Confirm all links and actual user flows.
6. Run locked install, lint, typecheck, build, unit checks if added, Playwright, axe and link/evidence validation in CI. Review visual regression screenshots.
7. Obtain independent four-audience feedback, score against specification 14 and resolve issues. Keep a documented exception log for nonblocking optional gaps.

Output: complete QA report, measured performance, accessibility findings, CI results, scored feedback, resolved audit register.
Exit: every P0 gate passes, physical-device/browser limitations explicitly documented, no verified claims misrepresented. Do not proceed when blocking tests are skipped.

### Phase 7 Signature overlay — QA remains additive to T01–T40

Do not replace or renumber any original automated/manual scenario. For every Signature-specific check record exact commit, version, browser, CSS viewport, DPR, input/motion mode, result, screenshot/trace and fix/retest. Use Phase 3 actual approved review exports alongside concept PNGs, not image-only design as pass. Main acceptance: identity, luxury type/spacing, story/technical substance, genuine assets, scroll/input quality, accessibility/CWV and four visitor outcomes all coexist.

| Overlay ID | Verify in addition to existing tests | Acceptance |
|---|---|---|
| SQ01 | Protected original name/portrait continuous film, normal/slow, desktop and phone (A04/M01–02) | Composition/choreography and recognizable original preserved; input interrupt settles; no loader or Canvas. |
| SQ02 | Font loading, axes/weights, kerning, wraps, Bodoni descender/italic clearance, original Barlow scope (T visual/reflow/accessibility) | Actual licensed WOFF2, no fake weight or overflow at 320/200% zoom, no unexpected font swap shifts; actual transfer ≤120KB critical or approved corrective plan. |
| SQ03 | New semantic palette/actual contrast and transitions 0/25/50/75/100, focus and state (M03) | AA combinations, dark/light surface transitions not independently illegible, decorative seams not essential input boundaries. |
| SQ04 | Gallery 1440/390/320, source image clarity at DPR, stage size and text→action→media order | Distinct flagship vs asymmetric InForge/VaultDrive, no crop hiding core UI, honest public context/real proof, no fake metric. |
| SQ05 | Experience dossier, disclosure, timeline line, optional sticky and mobile strips | Confirmed role/date/2 stories, no nested scroll or hidden focus, conceptual labels and no unsupported claims. |
| SQ06 | VaultDrive technical diagram, keyboard/touch/reset/text/no JS | Meaningful source-qualified path; selected state beyond color; 2D equivalent; no false topology. |
| SQ07 | About/Education and closing | Genuine portrait, #education accessible, no extra theme, huge type fits and CTA/email/arrow don't collide, useful copy result/fallback. |
| SQ08 | Dock/menu and all seven section anchors at 899/900/901, 1199/1200, 719/720 height, 1599/1600, landscape, safe areas | No nav gap; current and focus states correct, no overlap, immediate resume/contact, native touch. Legacy 1500 threshold included. |
| SQ09 | Five shots at six boundaries, DOM vs optional Canvas, fast/reverse scroll, resize/route/color/mode switch | One bounded pin, no extra spacers, native no-pin fallback, actual stage fits; same coordinates and readable content. |
| SQ10 | Three complete distinct case pages and all UI states | Native route/next/back/404/error, meaningful source/evidence and mobile reading, no hidden links/stale data. |
| SQ11 | Four-audience journeys at real devices, whole-page aesthetic rhythm and readability | Measured task completion/qualitative feedback, no fake rank; no redundant animation or filler; benchmark against same rubric. |
| SQ12 | Cold/warm production trace with 3D off/on, low-power and reduced/failed modes | Existing CWV/asset budgets and actual GPU/scroll traces; if pilot fails, use static poster without losing story. |

#### Signature Edition artistic and interaction acceptance gates
Review actual layout exports alongside both new concept boards (not pixel-perfect blind imitation). Record concrete comparison by chapter: hierarchy, letter shape/weight/optical size, wraps/descenders, focal point, grid/proportion, image sharpness, density, surface and accent, alignment, helpful content/action and transition to next chapter. Hero baseline comparison is stricter than all other design reference comparisons.
- Desktop 1440: clearly recognizable original opening; full gallery distinct from supporting asymmetric spreads; dossier Experience; full-width system exhibit; editorial genuine portrait; dramatic readable close.
- Phone 390 and 320: all sections recognizable, no clipped serif descenders/italic, meaningful reading order; no stage requiring drag or pin; sufficient safe-area and stable touch hit zones. Test 200% zoom and short landscape; no hidden controls or squeezed multi-column cards.
- Verify font render at 1×/2× DPR, high contrast and reduced preferences; compare actual screen visual quality, not font name alone. Confirm editorial copper does not reduce CTA readability.
- Full-page composition must feel paced and deliberate: no filler gaps, repetitive giant headings or identical grid cards, no ornamental UI without a purpose. Compare quiet reading versus three dramatic scenes.
- Storyboard review covers time, scroll, rapid interaction, reverse, breakpoints, failure and static variants. Native links, footer, contact and resume are immediately reachable. Prohibit animation from hiding the only text or control.
- Use review-only real browser recordings and frame checks to adjudicate the “super smooth” ambition; static PNG cannot prove it. Where a richer effect doesn't outperform simple HTML, choose simpler. If tests unavailable, mark blocked, not passed.
- Invite the owner to evaluate whether each audience can complete representative tasks and whether the whole site looks like Sahil's own product identity; use post-eight-phase studio plan for independent comparative feedback, not as excuse to defer Phase 3 basics.

**Phase 7 stop:** any blocker (including loss of original hero identity, inaccessible/reflow failure, unverified claim, broken contact/resume, required visual state missing, major regression or skipped required gate) prevents launch. A static 2D fallback that meets quality and usability is valid; do not block release solely because optional 3D or shader is disabled. Store actual QA report with A/E/M/T IDs and supplemental SQ links, repeat failing scenarios and note device availability. No invented field data or performance success.

### 9. Accessibility, speed and operational quality

#### 9.1 Accessibility release gate (WCAG 2.2 AA target)
Use actual standards [R28–29], not only Lighthouse. Text contrast 4.5:1 normal and 3:1 large per WCAG; interactive non-text and focus indicators target 3:1 where required. Native headings/landmarks, links vs buttons, alt for informative imagery, alt="" for decorative. Skip link and logical tab order; no duplicate accessible letters from split text. Keyboard focus always visible and unobscured. Target 44×44 where possible (WCAG 2.2 AA target-size criterion generally 24×24 or permitted exceptions). No keyboard traps; accordions named, menu expanded/controls, modal only if necessary and properly focus managed. Screen reader manual test VoiceOver and NVDA if available; axe automated check all core pages in default, menu-open, accordion-expanded states. Avoid relying solely on automated score. Check contrast mid-transition, reduced-motion runtime switch, pause/stop where applicable, captions/transcript for media, diagram alternative text, link destinations, zoom/reflow. CSS no global focus suppression. Semantic full content accessible with JS disabled (interactive enhanced features degrade). Internal checklist records specific manual test, browser, result, evidence and exceptions. No claim of certified conformance without full audit.

#### 9.2 Performance budgets
Official good Core Web Vitals p75: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 segmented by mobile/desktop [R27]. Aspirational controlled lab LCP ≤2.0s desktop/≤2.5s mobile, CLS ≤0.05, TBT ≤150ms, Lighthouse Performance ≥95 on desktop/mobile median of 3–5 consistent production runs; Accessibility/Best Practices/SEO ≥95 but pass manual gates. Lab TBT is not field INP. CrUX may lack data for low traffic; record “insufficient field data”, use consent-appropriate RUM or local diagnostics, not invented field score. Test cold/warm, 4G throttled and CPU profiles, record run environment.

Initial asset budgets (adjust after baseline, explicit regression review): homepage first load transferred JS compressed ≤200KB target or no increase over justified baseline; CSS ≤50KB; LCP portrait optimized target ≤250KB desktop and ≤130KB phone where image quality allows; initial critical fonts ≤120KB combined; initial above-fold transferred total ≤650KB desktop/≤450KB phone; case media lazy and route chunks separate. These are project budgets not universal thresholds. Measure actual encoded transfers, not raw files. Keep hero LCP resource discoverable in SSR with correct size/preload or fetch priority as supported by installed Next. Do not preload everything. Use next/image with accurate sizes and DPR; reserve intrinsic proportions, choose modern format. For observed 749px vs 982px rendered PrepStack image fix sizes and source; test naturalWidth ≥ display width × relevant DPR where affordable. Other screenshots lazy unless near fold, optimized from original captures. Avoid duplicate portrait loads and oversized PNGs; asset manifest records source, crop, dimensions and permission. Remove unused assets after checking references. Self-host fonts with subset plus fallback, test CLS. No external font fetch during OG generation; bundle required licensed font or safe fallback.

Server-first Next App Router, minimize client islands; lazy optional case interactions/diagrams and use static fallback; no whole-page client conversion. Analyze route chunk sizes, request waterfall and main-thread trace. Profiling: Chrome performance recordings for intro, fast scroll, hover spam and mobile chapter transitions; flag repeated layout, long tasks >50ms, dropped frames. Avoid unnecessary rerenders or state for every pointer event; transform/opacity first [R26]. Set static cache according to real content; verify preview and prod caching, avoid stale resume PDF. No availability/status beacon unless genuine functionality.

#### 9.3 SEO, discoverability, security and privacy
- Unique page title/description, canonical correct environment, OG image and Twitter preview per published case, descriptive share alt, favicon. Test previews, content accessible in HTML. Person/WebSite metadata only accurate; use Google ProfilePage structured data only if page meets its requirements [R34], no invented award/rating schema.
- Sitemap canonical indexable URLs only; meaningful lastmod from actual content update or omit inaccurate date. robots serves proper production policy; private preview access protected, not merely robots. PDF indexing deliberate: if user wants accessible but not searchable resume, send X-Robots-Tag: noindex and permit crawlers to see it; it is NOT access control. Remove sensitive info/obtain approval, use restricted storage if genuinely private. Verify current resume. Explicitly review PDF metadata, contact data, telemetry and public asset privacy.
- Check HSTS, appropriate X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame restrictions, CSP staged report-only then enforce if compatible. Next inline scripts/styles need proper CSP solution; do not add blanket unsafe policies or break static rendering to tick a box. Check Vercel headers and actual deployed responses. Previous absence is a review point, not proof of exploit. Dependency audit and lockfile; remediation by severity and exploitability. No new paid service or secret in repo; credentials only server environment if required. Public site primarily static; minimal attack surface.
- External URLs and accessible names verified. rel=noopener/noreferrer where appropriate; downloadable resume works, correct content type and filename; preserve mailto. No tracking without clear need; if analytics, collect minimal privacy-preserving aggregate events, owner-approved policy and retention; don't log emails or personal data.
- Error pages and image fallback; no hard JS dependency for contact; provide offline-friendly simple content without adding unnecessary service worker. No fake success when copy or demo unavailable.

### 12. Testing strategy and release gates

Phase 1 baseline: record repo SHA, deployed site/version, lockfile, current environment; run install, build, lint, TypeScript, existing tests (do not invent commands if scripts differ). Capture before screenshots/video at key widths, reduced motion and anchors. Record viewport/OS/browser and timings with controlled conditions. Establish audit log issues/PR links. If browser binary missing, install authorized test dependencies or use legitimate preview device tests; explicitly mark skipped if unable. Do not ship based on source inspection alone.

| Test ID | Scenario | Expected result |
|---|---|---|
| T01 | cold home, slow font/portrait, JS blocked | name/role/CTA readable; no permanent blank |
| T02 | intro mouse/wheel/touch/key/hash/reload | interruptible; signature recognizable; safe final state |
| T03 | all 7 section anchors + back/forward/deep entry | correct scroll, active dock, history |
| T04 | nav menu open, Escape, click outside, focus | visible focus, no trap, returns to trigger |
| T05 | every project CTA, fresh case route and back | correct route, clear external link, title/metadata |
| T06 | timeline disclosure and diagram keyboard | state announced, logical focus, text alternative |
| T07 | Clipboard success, denial, repeated click, unmount | true feedback, mailto fallback, timer cleanup |
| T08 | viewport matrix + landscape + zoom | no clipping/overflow, visible CTAs and safe dock |
| T09 | touch + fine pointer + hybrid live change | no mouse effects on touch; correct mode |
| T10 | reduced preference at load and while running | end state visible, no nonessential animation |
| T11 | fast scrolling, nested links, magnet rapid in/out | stable hit target, no flicker/scroll lock |
| T12 | route transitions repeated, StrictMode, bfcache | no orphan observers/timers/tweens; focus/restoration |
| T13 | all static contrast and transition sampled points | target compliance everywhere |
| T14 | axe + keyboard + screen reader | no unresolved severe issues; semantic content |
| T15 | images DPR/size and failed resources | sharp at approved quality, reserved geometry/fallback |
| T16 | performance median repeated runs, waterfall/traces | documented thresholds, no significant regression |
| T17 | resume, robots, sitemap, OG, canonical and headers | correct response + content; privacy verified |
| T18 | approved public project workflow smoke | main flow works; known demo limits truthful |
| T19 | build, lint, typecheck, unit, link validator, dependency review | CI checks pass |
| T20 | approved evidence claims and permissions | no unsupported text; source/date match |
| T21 | visual regression settled home and case pages | review intentional changes; no unexpected overlap |
| T22 | 404/not found, bad asset, copy failure, offline | understandable fallback and navigation |
| T23 | recruiter, engineer, designer, general visitor tasks | meets rubric and documented time/task outcomes |
| T24 | review private preview and rollback drill | no accidental index; previous version recoverable |
| T25 | cold home before Work, JS disabled, slow network, reduced motion | hero and core content appear; no unnecessary 3D requests; poster usable |
| T26 | enter/leave 3D viewport, hidden tab, idle, resize, route/back repeated | no blank frame or idle/offscreen render; owned resources cleaned |
| T27 | unsupported WebGL, context loss, asset/import failure, low-tier GPU | immediate same-size static fallback, no console error loop or lost content |
| T28 | touch/keyboard/zoom and reduced-motion live change | native scroll and meaningful HTML controls; no forced 3D or focus trap |
| T29 | production bundle/network, DPR, draw calls, frame trace on real devices | optional scene budgets met or gracefully downgraded; no core/CWV regression |
| T30 | desktop poster vs scene, mid-range Android/iOS and visual review | authentic product content, readable links, art direction coherent, original hero untouched |
| T31 | original hero before/after + fast scroll, click during opening, direct Work anchor, reverse entry | unchanged signature, instant usable content, no duplicate intro/pin/overlay |
| T32 | bounded pin enters/exits at measured distance; fast wheel, trackpad, keyboard PageDown, Home/End, reverse; anchor jumps, browser Back/Forward | natural scrolling, deterministic end and reverse state, one pin, no forced snap, no focus trap |
| T33 | PrepStack at progress 0/15/40/65/85/100%, delayed assets, resize while pinned | coherent five shots from actual feature evidence, stable 2D fallback and links visible, no jumps or stale stage |
| T34 | reveal fast skip, keyboard focus, late font/image decode, SplitText reflow, 320px/200% zoom | complete visible semantic headings, no hidden focus targets, no clipping or repeated observers |
| T35 | decorative parallax/tilt/mask or shader under CPU/GPU slowdown, hybrid touch, reduced motion toggle while moving | restrained layers, no active idle/offscreen effect, graceful downgrade, no readability or score regression |
| T36 | Experience sticky height/zoom/orientation, expand multiple contributions, rapid toggle, deep link | sticky never obscures next chapter, mobile linear, semantic disclosure states immediate, text/focus stable |
| T37 | all interactive default/hover/focus/press/selected/error/success states, magnetic geometry and nested target transitions | fixed click bounds, keyboard/touch equivalence, no cursor flicker, no fake copy feedback |
| T38 | architecture path drawing with keyboard, reset, rapid node changes, touch, JS disabled, static text | actual flow and selected meaning clear, no inaccessible raycast or color-only state, accessible equivalent |
| T39 | conditional Flip/shared-element route with slow response, direct URL, back/forward, modified clicks, unsupported browser and reduced motion | link works without animation, no blocked navigation, correct focus/history, no lingering overlay |
| T40 | whole-page motion pacing and measured release gates; compare poster/DOM/3D modes, independent visitor tasks | no competing scenes or fake claims, hero approved, 3D and advanced effects meet existing budgets or fall back |

Playwright projects: Chromium, Firefox, WebKit; selected device emulations, reduced motion, JS-disabled separate configuration, axe integration, screenshot fixtures with animation disabled for settled layout plus explicit motion timing tests. CI on PR: locked dependency install, lint, typecheck, tests, build, link/claims validation, smoke and axe, visual report artifact. Performance jobs reproducible stable runner and deploy preview checks; no flaky absolute score gate without controlled environment. Real device and screen reader checks manual evidence. Existing working features remain regression suite. Use accessible selectors (role/name), don't overcouple to implementation. Visual animation capture should include original hero first frame, intermediate portrait/name relationship and settled state, plus screen recordings reviewed at normal speed.

Hard blocks: broken core link/resume/contact, unverified public claim, hidden initial essential content, inaccessible keyboard path, major overflow or obscured CTA, uncontrolled motion, serious security/privacy issue, build failure, owner rejects hero comparison, major performance regression without approval. Record all remaining low-priority issues and owner disposition.

### 14. Independent evaluation and honest target

Use independent review, not self-rated “world's best”. Recruit 2–3 people per audience where feasible; don't claim statistical representativeness. Unprompted first impression, timed tasks, open-ended recall, accessibility/performance gates. Score 1–10 with anchors: 5 functional but ordinary; 7 good professional work; 8 unusually polished; 9 exceptional with minor issues; 9.5+ exceptional across devices/evidence and no critical faults. Weighted rubric:
- visual identity/art direction 14%, typography/composition 9%, originality 8%, storytelling 10%, motion 9%, micro-interactions 6%, engineering proof 15%, recruiter effectiveness 8%, responsiveness 8%, accessibility 5%, performance 5%, code quality/maintenance 3%.
Designers review screenshot and full interaction; engineers inspect code/case claims; recruiters find role, experience, resume/contact; general visitors identify one project and its benefit. Target ≥9.5 weighted after review, none below 9 where feasible, no gate failures; if not met iterate. Record real qualitative feedback and measured task success. Compare with diverse benchmark sites on same rubric but acknowledge selection bias; a global 0.1% rank cannot be validated without population and independent methodology. Award submissions optional after genuine release, never required and no paid entry assumed.

## Phase 8 — Private preview, launch approval, deployment and maintenance

**Estimated effort:** 1–2 days plus follow-up

**Objective:** Release only after final verification, preserve the current live site until approval, and keep quality over time.

### Execution checklist and acceptance gate

1. Deploy private preview protected against unintended public indexing; verify environment, actual headers, preview links and intended production metadata.
2. Prepare owner review: full mobile/desktop walkthrough, protected hero before/after recording, Experience light chapter, evidence claims, resume, exact URLs, QA results and unresolved exceptions.
3. Resolve feedback and re-run affected tests. No automatic merge. Owner signs off visual direction, hero, content, privacy and release readiness.
4. Record known-good deployment and rollback procedure, run final CI and smoke; merge/deploy only after explicit approval. Verify production home, direct anchors, all cases, contact, resume, robots, sitemap, OG and security/cache response after deployment.
5. Monitor 24–72 hours for errors, broken links and available privacy-respecting performance data. Roll back immediately for P0 regressions, then fix on branch.
6. Monthly check availability, resume, links, project claims, dependencies, security and demo status. Quarterly update real evidence and original notes; never let stale status or fake metrics accumulate.

Output: signed release checklist, production smoke report, rollback record, maintenance calendar.
Exit: owner-approved public site works across tested devices, all mandatory gates passed, known limitations disclosed.

### Phase 8 Signature private preview and final release package

- Enter only after actual Phase 7 acceptance (A01–A76/E01–E11/M01–M35/T01–T40 + SQ01–SQ12 applicable results), not merely completion of design documents. Confirm branch, exact preview revision and runtime dependency/asset manifest. Review-only prototypes are not the production deliverable. Keep live portfolio available for ongoing applications; no unsolicited publication.
- Present the full desktop/mobile walkthrough (1440×900, 390×844, 320, tablet/short desktop and real phone where possible), original hero side-by-side normal + slow recording, six alternating chapters, 3 cases and all states. Show poster/DOM/qualified 3D, pin fast/reverse, touch/native and reduced/JS failure; actual typography and contrast, screen reader/keyboard, source/claim evidence and verified resume/contact, not just still images. Explain deviations from approved Signature art direction, proof constraints and optional effects left off. Owner checks visual, career identity, professional/evidence permission, privacy/security and every essential task.
- Use original rollback checklist; private preview indexing and production env verify, explicit approval before merge/deploy. Final smoke at deployed URL plus direct anchors/#education, case routes, 404, sources/demos/resume, copy success/denied, share metadata, robots/sitemap, cache/security, mobile dock/hero and poster. Record current availability date, status and actual response (200 doesn't prove project internals).
- Maintain brand system and approved assets as living source, don't reintroduce generic fonts/sections or add another homepage theme. Monitor 24–72h; monthly claims, employer date, resume/social/demo and dependency checks; quarterly real media/evidence; retain rollback and version references. No public inflated award or top 0.1% claim.
- After Phase 8, execute the already separate Studio-Level Refinement Plan (comparative critique, independent review and targeted improvements), not a new creative reset. It does not postpone required accessibility, performance or evidence in this eight-phase plan.

### 16. Owner decisions before publishing

1. A+ foundation (D022) and Signature Edition selected; no repeat A/B/C vote. Approve actual complete design at Gate B and original hero keyframe comparison; separately decide whether full intro replay every refresh or once/session, preserve look and no input block.
2. Confirm current role/title, employment/availability, exact experience dates and employer permission; exact public resume, education wording and links. No other personal accounts/files accessed for this plan.
3. Confirm approved authentic portraits, project screenshots and what public source/diagrams may be linked. Choose resume indexing and privacy; no client data.
4. Approve metrics only when evidence is reproduced, or exclude them. Decide which optional project archive/notes, if any, after core launch.
5. Review desktop/mobile preview, original hero sequence, complete evidence checklist and release gate results; explicitly approve publication.

### 17. Developer handoff: execution contract

Read this whole document before implementation. Phase 1 records current baseline SHA and verifies audit findings rather than assuming all persist. Convert IDs A01–A76 and tests T01–T40 into a tracked worklist with status, PR, evidence path and owner approval where applicable. Implement existing successful interactions as regressions. Prioritize content and stable layout over visual extras. Do not modify the live deployment or the opening's creative identity without approval. Never report a test passed without execution. Keep mobile and accessibility as first-class experiences, not last-minute fixes.

**Final vision:** a luxury digital flagship, a cinematic personal story, a real engineering exhibition and a professional identity. The opening remains recognizably Sahil's; the rest earns the same level of craftsmanship. The work, not decorative effects, gives the spectacle meaning.

### Deployment and rollback specification (original section 13, revised schedule above)

Branch proposal `redesign/portfolio-3-engineering-atelier`. Commit by coherent workstream; no destructive rewrites. Maintain current live site's URLs during branch development. Private preview with access controls, no indexing; Vercel environment settings verified. Review desktop/mobile full page and recordings, approve content and release checklist. Merge only after owner confirmation. Rollback to previous known deployment if P0 regression. Post-release smoke on production URL and compare headers/cache, monitor 24–72h errors and aggregate performance (if enabled), fix findings within prioritized backlog. Monthly verify resume/status/projects/security/dependencies; quarterly revisit content and proof.

## Appendix A — Complete audit-to-fix register

### 11. Traceable audit-to-fix register

Priority P0 release blockers; P1 important full release; P2 enhancements. O observed earlier; S source risk; P proposed/verification needed; U untested. IDs used in implementation PRs and QA. Every prior finding and the 45-point baseline checklist are represented here; this is not a claim all bugs reproduce today.

| ID | Pri | Evidence / issue | Required fix | Acceptance |
|---|---|---|---|---|
| A01 | P0 | O intro briefly blank; layout inline pre-hide | SSR visible, progressive intro | first paint usable JS/no JS |
| A02 | P0 | S intro.ts stops Lenis | remove input lock, settle immediately on interruption | wheel/touch/key/anchor work during intro |
| A03 | P1 | S layout.tsx intro repeats on eligible refresh | full once/session recommended; owner approves replay behavior | refresh/deep link/bfcache |
| A04 | P0 | P user loves portrait and name | baseline film/keyframes; preserve | owner comparison approval |
| A05 | P0 | S image/font promise race and timeout | scoped cancelled async, safe fallback | failed decode/font/slow network |
| A06 | P0 | O #work briefly hidden, links focusable opacity 0 | visible essential content; reveal on focus/deep link | keyboard direct anchor |
| A07 | P1 | S reveals.ts parent+child overlaps | single group timeline | trace no duplicate |
| A08 | P1 | S list index stagger .09 across all | bounded viewport group stagger | last row not delayed |
| A09 | P1 | S heading repeated blur | masked line or existing approved look | readable, frame trace |
| A10 | P0 | S observers/timelines inline styles not scoped | contexts/revert/cancel/disconnect | strict mode/nav no leak |
| A11 | P0 | S darkMorph background independent of text | coherent theme tokens and contrast | sampled transition AA |
| A12 | P1 | S cursor creates tween per move | quickTo/rAF and cleanup | no tween accumulation |
| A13 | P1 | S nested link pointer toggles | relatedTarget/closest stable handling | crossing children no flicker |
| A14 | P1 | S magnetic reads geometry repeatedly | cache geometry/invalidate | trace avoids layout thrash |
| A15 | P0 | S actual link moves | fixed clickable wrapper, animated inner | edge click stable |
| A16 | P1 | S Lenis fixed 1.05s | native touch and tuned desktop, no lock | keyboard/wheel/trackpad |
| A17 | P0 | S motion/pointer read once | live matchMedia; OS toggle | runtime change |
| A18 | P0 | S global ScrollTrigger kill | owned scoped revert only | route cleanup |
| A19 | P1 | S global active scale | selective press feedback | ordinary links unchanged |
| A20 | P0 | S CSS reduced vs JS inconsistent | unified mode, no hidden content | reduced tests |
| A21 | P1 | O nav hover working | preserve with focus equivalent | visual interaction |
| A22 | P0 | O anchor/history working | preserve including Experience | Back/Forward/direct hash |
| A23 | P1 | O progress working | native fallback, resize/end | correct 0–100 |
| A24 | P1 | S activeSection rect scans | efficient owned observer/rAF | stable top/bottom/resize |
| A25 | P1 | S project status pulse unverified | dated verified status text | no false live signal |
| A26 | P0 | S 900px overlapping CSS | min-width only, no overlap | 899/900/901 |
| A27 | P0 | S fixed 460px mobile portrait | aspect/crop fluid | 320 & landscape |
| A28 | P0 | S surname offset 370px | relative composition | all widths no clipping |
| A29 | P0 | S resume hidden ≤900 | permanent hero/menu link | 320 and tablet |
| A30 | P0 | S crowded six dock items | groups/max 5 actions | actual taps |
| A31 | P0 | S missing safe-area | inset-aware padding | physical iOS |
| A32 | P1 | S tall desktop nav on short height | height-sensitive dock | 1366×600 |
| A33 | P0 | O nav target ~26px | ≥44px project target | manual target check |
| A34 | P0 | S overflow-x hidden masks bugs | correct layout/reflow, native scrollbar | no overflow at zoom |
| A35 | P1 | S 2-col to 601px | content-based single column | width boundaries |
| A36 | P0 | S contact 15vw title | clamp and wrap | 320, zoom |
| A37 | P0 | S absolute contact arrow | grid/inline placement | no overlap |
| A38 | P0 | U mobile matrix not run | full emulator + real phones | evidence recorded |
| A39 | P1 | O PrepStack blurry size mismatch | asset and sizes correction | image DPR/sharpness |
| A40 | P1 | S unused images skillbridgeAI/sahil-about2 | reference check remove if unused | build/no 404 |
| A41 | P0 | P experience missing | light chapter with verified scope | owner content verification |
| A42 | P1 | P preserve six chapters | About & Education same light | hash/visual flow |
| A43 | P0 | P updated resume/availability | approve newest content | PDF correct all devices |
| A44 | P1 | P projects lack flagship treatment | PrepStack editorial centerpiece | UX task/proof |
| A45 | P1 | P project depth limited | 3 case pages with architecture and trade-offs | source/claims verify |
| A46 | P0 | P insufficient engineering evidence | evidence register, no fake metrics | all claims traceable |
| A47 | P1 | P skills generic | capability-to-proof map | no percent bars |
| A48 | P2 | P school detail distracts | degree primary, school on resume if needed | owner approves |
| A49 | P1 | P repetitive generic content/labels | edit natural specific personal voice | copy review four audiences |
| A50 | P1 | P ivory/charcoal/copper preserve | tokenize and test contrast | consistent themes |
| A51 | P1 | P typography/spacing | editorial grid & responsive scale | approved visual concept |
| A52 | P1 | P portrait and project compositions | real shots, art direction | approved crops |
| A53 | P1 | S SelectedWork oversized/hardcoded | focused components & data | typecheck |
| A54 | P1 | S duplicated config/year/labels | single data source, dynamic/omit year | no stale date |
| A55 | P0 | S CopyEmail timer/repeated click | cleanup, clipboard failure fallback | rapid clicks/no permission |
| A56 | P0 | U build/lint/types not executed | run installed scripts production build | CI success |
| A57 | P0 | S no committed regression tests | Playwright core paths and visual captures | tests pass |
| A58 | P0 | U accessibility incomplete | axe + manual WCAG checks | no critical/serious unresolved |
| A59 | P0 | U Lighthouse/CWV unmeasured | lab baseline and release measurement | budgets/gates |
| A60 | P0 | S no committed CI | PR gate tests and build | required checks |
| A61 | P1 | O sitemap outdated lastmod | meaningful lastmod/omit, canonical case routes | endpoint inspect |
| A62 | P1 | S external OG font fetch | local approved font/fallback | offline build |
| A63 | P1 | P missing case metadata | unique title/canonical/OG | share validation |
| A64 | P0 | O PDF no explicit noindex | owner indexing/privacy choice | deployed header if requested |
| A65 | P1 | O HSTS present; header review | deliberate CSP/security policy | no breakage; verify |
| A66 | P0 | O endpoints 200 only | verify actual flows + current links | link/demo checks |
| A67 | P0 | P fallback missing | no-JS/failed media, fallback errors | core info visible |
| A68 | P1 | P meaningful new motion | timeline, project and diagram without obstruction | motion matrix |
| A69 | P1 | P signature cinematic ending | closing typography and CTA | user test |
| A70 | P0 | P privacy/permission for internship | no internal employee/secret/source exposure | owner approval |
| A71 | P1 | P visual quality not globally measured | independent reviewer panel/rubric | documented feedback |
| A72 | P1 | P preserve stable site | branch, preview, rollback | approved deploy |
| A73 | P2 | P optional notes/experiments | only real content with maintenance plan | deferred if weak |
| A74 | P0 | P navigation overlays and focus | safe focus/insets, escape/return | manual keyboard |
| A75 | P1 | P responsive motion changes | full/touch/reduced implementations | matrix |
| A76 | P1 | P project status and evidence lifecycle | verify dates and refresh routine | monthly checklist |

## Appendix B — Complete research source registry

### 15. Source registry and further verification

Public sources consulted in research; URLs included for implementation review. Standards should be checked against installed package version/current docs during coding. No protected assets should be downloaded or reproduced from references.
- [R1] Bruno Simon, portfolio: https://www.bruno-simon.com/
- [R2] CSS Design Awards, Bruno portfolio: https://www.cssdesignawards.com/sites/brunos-portfolio/48599
- [R3] Niccolò Miranda, Paper Portfolio creator post: https://dribbble.com/shots/16740538-Miranda-Paper-Portfolio
- [R4] Dennis Snellenberg: https://www.dennissnellenberg.com/
- [R5] Mesura studio: https://www.mesura.eu/studio
- [R6] Mesura editorial: https://www.mesura.eu/editorial
- [R7] Studio Freight Optro case study: https://studiofreight.com/work/optro
- [R8] Devialet Dione product: https://www.devialet.com/en-us/soundbar/dione/
- [R9] Unseen Studio: https://unseen.co/
- [R10] Devansh portfolio (CSSDA): https://www.cssdesignawards.com/sites/devansh-portfolio/48016/
- [R11] Shoya Kajita portfolio (CSSDA): https://www.cssdesignawards.com/sites/shoya-kajita-portfolio/48772/
- [R12] Studio OFF-BEAT (CSSDA): https://www.cssdesignawards.com/sites/studio-off-beat/49023/
- [R13] Codrops, animations behind Eduard Bodak's portfolio: https://tympanus.net/codrops/2025/07/29/built-to-move-a-closer-look-at-the-animations-behind-eduard-bodaks-portfolio/
- [R14] Josh Comeau, CSS transitions: https://www.joshwcomeau.com/animation/css-transitions/
- [R15] Lee Robinson: https://leerob.com/
- [R16] Linear, startup changelogs: https://linear.app/now/startups-write-changelogs
- [R17] Stripe engineering/editorial: https://stripe.com/blog
- [R18] CSS Design Awards example and judging presentation: https://www.cssdesignawards.com/sites/up-digital/49498
- [R19] Awwwards historical mobile excellence guidelines (principles only, not current thresholds): https://www.awwwards.com/mobile-excellence-guidelines.pdf
- [R20] NN/g UX portfolios and hiring (UX-specific): https://www.nngroup.com/videos/ux-portfolios-hiring/
- [R21] Charley Signature, own award/positioning account: https://charleysignature.com/luxury-news/charley-signature-featured-on-awwwards
- [R22] Lily Hanna, production portfolio: https://www.lilyhanna.com/production
- [R23] GSAP matchMedia official: https://gsap.com/docs/v3/GSAP/gsap.matchMedia%28%29/
- [R24] GSAP quickTo official: https://gsap.com/docs/v3/GSAP/gsap.quickTo%28%29/
- [R25] Lenis roadmap (future changes only; inspect installed API): https://github.com/darkroomengineering/lenis/blob/main/V2-ROADMAP.md
- [R26] web.dev animation performance guide: https://web.dev/articles/animations-guide
- [R27] web.dev Core Web Vitals: https://web.dev/articles/vitals
- [R28] W3C WCAG 2.2: https://www.w3.org/TR/WCAG22/
- [R29] MDN prefers-reduced-motion: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion
- [R30] Next image optimization: https://nextjs.org/docs/pages/getting-started/images
- [R31] Next lazy loading: https://nextjs.org/docs/pages/guides/lazy-loading
- [R32] Playwright emulation: https://playwright.dev/docs/emulation
- [R33] Next CSP guide (older version retrieved; verify current App Router documentation before implementation): https://nextjs.org/docs/13/pages/building-your-application/configuring/content-security-policy
- [R34] Google Search Central ProfilePage: https://developers.google.com/search/docs/appearance/structured-data/profile-page
- [R35] React Three Fiber installation and React-version compatibility: https://r3f.docs.pmnd.rs/getting-started/installation
- [R36] React Three Fiber performance and on-demand rendering: https://r3f.docs.pmnd.rs/advanced/scaling-performance
- [R37] React Three Fiber Canvas modes and configuration: https://r3f.docs.pmnd.rs/api/canvas
- [R38] Three.js resource cleanup: https://threejs.org/manual/pages/cleanup.html
- [R39] Drei AdaptiveDpr documentation: https://drei.docs.pmnd.rs/performances/adaptive-dpr
- [R40] Codrops, Dondre Green creator case study: https://tympanus.net/codrops/2025/01/07/case-study-dondre-green/
- [R41] Codrops, Stas Bondar portfolio breakdown: https://tympanus.net/codrops/2025/03/25/stas-bondar-25-the-code-techniques-behind-a-next-level-portfolio/
- [R42] Codrops, Jonas Reymondin portfolio breakdown: https://tympanus.net/codrops/2026/03/16/jonas-reymondins-portfolio-reclaiming-the-ui-eye-through-systems-code-and-pixel-motion/
- [R43] Codrops, Stefan Vitasović portfolio: https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/
- [R44] Codrops, Sticky Grid Scroll: https://tympanus.net/codrops/2026/03/02/sticky-grid-scroll-building-a-scroll-driven-animated-grid/
- [R45] Codrops, SVG Mask Transitions on Scroll: https://tympanus.net/codrops/2026/03/11/svg-mask-transitions-on-scroll-with-gsap-and-scrolltrigger/
- [R46] Codrops, Goodgrowth portfolio: https://tympanus.net/codrops/2026/08/27/goodgrowth-boot-sequences-spinning-discs-and-the-art-of-the-portfolio/
- [R47] NN/g, The Role of Animation and Motion in UX: https://www.nngroup.com/articles/animation-purpose-ux/
- [R48] GSAP ScrollTrigger official docs: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- [R49] GSAP SplitText official docs: https://gsap.com/docs/v3/Plugins/SplitText/
- [R50] GSAP Flip official docs: https://gsap.com/docs/v3/Plugins/Flip/
- [R51] GSAP DrawSVG official docs: https://gsap.com/docs/v3/Plugins/DrawSVGPlugin/
- [R52] Lenis official integration README: https://github.com/darkroomengineering/lenis/blob/main/README.md
- [R53] MDN scroll-driven animation timelines: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations/Timelines
- [R54] W3C WAI, Understanding WCAG 2.3.3 Animation from Interactions: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions

### Signature Edition supplemental research sources (R55 onward; original IDs unchanged)
Carried forward from V3 research, not newly browsed. Principles, not third-party layout or asset copying; verify exact documentation against installed versions when implementing. The earlier 54 references remain verbatim. Selected sources provide art direction (Locomotive/Instrument/Arqui9), cinematic scroll and motion (Codrops), type family sources/alternative comparisons, and contrast/font reading. Use the V3 specification for the exact research-to-design mapping.

- [R55] Locomotive, Editorial New: https://locomotive.ca/en/work/editorial-new — Award-recognized editorial type experience, restrained identity.
- [R56] Instrument, Oura: https://www.instrument.com/work/oura-smart-ring — Communicate complex technology through user value.
- [R57] Production Type, Newsreader: https://productiontype.com/font/newsreader — Screen-oriented serif reading family.
- [R58] Newsreader source/license: https://github.com/productiontype/Newsreader — Variable font, OFL and assets.
- [R59] Google Fonts, Bodoni Moda source: https://github.com/google/fonts/tree/main/ofl/bodonimoda — Display serif and variable optical size.
- [R60] Bodoni project source: https://github.com/indestructible-type/Bodoni — Typeface origins and license.
- [R61] Courier Prime: https://quoteunquoteapps.com/courierprime/ — Readable screenplay-derived mono.
- [R62] Courier Prime source: https://github.com/quoteunquoteapps/CourierPrime — License and files.
- [R63] Typewolf, Dirty Vine: https://www.typewolf.com/site-of-the-day/dirty-vine — Editorial type pairing inspiration.
- [R64] Typewolf, Elena Scott: https://www.typewolf.com/site-of-the-day/elena-scott — Serif character and personal editorial identity.
- [R65] Typewolf, Every: https://www.typewolf.com/site-of-the-day/every-2025 — Typography-led publication composition.
- [R66] Dokle, Huy Phan: https://dokle.design/awards/huy-phan-portfolio-typography-one-red-serif — Distinctive typography-led portfolio reference.
- [R67] Instrument Serif: https://github.com/Instrument/instrument-serif — Considered alternative, not selected.
- [R68] Source Serif: https://adobe-fonts.github.io/source-serif/ — Considered alternative, not selected.
- [R69] Cormorant: https://github.com/CatharsisFonts/Cormorant — Considered alternative, not selected.
- [R70] IBM Plex: https://github.com/IBM/plex — Considered alternative, not selected.
- [R71] Fontsource Italiana: https://fontsource.org/fonts/italiana/about — Classification, display role; not selected.
- [R72] Adobe Barlow Condensed: https://fonts.adobe.com/fonts/barlow-condensed — Protected original hero, not new body face.
- [R73] Material layout: https://m2.material.io/design/layout/understanding-layout.html — Responsive column/grid concepts.
- [R74] IBM Carbon typography: https://www.carbondesignsystem.com/building-blocks/foundations/typography/style-strategies — Productive vs expressive hierarchy.
- [R75] Nielsen Norman Group UX portfolios: https://www.nngroup.com/articles/ux-design-portfolios/ — Process, responsibility, decisions beyond output.
- [R76] Lenis: https://github.com/darkroomengineering/lenis — Smooth scrolling integration and native alternatives.
- [R77] R3F docs: https://r3f.docs.pmnd.rs/ — React integration.
- [R78] Drei: https://github.com/pmndrs/drei — Selective utility helpers.
- [R79] Three.js manual: https://threejs.org/manual/ — Rendering and resource lifecycle.
- [R80] WCAG: https://www.w3.org/TR/WCAG/ — Accessibility targets and requirements.
- [R81] Font best practices: https://web.dev/articles/font-best-practices — Subsetting and critical fonts.
- [R82] Next.js fonts (Pages): https://nextjs.org/docs/pages/getting-started/fonts — Research reference; check App Router equivalent.
- [R83] Next.js fonts (App): https://nextjs.org/docs/app/getting-started/fonts — Self-hosting implementation reference.
- [R84] MDN optical sizing: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-optical-sizing — Variable font opsz sizing.
- [R85] N4 Studio — Arqui9 award: https://www.n4.studio/feed/arqui9-wins-awwwards-site-of-the-day — Architectural gallery art direction, distinct large media.
- [R86] Codrops — Podium: https://tympanus.net/codrops/2026/06/23/podium-building-a-website-where-running-becomes-storytelling/ — Story-driven scroll sequencing.
- [R87] Codrops — Two Portfolios, One Process: https://tympanus.net/codrops/2025/12/02/two-portfolios-one-process-where-design-motion-and-code-come-together/ — Art direction, motion and code together.
- [R88] Codrops — The Spark: https://tympanus.net/codrops/2026/01/09/the-spark-engineering-an-immersive-story-first-web-experience/ — Story-first immersive engineering.
- [R89] Codrops — Layered Zoom: https://tympanus.net/codrops/2025/10/29/building-a-layered-zoom-scroll-effect-with-gsap-scrollsmoother-and-scrolltrigger/ — Layer depth/zoom idea; retain Lenis, no duplicate scroll engine.
- [R90] Bodoni Moda upstream info: https://github.com/google/fonts/blob/main/ofl/bodonimoda/upstream_info.md — Variable font source.
- [R91] Bodoni Moda OFL: https://github.com/google/fonts/blob/main/ofl/bodonimoda/OFL.txt — Verify and retain font license.
- [R92] Cormorant README: https://github.com/CatharsisFonts/Cormorant/blob/master/README.md — Considered classical alternative.
- [R93] Adobe Source Serif 4 Display: https://fonts.adobe.com/fonts/source-serif-4-display — Considered alternative.
- [R94] NN/g dark mode: https://www.nngroup.com/articles/dark-mode-users-issues/ — Avoid universal preference claims; test contrast, reading and glare.
- [R95] W3C contrast minimum: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum — Validate actual text pairs and states.

## Appendix C — Audit ownership by implementation phase

Every item has one primary phase and may require later regression testing in Phase 7. P0 findings cannot be silently deferred.

| Phase | Primary audit IDs |
|---|---|
| 1 | A04 (record baseline), A38 (baseline test), A66 (baseline links), A72 (branch setup) |
| 2 | A41 (content), A42 (structure), A43, A46 (evidence policy), A48, A49, A70 |
| 3 | A50, A51, A52 |
| 4 | A26–A37, A40, A53, A54, A55, A67, A74 |
| 5 | A01–A03, A05–A25, A68, A69, A75 |
| 6 | A39, A44, A45, A47, A63, A76 |
| 7 | A56–A62, A64, A65, A71 |
| 8 | A73 (optional decision), A72 (final rollout) |

All phases re-test prior work where relevant; A41 and A42 are also implemented in Phase 4, A46 and A70 are verified in Phase 6, A38 and A66 must pass final checks in Phase 7, and A04 must be visually approved in Phases 3 and 5. A29 is an urgent Phase 1 patch candidate. A72 spans branch setup through rollout.

**New 3D implementation tasks (not findings from the original audit):** D01 dependency compatibility and isolated chunk (Phase 4); D02 poster and product art direction (Phases 3/4); D03 scene gate, rendering and cleanup (Phase 5); D04 authentic product proof and optional meaningful diagram (Phase 6); D05 device, fallback and performance gates (Phase 7); D06 owner 3D preview and feature-flag/rollback (Phase 8). Track alongside existing audit IDs; do not classify optional visual effects as P0, but any regression caused by them is P0 where it blocks core usability.

**New advanced motion tasks (not original audit defects):** S01 motion identity and storyboard, design sign-off (Phase 3); S02 reusable poster/2D scene, sticky and control structure (Phase 4); S03 bounded pin and scroll coordination (Phase 5); S04 advanced reveals/masks/parallax and protected hero comparison (Phase 5); S05 micro-feedback, actual SVG flow and optional Flip/shader (Phase 5); S06 verify real feature shots and evidence (Phase 6); S07 T31–T40, physical devices and motion-off (Phase 7); S08 preview sign-off and feature flag/rollback (Phase 8). Keep optional effects disabled until approved; failure of an essential journey is P0 regardless of cause.

**Completion rule:** every tracked issue has a clear pass result or a documented P2 deferral; any unresolved P0 blocks launch.


## Appendix D — V5 implementation crosswalk and preservation verification

| Phase | What V5 changes | What stays protected |
|---|---|---|
| 1–2 | Status clarification only, evidence authority | All prior research, baselines, audit and content/evidence planning |
| 3 | Final Signature V3 reference and historic choices marked nonactive | All earlier creative artifacts and decision/rubric history; original hero; no repeated planning; Gate B |
| 4 | §10.A actual type/colors/grid/system, §5.7 all chapters and static accessible implementation | Architecture, native routes, responsive device matrix, dependency policy, evidence constraints |
| 5 | Signature chapter choreography, five-shot art direction and gated optional 3D | Original 35 M IDs and all original motion engineering, cleanup/fallback/pin budgets |
| 6 | Three individual case studies and currently supported experience evidence | E01–E11 and all candidate claims as evidence gates, no unsupported promotion |
| 7 | Additional SQ01–SQ12 and actual Signature visual review | T01–T40, WCAG, CWV, device/manual QA, security and independent rubric |
| 8 | Signature review/checkpoint and maintenance | Existing deployment, approval, rollback, maintenance and separate post-eight-phase refinement |

**Final laptop-agent instruction:** read this complete V5 and the full Signature Phase 3 V3 handoff, review current repository state, finish remaining Phase 3 execution without reopening creative planning, stop for explicit Gate B. Execute phases 4–8 in order; carry audit/evidence/motion/test IDs and actual evidence forward. Do not change live or commit/push without owner authorization. Every earlier finding remains trackable. No document itself establishes a runtime test pass or global ranking.
