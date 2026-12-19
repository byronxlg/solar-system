---
project: solar-system
reviewed: 2026-12-19
merge_rule: a PR for every change; Claude squash-merges it, Byron does not need to approve
---

# How to make a change

Every change, a one-line fix included, is a branch in a git worktree and a pull request. The
rule and its reasons are in [`.claude/rules/git-workflow.md`](../.claude/rules/git-workflow.md).
What the merge sets off is in [deploy.md](deploy.md).

## Where to work

In a worktree on a fresh branch from `origin/main`; never commit on `main`. The sky is
`src/` with `index.html`, the gong is `src/gong/` with `gong/index.html`, the models are in
`public/models`, and the README describes the apps and the controls.

## Check before it goes up

There is no CI on a PR: `deploy.yml` runs only on `main`. Check on the branch:

```sh
npm ci && npm run build                       # what deploy.yml runs
npx vite --port 5174 --strictPort             # a dev server from the worktree
node scripts/check-gestures.mjs               # the sky, headless
node scripts/check-gong.mjs                   # the gong, headless
```

Always open the dev server with `?nomodels`: only one tab with the full models at a time, and
that one is Byron's. Stop the server when done.

## Getting it in

`gh pr create`, then `gh pr merge --squash --delete-branch`, remove the worktree, `git pull` in
the main checkout. The merge deploys; watch the run with `gh run watch`.

## Things that are risky to change

- `vite.config.js` `base` and `public/CNAME`: `base` must stay `/` while the site has its own
  hostname (`solar-system.byronxlg.com`), or every asset 404s on Pages. `public/CNAME` pins the
  hostname; the record is `solar_system_pages` in pdw `infra/main.tf`.
- `scripts/copy-wasm.mjs` and the `public/models` files: a MediaPipe version bump can change
  the wasm file names or the model format; check the loading pill in the kiosk after a bump.
- Gesture thresholds (`src/useViewGestures.js`, `src/gong/useStrikeGestures.js`): only Byron
  can test them with a real camera; keep changes behind the headless checks and small.
