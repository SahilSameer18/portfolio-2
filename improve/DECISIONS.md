# Decision log

Record choices that affect scope, design, behavior, dependencies, content policy, or release. Each entry states its status, source, reason, and consequence. A proposed decision is not permission to implement it. Add a replacement entry when a decision changes and mark the old entry superseded.

## D001 - Use a small set of project records

- **Status:** Accepted for this documentation task.
- **Source:** User requested persistent files for planned/current work, decisions and reasons, and AGENTS.md.
- **Decision:** Use root AGENTS.md plus improve/README.md, STATUS.md, TASKS.md, and DECISIONS.md. Keep the existing master plan as the full specification.
- **Why:** Future sessions need a clear starting point without repeating the large plan or depending on chat history.
- **Consequence:** Update the affected task and current handoff as work progresses. Create evidence reports and later-phase task files when there is real content for them.

## D002 - Continue on the existing redesign branch

- **Status:** Accepted; branch observed as `redesign` during setup.
- **Source:** User created the branch and confirmed switching back to it; Git inspection verified it.
- **Decision:** Use `redesign` rather than creating the longer branch name proposed in the master plan.
- **Why:** The user's existing branch already provides the intended separation.
- **Consequence:** Check branch state before implementation; commits, pushes, merges, and deployment remain separate explicit instructions.

## D003 - Protect the opening before implementation

- **Status:** Required by the master plan; reference capture pending.
- **Source:** Master plan, executive decision and Phase 1; previously reviewed with the user.
- **Decision:** Preserve the portrait/name opening and capture desktop/mobile references before modifying it. Keep source risks separate from runtime findings.
- **Why:** The opening is an existing identity the user wants to retain; reliable comparison needs recordings and frames.
- **Consequence:** Baseline work can proceed now when requested. Intro changes wait for captures; creative changes require explicit approval. Earlier browser access failure remains an unresolved capture task, not a completed check.

## D004 - Set up tracking before starting Phase 1

- **Status:** Completed scope; superseded for current work by D005.
- **Source:** User asked to plan Phase 1, then requested tracking files. Earlier, the user clarified that asking whether to start was only a question.
- **Decision:** This task creates the working records; it does not begin application implementation, install packages, or mark Phase 1 complete.
- **Why:** Keep actions aligned with the user's request and make the next work easy to follow.
- **Consequence:** STATUS names P1-01 as the next action when Phase 1 execution is requested. Documentation changes are left uncommitted for review.

## D005 - Begin Phase 1 baseline execution

- **Status:** Accepted; work in progress.
- **Source:** User explicitly requested Phase 1, tracking updates and easy explanations, then requested end-to-end checks and faster execution.
- **Decision:** Record the current version, baseline checks, browser evidence, audit tracker, benchmark notes and concrete urgent-patch proposal. Continue to distinguish tested behavior from open checks.
- **Why:** Establish reliable references before redesign changes and preserve working behavior.
- **Consequence:** Baseline source is 9f3ea0e; app code matches 2974cbe. P1 results are linked from TASKS and the baseline report. No commit, push, merge or deployment authorization is implied.

## D006 - Keep capture limitations explicit

- **Status:** Current constraint; continuous reference remains outstanding.
- **Source:** Browser capture API supplied sequential JPEGs; no continuous video capture was available through the used browser surface.
- **Decision:** Preserve timestamped desktop/phone-sized frames and a normal/quarter-speed viewer as partial reference. Keep the continuous-recording requirement open before intro edits.
- **Why:** Sparse samples do not establish exact choreography or smoothness.
- **Consequence:** P1-03 remains Blocked; the opening is unchanged. Width overrides are labeled as desktop-browser layouts, not physical-device evidence.

## D007 - Use local baseline tools without new dependencies

- **Status:** Implemented for baseline checks.
- **Source:** Phase 1 requires reproducible baseline and failure checks; available browser surface did not expose JavaScript disabling.
- **Decision:** Use existing Node/Python for inventory, HTTP checks, local script-blocked/image-failure previews, and artifact viewing. Keep tools under improve, outside the application.
- **Why:** Collect useful repeatable evidence without adding runtime packages or changing the site.
- **Consequence:** CSP script blocking is labeled as a fixture rather than a complete JS-disabled browser test. Public HTTP checks required network approval after sandbox EACCES; the authorized retry succeeded. No authenticated project flows or private employer systems were accessed.

## D008 - Close work with updated records and commit suggestions

- **Status:** Accepted; ongoing working rule.
- **Source:** User requested documentation updates at the end of work and a production-style commit message of 1-2 lines after each phase or meaningful upgrade.
- **Decision:** Update affected records before the final reply; provide a concise Conventional Commit suggestion at phase completion or a meaningful upgrade.
- **Why:** Preserve context and make each completed change easy to review and commit.
- **Consequence:** Commit messages describe actual completed scope. Phase 1 remains open, so its baseline message must not claim phase completion. Providing a message does not grant permission to commit or push.

## D009 - Supply one complete commit command block

