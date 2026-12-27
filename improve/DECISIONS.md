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

- **Status:** Current scope.
- **Source:** User asked to plan Phase 1, then requested tracking files. Earlier, the user clarified that asking whether to start was only a question.
- **Decision:** This task creates the working records; it does not begin application implementation, install packages, or mark Phase 1 complete.
- **Why:** Keep actions aligned with the user's request and make the next work easy to follow.
- **Consequence:** STATUS names P1-01 as the next action when Phase 1 execution is requested. Documentation changes are left uncommitted for review.
