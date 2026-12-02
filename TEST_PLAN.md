# Test plan — v1.0
Status: planned, no tests executed. Release requires passing critical security, persistence and catalogue tests plus owner acceptance.

| ID | Test / expected result |
|---|---|
| T01 | Add valid scenario JSON; build includes it automatically; invalid/duplicate ID fails build. |
| T02 | Search, combined filters and all sorts return correct results; empty state works. |
| T03 | Play/pause/replay/0.5x/step on desktop and iPad; positions and decision events consistent. |
| T04 | Exercise every branch and recovery path; no dangling nodes; correct terminal state. |
| T05 | Learning feedback immediate; testing feedback withheld until submission; score matches path rubric. |
| T06 | Submit complete attempt; date and checkbox update; repeat retains previous answers and score. |
| T07 | Manual complete/reset preserves history and updates display; no fabricated scored attempt. |
| T08 | Assign/unassign scenario; appears/disappears on player dashboard. |
| T09 | Add reference from scenario and reference-first; associate multiple scenarios; edit/remove; timestamp and external fallback work. |
| T10 | Authenticated desktop change visible on iPad after refresh; persistent session and sign-out work. |
| T11 | Anonymous and non-allowlisted API calls cannot read private data or mutate any protected data; public reads limited to approved fields. |
| T12 | Public repository and built assets contain no secrets/private records; unsafe URLs rejected and text escaped. |
| T13 | Network failure does not claim success; retry same attempt ID does not duplicate. |
| T14 | Export JSON, validate malformed import rejection, merge without overwrites, replace only after confirmation and backup; rollback on failure. |
| T15 | Scenario update preserves old attempts/version; archive hides from normal catalogue without losing history. |
| T16 | Responsive layout, keyboard/touch controls, readable labels, contrast and non-color feedback. |
| T17 | Ten scenarios reviewed for legal youth play, source accuracy, verified handbook references and multiple plausible choices. |
| T18 | GitHub Pages deployment uses correct relative paths, catalogue refreshed; public reference snapshot contains no private notes. |

Traceability: T01–02 FR01–03; T03–05 FR04–06; T06–07 FR07–09; T08 FR10; T17 FR11–12/21; T09 FR13–16; T10–13 FR17–18/NFR02–03; T14 FR19; T18 FR20. T15–16 cover NFR04/01. Owner acceptance: complete scenarios on iPad, manage references on desktop, verify history and backup, confirm learning value.