- **Status:** Accepted; clarifies D008.
- **Source:** User asked why two commit messages were supplied and requested full git add/commit commands.
- **Decision:** Give one scoped git add command and one git commit -m command with a single Conventional Commit subject. Never present two subjects as one message.
- **Why:** Make the handoff directly usable and avoid ambiguity.
- **Consequence:** Commands remain suggestions unless the user explicitly asks the agent to execute them. The baseline subject does not claim Phase 1 completion.

## D010 - Use the resume for company information

- **Status:** Accepted; content source selected, no app edits yet.
- **Source:** User said to check resume/GitHub, then explicitly said to follow the resume for the company part.
- **Decision:** Use Wazirz SM Pvt. Ltd., Full Stack Intern, October 2026-Present, and the public resume contribution scope for later experience copy. This replaces the master plan's Mobiyantra employer assumption.
- **Why:** The local resume is the owner's chosen source and resolves the employer mismatch.
- **Consequence:** Do not reuse a Mobiyantra-specific route, logo or company narrative without revisiting the content design. Resume statements remain owner claims; no independent employer verification is implied. Private source/screens/records remain excluded. Current job-search availability is still unconfirmed.

## D011 - Plan content while preserving open baseline gates

- **Status:** Planning authorized; execution not started.
- **Source:** User requested Phase 2 planning and considered Phase 1 done.
- **Decision:** Prepare the Phase 2 task plan now, keeping Phase 1 recording/motion/zoom checks and confirmed defects visible. Do not mark unrun tests passed or edit the opening before its capture gate is met.
- **Why:** Text, evidence preparation and page structure can be planned independently of motion implementation.
- **Consequence:** Phase 2 roadmap state is Planning. PHASE_2.md owns its detailed tasks. Company facts use D010; no site content, new route, dependency, commit or deployment is authorized by this planning request.

## D012 - Check the master plan before each project task

- **Status:** Accepted; ongoing working rule.
- **Source:** Owner explicitly requested checking the master plan every time.
- **Decision:** Consult the relevant master-plan requirements and current task status before project work or next-step guidance. Resolve existing plan/owner decisions before asking another question.
- **Why:** Keep execution aligned with the agreed direction and avoid redundant questions.
- **Consequence:** Root AGENTS.md contains the rule. Next content work is P2-01 facts and P2-02 structure, then P2-03 evidence preparation; planning alone does not authorize implementation.

## D013 - Confirm availability and finish the content execution plan

- **Status:** Availability confirmed; planning-only scope.
- **Source:** Owner said “open to both” in response to backend/full-stack opportunity availability, then requested the end-to-end Phase 2 plan.
- **Decision:** Record availability for both backend and full-stack roles. Expand the plan into facts, structure, evidence, copy, case outlines, assets, owner review and handoff; do not begin content execution or site changes in this task.
- **Why:** Availability is now answered; a clear sequence prevents repeated questions and keeps the current planning request separate from implementation.
- **Consequence:** Follow the master plan's tone without another style questionnaire. Omit unknown joining/location/work-arrangement details. Owner review is still required for the final content package, and existing opening-capture gates remain visible.

## D014 - Execute content preparation without changing the site

- **Status:** Authorized and prepared to owner-review stage.
- **Source:** Owner explicitly requested starting Phase 2, following the master plan, maintaining docs and using easy explanations.
- **Decision:** Produce the facts/content map, evidence ledger, homepage copy, three case outlines and asset brief under improve/content. Keep site implementation and opening changes outside this phase.
- **Why:** The master plan requires credible content and structure before polished design.
- **Consequence:** All five artifacts exist; owner approval is pending. Joining details, new personal biography and unsupported metrics are omitted. No packages, app changes, commits or deployment.

## D015 - Match draft detail to evidence actually reviewed

- **Status:** Applied to the review draft, pending owner content approval.
- **Source:** Public-source research, selected resume and E01-E11 ledger.
- **Decision:** Use conservative source-supported PrepStack/VaultDrive descriptions; keep InForge at resume-level AI-assisted Gmail triage until detailed implementation evidence is reviewed. Treat its public repository as available after discovery through the owner's public profile. Exclude performance, latency, sync-threshold and test-count claims from page text until appropriate verification.
- **Why:** Reading documentation/code and reproducing a result are different evidence types. A final raw-source fetch was rejected and was not retried.
- **Consequence:** The old code-on-request assumption is superseded in the proposal, without changing the current site. Repository links and content still undergo owner review. Employer text stays within the chosen resume scope; two supported contribution rows replace the earlier proposed four-row count in this draft rather than inventing extra work.

## D016 - Proceed with the proposed working content package

- **Status:** Owner-authorized; content preparation complete.
- **Source:** In response to the concrete homepage-copy/content-map approval question, including resume-based experience wording, the owner replied “just do”.
- **Decision:** Proceed using the proposed working content, page order/navigation and resume-based experience scope. Close content-preparation tasks after validation; do not repeat the same preference questionnaire.
- **Why:** The user authorized moving ahead with a concrete reviewable package, while unverified claims are already excluded or qualified.
- **Consequence:** Phase 2 is complete as preparation, not site implementation, publication, independent fact audit or project runtime verification. Future corrections remain possible. Phase 1 opening-capture/motion/zoom and later technical/media/privacy/QA gates stay visible. No automatic Phase 3 implementation or deployment begins.

