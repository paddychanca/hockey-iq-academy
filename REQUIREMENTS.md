# Requirements — v1.0
Baseline confirmed 2026-12-02. Target: U11–U13, both forward and defense, 10 initial scenarios. Public site; one shared family login with remembered session. Separate maintenance URL; no separate admin account or custom user management. Target zero recurring cost within provider limits.

## Functional requirements
| ID | Requirement / acceptance criterion |
|---|---|
| FR-01 | Home page lists all published scenarios with title, description, category, position (forward/defense/both), difficulty (beginner/intermediate/advanced), creation date and estimated duration. |
| FR-02 | Search title/description; filter by category, position, difficulty and completion; sort by creation date ascending/descending, type, difficulty and title. |
| FR-03 | Adding a valid scenario JSON file and deploying regenerates the catalogue without editing home page code. Existing progress remains associated by stable ID. |
| FR-04 | Animated top-down rink shows players, puck and relevant routes; play, pause, replay, slow motion and step-by-step controls. |
| FR-05 | Scenarios pause at decision points, support branching outcomes and recovery decisions; allow multiple defensible answers. |
| FR-06 | Learning mode provides immediate feedback; testing mode withholds correctness and explanations until submission. |
| FR-07 | Automatically complete a submitted scenario when all required questions are answered; manual completion override available, with date and audit history. Completion is not mastery. |
| FR-08 | Persist every submitted attempt, answers, score, dates, scenario version and mode; repeat attempts do not overwrite history. |
| FR-09 | Show completion checkbox/status, first/last completion dates, last practice, attempt count and latest/best scored attempt. |
| FR-10 | Player can choose any scenario or follow assignments; maintenance page can assign/unassign scenarios. |
| FR-11 | Include verified handbook chapter/page references where relevant; do not publish handbook text or scans. |
| FR-12 | Support original hypothetical and video-inspired scenarios; distinguish observed events from simulated alternatives. |
| FR-13 | Associate public online URLs with one or more scenarios, either from scenario detail or reference-first workflow. |
| FR-14 | Maintenance page adds, edits, removes references; optional title, notes and start/end timestamps; record creation/update dates. |
| FR-15 | Open original references before/after training; embed supported providers with external-link fallback. No personal video uploads in v1. |
| FR-16 | Separate /admin.html maintenance page: search scenarios, edit display metadata, manage references, assignments and completion overrides; review history. |
| FR-17 | Persistent cloud data available across authenticated desktop and iPad sessions. Public visitors may browse and practice without saving family data. |
| FR-18 | One shared family authentication session; no separate admin login. All persistent writes require authorized family identity. |
| FR-19 | Export private training records to timestamped JSON; validate import, merge or explicitly confirmed replace with pre-restore export. |
| FR-20 | GitHub ZIP/clone contains code, documentation, scenario JSON and curated public reference snapshot; no private records. Maintenance changes to live references are not automatically in GitHub until snapshot publication. |
| FR-21 | Initial release contains ten distinct scenarios covering scanning, battles, offense, defense, breakout, transition and recovery. |

## Nonfunctional requirements
- NFR-01: Responsive touch-friendly desktop/iPad layout; keyboard controls and readable labels, no color-only feedback.
- NFR-02: Public content is read-only to anonymous visitors. Private data protected by database row-level security (RLS); no privileged credentials in frontend or repository.
- NFR-03: Handle failed network requests, retry safely, never claim saved before confirmation; retain unsaved attempt in memory and offer retry.
- NFR-04: Stable IDs, schema versioning, validation and documented extension points.
- NFR-05: Target free-tier hosting/database; no AI API or paid video generation required. Monitor quotas; no paid upgrades without owner approval.
- NFR-06: No personal footage, names, identifying information or private training records in public repository. Public URLs only; avoid private notes in public reference fields.
- NFR-07: Age-appropriate, legal U11/U13 play; avoid teaching bodychecking or unsafe contact.
- NFR-08: Owner can operate without coding; external setup guided by developer.

## Out of scope
Private video uploads, physics engine, live AI opponents, separate role accounts, automatic desktop backup scripts, public leaderboard, paid services.

## Proposed implementation defaults (not additional user commitments)
Public anonymous practice is ephemeral; family records are shared, not per-person. Manual backup/export and public reference snapshot publication on request. Mastery label deferred until validated scoring rubric. Exact handbook references verified during authoring, not assumed.
