# Redesign task list

## Status rules

- **Not started:** Work has not begun.
- **In progress:** Actively being worked on; record the owner.
- **Blocked:** Record the missing requirement and what will unblock it.
- **Ready for review:** A concrete result exists and is awaiting review.
- **Verified:** Acceptance checks ran, results are recorded, and evidence is linked.
- **Deferred:** Record the reason and applicable decision. A launch-blocking requirement cannot be silently deferred.

For each started task record owner, changed files, checks/results, evidence links, and any approval needed. Use master-plan IDs (A, E, M, T, D, S) when they apply. Links to issues/PRs are optional until the user authorizes those external actions.

## Roadmap

| Phase | Outcome | Status |
|---|---|---|
| 1 | Baseline, verified findings, references, urgent-fix proposal | Not started |
| 2 | Content, evidence preparation, information architecture | Not started |
| 3 | Visual concepts, layouts, motion storyboards | Not started |
| 4 | Stable responsive implementation | Not started |
| 5 | Protected intro, cinematic motion, bounded flagship scene | Not started |
| 6 | Case studies and professional proof | Not started |
| 7 | Performance, accessibility, SEO, complete QA | Not started |
| 8 | Reviewed preview, approved release, maintenance | Not started |

Full requirements and acceptance gates: [master plan](PORTFOLIO_3_0_ENGINEERING_ATELIER_MASTER_PLAN.md). Later phase tasks will be expanded when their inputs are ready.

## Phase 1 execution

Owner for unstarted tasks: unassigned. Read Phase 1 and Appendix A/C before execution. The IDs below organize work; they do not replace the original audit register.

| Task | Work in plain language | Done when | Status | Result / evidence |
|---|---|---|---|---|
| P1-01 | Save our exact starting point | Current branch/SHA, installed versions, environment, routes, assets, configuration, and deployment identity or its unavailable status are recorded | Not started | Earlier source SHA is context in STATUS |
| P1-02 | Open a reliable browser preview | Correct local or deployed version is identified; available capture tools and device limits are recorded | Not started | Prior preview timed out; retry needed |
| P1-03 | Save the opening we want to protect | Desktop and mobile-layout recordings, normal/slow review, key frames, timings, and source references exist; emulation is labeled (A04) | Not started | Required before intro edits |
| P1-04 | Save the current page layouts | Every chapter and navigation state has settled screenshots at representative phone/tablet/desktop and short-height sizes; actual conditions recorded | Not started | Full matrix remains a later QA gate |
| P1-05 | Record code-quality checks | Actual package scripts run; lint/type/build outputs, environment, failures, and workarounds are saved (A56) | Not started | Earlier passes were not saved as baseline logs |
| P1-06 | Check the main visitor actions | Anchors, Back/Forward, project/resume/contact links, copy success/failure, and current content checks have results; unrun paths are labeled (A22, A29, A66; E10-E11; T02-T07) | Not started | Endpoint reachability and full workflow tests are distinguished |
| P1-07 | Check reading, keyboard, and small-screen access | Initial keyboard/focus, reduced-motion, no-JS, zoom, overflow, touch-target, and resource-failure checks are recorded with limits (A01, A06, A26-A38, A58, A67, A74) | Not started | No claim of full accessibility conformance |
| P1-08 | Turn the plan's audit into a usable worklist | A01-A76 each has current evidence classification, priority, owner/status, planned phase, acceptance reference, and evidence/PR fields; D01-D06 and S01-S08 are tracked separately | Not started | Preserve stable IDs; old observations need rechecking |
| P1-09 | Choose useful design principles from references | Focused benchmark matrix and original moodboard explain what applies; copied assets/layouts are excluded | Not started | Review relevant master-plan references |
| P1-10 | Prepare the urgent-fix proposal and phase review | Confirmed visitor blockers have concrete proposed scope and checks; missing owner facts listed; baseline, capture, tracker, and reference outputs reviewed | Not started | A separate approved patch may follow; publication requires explicit instruction |

P1-01 and P1-05 can proceed independently of browser access. P1-03/P1-04/P1-06/P1-07 depend on the relevant browser/device capability. Source review for P1-08 can proceed while captures are pending, keeping risks distinct from reproduced failures. P1-10 follows the baseline findings and reference work.

## Phase 1 exit checklist

- [ ] Baseline commit and environment recorded.
- [ ] Original desktop and mobile-layout hero reference captured and reviewable.
- [ ] Page screenshots and core interaction results saved with test conditions.
- [ ] Prior findings classified accurately; working behavior retained as regression checks.
- [ ] Audit register mapped to phases with statuses and evidence locations.
- [ ] Benchmark principles and original moodboard prepared.
- [ ] Urgent patch scope and facts needing owner confirmation clearly recorded.
- [ ] Remaining gaps explicitly documented; no missing required capture or test reported as passed.
- [ ] User receives an easy-worded phase review and the next concrete step.

## Task result format

Use this under a task when work begins; create a separate evidence report only when useful.

```text
Task ID:
Owner:
Status:
Source commit / environment:
Files changed:
Checks run and results:
Evidence links:
Blockers / approval needed:
Next action:
```