## D017 - Plan visual design with two concrete review gates

- **Status:** Planning authorized; design execution not started.
- **Source:** Owner requested the end-to-end Phase 3 plan following the master plan, with maintained docs and easy explanations.
- **Decision:** Plan all three original concept studies, then owner selection, a canonical visual system, complete responsive homepage/case/state designs, M01-M35 storyboards and a full approved handoff. A is recommended by the master plan but is not silently selected. Preserve the opening in all concepts.
- **Why:** Concrete comparable concepts and complete layouts let the owner make informed creative decisions before implementation.
- **Consequence:** PHASE_3.md owns detailed tasks. Content-phase authorization does not approve a new visual direction. Original continuous capture remains needed for hero-motion comparison; static design work can preserve the existing final composition. No concepts, app changes, assets, dependencies or deployment were produced in this planning task.

## D018 - Present three review prototypes before selecting a design

- **Status:** Three studies created; no direction selected.
- **Source:** Owner requested Phase 3 execution, three concepts and pictures in chat, then requested faster and simpler presentation.
- **Decision:** Keep original Home as a frozen static reference, vary Work/Experience structurally, and export 27 viewport frames. Show three direct pictures; pause further work for selection.
- **Why:** Let the owner compare concrete visuals without altering the site or spending effort on an unselected direction.
- **Consequence:** Review artifacts use existing images/build fonts, no new dependency, app change or animation rewrite. Detailed design waits. No commit/push/deploy. Keep future explanations short.

## D019 - Reconcile and refine within Phases 1–3

- **Status:** Accepted corrective scope; A+ creative selection still pending.
- **Source:** Owner-supplied corrective brief, reattached with identical SHA-256 `F55AAEFB1AE13A616500DA4F459FEF13229EA9A4F822587CDA79C842B2317D79`, and explicit instruction not to move beyond Phase 3.
- **Decision:** Reconcile records, extend outstanding baseline checks, correct existing content and develop one A+ Work/Experience slice. Preserve the three exploratory concepts as history; none is accepted unchanged. A+ combines A's editorial identity with B's readable hierarchy and selected cinematic scale from C.
- **Why:** Existing frames show mobile words joined across hidden line breaks, weak supporting-project treatment, excessive mats/space and insufficient current workflow media. Earlier author ratings overstated the readiness of static exploration.
- **Supersedes:** D018's instruction to pause all refinement for A/B/C selection. It does not select the final direction or authorize P3-04 onward before the refined direction review. D010 supersedes the master plan's employer assumption; D015's two supported contribution stories supersede its four-story layout assumption. Historical decisions remain recorded.
- **Consequences:** Keep V4 intact; record corrections here. Show exact files/behavior/tests before any hero/common-motion-lifecycle fix, preserve baseline first, isolate any urgent patch from redesign, and require explicit complete Phase 3 approval before Phase 4. No packages, commit, push, merge or deployment authorized.

## D020 - Use the owner's A+ references as art direction

- **Status:** A+ preference explicitly confirmed; approval of the rendered slice and full Phase 3 handoff still pending.
- **Source:** Owner supplied four visual references and requested Engineering Atelier A+: A's luxury editorial identity, B's engineering precision and C's cinematic storytelling. The owner explicitly says inspiration, not exact layouts to replicate.
- **Decision:** Refine one original Work/Experience slice in this direction. Retain the original hero animation, genuine product imagery and evidence-qualified copy. Treat the reference's 50/25/25 mix as descriptive emphasis, not a measurable formula.
- **Why:** The references clarify the desired composition and restraint. Their generic product labels and contribution examples are illustrative, not facts about InForge or employment scope.
- **Consequence:** Supersedes D019's uncertainty about the preferred direction, but does not approve current frames, new hero treatment, detailed full-page expansion or Phase 4 implementation. Show desktop/mobile previews before proceeding further.


## D021 - Retain one canonical image version per review purpose

- **Status:** Applied; owner explicitly requested unnecessary file/picture cleanup and a commit suggestion for all uncommitted work.
- **Decision:** Keep ten viewport JPEGs, three optimized product WebPs, unique corrective evidence and the historical A/B/C/hero references. Remove ten duplicate 2× viewport PNGs, three raw product PNG copies and the unreferenced initial zoom snapshot. Convert the newest desktop PNGs to canonical JPEGs before removal.
- **Why:** Avoid duplicated image payloads and stale desktop gallery exports without deleting useful design history or required baseline evidence. Removed 14 untracked files totaling 8,084,829 bytes (7.71 MiB); tracked source/assets and V4 remain intact.
- **Consequence:** Manifest retains original pixel dimensions and records current desktop versus older non-desktop revisions. Final non-desktop refresh and input/physical-device checks remain open. No generated build/cache/dependency directories or user temporary/Downloads files were touched. No commit/push authorized.


## D022 - Approve A+ as the foundation and continue Phase 3

