# Portfolio 3.0 workspace

Start here when returning to the redesign. This folder holds the plan and a small, maintained record of the work.

| File | Question it answers |
|---|---|
| [STATUS.md](STATUS.md) | Where are we, what is blocked, and what is the next action? |
| [TASKS.md](TASKS.md) | What needs doing, what is underway, and how will we know it is finished? |
| [PHASE_2.md](PHASE_2.md) | What is the content work status, output and review gate? |
| [Concept pictures](design/concepts/gallery.html) | Where are the three visual studies and 27 frames? |
| [PHASE_3.md](PHASE_3.md) | How will concepts, responsive layouts, motion storyboards and design approval be prepared? |
| [PHASE_4.md](PHASE_4.md) | What foundation work was completed and which local checks passed? |
| [PHASE_5.md](PHASE_5.md) | What is the motion implementation order, package policy and verification gate? |
| [Homepage copy](content/copy.md) | What text is proposed for the six chapters? |
| [Content map](content/content-map.md) | What facts, audiences, anchors and routes support the draft? |
| [Evidence ledger](content/evidence.md) | Which project claims are supported, limited or excluded? |
| [Case outlines](content/case-study-outlines.md) | What will the three project pages explain? |
| [Asset brief](content/assets.md) | What real screenshots/diagrams are needed and what decisions remain? |
| [AUDIT.md](AUDIT.md) | What is the current state of each original audit item? |
| [Baseline report](evidence/phase-1/BASELINE.md) | What ran, what did we find, and what remains untested? |
| [DECISIONS.md](DECISIONS.md) | What did we choose, why, and was it accepted or only proposed? |
| [Master plan](PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md) | What are the full design, engineering, evidence, and release requirements? |
| [Root AGENTS.md](../AGENTS.md) | How should an agent work in this repository? |

## Signature Edition outputs

[Current handoff](design/handoff.md), [system](design/system.md), [35 motion cards](design/motion-storyboard.md), [quality/results](design/quality-review.md), [manifest](design/deliverables-manifest.json). Owner accepted the current design (D029). Phase 4 local functional checks pass; [results and responsive exports](evidence/phase-4/RESULTS.md). Earlier reference/film and later motion/device/evidence/release gates remain open.

## How we maintain this

1. Read STATUS and the active tasks before resuming work.
2. Read the relevant master-plan phase and the decisions that affect the task.
3. Update the task when work starts, then attach the result and evidence when checked.
4. Record a decision when it changes design, behavior, scope, dependencies, content policy, or release strategy. Routine edits do not need separate decisions.
5. Update STATUS before handing off so the next session can continue without relying on chat history.

Finish each work session by updating the affected records before replying. After a completed phase or meaningful upgrade, include one copyable block containing scoped `git add` and `git commit -m` commands with one production-style message. The message describes the completed change; committing still requires explicit instruction. See root AGENTS.md for the working rule.

The master plan owns the specification; TASKS owns task state; STATUS owns the current handoff; DECISIONS owns rationale. Keep these responsibilities separate. Current user instructions override older records; update affected records when direction changes.

## Evidence as work happens

Create `improve/evidence/phase-1/` when baseline checks begin. Store useful logs, screenshots, and recordings with descriptive filenames. Record the source commit, viewport, browser/device, conditions, command or procedure, and outcome beside the evidence. Keep private information out of captures. Large recordings may be stored outside Git with a documented accessible location.

Historical results from chat are context, not saved baseline evidence. Mark unavailable tests honestly. A browser screenshot does not prove physical-device behavior, and source inspection does not prove a runtime failure.

Future phases can get separate task files when their details are ready. Link them from TASKS rather than creating empty documents now.

Current runtime milestone: [Phase 5 core results](evidence/phase-5/RESULTS.md), [M01–M35 outcomes](evidence/phase-5/motion-outcomes.md), [hero comparison player](evidence/phase-5/review.html). Core owner review pending; pin/3D evidence-deferred.
