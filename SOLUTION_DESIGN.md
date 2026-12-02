# Solution design — v1.0
2026-12-02 | Proposed implementation of confirmed requirements

## Architecture
GitHub main -> validation/catalogue build -> GitHub Pages static site.
Browser -> fetch catalogue and scenario JSON; SVG animation engine runs locally.
Browser -> Supabase Auth + PostgreSQL API using public publishable key and RLS.
No server or AI runtime required. Use relative paths for project-site hosting.

## Repository layout
```
index.html
admin.html
scenario.html
css/app.css
js/{catalogue,engine,quiz,storage,auth,admin}.js
scenarios/*.json
schemas/scenario.schema.json
data/catalogue.json (generated)
data/public-references.json (curated backup snapshot)
scripts/build-catalogue.mjs
supabase/migrations/*.sql
.github/workflows/pages.yml
tests/
```
Build validates unique IDs, references, finite coordinates, valid branches and reachable endings; sorts catalogue deterministically; publishes static assets only. Build fails on invalid scenario. No home-page edits for new scenarios.

## Scenario contract
JSON fields: schemaVersion, id (immutable), version, title, description, category, positions[], difficulty, ageRange, createdAt, updatedAt, durationMinutes, sourceType, sources[] (public URL, timestamps, attribution), handbookRefs[] (edition/chapter/page verified), rink (zone, dimensions, orientation), actors[] (id/team/role), segments[], decisions[], entrySegmentId.
Segments contain durationMs, actor and puck keyframes with normalized coordinates and optional annotations; interpolate deterministically. Decision nodes contain prompt, choices with stable IDs, score weights, rationale, nextSegmentId and optional recovery prompt. Terminal nodes end attempt. Validate no unintended cycles, missing actors or dangling nodes. Version changes preserve ID; store version with attempt. No claim of physical realism.

## UI and engine
Home: catalogue, search/sort/filter, assigned and all scenarios, completion summary. Scenario: controls, current decision, reference panel, learning/testing selector. Admin: separate URL, shared authenticated session, metadata overrides, references, assignments, history, backup.
Engine state: idle -> playing/paused -> decision -> branch -> completed. Replay resets simulation state without deleting saved attempts. Step advances to next keyframe/event; slow motion 0.5x proposed. Testing hides feedback until finish (branch animation may still imply consequences); scores are educational not secure exams. Normalize earned points by possible points on actual path; store rubric/version; manual completion is not a scored attempt.

## Data model
Scenario JSON is canonical for authored content. PostgreSQL tables (UUID keys unless specified):
- family_members(user_id PK referencing auth.users): provisioned allowlist, no client writes.
- scenario_overrides(scenario_id text PK, display_title, description, category, difficulty, archived, updated_at): optional public display metadata; no changes to engine definition.
- references(id, url, title, public_note, start_seconds, end_seconds, created_at, updated_at, deleted_at).
- scenario_references(scenario_id text, reference_id FK, composite PK): many-to-many.
- assignments(id, scenario_id text, assigned_at, active, updated_at).
- attempts(id, scenario_id text, scenario_version, mode, started_at, completed_at, earned_points, possible_points, score_percent, answers jsonb): append-only normal workflow; idempotent client UUID.
- completion_overrides(id, scenario_id text, completed boolean, changed_at): append-only; latest event versus latest completed attempt determines displayed status.
All private tables scoped to the single authorized family identity (owner_id or family_id with membership check). Scenario IDs reference external JSON catalogue; validate in app and reconcile orphans without deleting history. Use UTC timestamps, display local dates. Completion derived from attempts and overrides; manual false resets displayed status, not history. Archive rather than delete scenarios with history.

## Security
Public read for published scenarios and non-deleted public reference links/metadata only; no anonymous writes. Private assignments, attempts and overrides accessible only to allowlisted family user. Enable RLS on all exposed tables; explicit policies for each operation, default deny. Disable open signup after provisioning or enforce allowlist even if signup enabled. Shared login means both family devices can access maintenance functions; URL is not a security boundary. Use email-based sign-in with persistent session, sign-out and reauthentication as required. Never embed service-role key, passwords or GitHub tokens. Public publishable key is not authorization. Validate http(s) URLs, render text safely, restrict embeds to supported providers, use external links with noopener. No child identity or private footage. Test anonymous and non-allowlisted users directly against API.

## Persistence and recovery
Authenticated writes confirm server success; attempt IDs prevent duplicate retries. Fetch latest state on page load and after changes; show errors and retry. Local storage may cache non-sensitive UI preferences, not authoritative records. JSON export contains schema version, export timestamp, public reference data and private family records; excludes secrets. Import validates schema, IDs, ownership and conflicts; preview counts; merge inserts missing IDs; replace requires confirmation and pre-restore export, transactional server-side operation with family authorization. Preserve history by default. GitHub download contains public files only; public reference snapshot refreshed by developer on request, not by browser writing to GitHub. Never commit private exports. No automatic offline sync promised.

## Deployment and setup
Owner creates Supabase project, provisions family identity and supplies project URL/public key (not password or service-role key); developer supplies migration and setup instructions. Owner configures Pages source GitHub Actions and any necessary workflow permissions; connector cannot configure Pages directly. Auth redirect allowlist uses deployed site URL. Verify migration/RLS in test project before production; deploy catalogue and smoke-test iPad/desktop. Free-tier limits and availability must be checked before launch. No live infrastructure exists yet.

## Decisions and risks
Chosen static vanilla JS for simplicity; no framework required. Shared account trades role separation for ease. Public reference data can be copied by visitors. External videos may disappear or disallow embedding. Browser session may expire. Database backup export is separate from GitHub ZIP. Exact handbook mappings and video observations require source inspection during scenario authoring.