- **Status:** Owner-approved creative foundation at review commit `8ebe222`; final visual design/handoff not approved.
- **Source:** Owner reviewed ten responsive frames and prototype HTML/CSS, approved the foundation, supplied twelve corrections and authorized P3-04 through P3-10 in order.
- **Decision:** Correct review navigation, dock targets/clearance, image framing, complete Work coverage, typography and disclosures before visual-system completion. Preserve Experience composition; use scroll-derived navigation theme/current state. Continue design outside production source, without new production dependencies or deployment.
- **Employment:** Owner answered “Yes, these details are still current” for Wazirz SM Pvt. Ltd., Full Stack Intern, October 2026–Present, on 27 December 2026. Two selected public-safe résumé contribution stories remain the scope.
- **Supersedes:** Earlier selection-pending/paused/wait-for-foundation-approval handoffs. Historical records remain. Continuous hero recording, incomplete Phase 1 checks and production defects remain unresolved. P3-10 still requires complete visual-handoff approval before Phase 4.


## D023 - Execute Signature Edition V3 within Phase 3

- **Status:** Owner-selected remaining design specification; Gate B is not approved.
- **Source:** Owner supplied [Signature Edition V3](PORTFOLIO_3_0_PHASE_3_SIGNATURE_EDITION_SPECIFICATION_V3.md) and explicitly authorized the remaining Phase 3 deliverables in order. Starting branch `redesign`, commit `fb4149926656b33270f63e03d670e14ca545be21`, clean working tree.
- **Decision:** V3 controls remaining Phase 3 composition, licensed Bodoni Moda/Newsreader/Courier Prime nonhero type, tokens, states, M01-M35 cards, flagship storyboard and design verification. Preserve V4 eight-phase plan, historical concepts, original Barlow portrait/name animation and evidence gates. Refine existing review artifacts outside production source; do not repeat creative research or concept selection.
- **Inputs:** Complete V3 text read, including reference register and execution contract. Desktop/mobile companion PNGs are referenced but were not supplied at the specified Downloads location or found by filename in Downloads/project; comparison awaits the actual files. Do not treat earlier A+ references as these Signature boards.
- **Evidence:** Owner previously directed that products be assumed working for design and Render troubleshooting be left aside. This assumption is not a runtime pass, authenticated capture, or closure of the recorded 503 observations. No further backend checks or authenticated actions are authorized here.
- **Gate:** Complete design review and explicit owner approval before Phase 4; no production dependencies, intro changes, commit/push or deployment.


## D024 - Owner authorizes actual portfolio implementation

- **Status:** Explicit owner instruction: “there will be no review only, now, lets build it”.
- **Decision:** Proceed in application source using Signature Edition V3; supersedes D023's review-only/start-Phase-4 gate. This is authorization to implement, not a claim that the full design, evidence or QA has passed. No deployment, commit or push authorization.
- **Scope:** Functional six-chapter homepage, navigation, professional experience, diagram, contact and three actual case routes first. Preserve original hero source/choreography; no optional 3D/package installation. Phase 3 motion/handoff evidence remains outstanding rather than retrospectively approved.
- **Inputs:** Two Signature PNGs remain missing. Official selected-font network download was declined; do not retry through another channel. Use explicitly documented system-serif fallbacks until licensed font files are supplied. Exact typography/reference comparison remains blocked.


## D025 - Use the owner-supplied V5 master

- **Status:** Owner confirmed “Yes, use V5 as the master” in response to the workspace replacement question.
- **Decision:** [Signature Edition master V5](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md) is now the canonical eight-phase plan; V3 controls detailed creative direction. Preserve V5 unchanged and retain V4 through Git history.
- **Precedence:** D024's explicit actual-build authorization supersedes the plans’ wait-before-Phase-4 instruction for starting implementation. It does not mark Gate B, Phase 1 capture, design, motion, QA or publication approval complete.


## D026 - Deliver concrete Signature artifacts with explicit acceptance gaps

- **Status:** Prepared for review; complete Phase 3 acceptance not granted.
- **Result:** Canonical system/state boards, all 35 individual three-frame motion cards, five-shot flagship at six boundaries, resource/fallback/cleanup specification, artifact manifest and handoff created. Actual application homepage/cases remain the design surface under D024; no new direction or renderer.
- **Verification:** Lint/type/build exit 0; 12 functional/static checks pass; seven normal-text contrast pairs pass. Original hero/intro content and portrait preserved. A section-focus scrolling bug found during browser work was corrected; exhaustive runtime retest remains open.
- **Limits:** Exact licensed font files and both Signature PNGs absent; original continuous hero references and complete responsive/input exports incomplete. Edge became unresponsive during export; stop repeated capture retries rather than report a pass. Storyboards are static design strips, not a running motion/performance test.
- **Consequence:** Phase 3 stays open for these gates and explicit complete owner approval. No new packages, optional 3D integration, commit/push or deployment.


## D027 - Apply local Signature fonts including hero and restore laptop SS side dock

