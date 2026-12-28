# M01–M35 core delivery register

V5/V3 card IDs retained. This register records the core implementation, not full Phase 5/7 acceptance. [Results](RESULTS.md) owns executed checks and limits; [original cards](../../design/motion-storyboard.md) retain design history.

| ID | Core outcome |
|---|---|
| M01 | Original portrait geometry/HOLD .2s/DUR .95s/easing retained; input interrupts pending/active intro; no Lenis input lock. Before/after continuous recordings saved; owner visual approval pending. |
| M02 | Original SAHIL/SAMEER character timing/order retained; split reverted on settle/cancel; same accessible name. |
| M03 | Safe discrete chapter/dock palettes. Removed dormant background-only morph; no low-contrast interpolated foreground. |
| M04 | Phase 4 scroll-derived location, palette, dock fit/history retained. Color switches immediate rather than mismatched foreground fade. |
| M05 | Existing hover/current underlines and focus retained; no new delayed navigation. |
| M06 | Existing decorative inner arrow moves, outer hit rectangle stays fixed; cached bounds/quickTo/owned cleanup. |
| M07 | Kept/fixed: reusable quickTo and relatedTarget delegation; leave/blur/selection/mode cleanup, native cursor retained. |
| M08 | Native document progress, owned scroll/resize/rAF/ResizeObserver, no Lenis dependency. |
| M09 | Fine-pointer inner screenshot zoom 1.025 / .3s; no touch/reduced zoom, frame geometry stable. |
| M10 | Corrected after owner review: project finishing wipe .8s with readable prepared pixels; About restores main's .95s top-to-bottom wipe plus subsequently requested blur-to-sharp. Direct/visible/reduced entries stay static; owned cleanup clears mask/filter. [Revision-specific results](reveal-corrections/RESULTS.md). |
| M11 | Bodoni masked lines .65s / .06s stagger, descender/italic mask padding; one semantic heading, no links/body splitting; revert on completion/reflow. |
| M12 | Position-only bounded group travel .45s desktop/.3s touch; no opacity-zero body/action targets, no nested parent/child entry. |
| M13 | Existing skills stay semantic/non-clickable; intentional file-stage controls/selected state retained. |
| M14 | Quiet Education row group entry; no fake click affordance. |
| M15 | Contact line mask + scale 1.015→1 over 1.1s desktop; contact actions outside animated heading. Immediate static reduced mode. |
| M16 | Rejected continuous pulse; no new pulsing status. |
| M17 | Experience copper rule draws once, .55s full / .3s touch; complete static fallback. |
| M18 | Source-qualified three-step file flow, native keyboard controls, selected text and ordered alternative retained. |
| M19 | Conditional off; native case navigation remains. |
| M20 | Native back-to-top and truthful live copy status; repeated-reset/denial behavior retained, reset now 2s. |
| M21 | Deferred pilot; no 3D dependency/import/canvas. Requires evidence and DOM gate. |
| M22 | Optional off, HTML/SVG example remains primary. |
| M23 | Optional off, contact remains clear. |
| M24 | Optional off; no new hero exit depth. |
| M25 | Stable control geometry, decorative inner arrow/press/fill; foreground/background switch together for contrast. |
| M26 | Selective image masks via M10; no extra chapter curtain/overlay. |
| M27 | Not implemented. V5 calls for measured low-distance media parallax; earlier tracking called it conditional. V5 takes precedence: unfinished work, not waived by an optional label. [Audit](remaining-motion.md). |
| M28 | Optional tilt off. |
| M29 | Evidence-deferred P5-04; no pin/spacer or artificial mobile scroll distance. |
| M30 | Evidence-deferred until Phase 6 supplies E01–E03 qualified captures; existing authentic public poster retained. |
| M31 | Native role sticky only on fine/hover full mode ≥900×720 when measured height fits viewport minus 96px; otherwise normal flow. |
| M32 | Native disclosures update immediately; no expensive height tween or forced auto-close. |
| M33 | Decorative source-qualified SVG path follows explicit stage selection, .28s full/touch, immediate reduced state; buttons/text remain primary. |
| M34 | Conditional shared-element transitions off; native routes/history. |
| M35 | Shader experiment off. |

T25–T30 baseline/native/fallback/hero portions remain applicable; 3D/context-loss/GPU-specific portions are not applicable while no scene exists. T29 full performance/device measurements remain Phase 7 work. T32–T33 flagship portions are evidence-deferred. T39 shared-element portions not applicable while M19/M34 are off. T40 whole-page pacing remains applicable; 3D/shader comparison deferred/not applicable as appropriate. No whole-test exemption or fictional pass.
