# Project case-study outlines

**Status:** P2-05 preparation complete as part of the working content package. These are content outlines for planned routes, not shipped pages or newly verified project features. The [evidence ledger](evidence.md) controls claim eligibility; the [asset brief](assets.md) controls captures. No source access, benchmark, architectural guarantee or personal ownership is inferred merely from a project appearing in the resume.

## Shared editorial contract

Each page starts with user benefit and clear actions, then supports deeper technical reading. Use one H1, short sections, useful captions and diagrams with equivalent text. Keep dates/status qualified to actual checked revision. Separate personal contribution, team/existing work, shipped functionality and local experiments. Confirm exact ownership in owner review; avoid unverified “sole engineer” or team-wide impact claims.

Each technical decision follows: real problem → choice implemented → reason supported by source/owner → trade-off → limitation → evidence. Do not invent historical alternatives just to make the narrative impressive. Missing reasoning becomes a review question, not prose presented as fact.

## PrepStack

**Planned route:** /work/prepstack. **Homepage role:** flagship. **Draft title:** A study plan that fits the time you have.

### 1. Product and responsibility

- Plain-language problem: interview material is scattered and a rigid schedule is difficult to maintain after missed days. Describe a user need, not an invented survey result.
- Draft summary: an interview-preparation platform that brings study planning and learning material together.
- Audience: software-interview learners, as described by the product; no invented customer/user counts.
- Role/scope: list owner-reviewed personal contributions; avoid assigning every repository contribution to one person without confirmation.
- Metadata: actual stack from reviewed source, source revision/date, deployment status and limits. Public docs may include local work that is not deployed; distinguish them explicitly.
- Actions: [Live demo](https://prepstack-ss.vercel.app/), [Source](https://github.com/SahilSameer18/prepstack), back to selected work. No promise that account-only flows were tested here.

### 2. Three-step user journey

1. Set a goal and available study time; show a real preview if shipped at the captured revision.
2. Follow the resulting daily/weekly plan and learning material.
3. Adjust the plan or explore a role-analysis report only where the exact workflow is supported by E02/E03.

Capture PS-01/PS-02 first; PS-03/PS-04 require verified states and authorized access. The later five-shot scene must use these same real states rather than new invented UI.

### 3. System context

Outline browser → API → data store and actual external AI boundary. Include only components verified at the cited revision. Explain where ordinary scheduling/scoring code runs and what the AI contributes. A text version should describe the same flow without reading the diagram.

### 4. Engineering decisions to substantiate

| Candidate decision | What to establish | Evidence / publication condition |
|---|---|---|
| Deterministic planning | Where goal/hours become tasks, what is deterministic, and actual limits | E02; source path/commit and selected scenario before detailed correctness claims |
| Previewing plan changes | How preview, user confirmation and completed history interact; stale-preview behavior only if verified | E02; before/after test or reviewed source |
| AI-assisted role analysis | Extraction/reasoning versus code-derived result, evidence/validation boundaries | E03; actual scoring/quote checks and known limitations, not hiring probability |

This is a candidate structure. If a mechanism is absent from the current verified revision, change the outline instead of retrofitting a claim.

### 5. Reliability, failure and privacy

Investigate actual validation, unauthorized access handling, plan-change conflict behavior and unavailable AI response. Describe only supported behavior. Distinguish application checks from a guarantee of accurate AI output; do not claim that a model never hallucinates. Use a fictional resume/job description for examples and disclose if a screen is a local build.

### 6. Results and limits

- E01 benchmark numbers are **excluded from publishable draft** until method, commit/environment and preserved outputs are reviewed/reproduced as required.
- If supported later, show workload/concurrency, duration, latency distribution, error rate and test conditions. Do not turn local results into production capacity or uptime claims.
- Explicit limits: source/documentation review is not a current deployment test; case study must identify incomplete/local-only features; role matching is not a hiring forecast.
- Reflection questions: what problem remains, what was learned, and which improvement is actually planned. Obtain the owner's answer rather than inventing motivation or lessons.
- Next links: InForge case and Back to selected work (#work).

## InForge

**Planned route:** /work/inforge. **Homepage role:** supporting product. **Draft title:** Gmail triage with a human review step.

### 1. Product and responsibility

- Product-level description is based on the resume/current portfolio. The matching public repository was found through the owner's GitHub profile; repository/tree inspection does not verify its rule/undo behavior. A later implementation-content fetch was declined and was not retried.
- User problem: automated inbox changes need clear control and a way to understand what happened. Avoid a claim that a product is universally “safe.”
- Planned summary: an AI-assisted Gmail workflow; exact rule/approval wording stays behind the E04 evidence gate.
- Responsibility: public-safe personal scope from the owner; no private inboxes, account credentials, third-party messages or internal source.
- Actions: [Live demo](https://inforge-s.vercel.app/) and proposed [Source](https://github.com/SahilSameer18/InForge) link. The source destination was discovered through the public profile rather than guessed; content-package approval still remains.

### 2. User journey and media

1. Show a fictional inbox/example and the actual proposed action.
2. Explain the real rule decision and user approval interaction if verified.
3. Show the audit/recovery view and precisely supported undo action if verified.

Use IF-01 as the basic product context; IF-02/IF-03 depend on source and safe authorized captures. Keep landing-page reachability separate from successful Gmail OAuth or message actions.

### 3. Architecture to verify

Candidate flow from existing claims: Gmail notification/sync → rule/AI proposal → approval/allow/block → queued work → audit/recovery. This is a research checklist, not a validated architecture. Verify ordering, ownership and failure paths; use the actual components found in source.

### 4. Engineering decisions to substantiate

| Candidate decision | What to establish | Evidence / publication condition |
|---|---|---|
| Policy outside model output | Which layer decides whether actions are permitted, and exact approval boundaries | E04; source/demonstration review |
| Background processing | Which work is queued, retry/backoff behavior and duplicate handling | E04; exact failure test; no unsupported exactly-once guarantee |
| Audit and recovery | What prior state is stored and which actions can be undone | E05; supported cases and irreversible limitations stated |

### 5. Failure paths, results and limits

- Investigate actual OAuth/scope failure, provider/network failure, invalid model output, retry exhaustion and unsupported undo; publish only established cases.
- Do not describe a confidence threshold as accuracy or proof of safety. Do not publish the resume's threshold/sync-time claims or the old portfolio's latency/test counts without the required context.
- E05 numerical claims (about 2.3 seconds; 41 suites) remain excluded from publishable draft until verified.
- Cold-start note is a historical portfolio statement, not a newly observed service guarantee. Recheck before final wording; neutral “demo may need time to start” only if current evidence supports it.
- Reflection and personal ownership need the owner's review. Public API access is not a permission grant to use a real inbox for testing.
- Next links: VaultDrive case and Back to selected work.

## VaultDrive

**Planned route:** /work/vaultdrive. **Homepage role:** supporting product. **Draft title:** File storage with organization and recovery.

### 1. Product and responsibility

- User problem: upload and organize files, share access appropriately and recover supported deleted content.
- Draft summary: a file-storage application with folders and sharing; technical guarantees depend on E06-E08.
- Responsibility: identify owner-reviewed personal implementation scope and actual project revision.
- Actions: [Live demo](https://vaultdrive-s.vercel.app/), [Source](https://github.com/SahilSameer18/vaultDrive), back to selected work.

### 2. User journey and media

1. Upload fictional files through the real supported flow.
2. Organize them in folders and inspect actual sharing controls.
3. Trash and restore disposable content to demonstrate verified recovery rules.

VD-01 provides product context. VD-02/VD-03/VD-04 require reviewed behavior and authorized disposable data. Never publish active private/signed sharing links.

### 3. Architecture to verify

Check the implemented client/server/storage-provider interaction, quota accounting, provider verification and metadata update. Explain trust boundaries with an ordered text flow. Do not assume all upload confirmation, retry and rollback guarantees simply from a direct-upload claim.

### 4. Engineering decisions to substantiate

| Candidate decision | What to establish | Evidence / publication condition |
|---|---|---|
| Keeping file bytes off the app server | Actual signed/direct upload path, server responsibilities and provider constraints | E06; source and request-flow review |
| Confirmation and quota consistency | Reservation, provider verification, duplicate confirmation, abandoned/error cases | E06; exact code/tests before retry-safe or idempotent wording |
| Folder/trash recovery | Parent/child behavior, separately trashed items and restore conflicts | E07; scenario tests, stated limits |

### 5. Failure paths, results and limits

- Investigate over-quota input, invalid provider metadata, failed/duplicate confirmation, separately deleted content and failed permanent delete. Do not invent recovery behavior where source is absent.
- E08 numbers (100 MB limit and 70 tests) remain excluded until current config and test output are checked. A file-size cap is not upload speed or total storage quota.
- The resume's batching/chunking details likewise require code context; do not blend historical revisions into one architecture.
- Explain known authentication/authorization boundaries at a high level, using public source only. No access-control bypass testing is needed for this content outline.
- Reflection and exact personal scope await owner review; no fabricated user count, customer testimonial or production usage.
- Next links: PrepStack case and Back to selected work.

## Handoff review

- Each case has a user problem, actual contribution scope, readable workflow, technical questions/decisions, evidence gate, limitations and next links.
- Optional architecture interaction is selected only after the static description is correct. A diagram is not evidence by itself.
- Names, links and captions must align with [content-map.md](content-map.md) and [copy.md](copy.md). Published routes/metadata are created later.
- Pending sections are visible editorial work, not copy approved for public release. Full numerical verification and case implementation stay in the master plan's later work; unsupported public wording is excluded now.