- **Status:** Explicit owner requests: “you do this” for the download, restore laptop navigation to the side and replace Home with SS, then “fix the hero font as well ... in the hero section”.
- **Decision:** Newly authorized official font download supersedes the previous declined request. Self-host Bodoni Moda roman/italic 500, Newsreader 400–600 at optical size 18 and Courier Prime 400. Retain downloaded OFL notices, source metadata and SHA-256. Load via existing next/font/local, with Courier not preloaded. No new package or runtime font service.
- **Hero precedence:** Apply Bodoni to SAHIL/SAMEER and headings, Newsreader to supporting text, Courier to labels. This explicit instruction supersedes the earlier protected Barlow/unchanged-type exception; original portrait and intro animation timing/source remain unchanged. New typography changes glyph geometry and requires fresh visual comparison.
- **Navigation:** Side dock from 900px width / 520px height with fine pointer and hover; compact for narrow/touch or exceptionally short screens. This replaces the old 1200px/720px rule that put the owner’s laptop dock at the bottom. Show SS with accessible name Sahil Sameer — Home.
- **Verification:** Lint, type-check and production build pass; 13 functional/static checks pass, including font hashes, WOFF2 headers, OFL notices and actual font responses from both local servers. Full visual/CLS/zoom/motion QA still open. Font files total 133,108 bytes; preloaded subset 114,468 bytes. No complete encoded-transfer budget pass claimed.


## D028 - Restore skills-first Expertise with an optional compact example

- **Status:** Owner explicitly approved all eight skill categories, removal of repetitive capability paragraphs and a small expandable file journey below.
- **Decision:** Render portfolioData.skills directly, preserving every existing technology and category. Two-column desktop list, one-column phone list; 22px category headings and 18px skill names. Remove duplicated four-capability prose and its unused CSS. Keep existing FileJourney controls, source qualification and text equivalent inside a native details element, closed by default. No new package or unrelated changes.
- **Precedence:** This owner instruction supersedes V3 §3.4’s four-paragraph/large-diagram arrangement; preserve V3/V5 as historical specifications and record this focused refinement here.
- **Verification:** Lint and production build including TypeScript pass. Actual generated SSR contains eight categories, no removed paragraph links, correct list-before-example order, and a closed native disclosure. Diff checked. Browser interaction/visual checks were not rerun; full Phase 3 approval remains open.


## D029 - Owner accepts the current design and authorizes moving forward

- **Status:** Owner said “i think everything is good, we can move forward now” after receiving the manual-review checklist. Accepted design checkpoint: `8b7814d` on `redesign`, initially clean working tree.
- **Decision:** Record owner acceptance of the current design and reported manual review; continue the remaining V5 Phase 4 static implementation/verification without repeating design work. Current accepted presentation includes restored Barlow Condensed hero name, smaller type/spacing, laptop SS side navigation and eight visible skill categories with a collapsed engineering example.
- **Evidence limits:** Owner-reported acceptance is not an independent pass for every checklist item, viewport, browser or accessibility test. Missing reference-image comparison, complete archived exports, original continuous hero recording and project-evidence checks remain open. No waiver or fabricated result is inferred. Preserve intro source; recording/comparison remains required before further hero-motion changes.
- **Next:** Review existing Phase 4 output and complete remaining functional/responsive/fallback checks. No new design direction, dependency, advanced 3D, commit/push or deployment authorized by this checkpoint.

## D030 - Complete the approved Phase 4 foundation

- **Status:** Owner explicitly authorized Phase 4 end to end under V5, preserving design and hero and minimizing cost.
- **Decision:** Finish existing source rather than rebuild it. Reuse current stack; install only V5-required Playwright and axe development tools. This current instruction supersedes older no-new-dependency wording for these test tools only. No production dependencies or optional 3D added.
- **Preservation:** Keep six chapters, eight skills, collapsed example, Barlow name, reduced type/spacing and SS laptop dock. Preserve intro source/choreography and portrait. Derive narrow-phone framing from portrait height after saving before references; 390px before/after capture hashes match. Centralize chapter IDs/project destinations and current year; restore native scrollbars and enhancement fallbacks.
- **Concurrent owner work:** Owner confirmed an independent dependency update and asked to preserve/test it. Keep Next 16.5.3 and the updated lockfile. Owner supplied npm audit fix output reporting zero findings; do not substitute that for an independent final audit. Build/lint/types and browser tests ran against the updated installation.
- **Cleanup:** Owner explicitly approved removing only public/assets/skillbridgeAI.png and public/assets/sahil-about2.png after no current code references were found. Other assets/history retained.
- **Verification:** [Phase 4 results](evidence/phase-4/RESULTS.md): 29 local browser checks pass; production build/lint/types pass. Keep original continuous film, reference comparison, project evidence and later motion/device/performance/release checks open. No commit/push/deploy or Phase 5 implementation.

## D031 - Tighten Phase 5 and split core motion from evidence-dependent flagship

