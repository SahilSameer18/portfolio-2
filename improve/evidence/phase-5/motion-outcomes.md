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
| M10 | Supporting-image finishing wipe retains readable pixels; About preserves main's .95s wipe plus owner-requested blur. Flagship base is now unmasked and one stage-timed M26 curtain owns its entry. Direct/visible/reduced states remain usable. [Current results](batch-2/RESULTS.md). |
| M11 | Bodoni masked lines .65s desktop/.55s touch, .06s stagger, descender/italic mask padding; single semantic heading, no links/body splitting, reversion on settle/reflow. |
| M12 | Position-only group travel 20px/.45s desktop and 16px/.5s touch; no opacity-zero body/action targets. |
| M13 | Existing skills stay semantic/non-clickable; intentional file-stage controls/selected state retained. |
| M14 | Quiet Education row group entry; no fake click affordance. |
| M15 | Contact line mask + scale 1.015→1 over 1.1s desktop; contact actions outside animated heading. Immediate static reduced mode. |
| M16 | Rejected continuous pulse; no new pulsing status. |
| M17 | Experience copper rule draws once, .55s full / .3s touch; complete static fallback. |
| M18 | Source-qualified three-step file flow, native keyboard controls, selected text and ordered alternative retained. |
| M19 | Batch 2 complete: existing Next links/router plus eligible native same-document case continuity, 400ms desktop/360ms touch; keyboard/reduced/unsupported/failure alternatives, bounded preparation and owned cancellation. |
| M20 | Native back-to-top and truthful live copy status; repeated-reset/denial behavior retained, reset now 2s. |
| M21 | Deferred pilot; no 3D dependency/import/canvas. Requires evidence and DOM gate. |
| M22 | Optional off, HTML/SVG example remains primary. |
| M23 | Optional off, contact remains clear. |
| M24 | Separate photo exit after protected intro settles: desktop up to −20px/1.015, touch −10px/1.008; reduced static. Original opening timeline unchanged. |
| M25 | Stable control geometry, decorative inner arrow/press/fill; foreground/background switch together for contrast. |
| M26 | Re-staged against actual flagship image: one partial decorative curtain, .9s desktop/.75s touch, left 40% of authentic base stays uncovered initially; no global overlay or duplicate flagship wipe. Already-visible/focused/failure states safe. |
| M27 | Supporting desktop depth up to ±24px, 1.1 overscan; About desktop ±12px/1.06. Normal touch up to ±8px/1.035, no mouse tilt. Opposing VaultDrive direction, fixed frames/captions, reduced static. [Current results](batch-2/RESULTS.md). |
| M28 | Batch 1: fine-pointer product inner tilt ≤2.5° (flagship ≤1.5°), .3s quickTo; links stationary, focus/leave/blur/scroll reset, owned mode cleanup. |
| M29 | Evidence-deferred P5-04; no pin/spacer or artificial mobile scroll distance. |
| M30 | Evidence-deferred until Phase 6 supplies E01–E03 qualified captures; existing authentic public poster retained. |
| M31 | Native role sticky only on fine/hover full mode ≥900×720 when measured height fits viewport minus 96px; otherwise normal flow. |
| M32 | Full flow-disclosure family now uses native immediate state and 180ms opening / 140ms closing height transitions; 120ms vertical-stroke fade/shrink indication (D039); Experience-specific 120ms open / 100ms close / 80ms icon override (D040), compact file-step selection; mobile More has separate 200ms visibility/position entry/exit. Safe keyboard/reduced/unsupported behavior; no forced auto-close. |
| M33 | Decorative source-qualified SVG path follows explicit stage selection, .28s full/touch, immediate reduced state; buttons/text remain primary. |
| M34 | Batch 2 complete: actual image shared across case navigation and return; owned browser Back replay preserves Next history/reading point, selected-work return restores the project, snapshots/names clean up. Normal touch supported; no router replacement or experimental flag. |
| M35 | Shader experiment off. |

T25–T30 baseline/native/fallback/hero portions remain applicable; 3D/context-loss/GPU-specific portions are not applicable while no scene exists. T29 full performance/device measurements remain Phase 7 work. T32–T33 flagship portions are evidence-deferred. T39 shared-element portions not applicable while M19/M34 are off. T40 whole-page pacing remains applicable; 3D/shader comparison deferred/not applicable as appropriate. No whole-test exemption or fictional pass.
