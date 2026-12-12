# Optional: mirror the history as GitHub PRs

Step 7 of `seed-project`. It runs only when the seeding member explicitly answers yes. Without a yes, nothing is written to GitHub and the Project works from the Library PR pages as before.

The mirror opens real pull requests in **this Project's own repository**, so a task's PR link opens a real diff:

| Showcase entry | What gets created | State |
| --- | --- | --- |
| PR-001 | Nothing. It is the root commit, so there is no parent to diff against. Links point at the commit. | commit |
| PR-002 … PR-015 | Branch from the PR page (`designer/design-tokens`, …) at its commit, and a PR into `showcase/history` | merged |
| `designer/contrast-tokens` | The branch, and a PR into `showcase/history` | open |
| `backend/suggested-credit-client-v2` | The branch, and a draft PR into `showcase/history` | open, draft |

`showcase/history` is a separate base branch that starts at PR-001. After each PR is opened, the base is fast-forwarded to that PR's commit, and GitHub marks the PR merged because its commit is now on the base. All 16 PRs target `showcase/history`, so no mirrored PR can land on `main`. `main` is never pushed. Nothing is force-pushed. The two open branches come from `showcase/open-branches.bundle` when the repo doesn't have them.

`node showcase/github-prs.mjs` does every git step. It prints commands and changes nothing without `--apply`.

## 1. Ask once

Ask only the member who is seeding, once per Project, with one yes/no question (AskQuestion when available):

> Also create real GitHub pull requests in `<owner/repo>` for the team's history, so task links open real diffs? This pushes 17 branches (not `main`) and opens 16 pull requests. Default: no.

Options, in this order: "No, keep the Library PR pages only" and "Yes, create them".

Anything other than an explicit "Yes" counts as no: a skipped question, no reply, or an unclear answer. A worker without a member to ask doesn't ask. On no, write `github_prs` to the marker with `"mode": "off"` and stop. Don't ask again unless a member asks for the PRs later ("create the GitHub PRs"), then start here.

## 2. Check it can run

Run `node showcase/github-prs.mjs plan`. It exits 2 and lists `blockers` when:

- the clone is shallow (run `git fetch --unshallow`, then plan again)
- the showcase commits are missing, for example in a repo made from a template, which squashes history
- the remote is not on GitHub

Stop as well when:

- you can't push to the repo, or ManagePullRequest can't open pull requests in it
- `repo` is `liwillbiz/build-projects-showcase`, the showcase source, unless its owner asked for this in the current conversation

When blocked, set `"mode": "blocked"` and `"blocked_reason"` in the marker, and tell the member in one sentence. The seed itself is already complete.

## 3. Record that it started

Add to `<Project store root>/docs/ledgerly/.seed.json`, keeping what is there:

```json
"github_prs": {
  "mode": "creating",
  "answer": "yes",
  "answered_by_member": "<member name>",
  "repo": "<owner/repo from plan>",
  "base_branch": "showcase/history",
  "prs": {
    "PR-001": { "url": "<root.url from plan>", "state": "commit" }
  }
}
```

## 4. Create the PRs, in plan order

Look up existing PRs once, before the first step, not once per step:
- **Fresh repo:** the step 2 `plan` showed `base_remote: "missing"` and every `head_remote: "missing"`. No mirror PR can exist yet, so there is nothing to look up.
- **Anything else** (a resume, a re-run, or branches already pushed): run `node showcase/github-prs.mjs status --wait 0` once. Each row names the step's existing PR (`number`, `url`, `state`, `base`) or says `"issue": "missing"`. If it exits 3, read the PRs once with your GitHub tools instead.

Then for each entry in `steps`, using that one lookup:
- **Already done:** the PR exists on `base_branch` in the expected state (`merged` for merged steps, `open` for open ones). Record it and move on. A member may have merged an open PR into `showcase/history`. Record `merged` for it, don't reopen it, and don't treat the moved base as an error.
- **Closed without merging:** record `"state": "closed"` with a `note`, and skip the step. Don't re-push its branch or open a second PR.
- **Otherwise:** run the three steps below.