- **Status:** Explicit owner refinement of the Phase 5 plan; implementation not started.
- **Sequence:** Deliver P5-00 → P5-01 → P5-02 → P5-03 → P5-06 → P5-07 first. Gate P5-04/05 separately until Phase 6 supplies E01–E03-qualified workflow captures. This changes V5 execution order for evidence collection without replacing the eight-phase roadmap, waiving mandatory flagship acceptance or authorizing deployment. Repeat affected P5-07 checks after the flagship resumes; core delivery is not complete Phase 5 closure.
- **Motion:** Lock M11 masked baseline lines to 550–700ms / 45–70ms stagger, Bodoni descender/italic clearance, reverted SplitText on completion/reflow and a single accessible heading, never split links/body. M15 closing composition uses line masks and subtle scale 1.015 → 1 over 900–1400ms; contact immediately usable.
- **Cursor:** Keep/fix M07 on eligible desktop, consistent with current code: quickTo, relatedTarget delegation and cleanup; native pointer/focus preserved, touch/reduced disabled. It is not currently globally off.
- **Reuse:** Wire actual Signature data-motion hooks, drop dead selectors, and verify residual A24/mode/lifecycle behavior rather than redo the Phase 4 active-section/anchor changes.
- **Tests:** Explicitly defer or mark not applicable optional-only portions of T25–T30/T39–T40 while their effects are off. Retain applicable baseline, fallback, touch, hero and pacing coverage; no blanket exemption or invented pass.
- **Verification:** Documentation/source inspection and diff check only. No application/dependency change or browser run.

## D032 - Implement the authorized Phase 5 core without flagship expansion

- **Status:** Owner explicitly requested core implementation under V5 and D031, preserving approved design and original hero and keeping cost low.
- **Scope:** P5-00/01/02/03/06/07 core implemented using existing packages/hooks. No 3D, pin, screenshot fabrication, new dependency, deployment, commit or push. P5-04/05 remain deferred to Phase 6 evidence.
- **Preservation:** Original hero component/portrait/geometry and choreography values retained. Before/after continuous recordings saved; owner visual approval still pending. Replace pre-JS hiding with bounded initialized-client staging, remove input lock and cancel pending/active work safely. Theme changes discrete and opaque for contrast; decorative fill and inner-arrow effects keep hit targets fixed.
- **Development bug:** Owner saw no animation on localhost:3000. Reproduced StrictMode cleanup consuming offscreen reveals; fixed pending/running cleanup distinction and added a real development-server regression. Confirmed address, refreshed the tab; native screenshot unavailable, so no visual playback pass inferred.
- **Verification:** Integrated 36 tests pass; final 10 focused hardening tests pass, with overlapping coverage. Production build/lint/types pass. Actual evidence, test failures/fixes and remaining owner/device/performance gates in [Phase 5 results](evidence/phase-5/RESULTS.md). No full Phase 5 completion or release approval claimed.

## D033 - Prevent image startup flashes and restore the About blur reveal

- **Status:** Explicit owner request to fix hero/project first-load blinking and blank About photo while preserving approved design/choreography.
- **Decision:** Prepare the visible original hero first pose in a small static inline bootstrap before paint; pass its shared geometry measurement to GSAP without re-showing/hiding a finished frame. No global hidden page; input/reduced/hash/error handling and bounded 3s application-failure fallback retain readable static content and prevent late replay. Existing timeline/easing/photo/name composition retained.
- **Media:** Arm project image masks only offscreen, wait for decode, and never mask the caption/link wrapper. Skip rewinding any image already on screen. About explicitly returns to a single 6px blur-to-sharp photo treatment after decode, with its loading placeholder and no full-cover mask. This owner preference is a narrow exception to blanket-blur avoidance, not a new sitewide effect.
- **Verification:** [Image follow-up](evidence/phase-5/image-startup/RESULTS.md): 14 targeted/regression checks pass, including desktop/phone first paint, missing application JS, interaction, About loading/direct entry, development StrictMode, live modes and no JS; build/lint/types pass. No new package, generated image, commit/push/deploy, pin or 3D. Broader owner/device/performance review remains open.

## D034 - Correct the actual reveal mismatch and blend the sidebar

- **Authority:** Owner rejected the guessed About blur-only effect, requested comparison with main, then requested the original wipe fixed and blur added. Owner explicitly requested a blend of original/current sidebar, retaining softly rounded edges, rather than wholesale restoration.
- **About:** Local main `07f98b8` uses a top-to-bottom clip wipe, 0.95s/power3.inOut; Next Image's blur placeholder is separate loading feedback. Restore that image wipe and add 6px-to-sharp blur over the same duration as subsequently requested. Preserve current approved layout/content/photo; do not restore the entire former About composition. Direct hash/visible/reduced/failure states settle without a new entrance.
- **Startup:** A phone recording exposed an initial streamed paint missed by DOM-only tests. Arm a head guard before hero markup, only for eligible home entrances; pending visibility affects the opening alone, releases within 3s if setup fails, and is absent with no JS/reduced/hash/case routes. Existing intro geometry and choreography remain. Prepared text stages with the portrait. Product preparation retains 88% visible pixels, and its finishing wipe does not wait on decode.
- **Sidebar:** Hybrid soft 16px dock/subtle neutral border/shadow with current Signature reading font, SS identity, copper active tile/rail and all current chapters. More compact spacing preserves 44px targets and fits short laptops. Keep scroll-aware palette/current state, native links, focus and compact More menu.
- **Scope honesty:** M27 is not implemented and V5 calls for measured low-distance parallax. Its weaker conditional label in earlier tracking does not waive that work. Deferred flagship and conditional/rejected effects are listed separately in the audit. No Phase 5 closure, new dependency, commit, push or deployment.
- **Verification:** See [focused results](evidence/phase-5/reveal-corrections/RESULTS.md) for revision-specific checks and remaining limits. Earlier passing tests did not prove the owner's intended reveal.

