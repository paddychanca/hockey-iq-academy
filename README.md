# Hockey IQ Academy
Version: 1.0 requirements baseline | 2026-12-02 | Status: design, not deployed

An interactive U11–U13 hockey decision-making learning platform for forwards and defense. Public, original tactical simulations; private family practice records.

## Project documentation
- [Requirements](REQUIREMENTS.md): confirmed scope and acceptance criteria.
- [Solution design](SOLUTION_DESIGN.md): architecture, security, data and deployment.
- [Scenario guidelines](SCENARIO_GUIDELINES.md): authoring and review.
- [Test plan](TEST_PLAN.md): release gates.
- [Roadmap](ROADMAP.md): implementation sequence.
- [Changelog](CHANGELOG.md): history.

## Ownership
Product owner approves learning requirements and performs acceptance testing. ChatGPT assists with design, implementation, tests and repository maintenance on request. Owner performs external account setup and approvals when required. No unattended development is assumed.

## Planned deployment
GitHub Pages, static HTML/CSS/JavaScript/SVG; Supabase for authenticated persistence. Public scenario JSON is version controlled. No credentials, personal footage, identifying child information or private training records in this repository. No application or database is provisioned yet.
