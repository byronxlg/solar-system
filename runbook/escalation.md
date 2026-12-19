---
project: solar-system
reviewed: 2026-12-20
---

# Who to tell

Byron, over Telegram, through the fleet operator in `byronxlg/management`, and nobody else.
Whether he is told nothing, told after, asked first or handed the thing depends on how bad a
mistake in the next action would be, not on how alarming the symptom looks. The graded rows for
this repo are in [loops.md](loops.md#calibration).

## Who

| Who | For what | How | How soon |
| --- | --- | --- | --- |
| Byron | Steps 2 to 4 of the ladder below. A change to the gesture thresholds: only he can test them with a real camera. A site the operator cannot bring back | Telegram, through the operator (`management/bin/tg`); GitHub also emails the repo owner when `deploy.yml` fails | by step and severity, below |
| Nobody else | DNS for the hostname is Byron's own, `solar_system_pages` in pdw `infra/main.tf`: a PR there | - | - |

## The ladder

Grade the next action, not the symptom: the worst of undo, reach and stakes decides (G0 to G3).

| Step | The action is | Here that means | What Byron gets |
| --- | --- | --- | --- |
| 1. Act | G0 or G1: nothing outside changes, or it is cheap to undo; or a grant that says unasked | run H1 to H7 by hand, read the failed run (`gh run view <id> --log-failed`, [red run](diagnose.md#the-last-deploy-run-is-red-h3)), run `scripts/check-gestures.mjs` and `scripts/check-gong.mjs` on a local dev server, open a PR | nothing; the run history and the PR are the record |
| 2. Act, then tell | G2, or G3 with a grant in [Calibration](loops.md#calibration) | `git revert` the last merge ([deploy.md](deploy.md#rollback)); `gh run rerun <id> --failed` ([red run](diagnose.md#the-last-deploy-run-is-red-h3)); put the Pages hostname back with `gh api -X PUT` ([not 200](diagnose.md#a-page-does-not-return-200-h1-h2)); revert a `@mediapipe/tasks-vision` bump or restore `base` in `vite.config.js` ([blank](diagnose.md#the-page-loads-but-is-blank-or-the-loading-pill-never-goes-away-h6)); merge a green fix (a merge deploys) | one line after: what broke, what was done, how to undo it |
| 3. Ask first | G2 or G3 with no grant | a restore step that is not in [diagnose.md](diagnose.md); a DNS change (a PR in pdw `infra/main.tf`, applied by its workflow); a change to how the sky or the gong looks or behaves that Byron did not ask for | one ask, shaped as below; work that does not hang on the answer carries on |
| 4. His alone | the floor | the gesture thresholds in `src/useViewGestures.js` and `src/gong/useStrikeGestures.js` ([gestures](diagnose.md#the-gestures-feel-wrong-on-a-real-camera)); any credential; money, data and spending: nothing here; retiring the site | evidence and the one decision; the operator never does it, reply or no reply |

## What moves an action up a step

- The cause is not known, or the runbook step was tried and did not work.
- The fix is not written in [diagnose.md](diagnose.md).
- The same failure for the third time in 30 days: step 2 at least, even when step 1 fixed it.
- Many small actions adding up: a fourth rerun or revert in one incident is asked, not done.

## What an ask says

One decision per message, in this order:

1. The decision, answerable in a word.
2. What happens on yes and on no, and whether each can be undone.
3. How sure the operator is of the cause, and what it has not checked.
4. How it got here: what was seen and what was already tried.
5. One link to check it without trusting the operator (the run, the PR, the page).
6. What happens with no reply. That is always the safe side: nothing at step 3 or 4 is done
   because time ran out.

> NEED solar-system The quarterly update of the hand tracking library is ready and passes the
> build and both headless checks. Merge it? Yes: live in about 2 min, a revert puts the old one
> back. No or no reply: the old version stays, nothing breaks. Sure it builds and loads; not
> checked: how the gestures feel, since only a real camera shows that. Tried: build,
> `check-gestures.mjs`, `check-gong.mjs`. PR: https://github.com/byronxlg/solar-system/pulls

## How loud, and how often again

Tier 3. Each row is a failure in [diagnose.md](diagnose.md) with its check in
[health-check.md](health-check.md); the re-ask cadence is the fleet's (management
`docs/authority.md` "Escalation").

| What happened | Severity | First line | Again |
| --- | --- | --- | --- |
| `https://solar-system.byronxlg.com/` or `/gong/` does not return 200 ([diagnose](diagnose.md#a-page-does-not-return-200-h1-h2)) | SEV3 | once, by the operator | the daily board; an ask is parked after 48 h |
| The last `deploy.yml` run on `main` is red ([diagnose](diagnose.md#the-last-deploy-run-is-red-h3)) | SEV3 | once; GitHub also emails the repo owner | the daily board; an ask is parked after 48 h |

## What is not a reason to tell anyone

- Anything at step 1.
- A bad change that a revert has already put right ([deploy.md](deploy.md#rollback)).
- Everything is fine.

## Is it working

Read at the weekly fleet review, from the Telegram outbox and the `deploy.yml` run history:

| Count | Acts when |
| --- | --- |
| Asks sent, and how many got a yes | the same ask answered yes three times: propose the looser row |
| Step 2 actions that had to be undone | one: tighten the row to step 3 |
| Lines sent for a red run or a non-200 that was not an outage | any: fix the check |
| Time from the failure to the first line, against time to harm | longer than the weekly review allows and visitors saw an error: the failure needs its own signal |