## D035 - Research exceptional motion and explicitly include the complete supplied effect table

- **Owner direction:** Owner finds current animations blank/simple, asks for primary-source research into exceptional portfolios/studios, UI/product motion, cinematic reveals/scroll/3D, comparison with current site/V5, and intends to implement the supplied table. Owner then asks whether every entry will be implemented; the working commitment includes all 12 rows / 13 IDs, including former optional experiments.
- **Research result:** [Benchmark, candid gap analysis and implementation briefs](research/MOTION_BENCHMARK_AND_UPGRADE_RECOMMENDATIONS.md); [primary reference notes](research/award-motion-reference-notes.md). Current site has a coherent editorial base but has not delivered V5's complete cinematic sequence/continuity/depth. Research supports scene choreography, project proof and controlled pacing; it does not establish a global top-0.1% rank or justify copying another site's art/layout/world.
- **Scope/sequence:** Queue unblocked M27/M24/M28/M26/M32, then M19/M34, then evidence-backed M29/M30 and M21, then M22/M23/M35 prototypes. Earlier optional-off labels are historical, not permission to drop requested work. Keep actual failures and revisions visible; do not equate prototype completion with production enablement on all devices. Detailed treatments remain recommendations until implemented/visually reviewed.
- **Preserve:** Original hero opening/name/portrait choreography and approved Barlow/type scale, six alternating chapters, SS rounded hybrid dock, Experience foundation, eight skill categories and compact optional file journey. V5/V3 and eight phases remain intact. D031's genuine E01–E03 gate and existing device/performance/fallback constraints remain; no fictional UI/claims or silent waiver.
- **Verification/limits:** Read source and inspected localhost:3000 normal-motion chapters at 1440×900 and 390×844; captured 12 settled chapter views/geometry. External conclusions use maker explanations/studio sources and readable official award records; no independent live reference-site/device/frame-rate audit. No application/dependency changes, new functional-test pass, commit/push/deploy or promised award/percentile.

## D036 - Implement only the authorized depth-and-craft batch

