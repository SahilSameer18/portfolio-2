# P1-09 — Focused benchmark research and original moodboard

Research date: 27 December 2026. Repository context: branch `redesign`, source commit `9f3ea0ecf5a59e031362d368dc91de82ac79aedc`. Owner: research agent. Scope: Phase 1 reference principles, not application implementation or concept approval.

## Method and limits

Read eight public first-party pages or creator-authored accounts through the web reader. The two Codrops articles are primary accounts because their authors describe their own work; their claims remain creator reports. Citations below identify the exact pages. No referenced image, video, font, code implementation, or proprietary interface was downloaded or reused.

Evidence labels:

- **T — text observed:** page text, structure, documentation, or creator explanation was read in this session.
- **V — visually observed:** rendered page or motion inspected directly. **None in this review.**
- **P — proposed application:** our interpretation for Sahil, requiring later design review and testing.

Text extraction cannot establish rendered spacing, type scale, responsiveness, animation smoothness, keyboard behavior, accessibility conformance, or performance. This report does not rank the references or infer hiring/conversion outcomes. Remote pages can change after this date.

## Benchmark matrix

| Reference / evidence | Exact scope observed | Principle to apply (P) | Boundary and later check |
|---|---|---|---|
| [Dennis Snellenberg](https://www.dennissnellenberg.com/) — T; master plan R4 | Homepage names a role, lists recent work with contribution labels, and exposes work/about/contact links. | Put identity and responsibility beside a small project selection; keep resume/contact discoverable. | No cursor, greeting sequence, or transition borrowing. Verify Sahil's real role and navigation on phone/keyboard. |
| [Mesura studio](https://www.mesura.eu/studio) — T; R5 | Studio text describes its process; figure captions identify people and in-progress projects; categories include projects and editorial. | Treat captions and process notes as evidence-bearing content, supporting a deliberate collection of real work. | Large fields/negative space remain a design hypothesis from the plan, not a visual finding here. Use authentic product captures, with permissions checked. |
| [Josh W. Comeau, CSS transitions](https://www.joshwcomeau.com/animation/css-transitions/) — T; R14 | Article explains explicit transition properties, transform/opacity cost, a stationary button containing an animated child, and reduced-motion handling. | Keep interactive hit areas fixed; animate decoration with explicit properties and immediate feedback. | Do not copy tutorial implementation wholesale. Verify actual geometry, focus state, low-end performance, and OS preference changes in Sahil's site. |
| [Lee Robinson](https://leerob.com/) — T; R15 | The profile exposes bio controls, categorized notes, and dated blog links in the text extraction. | Make real engineering explanations discoverable from expertise; keep optional writing proportional to available authentic material. | Current biography is time-sensitive and irrelevant to Sahil's claims. No empty blog, publication schedule, or copied writing. Visual minimalism was not inspected. |
| [Eduard Bodak, creator animation breakdown](https://tympanus.net/codrops/2025/07/29/built-to-move-a-closer-look-at-the-animations-behind-eduard-bodaks-portfolio/) — T; R13 | Bodak explains normalized scroll progress driving paused timelines and choosing one scroll system to avoid overlap. | Give scroll-linked scenes one coordinator; document progress, cleanup, and trade-offs before adding effects. | His card choreography and stack are project-specific. Retain existing packages unless justified; this account proves neither device performance nor suitability for Sahil. |
| [Dondre Green, creator case study by Nkenna Amadi](https://tympanus.net/codrops/2025/01/07/case-study-dondre-green/) — T; R40 | The credited designer describes restrained palettes, typography contrast, curated highlights, and identity-related details. | Tie framing and detail to Sahil's engineering work; let real project evidence carry the exhibition. | These are creator descriptions, not independent usability results. Do not import shutter transitions, letter loader, framing marks, themes, or photography. Preserve Sahil's opening. |
| [GSAP matchMedia documentation](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/) — T; R23 | Docs describe conditional setup, automatic revert when conditions stop matching, selector scope, and custom cleanup. | Plan owned, reversible motion per viewport and motion preference, including dynamic changes. | Documentation is not a test of this repository. Check installed version and lifecycle behavior before implementation. |
| [W3C WAI, Understanding SC 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions) — T; R54 | Explains disabling nonessential interaction-triggered motion; distinguishes it from automatic motion and identifies parallax risk. | Include a complete, readable motion-off composition in every storyboard; retain user control over scroll. | SC 2.3.3 is **Level AAA**; its Understanding page is informative. This is a project design requirement, not a claim that AAA or WCAG conformance was tested. Automatic motion needs separate evaluation. |

## Proposed synthesis for the six chapters

These apply the existing [master plan](../../PORTFOLIO_3_0_ENGINEERING_ATELIER_MASTER_PLAN.md#phase-1--research-baseline-and-urgent-quality-fixes), rather than introducing a new direction.

1. **Arrival / light:** preserve the recorded portrait/name composition and choreography. Reference research gives no permission to replace it. Keep approved role, resume, and contact readable independently of animation.
2. **Creation / dark:** one flagship followed by two supporting projects. Each should explain the human problem, actual responsibility, one engineering decision, then a traceable evidence link. Use genuine screenshots when approved.
3. **Impact / light:** date, verified role, and concise contributions aligned to a quiet vertical rule. Native reading order comes first; employer details and permissions remain owner-dependent.
4. **Intelligence / dark:** capability → concrete decision → evidence, with optional small explanations only where authentic material exists. Avoid decorative architecture and percentage scores.
5. **Person / light:** personal narrative and education share a continuous surface, with original/approved imagery and clear captions.
6. **Invitation / dark:** a clear closing action and readable contact details. Feedback should acknowledge input promptly, including failure states.

## Original moodboard brief

**Working theme:** engineering work presented with the calm of an atelier and the specificity of a technical notebook. This is a material/hierarchy study, not a homepage mockup.

**Palette:** use the plan's paper `#EEEAE1`, ink `#23231F`, night `#191A17`, terracotta `#9A4030`, soft copper `#A2654F`, rose copper `#D7A68F`, warm stone `#E3DFD5`, and muted ink `#636057`. Copper becomes a sparing rule or accent; body copy uses ink/paper or paper/night. Final contrast needs actual component-state checks. No contrast pass is claimed here.

**Typography:** condensed display as structural emphasis, a restrained editorial serif for contrast, and a readable sans serif for explanations. The companion board uses only system fonts, so it is not evidence of final font rendering. The hero face and composition remain protected. Limit explanatory measures and give captions a clear hierarchy.

**Composition:** alternate light reading surfaces and dark product surfaces. Explore asymmetric alignment with consistent rules, generous margins that contract on mobile, thin separators, and plain metadata. An empty rectangular field in the board is explicitly a placeholder for future approved product evidence, not a fabricated UI or screenshot.

**Motion storyboard language:** static composition first; purposeful emphasis second. Use a small set of later-prototyped motifs (vertical reveal, quiet depth, complete copper rule). All text/actions remain available when motion is disabled. The existing opening supplies the signature; it is not reinterpreted by this board.

**Original artifact:** [moodboard.html](moodboard.html) is self-contained HTML/CSS. It contains palette specimens, typography, a chapter rhythm strip, a labeled evidence placeholder, and motion principles. It uses no scripts, external requests, protected assets, portrait substitutions, or application imports. All design/copy on this board is original working material; labels are proposals rather than public claims about Sahil.

## Verification and next action

- Confirmed eight source URLs returned readable text, including creator bylines/credits for both case studies.
- Reviewed the repository Phase 1 benchmark table, palette, chapter structure, and decision log.
- Checked the two artifacts for external asset/script references and reviewed their diff; `git diff --check` passed. Structural/link checks are recorded by the task executor when this report is integrated.
- No rendered reference-site review, physical-device testing, motion playback, performance measurement, moodboard screenshot review, or application test was performed for this research subtask.

Next: review the board beside the protected desktop/mobile opening captures, then use approved facts and genuine product evidence in Phase 3 concept frames. P1-09's text research and original board exist; visual review and owner concept selection remain separate gates. Research does not complete Phase 1.
