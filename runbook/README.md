---
project: solar-system
tier: 3
owner: byron
lifecycle: production
reviewed: 2026-12-20
---

# solar-system runbook

Two browser apps on one static site: the sky (fly through the solar system with your hands)
and the gong (strike it with a full swing of the arm), both driven by MediaPipe hand and body
tracking in the browser. Tier 3: nothing to keep alive. What healthy means is in
[health-check.md](health-check.md).

## Where it runs

GitHub Pages, project site for `byronxlg/solar-system`, published from the `dist/` artifact
by `deploy.yml` on every push to `main`. The repo's Pages custom domain is `solar-system.byronxlg.com`
(`public/CNAME`; DNS-only CNAME to `byronxlg.github.io` in pdw `infra/main.tf`), its own
hostname since 2026-12 (management D94). The old `byronxlg.com/solar-system/` URLs 301 there.
No host on this Mac, no server, no secrets: the models are committed in
`public/models` and the wasm runtime is copied from `node_modules` at build time.

## Objectives

| Indicator | Target | Window | Measured by |
| --- | --- | --- | --- |
| Both pages return 200 | 99% of checks | 30 days | H1 and H2 in [health-check.md](health-check.md) |
| A push to `main` is live within 10 min | every push | per push | H3 in [health-check.md](health-check.md) |

Recovery targets: RTO 14 days (the `restore` SLA in `projects.yaml`). RPO not applicable:
the repo is the source of truth.

## Who is watching

| Watcher | Where it runs | Cadence | Checks | Alerts to | Run history |
| --- | --- | --- | --- | --- | --- |
| `deploy.yml` | GitHub Actions | on push to `main` | the build and the Pages deploy | GitHub's workflow failure email | [actions](https://github.com/byronxlg/solar-system/actions) |

No off-host monitor and none is required at tier 3. The weekly fleet review runs the
checks in [health-check.md](health-check.md).

## Files

| File | |
| --- | --- |
| [change.md](change.md) | How to make a change |
| [deploy.md](deploy.md) | How to release it |
| [health-check.md](health-check.md) | How to tell it's working |
| [diagnose.md](diagnose.md) | How to find what's wrong |
| [escalation.md](escalation.md) | Who to tell |
| [loops.md](loops.md) | How far an agent may go here |

Tier 3 does not carry `dependencies.md` or `incidents/`; rollback lives in `deploy.md`.

## Schedules

| What | Where it runs | When | Notes |
| --- | --- | --- | --- |
| Deploy (`deploy.yml`) | github-actions | push to `main`, manual dispatch | `npm ci`, `npm run build`, upload `dist/`, deploy to Pages |

## Dashboards and logs

- Actions runs: https://github.com/byronxlg/solar-system/actions ; `gh run list --workflow deploy.yml --limit 5`.
- Pages settings: H4 in [health-check.md](health-check.md).
- Headless checks of the apps: `scripts/check-gestures.mjs` (sky) and `scripts/check-gong.mjs` (gong); both use `?nomodels`.
