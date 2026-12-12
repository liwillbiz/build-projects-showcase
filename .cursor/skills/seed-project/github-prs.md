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

Add to `docs/ledgerly/.seed.json`, keeping what is there:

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

For each entry in `steps`. Skip it when `prs[id]` already has a `url` and the expected state: `merged` for merged steps, `open` for open ones. A member may have merged an open PR into `showcase/history` since; record `merged` for it and move on. Don't reopen it, and don't treat the moved base as an error.

1. `node showcase/github-prs.mjs push <id> --apply`. This creates `showcase/history` on the first step and pushes the head branch. It refuses when a branch already exists at a different commit; then set `blocked` with the message and stop.
2. Look for an existing PR from that head branch in any state (GitHub read tools or `gh pr list --head <branch> --state all`). If there is one, record it. If not, open one with ManagePullRequest `create_pr`, passing `branch_name` = `head_branch`, `base_branch`, `title`, `body`, `draft`, and `skip_branch_prefix_check: true`. The member's yes is the explicit request for these branch names. Write `{ "number", "url", "state": "open" }` to `prs[id]` right away.
3. Merged steps only: `node showcase/github-prs.mjs advance <id> --apply`, then set `prs[id].state` to `merged`. If a read shows the PR still open after the push, record `"state": "open"` and a `note`, and keep going. The next run will check it again.

Use `title` and `body` exactly as the plan prints them. The titles keep the showcase number (`PR-014: …`), and the bodies contain no bare `#<number>`, which GitHub would link to the wrong pull request. These PRs mirror history: don't request reviews, comment, wait for CI, or merge them any other way.

## 5. Link them

1. Tracker: for every task in `showcase/tasks.yaml` with a `pr` field, add `prs[pr].url` as a second link next to the `doc` link. If the tracker accepts only one link, keep the `doc` link and end `external_notes` with ` · GitHub: <url>`.
2. Library: `node showcase/github-prs.mjs link --store <Project store root> --apply`. Each PR page gets `pr_url` and an **On GitHub** line, links to PR pages get a GitHub link beside them, and plain `PR-0NN` mentions in `docs/ledgerly/` become GitHub links. Files in `docs/team/` are left alone.
3. Set `"mode": "done"` and `"completed_at"`. Tell the member how many PRs were opened, and that merged history lives on `showcase/history`.

## Resume and re-run

Run the same steps again. Recorded PRs are skipped, `push` and `advance` do nothing when the remote is already there, and `link` only changes what is missing. A marker left at `"mode": "creating"` means a run stopped partway, so continue from step 4.

## Undo

Only when a member asks: close each PR with ManagePullRequest `set_pr_status` `closed`, delete the pushed branches, remove the `pr_url` and **On GitHub** lines by re-copying `showcase/library/`, and set `"mode": "off"`.