1. `node showcase/github-prs.mjs push <id> --apply --no-pr-check`. This creates `showcase/history` on the first step and pushes the head branch. It refuses when a branch already exists at a different commit; then set `blocked` with the message and stop. It doesn't re-push a branch that was merged and deleted, because its commit is already on `showcase/history`. `--no-pr-check` skips the script's own per-step `gh` lookup, which the one lookup above already covers. Leave the flag off when running `push` by hand.
2. Open or fix the PR, going by the lookup:
   - **One exists with another base** (for example `main`, from an older version of this procedure): retarget it in place with ManagePullRequest `update_pr` (`pr_url`, `base_branch`, `body`), then record it. Don't close it and open a new one.
   - **One exists, open, on `base_branch`** (a merged step whose run stopped before `advance`): record it and go to step 3.
   - **None exists:** open one with ManagePullRequest `create_pr`. Write `{ "number", "url", "state": "open" }` to `prs[id]` right away, then unsubscribe from it (below) before going on.

   ManagePullRequest needs two arguments here that it otherwise defaults:
   - `skip_branch_prefix_check: true`. Without it, `create_pr` refuses role branch names like `designer/design-tokens` because they don't start with the run's `cursor/` prefix. The member's yes is the explicit request for these branch names.
   - `base_branch` from the plan (`showcase/history`). Without it, the PR opens against `main`.

   Also pass `branch_name` = `head_branch`, `title`, `body`, and `draft` as the plan prints them. ManagePullRequest wraps the body in its own markers and adds a footer; that is expected.

   **Unsubscribe right away.** `create_pr` subscribes you to that PR, usually twice: `github:pull_request:pr` on `<repo>#<number>` and `github:ci:branch` on `<repo>:<head_branch>`. No ManagePullRequest argument turns this off. Call `cursor-subscriptions` `list_subscriptions` right after `create_pr` (and after any `update_pr`), and `unsubscribe` every subscription whose target is this PR or its head branch. Do it before `advance`: once `advance` merges the PR, its subscriptions close on their own, but the merge event is already queued and wakes you later.
3. Merged steps only: `node showcase/github-prs.mjs advance <id> --apply`. Exit 0 means the PR's commit is on its base, so set `prs[id].state` to `merged` and move on. Don't read the PR right after the push: GitHub takes a few seconds to mark it merged, and an immediate read still says open.

Use `title` and `body` exactly as the plan prints them. The titles keep the showcase number (`PR-014: …`), and the bodies contain no bare `#<number>`, which GitHub would link to the wrong pull request. These PRs mirror history: don't request reviews, comment, wait for CI, or merge them any other way.

## 5. Verify, unsubscribe, link

Verify once, after all steps: `node showcase/github-prs.mjs status --wait 30`. It reads every mirrored PR with `gh` and re-reads while a merged step still shows open, for up to 30 seconds. Copy each row's `state`, `number`, and `url` into `prs[id]`.
- `"ok": true` means every merged step is merged and every open step is open, each on `showcase/history`.
- A row with an `issue` (`missing`, `wrong-base`, `not-merged-yet`, …) needs another pass of step 4 for that id. Only after the wait may a merged step be recorded as `open`, with a `note`.
- Exit 3 means `gh` isn't available. Then read the PRs with your GitHub tools, waiting a few seconds before the first read.

Final unsubscribe sweep: call `list_subscriptions` once more and `unsubscribe` anything left on a mirrored PR or head branch. Normally that's nothing, because step 4 already removed them; the two open PRs are the ones most likely to remain if a step was skipped or the run resumed.

**Late events.** Events GitHub sent before you unsubscribed can still arrive once, sometimes minutes after the run ends, usually as `opened` events on just-created PRs. They're noise from the run itself:
- If an event names a PR whose head branch is in the plan (or whose number is in `prs`), take no action on GitHub. Don't comment, re-run steps, or message the member. If `list_subscriptions` still shows a subscription on that PR, `unsubscribe` it. End the turn with one line: "Ignored a queued event from the GitHub PR seed."
- Exception: a review or comment written by a person on one of the two open PRs is real. Tell the member it's there and leave the answer to them.

Then link:

1. Tracker: for every task in `showcase/tasks.yaml` with a `pr` field, add `prs[pr].url` as a pull request link (`pr_url`) beside the task's one document link. This is the single exception to SKILL.md's one-link rule: a task has at most one document link and, only after this opt-in, one pull request link. Keep the document link. If the tracker refuses a second link on a task, leave the links as they are and end that task's `external_notes` with ` · GitHub: <url>` instead. Only the coordinator can write the tracker, so do this yourself rather than handing it to a worker.
2. Library: `node showcase/github-prs.mjs link --store <Project store root> --apply`. Each PR page gets `pr_url` and an **On GitHub** line, links to PR pages get a GitHub link beside them, and plain `PR-0NN` mentions in `docs/ledgerly/` become GitHub links. Files in `docs/team/` are left alone.
3. Set `"mode": "done"` and `"completed_at"` in `<Project store root>/docs/ledgerly/.seed.json`. Tell the member how many PRs were opened, and that merged history lives on `showcase/history`.

## Resume and re-run

Run the same steps again. Recorded PRs are skipped, `push` and `advance` do nothing when the remote is already there, and `link` only changes what is missing. A marker left at `"mode": "creating"` means a run stopped partway, so continue from step 4, then run step 5 again: `status` and the unsubscribe pass are safe to repeat.

## Undo

Only when a member asks: close each PR with ManagePullRequest `set_pr_status` `closed`, delete the pushed branches, remove the `pr_url` and **On GitHub** lines by re-copying `showcase/library/`, and set `"mode": "off"`. A later yes won't re-push branches whose PRs are closed. Restore each branch on GitHub and reopen its PR first.
