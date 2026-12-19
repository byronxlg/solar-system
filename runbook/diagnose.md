---
project: solar-system
reviewed: 2026-12-19
---

# How to find what's wrong

H numbers are the rows in [health-check.md](health-check.md). If the site broke right after a
merge, revert first ([deploy.md](deploy.md) "Rollback"), then find the cause.

## The last deploy run is red (H3)

The site keeps serving the previous build, so nothing is down yet.

1. `gh run list -R byronxlg/solar-system --workflow deploy.yml --limit 3`, then
   `gh run view <id> --log-failed`.
2. `npm ci` or `npm run build` failed: reproduce in a worktree with `npm ci && npm run build`,
   fix in a PR, merge; the push redeploys.
3. The upload or `deploy-pages` step failed with the build green: it is GitHub's side. Rerun
   with `gh run rerun <id> --failed`.

## A page does not return 200 (H1, H2)

1. H3 first. A red run is the section above.
2. H4. If `cname` is empty or `build_type` is not `workflow`, the Pages settings were changed.
   Put the hostname back with
   `gh api -X PUT repos/byronxlg/solar-system/pages -f cname=solar-system.byronxlg.com -F https_enforced=true`.
3. H5. If the CNAME record is gone, it is `solar_system_pages` in pdw `infra/main.tf`: a PR
   there, never a record added by hand.

## The page loads but is blank, or the loading pill never goes away (H6)

1. Blank page, assets 404 in the browser console: `base` in `vite.config.js` is not `/`. Put
   it back.
2. H6 has a 404: a `@mediapipe/tasks-vision` bump changed the wasm file names or the model
   format (`scripts/copy-wasm.mjs`, `public/models`). Revert the bump.
3. H6 is all 200: run `node scripts/check-gestures.mjs` and `node scripts/check-gong.mjs`
   against a local dev server with `?nomodels` ([change.md](change.md)).

## The gestures feel wrong on a real camera

No check here can see it. The thresholds are in `src/useViewGestures.js` and
`src/gong/useStrikeGestures.js`; only Byron can test them ([escalation.md](escalation.md)).