- **Authority:** Owner requests batch-by-batch implementation and confirms Batch 1 M27/M24/M28/M26/M32; later requests continuation and faster handoff. No later batch started.
- **Ownership:** Depth wrapper owns scroll travel, nested tilt wrapper owns pointer rotation, original image owns its reveal/filter. Desktop depth uses ±12–18px maximum, 1.06 overscan to avoid empty edges, 0.3s scrub; VaultDrive reverses direction. Product rotation capped at 2.5° (flagship 1.5°), fixed anchor bounds, resets on focus/leave/scroll/blur. No desktop depth/tilt in touch/reduced modes.
- **Protected opening:** Saved before/after desktop/phone films. Added a dimension-preserving image wrapper; original intro/photo/name timing and typography unchanged. Separate photo-only exit starts after intro state settles, up to −18px and scale 1.015. Caption/name/actions do not move with that layer.
- **Boundary/disclosure:** One noninteractive 32–64px SVG seam collapses on Work entry, never a full-page or image-covering overlay. Already-visible/direct-entry/focused content settles. Experience uses native details state immediately; supported browsers animate intrinsic height for 240ms in both directions, with instant keyboard/reduced and unsupported-browser fallback. Native CSS approach verified against [Chrome's guidance](https://developer.chrome.com/blog/styling-details) and [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interpolate-size). Height interpolation is a narrow accordion exception to transform-only motion; no component package or JS state replacement.
- **Verification:** [Results](evidence/phase-5/batch-1/RESULTS.md): 53 production browser checks, separate development StrictMode check, build/lint/types pass. A reduced-mode scale residue was reproduced/fixed by consolidating initial scale/travel ownership. Disclosure intermediate frames are sampled inside the click rather than after Playwright returns. Recordings sampled visually, owner/device/performance acceptance still open. No dependency, commit, push, deploy, pin, shader or 3D.

## D037 - Batch 1 approval, Batch 2 authorization and corrective owner steering

- **Owner approval:** Explicitly approves Batch 1 and authorizes end-to-end M19/M34. Later feedback reopens low perceptibility and mobile completeness; approval is not used to dismiss that feedback or waive physical-device/performance gates.
- **Initial Batch 2:** Existing Next Link/router with native same-document snapshots, no package/experimental flag; 360ms visible-image transition and bounded 450ms preparation escape. Earlier forward revision passed 18 focused navigation/regression checks plus build/lint/types. A hash-Back reading-position defect was reproduced with and without animation; namespaced validated history data preserves the reading point and Next's state.
- **Subsequent corrections:** Owner reports Hero's client-rendered inline script warning, missing reverse animation and image opening raw media. Source now moves initial hero setup into the persistent head bootstrap, stages reverse link/owned Back handling, and makes the primary picture open the project website with separate caption enlargement. These latest changes are not covered by the prior 18-check report and are not final acceptance. Existing case route/error files were found excluded by `work/`; a narrow `src/app/work/` exception makes them versionable.
- **Mobile scope:** Owner then identifies missing file-journey open/close, weak Batch 1/2 motion and phone omissions, and asks for research/report before more changes. [Touch audit](research/MOBILE_MOTION_AUDIT.md) records actual coarse-pointer normal-motion observations, gaps and proposed correction order. Further animation/design edits paused for this report; no Batch 3 or silent mobile waiver.
- **Preserve:** V5/V3/eight phases, original hero choreography and approved identity/content, actual reduced-motion control and genuine project evidence. All requested effects stay tracked. No new dependency, commit/push/deploy, fabricated screenshot or claimed global rank.

## D038 - Finish the audited desktop/touch corrections through Batch 2

- **Authority:** Owner explicitly asks to fix all listed desktop/mobile issues, make motion noticeable, finish through Batch 2, update docs, and avoid unnecessary testing. This authorizes refinement of the previously approved Batch 1 support motion; the protected hero opening remains unchanged.
- **Delivery:** Complete the real-image forward/return journey on normal touch and desktop, preserve native Next/keyboard/modified/no-JS/reduced/failure behavior, remove Hero's client-rendered script, fix primary image website action and version-control the existing excluded case routes. Source/history state is validated and preserved; owned Back is replayed to Next only after capturing its outgoing view, with bounded cancellation.
- **Touch/perceptibility:** Decouple hover input from route capability. Add masked phone heading entries, stronger finite groups, lighter phone scroll depth/press feedback, and keep mouse tilt desktop-specific. Re-stage M26 at the product viewport with a partial curtain over a permanently present real base, rather than a tiny already-finished chapter seam. Do not add full-screen blocking layers or fake UI.
- **Disclosure/design:** Share native bidirectional 280ms treatment across Experience/file/nested flow, use a separate reversible 200ms menu treatment, rotate the disclosure indicator, remove duplicate inner file title, use compact labeled steps with selected/check indication and finite text feedback. Eight skill categories, source limits and full-flow text remain.
- **Readiness:** Prefetch case routes on entry/focus; bounded preparation escape 700ms production / 1600ms development, with no added wait before requesting navigation. Latest case motion is 400ms desktop / 360ms touch. Ineligible/reduced paths stay usable rather than waiting for an effect.
- **Verification:** One final focused run, 33 passed; build including TypeScript, lint and diff checks pass. Desktop/touch recordings show actual native forward and Back readiness, clean names/no console errors and no overflow in those samples. [Results and limits](evidence/phase-5/batch-2/RESULTS.md). This is implementation completion/local verification, not latest owner visual acceptance, physical-device certification, Phase 5 closure, new dependency, commit/push/deploy or Batch 3 work.

- **Playback follow-up to D038:** Browser Back briefly restored home coordinates on the outgoing case before its snapshot. Apply manual restoration to the owned home entry before departure; reject hidden cached route elements. Earlier popstate-only/case-entry-only attempts were insufficient. Latest touch recording shows the corrected return; two affected Back/touch checks pass again (overlap with the 33), final build/types/lint pass. Historical clips remain labeled in results.

## D039 - Make Experience and Expertise toggles crisp

- **Authority:** Owner reports sluggish +/− opening/closing and explicitly requests both fixed. This newer instruction refines V5 M32’s illustrative 200–300ms range and supersedes D038’s 280ms treatment.
- **Change:** Shared native disclosures open in 180ms, close in 140ms, using ease-out instead of the long exponential tail. A 120ms vertical-stroke fade/shrink replaces rotation into the horizontal stroke. Keyboard/reduced transitions remain immediate; menu and hero motion unchanged.
- **Verification:** Installed Edge, actual signature.css in isolated native-details fixtures at desktop 1440×900 and touch 390×844: timing, final content/icon state, rapid reversal, keyboard and reduced paths pass. Initial check expected one computed duration but CSS returned a comma-separated list; assertion corrected before the passing run. [Evidence](evidence/phase-5/batch-2/final/disclosure-timing.json). No full application/build rerun for this CSS-only edit. Uncommitted source/docs/tests/evidence reviewed; no commit executed.

## D040 - Give the short Experience disclosures faster feedback

- **Authority:** Owner confirms Expertise is fixed but reports both internship controls still feel wrong; requests a fast fix.
- **Finding/change:** Actual homepage loaded D039’s 180/140ms treatment and toggled natively; no separate legacy duration override was found. Give the two shorter Experience disclosures their own 120ms open / 100ms close / 80ms stroke timings rather than continuing to tune the working Expertise control. No claim of a separate reproduced application defect.
- **Verification:** Actual Next localhost homepage, full motion lifecycle, installed Edge desktop and touch emulation: both leave/shared-file controls reach correct open/closed content and icon states at 160ms samples; sampled scroll remains stable. Initial 130ms close sample was not reliably settled; subsequent actual-page run passed all controls. [Evidence](evidence/phase-5/batch-2/final/experience-timing.json). Diff check run; no full-suite/build rerun for this CSS-only refinement.
