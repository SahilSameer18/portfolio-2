# Phase 5 remaining motion audit

**Current D038 status:** implementation through Batch 2 and the subsequent desktop/touch fixes is complete and locally checked. M19/M34 now work forward/return on normal touch and desktop, and the Batch 1 disclosure/staging/depth refinements are delivered. [Current results](batch-2/RESULTS.md). Remaining implementation: Batch 3 M29/M30, Batch 4 M21, Batch 5 M22/M23/M35, plus owner/device/performance acceptance. The older absence/off rows below are historical checkpoints.

**Implementation update D036:** Batch 1 now implements M27/M24/M28/M26/M32; [local results](batch-1/RESULTS.md). The absence/optional-off rows below are historical audit findings. M19/M34 and subsequent flagship/advanced batches remain unimplemented; full Phase 5 is incomplete.

**Scope update D035:** Owner subsequently requested research and implementation of every supplied entry. [Cinematic completion queue](../../PHASE_5.md#owner-requested-cinematic-completion-queue-d035) and [research/briefs](../../research/MOTION_BENCHMARK_AND_UPGRADE_RECOMMENDATIONS.md) now track all 12 rows / 13 motion IDs. Below is the historical implementation-state audit: “off” means absent at that checkpoint, not excluded from the requested future work. Genuine assets, original hero protection and performance/fallback gates remain.

Authority: V5 §7.7/§7.10, [Phase 5 plan](../../PHASE_5.md), owner-approved core/flagship sequencing D031. This is a source/plan comparison, not a visual acceptance certificate. The earlier core register used “optional” too broadly for M27. Full Phase 5 is not complete.

## Unfinished required or evidence-gated work

| IDs | Section | Intended behavior | Actual status |
|---|---|---|---|
| M27 | InForge, VaultDrive, About | Separate decorative image layer moves roughly ±12–24px with viewport progress; fixed crop/frame and hit target; native/static touch and reduced alternatives. | Not implemented. V5 says build measured low-distance parallax, whereas the storyboard called it conditional. V5 takes precedence: unfinished, not waived by calling it optional. Measure/verify a focused implementation before acceptance. |
| M29 / P5-04 | PrepStack | Short desktop pin; natural forward/reverse scrolling drives one timeline, then releases into InForge. Phone remains normal stacked content. | Deferred by D031 until qualified E01–E03 workflow assets. No pin or scrub is currently running. |
| M30 / P5-04 | PrepStack | Sequence genuine workflow captures with matching explanations and a static poster alternative. | Deferred with M29. Current public landing capture is authentic but is not the requested workflow sequence. Optional metric count-up also absent; no invented metrics. |
| M21 / P5-05 | PrepStack | Lazy optional 3D screen/camera adds restrained depth to the same DOM story, with poster fallback. | Pilot not built; follows the DOM gate and explicit pilot/package authorization. D031 defers evaluation with the flagship. Shipping WebGL is conditional; the pilot gate is still open. |

## Conditional effects deliberately off

| IDs | Section | What it would do | Current decision |
|---|---|---|---|
| M19 / M34 | Selected Work → case study | Product visual carries across the route through a short shared-element/FLIP transition. | Off; native links/history/focus remain. Conditional, not a mandatory route-animation omission. |
| M22 | Expertise example | Optional interactive 3D technical nodes when clearer than the existing diagram. | Off; HTML/SVG example remains. Requires a demonstrated comprehension benefit. |
| M23 | Contact | Restrained decorative 3D material/sculpture behind the closing composition. | Off; closing heading animation already exists. |
| M24 | Hero departure | After the original intro, photo alone shifts −12…−20px and scales up to 1.015 as it leaves. | Off; protected original intro remains. Conditional, distinct from missing/broken original motion. |
| M28 | Product images | Fine-pointer inner image tilts up to 3° with a 250–350ms return; frame/link stay fixed. | Off; existing hover zoom is implemented. Conditional on image fidelity and stable interaction. |
| M26 additional SVG | Selected Work boundary | One decorative SVG/curtain transition, if justified. | Off. The image-reveal portion of M26 exists; an extra chapter overlay is conditional. |
| M32 optional tween | Experience contribution disclosures | Smooth 200–300ms expand/collapse while semantics update immediately. | Native open/close and state indication exist; optional animated height transition is absent. |
| M35 | Decorative layer | Pointer/scroll velocity produces a brief shader distortion outside readable UI. | Experimental, disabled by default in V5. |

## Implemented alternatives and reduced scope to disclose

| IDs | Section | Actual implementation / difference |
|---|---|---|
| M03 / M04 | Chapter boundaries and navigation | Scroll-aware discrete palette switches, rather than a continuous color morph. Chosen for reliable contrast; not the interpolated theme transition. |
| M05 / M25 | Dock, links, buttons | Underline, decorative arrow, press/fill and focus feedback exist. No general rolling/vertical text replacement animation. |
| M12 | Chapter introductions and groups | Short position-only child/group stagger; not word-by-word splitting of introductory copy. Body remains semantic/readable. |
| M10 / M26 | Project images | Finite shallow finishing wipe retains 88% of image/placeholder during preparation; replaces the fully hidden initial mask that caused the owner's empty-frame report. Full final framing unchanged. |
| M10 About | About portrait | Original main top-to-bottom image wipe restored at 0.95s / power3.inOut on desktop and phone. Owner subsequently requested additional 6px → 0 blur during that same wipe. Caption/frame remain outside the image mask; no additional parallax yet. Earlier blur-only treatment was incorrect. |
| M17 | Experience line | Once-only copper rule draw; not a continuously scroll-scrubbed contribution rail. This is an allowed coherent choice in V5. |
| M18 / M33 | Expandable file example | Explicit stage selection updates the real SVG path/text. No automatic running loop or perpetual node animation. |

## Rejected or outside homepage launch

M16 status pulse is rejected. V5 also excludes continuous marquees, infinite scroll, auto orbit, forced snapping/scroll-jacking, compulsory loaders, autoplay audio/video, glitch, terminal typewriter, flashing text and pixel dissolve. Ghost trails/text scramble belong only to a possible future lab; a horizontal archive is a future experiment. Optional stacked Experience-card layering is not implemented; the approved readable Experience layout is retained. These are not unfinished mandatory homepage animations.

Remaining verification: owner normal/slow hero comparison and pacing acceptance; applicable lifecycle/performance/device gates; deferred flagship tests after it exists. Existing local browser passes do not close these gates. No authority to enable every optional effect or install packages is inferred from this audit.
