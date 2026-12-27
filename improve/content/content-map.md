# Content map and facts sheet

**Status:** Working content map ready for design; owner authorized proceeding with the proposed copy/map package. No website content or routes have been changed.
**Scope:** P2-01/P2-02 in [the execution plan](../PHASE_2.md). Working branch: `redesign`; source checkout at start: `3a173d7dac28591c3d9fc7d3b37561643de6b546`.

## Source key

| Key | Source | What it establishes |
|---|---|---|
| O1 | Owner answers recorded in [D010/D013](../DECISIONS.md) and subsequent instruction to start Phase 2 | Use resume for company; open to backend and full-stack opportunities; content preparation authorized |
| R1 | [Existing resume](../../public/assets/sameer-resume.pdf), visually reviewed during baseline | Owner-selected employment facts, education, and publicly listed contribution scope; not an independent employer audit |
| P1 | [Portfolio data](../../src/data/portfolioData.ts) and [site configuration](../../src/config/site.ts) | Existing identity, contact links, personal wording, and project claims; claims still need appropriate evidence |
| M1 | [Master plan](../PORTFOLIO_3_0_ENGINEERING_ATELIER_SIGNATURE_EDITION_MASTER_PLAN_V5.md), Phase 2 and chapter briefs | Content structure and editorial requirements; not a source of new biography or shipped features |
| B1 | [Baseline](../evidence/phase-1/BASELINE.md), [follow-up](../evidence/phase-1/FOLLOWUP.md) | Earlier test conditions, known risks and resume review; does not establish current product functionality |

Detailed technical sources and publication eligibility belong in [evidence.md](evidence.md). Owner confirmation, source review and reproduced behavior are distinct kinds of support.

## Facts and editorial decisions

| Item | Value / proposed treatment | Support and limits |
|---|---|---|
| Full name | Sahil Sameer Siddique | R1/P1; use consistently in metadata and accessible name |
| Display identity | Existing SAHIL / SAMEER portrait/name composition | P1/M1; keep current visual identity and opening |
| Target roles | Backend and full-stack | O1, explicitly confirmed |
| Availability | Open to backend and full-stack opportunities | O1, explicitly confirmed; do not imply immediate start |
| Public positioning | Software engineer · Backend-focused | Corrective brief: primarily backend engineering, with full-stack application capability; target roles remain both |
| Location | Delhi, India | R1/P1; no inference about relocation, work authorization or remote preference |
| Employer | Wazirz SM Pvt. Ltd. | O1 selects R1; replaces master-plan Mobiyantra assumption |
| Employment title | Full Stack Intern | R1/O1; keep distinct from target-role headline; no seniority inflation |
| Employment dates | October 2026-Present | R1/O1; refresh current status/end date before publication; do not infer duration |
| Experience scope | HR web modules; leave rules; shared private file handling | R1; use resume-level descriptions only; private screens/data/source are excluded |
| Degree | B.Tech in Computer Science & Engineering, 2021-2025 | R1/P1 |
| Institution | International Institute of Technology and Management, Sonipat | R1/P1; retain full readable name |
| Class XII | Listed in resume, 2018-2020 | R1/P1; proposed homepage focuses on degree, leaving school detail in resume per M1; owner review pending |
| Email | sahilsameer.dev18@gmail.com | R1/P1; native mailto and visible address; no phone copied into page draft |
| Resume URL | /assets/sameer-resume.pdf | P1; preserve existing URL; indexing/public-contact policy remains an owner decision |
| Main social links | GitHub and LinkedIn | R1/P1/M1; addresses below; existing links are not fresh ownership verification |
| Instagram | Existing secondary link | P1; not in primary draft CTA set; inclusion remains a review choice |
| Main strengths | Proposed evidence groups, not an owner-ranked list | Map capabilities to supported projects; owner has not supplied a ranked personal preference |
| Writing style | Plain, specific, professional English; first person for personal work | M1; avoid generic scale/vision claims and unverified outcomes |
| Joining/work arrangement | Not stated | Omit notice period, salary, immediate availability, remote/hybrid/onsite and relocation claims |
| Interests/personal story | Only existing approved-source wording | P1; no new hobbies, origin story, learning claims or motivations invented |

Social destinations from current configuration:

- GitHub: https://github.com/SahilSameer18
- LinkedIn: https://www.linkedin.com/in/sahil-sameer-siddique/
- Secondary existing Instagram: https://www.instagram.com/sahilsameer18/

## Proposed reading journey

These are design/content goals, not measured hiring or conversion outcomes.

| Audience | Main question | Where the answer lives | Next action / check |
|---|---|---|---|
| Recruiter | Who is this, which roles fit, and what experience exists? | Hero role/availability; Experience title/dates; concise work summaries | Resume from hero/menu, email from Contact; verify findability later |
| Senior engineer | What did Sahil actually build and why? | Work responsibility; case decisions/failure paths; capability proof links | Open case and cited evidence; at least two decisions identifiable without visual effects |
| Designer / creative | Is this a coherent original presentation? | Protected portrait/name identity, editorial work framing, calm reading sections | Explore six chapters; visual/motion quality assessed in later design/QA |
| General visitor | What does a product do, and why would I use it? | One plain-language benefit and workflow per project | Open a demo or contact; technical detail stays optional |

