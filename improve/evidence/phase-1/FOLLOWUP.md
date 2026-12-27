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

## Corrective reconciliation — 27 December 2026

Revision: `22b42d8712c8b600fbbbf6fc827a44f25b4a3219`, unchanged production application. The new attachment is byte-identical to the original corrective brief. All 20 required Markdown files, source/motion modules, package/lock versions, 27 exploratory concept frames and existing media were reviewed. Current task/decision records supersede stale handoffs without rewriting V4.

| Check | Method and actual result | Limitation / evidence |
|---|---|---|
| Reduced motion at load | Native Edge DevTools Rendering control visibly set to `prefers-reduced-motion: reduce`; reloaded at 320×568; no SKIP button observed and settled portrait/name composition appeared | [Native-window capture](corrective/reduced-320.png). Browser preference emulation, not an OS setting or physical phone. Continuous start-frame/timing verification and runtime transition test remain incomplete |
| Runtime motion change | Rendering control changed from no emulation to reduce in the previous interrupted session | Controller's once-read motion flags confirmed in source. Complete lifecycle behavior was not instrumented/reproduced; no pass claimed |
| Actual JavaScript-disabled browser | DevTools **Disable JavaScript**, fresh baseline navigation at 1440×900; name/role, Work/résumé links and project headings remained in accessibility tree; settled composition visible | [Viewport export](corrective/no-js-desktop.png). Copy button has no behavior without scripts. This extends the earlier CSP fixture; complete keyboard traversal in this mode was not run. JavaScript re-enabled afterward |
| Effective 200% browser zoom | Closed DevTools, reset local page zoom, used five zoom increments; Edge menu explicitly displayed **200%**. Reloaded, then navigated Work and Contact | [Settled home](corrective/zoom-200-home-settled.png), [Work](corrective/zoom-200-work.png), [Contact](corrective/zoom-200-contact.png). Native window 1536×816 image pixels; exact CSS viewport/DPR not independently measured. Restored 100% afterward |
| Zoom finding | Work heading was visually absent in repeated settled observations after its anchor, while other Work text remained. Contact navigation worked; its fixed dock covered part of the current reading area | Observed condition, not a proven cause or complete zoom/reflow failure diagnosis. Extend A06/A34/A58 investigation. Do not treat screenshots as an overflow/contrast pass |
| 320px reflow | Edge responsive fields explicitly 320×568; protected composition visible in reduced-motion load | Existing small-screen hero résumé remains absent; fixed portrait and dock risks remain. Full page reflow/targets/landscape remain open |
| Current product inspection | PrepStack landing and public planner, InForge landing, VaultDrive landing/sample area opened in native Edge | All three showed failing backend/session requests with 503/CORS errors in this session. PrepStack displayed “Can't reach the server” in its preview. Dated observation, not an uptime diagnosis or proof of the underlying deployment cause. See E11 and asset register |

Native UI was used because the browser connector reported unavailable. Browser version was not captured; record Edge/Windows, not a guessed version. Exact screenshot pixel dimensions are encoded in files. Native window captures include browser chrome; product exports contain page content only. A failed UI click during disclosure review scrolled the page but did not verify open/close behavior; no interaction pass recorded.

**Continuous recording blocker (P1-03):** still no continuous desktop or mobile-layout opening recording, complete normal/slow replay or owner timing comparison. Available CUA browser API was unavailable and native capture delivered still images. No working continuous capture pipeline was established; installed VLC was listed but not configured/tested. This does not assert screen recording is impossible on the laptop. Sparse existing JPEGs and the new stills do not satisfy this gate. No opening/motion changes applied.

**Existing defect status:** hidden focus links (A06), mobile/tablet hero résumé (A29), inclusive 900px overlap (A26), repeated copy timer (A55) and early Escape behavior (A02) remain open with earlier evidence. Clipboard-content verification remains inconclusive. Prior keyboard loop/skip-link and resource-failure results are retained; they were not rerun in full. Touch targets, full reduced-motion runtime switch, 320px full-page/landscape and physical devices remain incomplete.

**Isolated patch proposal; not applied:** `src/components/CopyEmailButton.tsx` would own one feedback timer, reset it after repeated results, clear on unmount and preserve failure/mailto feedback. `src/components/Hero.tsx` would add small-screen résumé access without altering portrait/name choreography. Checks: success/denial/repeat/unmount; 320/390/600/768/899/900/901 and short layouts; keyboard focus, label, PDF destination and comparison captures. Hero/common lifecycle changes require owner review of this exact proposal and original reference capture first. Hidden-focus/lifecycle work would separately touch `src/hooks/motion/reveals.ts`, `src/hooks/usePortfolioMotion.ts`, and, only if required after diagnosis, intro/layout/CSS; scope must be reviewed before applying it. No redesign work is folded into that patch. No application defect is reported fixed.

Phase 1 remains **In progress**. Continuous recording and incomplete tests are explicit blockers; no physical-device, full accessibility, performance, CI or release pass is implied.

### Historical commit suggestion

From repository root (review staged content before committing):

```powershell
git add -- AGENTS.md improve/
git commit -m "chore(redesign): record baseline checks and track remaining phase-one gates"
```

These commands are supplied for the owner; they were not executed. The subject intentionally does not say Phase 1 is complete.
