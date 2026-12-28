# Motion benchmark and upgrade recommendations

Research baseline preserved below. Subsequent D036 implements Batch 1 M27/M24/M28/M26/M32; [results](../evidence/phase-5/batch-1/RESULTS.md). Read STATUS for current progress; this original gap analysis is not a claim those effects are still absent.

Authority: owner-requested research and intent to implement every entry in the supplied effect table. V5 remains the master, V3 remains the detailed design authority, eight phases remain intact. This report supplements their execution; it does not replace the creative foundation or declare implementation complete.

## Honest assessment

The current portfolio has a coherent editorial foundation and a recognizable opening. It does **not yet demonstrate the sustained motion direction, product storytelling or interaction refinement needed for the owner's exceptional-quality ambition**. That is a design assessment, not a global percentile measurement. The owner's description of the animation experience as blank/simple is consistent with the inspected implementation.

The principal gap is execution of the existing direction. V5 already calls for cinematic gallery shots, layered parallax, a bounded PrepStack story, a distinct technical exhibit, purposeful shared transitions and a paced closing. Those have not been delivered as a complete experience. A longer effects checklist alone will not establish that experience.

### What was actually inspected

- Current localhost:3000 at 1440×900 and 390×844, normal-motion preference, installed headless Edge 159.0.4402.78. Captured each major chapter after a section jump and 1.1s settle. [Observations](../evidence/phase-5/motion-benchmark/current-observations.json) and chapter JPEGs in the same directory.
- Current controller, reveal registry, Selected Work, Experience, Skills, FileJourney, case-page structure and motion CSS; V5 §7.5–7.13, artistic gates and independent-review rubric; current Phase 5/decisions/outcome audit.
- Creator-authored explanations, studio case studies, official technical guidance and award records below. Reference-site live motion, network cost, accessibility and physical-device performance were **not independently measured**. Earlier local recordings belong to their documented revisions; this research does not certify that startup defects are fully resolved.
- Research/documentation only: no application, dependency, deployment or product-evidence changes. No lint/build/browser acceptance suite rerun; the local captures are observations, not acceptance passes.

## Why the current result feels simple

1. **Similar entrances repeat.** Most headings use a 0.65s line mask; groups move 8–12px; touch groups finish in 0.3s. The distinctions between chapters mostly come from text and palette rather than different directed sequences.
2. **The most ambitious scene is absent.** PrepStack currently has a large public screenshot and proof text. It does not have the planned reversible product story, genuine workflow sequence or dimensional screen scene. The other projects receive a shallow finishing wipe and 1.025 hover zoom, without M27 layered depth.
3. **The Work opening delays visual proof.** In the 1440×900 capture, the flagship gallery starts about 739px below the viewport top, and padding places the product pixels roughly another 72px down. Most of that first Work viewport is heading/project introduction; little product UI is visible. The 2,819px Work chapter then largely holds static compositions. This is observed geometry, not a universal fixed layout defect.
4. **Typography repeats its composition.** Large two-line serif headings with an italic/copper line recur across chapters. The type can remain; its role, timing, image relationship and spacing need more variation. Enlarging everything would repeat a previously rejected problem.
5. **There is little continuity between scenes.** Media/labels do not carry a visual relationship into the next chapter or case route. Smooth page scrolling moves the document; it does not itself create scene choreography. Source inspection found no active pin/scrub timeline in the current motion implementation.
6. **Engineering is mostly described.** Experience workflows and the expandable file journey are useful foundations, but the most distinctive backend behavior is still predominantly text/static graphics. A source-qualified visual explanation could demonstrate more than a generic 3D ornament.
7. **Small motion is easily missed.** Contact's 1.015 scale and tiny group travel are restrained by design. They cannot carry the whole site's dramatic payoff. Desktop effects also need a deliberately composed phone equivalent; current short touch entrances supply limited spectacle.

Preserve: original hero/name/portrait choreography, Barlow hero name, approved type scale and identity, ivory/charcoal/copper chapters, rounded hybrid SS dock, current Experience foundation, all eight visible skill categories and the compact optional file example. Refine their relationships before adding competing visual systems.

## What the references teach

These are transferable lessons, not layouts, assets or animations to reproduce.