## Six chapters, seven anchors

| Order / theme | Label and ID | Required content | Main action | Detail kept off homepage |
|---|---|---|---|---|
| 1 / light | Home · #home | Name, concise role, one-sentence proposition, confirmed availability | View selected work; Resume | Long bio, architecture detail, repeated stack lists |
| 2 / dark | Work · #work | PrepStack flagship, InForge, VaultDrive; benefit, responsibility, supported proof | Case study; Live demo; Source when public | Long feature inventories, full benchmark methodology |
| 3 / light | Experience · #experience | One real employer, exact intern title/dates, resume-supported contributions | Read inline contribution detail | Employer confidential material or invented impact |
| 4 / dark | Expertise · #skills | Evidence-linked capability groups and one useful workflow diagram if supported | Follow relevant project/case | Percent skills, unsupported technology breadth, decorative architecture |
| 5 / light | About · #about; Education · #education | Short personal narrative, second portrait, compact degree/institution/dates | Resume | Duplicate hero intro, long school narrative |
| 6 / dark | Contact · #contact | Clear invitation, visible email, copy action, socials, confirmed availability | Email; Copy email; Resume | Mandatory contact form, animated status or fake urgency |

#about and #education remain semantic deep-link targets on one continuous light canvas. #main remains the skip-link target. Existing six section IDs stay valid; #experience is added during implementation. Reading/actions remain available without motion or WebGL.

## Route and link plan

| Route / destination | State today | Content requirement |
|---|---|---|
| / | Existing | Six target chapters; current site remains unchanged during this phase |
| /work/prepstack | Planned, not implemented | Flagship case outline; proof-qualified workflow and architecture |
| /work/inforge | Planned, not implemented | Gmail workflow, personal scope, rules/approval/recovery evidence |
| /work/vaultdrive | Planned, not implemented | Upload/file organization/sharing and recovery evidence |
| /assets/sameer-resume.pdf | Existing | Preserve URL; review indexing before release |
| /experience/mobiyantra | Not a chosen route | Do not create from the superseded employer assumption |
| Employer detail page, /engineering, archive | Outside default scope | Add only through a later content decision with real material |

Preserve existing anchors and normal browser Back/Forward behavior. Published sitemap/metadata updates happen when routes are actually implemented; this map does not advertise nonexistent pages to search engines.

Project destinations from existing data, with current checks documented separately in the evidence ledger:

| Product | Demo | Source |
|---|---|---|
| PrepStack | https://prepstack-ss.vercel.app/ | https://github.com/SahilSameer18/prepstack |
| InForge | https://inforge-s.vercel.app/ | Public repository found through owner profile: https://github.com/SahilSameer18/InForge; detailed behavior still pending source review |
| VaultDrive | https://vaultdrive-s.vercel.app/ | https://github.com/SahilSameer18/vaultDrive |

## Navigation and actions

- Desktop labels: Home through monogram, Work, Experience, Expertise, About, Contact. Keep Education reachable through About content/menu; preserve #education even if no separate desktop slot. Exact fit and short-height alternative require design/QA.
- Phone: Home, Work, Experience, More, Contact (five actions maximum). More exposes Expertise, About, Education, Resume, GitHub/LinkedIn and any approved secondary social.
- Hero: View selected work → #work; Resume → existing PDF. Both visible on all layouts in the later implementation.
- Project actions: Read case study (planned local route); Live demo (external); Source (public repository only). The public InForge destination is now found; its old code-on-request note needs review during implementation, not an automatic live-site change here.
- Contact: Email / Copy email, GitHub, LinkedIn, Resume, Back to top. Copy remains an enhancement to the readable mailto.
- Disclosure labels describe actual content, such as Leave rules or File handling; no hover-only explanation.

This is a navigation content proposal for owner review, not a new control implementation. Focus/menu state, touch targets, theme contrast, safe areas and motion are specified in the master plan and verified later.

## Review notes and remaining decisions

1. Facts from the selected resume and confirmed opportunity availability are ready to use in the working content. The owner authorized proceeding with the assembled copy/map; no independent fact audit or publication approval is implied.
2. Resume indexing and contact-data choices remain open; no public PDF/privacy change is made here.
3. Public-safe experience detail stays within resume scope. Additional modules, concurrency claims and employer-wide outcomes from the old plan stay excluded without supporting material.
4. The master plan suggests deeper capabilities and diagrams; every public technical statement must follow the ledger's publication decision. No new personal skill ranking is inferred.
5. Full copy, case outlines and captures are tracked in their own documents. This file owns facts, audience journeys and structure only.
