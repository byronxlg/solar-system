---
project: solar-system
reviewed: 2026-12-20
loops: []
kill_switch: "none needed: no model runs on a schedule here"
---

# Agent loops

No loop runs in this project: nothing here starts a model on a timer. The hand and body tracking
runs in the visitor's browser and is not an agent. Agents act on the repo from outside, as the
management operator or in a session a person starts, and this page says how far each may go.
[escalation.md](escalation.md) turns the levels into what Byron is told, asked or handed.

## Calibration

This project's pairing, read before any shared-state or irreversible action (management
`docs/standard.md` "Calibration"). Only departures from the default have a row.

Default pairing: G0 at O0-O1, G1 at O1-O2, G2 at O3-O4, G3 at O4-O5, or O6 when a person could
not catch the mistake in time. An action with no row below takes the default. A request from
Byron that names the action is the yes for that action only.

| Action | Grade | Default | Here | Direction | Enforced by | Why | Granted |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Open a PR here and merge it once green; every push to `main` publishes the site (`deploy.yml`). Not for the gesture thresholds or what visitors see (held below) | G2 | O3-O4 | O2 | looser | `deploy.yml` builds before it publishes, so a failed build leaves the old site up; `main` is not protected; "through a PR" is instruction only | reverting the commit is the undo ([deploy.md](deploy.md#rollback), about 2 min); a static site, no stored data | Byron, 2026-10-08, "you can merge freely" |
| Restore the site to its committed state: re-run `deploy.yml`, put the Pages hostname back, or `git revert` the last merge ([diagnose.md](diagnose.md#a-page-does-not-return-200-h1-h2)) | G2 | O3-O4 | O2 | looser | `deploy.yml` is the only publish path; H1 to H4 show the result | the runbook row is the pre-approval; a wait costs visitors | Byron, 2026-08-31, "do whatever it takes to get them back up and running" (management D12) |
| Create, rotate, revoke or delete a credential | G3 | O4-O5 | O6 | tighter | instruction only: a session's shell reaches the Doppler admin keys; the repo holds no secret | irreversible; may be in use elsewhere | house rule; floor |
| Spend: a paid plan or any billed service | G3 | O4-O5 | O6 | tighter | no card or billing login in reach | Byron's money | floor |

Held at the default, not loosened: changing the gesture thresholds, and changing how the sky or
the gong looks or behaves. Visitors see it at once, only Byron can test gestures with a real
camera, and no words of his are recorded for doing it unasked, so it is asked first.
