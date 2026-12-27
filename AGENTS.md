# Portfolio redesign working instructions

## Start and resume

1. Read [improve/README.md](improve/README.md), [STATUS.md](improve/STATUS.md), and the active tasks in [TASKS.md](improve/TASKS.md).
2. Check the actual Git branch and working tree. Redesign work belongs on `redesign`; preserve unrelated changes. Report a branch mismatch before changing application code.
3. Before implementation, read the full [master plan](improve/PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md). For later work, revisit the relevant phase, specifications, audit IDs, and tests. Consult [DECISIONS.md](improve/DECISIONS.md) for choices and their reasons.
4. Follow the user's current scope. A question or planning discussion is not permission to begin implementation. Complete authorized work without repeatedly asking about routine details.
5. Before every project task or next-step recommendation, check the relevant master-plan phase/specification and current task status. Use the plan and recorded owner decisions to resolve questions first; ask the user only for missing facts or choices. Call out conflicts explicitly rather than silently choosing a different direction.

## Project guardrails

- Preserve the existing portrait/name opening, its recognizable choreography, and finished composition. Capture desktop/mobile references before modifying it; obtain explicit approval for creative changes.
- Follow the six-chapter ivory/charcoal/copper direction in the master plan. Keep content usable without animation, JavaScript enhancements, or WebGL.
- Inspect existing code and reuse working patterns. Make focused changes; introduce components and dependencies only when justified. Explain a new dependency before adding it.
- Verify employment details, project claims, metrics, and public permissions before publishing them. Keep secrets and confidential data out of code, documentation, screenshots, and logs.
- Preserve native navigation, keyboard access, reduced-motion behavior, responsive layouts, and loading/error/fallback states where applicable.
- Ask before destructive actions. Do not commit, push, merge, or deploy without explicit user instructions.

## Progress and verification

- Explain work in easy wording: what we will do, what we found, and what comes next. Keep updates concise.
- Before working, mark the task `In progress`. Before handing off, update task results and STATUS with the next concrete action and any blocker.
- Record consequential choices and reasons in DECISIONS. Distinguish proposed choices from accepted ones; later user instructions take precedence over recorded decisions.
- Keep full requirements in the master plan; link to them rather than copying the specification into tracking files.
- Separate source risks, reproduced failures, historical reports, and untested behavior. Mark a task `Verified` only when its acceptance checks have run and evidence is linked.
- Run relevant checks from package.json, review the diff, and report what passed, failed, or was not run. Preserve raw logs/screenshots when they are needed to support a result.
- Update only records affected by the work. Documentation setup does not mean Phase 1 or any design feature is complete.
- At the end of each work session, update the affected documentation before the final reply: task results, current status/next step, and decisions when applicable. A chat-only answer with no project changes needs no artificial progress entry.
- After each completed phase or meaningful upgrade, provide one copyable command block: `git add -- <explicit relevant paths>` followed by `git commit -m "<one production-style Conventional Commit subject>"`. Use an accurate type/scope and describe completed work; never imply an unfinished phase is complete. Provide one message, not alternatives or two separate subjects. Suggesting commands does not authorize running them, do not include message like phase 1 , phase 2.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