| Reference | Source-backed lesson | Proposed portfolio use |
|---|---|---|
| Lusion | Founder describes custom visuals joined through masks/overlapping objects; the official v3 award record verifies SOTD on 2 October 2023. [Interview](https://www.commarts.com/webpicks/lusion), [award](https://www.awwwards.com/sites/lusion-v3). | One recurring frame/copper seam can connect product shots. Its historical scroll-jacking is excluded by V5. |
| Dondre Green / The Blackpepper Studio | Creator explains shutter transitions, pinned titles and scroll-directed framing/focus. [Creator breakdown](https://tympanus.net/codrops/2025/01/07/case-study-dondre-green/). | Give one Work boundary a shutter/curtain motif and make product framing evolve through a story. Preserve native vertical navigation; no compulsory loader. |
| Stas Bondar | Creator explains GSAP/Three.js, route continuity and project-specific case expression. [Creator breakdown](https://tympanus.net/codrops/2025/03/25/stas-bondar-25-the-code-techniques-behind-a-next-level-portfolio/). | Connect thumbnail to case opener, and give the three products distinct visual behaviors. Retain the existing Next router rather than transplanting the reference's stack. |
| Active Theory | Its own Craft Matters discussion argues for WebGL that communicates and for intentional lighting/silhouette. [Studio article](https://www.linkedin.com/pulse/craft-matters-active-theory-webgl-utility-future-digital-2qlnc). | Make 3D reveal a product/system relationship. Use a restrained original object and readable UI rather than a generic spinning model. |
| Instrument — ŌURA / X | Studio describes progressive disclosure and semantic visual hierarchy for Oura, and explaining complex technology clearly for X. [ŌURA](https://www.instrument.com/work/oura-app), [X](https://www.instrument.com/work/x). | Outcome first, focused workflow second, engineering evidence in the case study. Keep role, résumé and contact direct. |
| Ordinary Folk | Studio describes message/script, design/storyboards, then detailed motion refinement. [Process](https://www.ordinaryfolk.co/process). | Use the existing storyboards to direct a short moving sequence and inspect intermediate frames. A list of trigger durations is insufficient. No audio addition is proposed. |
| Bruno Simon | Current portfolio exposes source/technical notes; a separate HTML portfolio offers direct information. [Portfolio](https://bruno-simon.com/), [HTML](https://bruno-simon.com/html/). | Combine a distinctive signature with inspectable engineering proof. His driving-world concept is specific to his practice and is not the proposed direction here. |

[Supplemental reference notes](award-motion-reference-notes.md) also document Dennis Snellenberg, Immersive Garden and Igloo, with award/version/evidence limits. Awwwards recognition is an example-selection signal, not proof that every reference is equally usable or appropriate for this audience.

## Proposed cinematic language

Use **framing, precision and continuity** as the common language: a stable product plane, a restrained copper seam, crisp editorial labels and controlled depth. Reuse these through the chapters so the 3D scenes feel related to the website.

- **Establishing shot:** show the entire authentic product and its benefit before a close-up.
- **Controlled push-in:** move toward one verified detail, keeping readable UI near frontal.
- **Focus:** foreground the relevant detail while leaving text/actions sharp. Blur belongs to decorative/reveal layers, with the owner's About treatment retained.
- **Match cut:** carry the image's position/shape or a copper rule across a transition, giving the eye a stable anchor.
- **Hold and release:** allow time to understand a scene, then settle into normal reading and navigation. Drama requires quieter passages.
- **Follow-through:** title, image and explanatory label should settle in a purposeful order rather than moving every child at once.

These are proposed scene roles, not permission to retime or recrop the protected hero opening. M24 begins only after it settles. No autoplay sound, compulsory introduction, forced snapping, scroll capture or shader distortion over real product text.

## All supplied effects: intended implementation queue

The owner has stated an intention to implement the entire table and asked whether all entries will be implemented. All 12 table rows / 13 motion IDs remain explicit implementation goals. Former conditional-off labels are historical decisions, not permission to omit them silently. This research pass does not enable them or install packages. Existing evidence/performance/fallback constraints still govern their production behavior.

| IDs / section | Intended treatment | Sequence and dependency |
|---|---|---|
| M27 — InForge, VaultDrive, About | Independent inner-media layers move about ±12–24px on eligible desktop; different directions/focal emphasis for the two products. Frame/hit target remains still. About movement follows its wipe rather than fighting it. | First batch. Existing GSAP; no new screenshots needed for decorative movement. Separate animation layers/property ownership are essential. |
| M24 — Hero exit | Small photo-only departure depth after the original entrance has completely settled; name/actions remain fixed in their layout. | First batch; compare original intro unchanged. Initial prototype keeps V5's modest −12…−20px / ≤1.015 scale. |
| M28 — Product tilt | Small pointer-directed inner-plane tilt, initially ≤3°, synchronized with depth and a smooth return. | First batch; one transform owner per layer. Stable links/focus and sharp UI; no pointer-only essential behavior. |
| M26 — Work boundary | One reserved SVG/curtain transition brings the product frame into the Work chapter; no repeated full-screen curtains. | First batch; isolated decorative layer with content/loading visible. Do not recreate the blank-image bug. |
| M32 — Experience | Smooth 200–300ms measured expansion/collapse with immediate semantic state and reversible rapid toggles. | First batch; retain native details/keyboard/fallback behavior and reading layout. |
| M19/M34 — Work → case | Product image expands/repositions into the case opener, preserving visual identity and URL/history/focus. | Second batch. Scope a Next-compatible transition prototype with installed tools. Unsupported/reduced paths navigate directly; no universal delay or replacement router. |
| M29 — PrepStack | One short, reversible desktop pin/scrub: establish → journey → insight → engineering → release. | Third batch after D031's qualified assets. V5 initial extra scroll remains 0.8–1.2 viewport heights, scrub 0.3–0.5s, no snap. Normal-flow phone/short/reduced version. |
| M30 — PrepStack | Genuine workflow captures and source-qualified labels provide different meaningful shots, rather than repeatedly zooming one public landing screenshot. | Third batch; E01–E03 evidence collection stays explicit. A public screenshot cannot stand in for authenticated success. Retain visible poster until sequence ready. |
| M21 — PrepStack | Lazy dimensional product plane with small camera/material changes, driven by the same DOM progress. Real image stays readable, essential content stays HTML. | Fourth batch after DOM sequence gate. Explain/verify 3D package compatibility and measured size before installation. One active Canvas maximum. |
| M22 — Expertise | An intentionally opened 3D technical cutaway of an actual verified workflow, paired with ordered HTML/SVG explanation and direct stage controls. | Fifth batch prototype. Keep all eight skill categories and the compact collapsed example. No unverified architecture or replacement skill-orbit decoration. |
| M23 — Contact | A small original matte/copper object or material response reuses the Work scene language to support the closing composition. | Fifth batch prototype; CTA stays immediate; no infinite orbit. Reuse scene module/materials where sensible, with at most one active Canvas across the page. |
| M35 — Decoration | Short, clamped velocity response on a decorative seam/material layer; return to neutral when scrolling stops. | Fifth batch prototype; never distort product capture, headings or links. Reduced/touch/static alternatives and measured GPU cost. |

If a prototype fails readability, device or performance review, record the actual failure, revise the effect and show the result. Do not relabel it “optional/off” and claim the planned work complete. Distinguish implementation/prototype completion from production enablement on every device.

## Chapter experience and order

1. **Opening → Work:** protect the hero; add exit depth and a single restrained boundary motif. Bring authentic product imagery into the Work introduction earlier through measured spacing/framing changes, preserving approved font scale. Work's first viewport needs a stronger visual focal point.
2. **PrepStack:** the main cinematic product demonstration. Use the existing five-shot specification and real captures. The scene should convey what the application does, then connect that behavior to engineering decisions.
3. **InForge / VaultDrive:** two distinct shorter scenes: focused email workflow emphasis versus a file moving through source-qualified reserve/transfer/confirmation boundaries. Drawings are labeled conceptual where appropriate; no invented traffic, metrics, user activity or success states.
4. **Experience:** a calmer, credible reading sequence with sticky role where it fits, a coherent rail and polished disclosures. Avoid turning professional scope into a decorative card stack.
5. **Expertise:** keep the complete skills list and existing compact example. The optional/opened technical cutaway earns its space by explaining an actual system.
6. **About / Education → Contact:** retain the personal wipe-plus-blur, use modest layer separation, keep education readable, then resolve with a clear closing heading/material beat and immediately usable contact.

Phone versions need their own staging: readable genuine captures, layered but stable compositions, finite entrances and clear transitions. They do not need desktop pinning or a permanent renderer. Reduced motion keeps the same content, hierarchy and strong resting frames. W3C identifies parallax as potentially harmful interaction-triggered motion and documents the ability to disable it; its [SC 2.3.3 guidance](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions) is AAA, not a claim that the entire site is already AA/AAA compliant.

## Delivery and quality bar

**First implement unblocked craft**, then case continuity, then the evidence-backed PrepStack DOM sequence and 3D pilot, then the remaining advanced prototypes. Genuine capture collection can proceed alongside the first two batches through the existing Phase 6 evidence queue; D031 remains active until that evidence arrives or the owner explicitly changes the sequence. Render troubleshooting remains outside this research scope.

The 2D/depth/disclosure/transition batches should first reuse installed GSAP/ScrollTrigger/SplitText/Flip and current native/CSS patterns. No second animation library or router replacement is justified by this research. Three.js/React Three Fiber/Drei remain a separately explained compatibility/size decision at the pilot; exact current versions and license/security checks are not verified here. V5's initial pilot budgets remain ≤500KB compressed scene JS, ≤500KB extra assets, one active Canvas, DPR ≤1.5, ≤30 draw calls / ≤50k visible triangles as starting limits—not proof of performance.

Review each batch as a complete moving sequence at normal and half speed, including cold load, meaningful intermediate frames, fast/reverse scroll, deep links, keyboard, touch, reduced mode and failure. Inspect actual low-tier/phone hardware before enabling expensive effects broadly. Local screenshots here do not supply those passes. Official [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) and [Flip](https://gsap.com/docs/v3/Plugins/Flip/) documentation informs implementation; availability of a plugin is not evidence that a project-specific transition is correct.

Use V5's existing independent reviewer rubric: identity, typography, originality, storytelling, motion, micro-interactions, engineering evidence, recruiter tasks, responsiveness, accessibility, performance and maintainability. Seek independent designer/engineer/recruiter feedback, unprompted recall of the flagship benefit and reliable résumé/contact access. Do not convert a self-score, Awwwards example or effect count into a certified global top-0.1% claim. The next implementation must produce substantially stronger visible work, followed by evidence that it meets that ambition.
