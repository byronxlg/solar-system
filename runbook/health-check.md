---
project: solar-system
reviewed: 2026-12-19
---

# How to tell it's working

Tier 3: nothing to keep alive. It is working when both pages are served and the last deploy
is green. Every check needs no login beyond `gh`.

| id | check | healthy | where |
| --- | --- | --- | --- |
| H1 | `curl -s -o /dev/null -w '%{http_code}\n' https://solar-system.byronxlg.com/` | `200` | anywhere |
| H2 | `curl -s -o /dev/null -w '%{http_code}\n' https://solar-system.byronxlg.com/gong/` | `200` | anywhere |
| H3 | `gh run list -R byronxlg/solar-system --workflow deploy.yml --branch main --limit 1` | the last run is `success` | GitHub |
| H4 | `gh api repos/byronxlg/solar-system/pages -q '[.cname,.https_enforced,.build_type,.https_certificate.state]\|@tsv'` | `solar-system.byronxlg.com`, `true`, `workflow`, `approved` | GitHub |
| H5 | `dig +short solar-system.byronxlg.com CNAME` | `byronxlg.github.io.` | anywhere |
| H6 | `for p in models/gesture_recognizer.task models/pose_landmarker_lite.task wasm/vision_wasm_internal.wasm; do curl -sI -o /dev/null -w "$p %{http_code}\n" https://solar-system.byronxlg.com/$p; done` | all three `200` (the hand and body models and the wasm runtime the pages load) | anywhere |
| H7 | `curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' https://byronxlg.com/solar-system/` | `301 https://solar-system.byronxlg.com/` (the old address still forwards) | anywhere |

In H4 the `\|` is a plain `|` when typed in a shell; the table needs the backslash.

Healthy is silent. H1 or H2 not 200, or H3 red, is worth a message ([escalation.md](escalation.md)).
The checks do not prove the gestures work: for behaviour, run `scripts/check-gestures.mjs` and
`scripts/check-gong.mjs` against a local dev server ([change.md](change.md)). Only Byron can
test with a real camera.
