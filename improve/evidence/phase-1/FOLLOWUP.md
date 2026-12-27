# Remaining baseline checks and owner handoff

Source: unchanged application at `9f3ea0e`, branch `redesign`. This extends [BASELINE.md](BASELINE.md); earlier untested labels there describe the first pass. No app source, dependencies, employer content, or opening choreography changed.

## Follow-up results

| Check | Actual result | Evidence |
|---|---|---|
| Clipboard denied by local Permissions-Policy | Correctly shows “Could not copy. Please copy it manually.”; mailto remains available | [followup-interactions.json](followup-interactions.json), [capture](clipboard-denied.jpg) |
| Clipboard success | UI reports success. The browser-tool clipboard read did not match the expected email; actual destination clipboard behavior remains inconclusive. No unrelated clipboard content was logged | [followup-interactions.json](followup-interactions.json) |
| Repeated copy timer | Reproduced early reset: copy at 0s and about 1.8s, inspect about 3.3s; button already idle and status absent before second action's 3s feedback window ends | [followup-interactions.json](followup-interactions.json) |
| Full forward Tab cycle | 27 focus samples, including return to skip link; no sampled focus rectangle wholly outside viewport. Three links had a zero-opacity ancestor at the moment focus arrived: PrepStack GitHub, InForge media, VaultDrive GitHub | [keyboard-traversal.json](keyboard-traversal.json) |
| Opening interruption | Wheel and Work link ended intro in tested runs. Escape sent immediately after load left intro/skip present at observation. This tests an early-input window, not every keyboard timing | [intro-interruption.json](intro-interruption.json) |
| Rendered 404 | 404 heading and Return Home link rendered; earlier HTTP test returned expected 404 | [followup-interactions.json](followup-interactions.json), [capture](not-found.jpg) |
| Browser zoom attempt | Ctrl-plus did not change viewport/DPR in this browser surface. Restored Ctrl-0. Full 200%/400% test remains unrun | [followup-interactions.json](followup-interactions.json) |
| Resume inspection | Visually reviewed one-page A4 local PDF. PDF metadata reports 8 December 2026 creation/modification; metadata alone does not prove content currency. Renderer warned about Symbol/ArialUnicode fonts; readable employment text was inspected | `public/assets/sameer-resume.pdf`, no extra copy of contact details stored |
| GitHub review | Public PrepStack README readable; profile and VaultDrive web reads failed. README supports general planner/analyzer description; metrics not reproduced | [PrepStack](https://github.com/SahilSameer18/prepstack) |

Purposeful waits were used only to test the copy feedback timer. No timing pass for choreography, smoothness, CPU/GPU performance or field vitals is implied. The local denial proxy adds `Permissions-Policy: clipboard-write=()` on port 3104, without changing the app.

## Company information resolved from the resume

The owner explicitly instructed: **follow the resume for the company part**.

- Employer: **Wazirz SM Pvt. Ltd.**
- Title: **Full Stack Intern**.
- Dates printed: **October 2026–Present**.
- Public resume scope: four HR modules using Node.js/Express/MongoDB, leave-approval rules, and shared private-file handling across three modules. These are owner resume statements, not independently audited employer code.
- The master plan's **Mobiyantra** name conflicts with the chosen source. Use the resume employer/title/dates for later copy; any public URL/slug/logo also needs to align with the final design/content decision. No employer page or source data has been changed yet.
- Do not infer permission to expose private employer screens, records, source or internal links. No such content was accessed.
- The resume does not establish current job-search availability. Keep this as an owner fact to confirm when rewriting availability copy.

The PDF was rendered to the system temporary directory for visual review. No second resume image or extracted private contact data was added to the evidence folder.

## What is still needed to close Phase 1

1. **Continuous original opening references:** two short silent recordings, desktop and phone/phone-sized layout, beginning before reload and continuing until the layout settles. Include viewport/device/browser information. Review normal and slow playback before any intro edit. Current browser tools provided sampled JPEGs rather than continuous recording, so P1-03 stays blocked.
2. **Owner review of the baseline and urgent-patch scope:** choose whether to proceed with the proposed small-screen resume and clipboard fixes. They are concrete proposals in BASELINE, not deployed changes. Opening changes remain capture-gated.
3. **Initial motion/zoom checks still unrun:** reduced motion at load/runtime and effective zoom/reflow need a suitable browser/device test surface. Record the result/conditions; these are open baseline checks rather than claimed passes. No new browser/test packages were installed in this follow-up.

Physical multi-browser QA, full screen-reader/axe audit, measured performance, authenticated product workflows, benchmark reproduction, CI, private preview and rollback are later-phase gates in the master plan. They remain unverified; do not silently turn them into requirements for completing every Phase 1 task, or report them passed. Current known failures are valid baseline findings to fix in their assigned phases.

## Suggested single commit for the accumulated baseline work

From repository root (review staged content before committing):

```powershell
git add -- AGENTS.md improve/
git commit -m "chore(redesign): record baseline checks and track remaining phase-one gates"
```

These commands are supplied for the owner; they were not executed. The subject intentionally does not say Phase 1 is complete.
