---
project: solar-system
reviewed: 2026-12-19
---

# Who to tell

Byron, over Telegram, through the fleet operator in `byronxlg/management`. Nobody else. The
severity scale and the re-ping cadence are in management `docs/standard.md` and
`docs/authority.md`.

## Who

| Who | For what | How | How soon |
| --- | --- | --- | --- |
| Byron | A change to the gesture thresholds: only he can test them with a real camera. A site the operator cannot bring back | Telegram, through the operator (`management/bin/tg`) | by severity, below |
| Nobody else | DNS for the hostname is Byron's own, `solar_system_pages` in pdw `infra/main.tf`: a PR there | - | - |

## How loud

| What happened | Severity | Who is told |
| --- | --- | --- |
| `https://solar-system.byronxlg.com/` or `/gong/` does not return 200 | SEV3 (tier 3) | Byron once, then on the daily board |
| The last `deploy.yml` run on `main` is red | SEV3 | the same; GitHub also emails the repo owner |

## What is not a reason to tell anyone

A bad change that a revert has already put right ([deploy.md](deploy.md) "Rollback").
