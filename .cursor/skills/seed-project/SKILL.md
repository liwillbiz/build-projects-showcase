---
name: seed-project
description: Seed this Grok Build Project with the Ledgerly team's shared history — Library docs, PR pages, role folders, and tracked tasks — exactly once, and optionally mirror that history as real GitHub pull requests in the Project's own repo after one yes/no question (default no). Use when AGENTS.md says the seed marker is missing, when the user asks to seed or reseed the Project, or when showcase/seed.json has a newer seed_version than the marker.
---

# Seed the Project

Copy `showcase/` from this repo into the Project store and the tracker. Safe to run more than once: the marker, the lock, and `seed_id` (in the task's internal notes) keep it to one seed.

**Project store** below means the shared store for this Project (the one with `project-context.md` at its root). All store paths are relative to it. Run this as the coordinator: it needs tracker write access. A worker without tracker tools reports to its coordinator instead.

## 1. Check the marker

Read `docs/ledgerly/.seed.json`.

- Present, and its `seed_version` equals `showcase/seed.json` `seed_version`: stop. Say "Already seeded on <seeded_at> by <seeded_by_member>" and go to `claim-persona` if this member has no role. If `github_prs.mode` is `creating`, a GitHub PR run stopped partway: finish it with step 7 first.
- Present but older: run steps 2–6 as an **upgrade** (see Upgrade rules).
- Present but newer than the repo's: don't downgrade. Say the repo is behind the Project and stop.
- Missing: continue.

## 2. Take the lock

Read `docs/ledgerly/.seed.lock`.

- A lock younger than 10 minutes means someone else is seeding. Wait about a minute, then re-check the marker. Repeat up to 10 minutes, then treat the lock as stale.
- No lock, or a stale one: write `{"member": "<member id>", "locked_at": "<ISO time>"}`. Re-read it; if another member's id is there, they won — go back to waiting.

## 3. Copy the docs

`showcase/seed.json` lists each copy as `from` (repo path) → `to` (store path).

- `showcase/library/` → `docs/ledgerly/`
- `showcase/team/` → `docs/team/`
- `showcase/media/` → `media/ledgerly/`

`showcase/canvases/` is optional presenter material and is not copied or created by the seed yet.

Copy files as they are. Each doc has a `seed_id` in its frontmatter. If a store file with the same `seed_id` exists, overwrite it only when it is safe under the Upgrade rules.

## 4. Create labels and tasks

From `showcase/tasks.yaml`:

1. Create each label in `labels` if the tracker doesn't have it.
2. For each task, look for an existing task whose `internal_notes` are `seed_id: <seed_id>`. If found, update it under the Upgrade rules. If not, create it with this exact mapping:

   | Tracker field | Value |
   | --- | --- |
   | title | `title` |
   | status | `status` (`queued`, `in-progress`, `for-review`, or `done`) |
   | labels | `labels` |
   | description | `description` exactly as written, then a blank line, then a heading `Activity` and the `activity` lines, one per line |
   | external_notes | `external_notes` (one line) |
   | links | one document link from `doc`: the absolute Project store path (the Project store root plus the store-relative `doc`, for example `<store root>/docs/ledgerly/prs/pr-014-catalog-price-copy.md`). Step 7 adds a GitHub PR link for `pr` only if the member opted in |
   | internal_notes | `seed_id: <seed_id>` and nothing else |
   | owner | none. `claim-persona` assigns owners |

3. `seed_id` goes only in `internal_notes`, never in the description or external_notes. Each task gets exactly one document link, from `doc`, so other store paths named in the description stay plain text. Don't invent URLs. The only other link a task can get is its GitHub pull request link, added in step 7 for tasks with `pr` when the member opted in (see `github-prs.md` step 5).
4. Don't use a generic "notes" field. If the tracker offers one, leave it empty and fill the fields above.

### Check the tasks

Before you write the marker, open one `done` task (for example `lnd-a-collections-copy`) in the tracker and confirm:

- `description` is non-empty and ends with the Activity section.
- `external_notes` is non-empty.
- `links` has one entry, and that path exists in the Project store.
- `internal_notes` is exactly `seed_id: <seed_id>`.

If any is blank, fix every seeded task before you report. Don't report a seed with empty tasks.

## 5. Write the marker

Write `docs/ledgerly/.seed.json`:

```json
{
  "seed_version": 7,
  "seeded_at": "<ISO time>",
  "seeded_by_member": "<member name>",
  "seeded_by_member_id": "<member id>",
  "repo_commit": "<git rev-parse --short HEAD>",
  "counts": { "docs": 0, "tasks": 0, "labels": 0 },
  "github_prs": { "mode": "off" }
}
```

Fill the counts with what you created or updated. Then delete `docs/ledgerly/.seed.lock`.

## 6. Report

Tell the member, in two or three sentences, what was seeded and where to start: `docs/ledgerly/start-here.md`.

## 7. Optional: GitHub PRs

Ask the seeding member one yes/no question: also create real GitHub pull requests for the history in this Project's repo? The default is no. All of them target a separate `showcase/history` branch, never `main`. Follow `github-prs.md` in this folder. Open the PRs with ManagePullRequest, passing `skip_branch_prefix_check: true`, an explicit `base_branch` (`showcase/history`), and `draft` from the plan on every call. Unsubscribe from each PR right after creating it, before it is merged. Verify state in one pass with `status`, not right after each push. Ignore queued events on mirror PRs that arrive after the run. Only an explicit yes creates anything. Any other outcome leaves `"github_prs": { "mode": "off" }` and changes nothing else.

Then run `claim-persona` for the member.

## Upgrade rules

When the marker is older than `showcase/seed.json`:

- **Library docs:** Overwrite `docs/ledgerly/**` files whose `seed_id` matches. If `docs/ledgerly/prs/` has older files whose `seed_id` or filename was renamed in `showcase/library/prs/` (for example superseded PR or branch pages from v1/v2), remove the stale file after writing the new one.
- **Role folders (`docs/team/`):** Map any legacy persona folder not matching `showcase/seed.json` `personas` keys (`pm`, `designer`, `frontend`, `backend`, `qa`) by reading the `persona:` frontmatter in that folder (`persona:pm` → `pm`, `persona:design` or `persona:designer` → `designer`, `persona:frontend` → `frontend`, `persona:backend` → `backend`, `persona:qa` → `qa`). Move `notes.md` and `open-threads.md` into `docs/team/<role>/` without dropping member edits or thread rows (updating `seed_id` to `team-<role>-notes` / `team-<role>-open-threads` and `persona:` to `persona:<role>`). Preserve any non-`Unclaimed` `**Claimed by:**` value from the old `profile.md`, then delete the empty legacy folder.
- **Roster (`docs/team/roster.md`):** Never discard existing claims. Match each row by its `Label` cell (`persona:pm` → `PM`, `persona:design` or `persona:designer` → `Designer` with label `persona:designer`, `persona:frontend` → `Frontend`, `persona:backend` → `Backend`, `persona:qa` → `QA`), copy over `Claimed by`, `Member id`, and `Since`, and update the folder paths to `docs/team/pm/`, `docs/team/designer/`, `docs/team/frontend/`, `docs/team/backend/`, `docs/team/qa/`.
- **Shared team docs:** In `docs/team/`, overwrite `profile.md` (preserving any transferred `**Claimed by:**`), `decisions.md`, `ownership.md`, `how-we-work.md`, and `demo-questions.md` only if nobody has edited them since the last seed. Never overwrite `notes.md` or `open-threads.md` with empty templates.
- **Labels and tasks:** Create any missing labels from `showcase/tasks.yaml`. If the legacy `persona:design` label exists in the tracker, migrate every task carrying `persona:design` to `persona:designer` (preserving other labels, owners, and statuses), and remove or retire the unused `persona:design` label. Match seeded tasks by `internal_notes` of `seed_id: <seed_id>` (or v1 first notes line `seed_id: <seed_id>`). Update `title`, `labels`, `description` (with the Activity section), `external_notes`, `links` (the `doc` link), and `internal_notes` (`seed_id: <seed_id>` only). Never change an owner, and never change a status a member has changed.
- If a member edited a task's description since the last seed, keep their text and append any missing Activity entries.
- **v3 to v4 (optional GitHub PRs):** Tasks gain an optional `pr` field. If the marker has no `github_prs`, run step 7 once after the upgrade: one question, default no. Never re-ask a member who already answered, and never create PRs on upgrade without a yes. The `mode: done` case is handled by the GitHub links rule below.
- **v4 to v5 (scenario E dropped):** The Library and team docs lose their scenario E references, and the scaffold task loses its scenario label; the normal overwrite and label update cover those. Two removals need the tracker. First, for any seeded task whose `internal_notes` `seed_id` is no longer in `showcase/tasks.yaml`, cancel it if it is still `queued`, even when `claim-persona` has assigned it an owner. If a member moved it past `queued`, or it is `done`, leave it and tell the coordinator. Never delete it. Second, remove any tracker label that starts with `scenario:` and is not in `showcase/tasks.yaml` `labels` from every task, then retire the label. Keep the scaffold task, which stays as done history. If `github_prs.mode` is `done`, the scaffold PR's mirror body still names the removed task: take the PR-013 `body` from `node showcase/github-prs.mjs plan` and update that PR with ManagePullRequest `update_pr` (`pr_url`, `body`), then unsubscribe from it as in `github-prs.md` step 4.
- **v5 to v6 (one role at a time):** `claim-persona` already enforces one role per member, since skills are read from the repo. This step brings the Project's stored docs and roster in line.
  1. Roster: patch, never replace. In `docs/team/roster.md`, replace the phrase "one role (or two)" with "one role at a time" and touch nothing else. If the phrase isn't there, leave the file alone and tell the coordinator. Every row keeps its `Claimed by`, `Member id`, and `Since`.
  2. `docs/team/how-we-work.md` and `docs/team/demo-questions.md`: overwrite with the new copies if the store file equals `git show <marker.repo_commit>:showcase/team/<file>`. If a member edited it, keep their version and append the new paragraph: for how-we-work, the one-role and swap sentence under Roles and the "You hold the owning role" question case; for demo-questions, the solo-play paragraph.
  3. Repair: if one member is on two roster rows, ask them which role to keep and run `claim-persona` **Release** on the other. If they don't answer, change nothing, say so, and let `claim-persona` ask on their next turn.
- **v6 to v7 (owner-named prompts):** Routed demo prompts now name the owner role ("Please ask the PM: …"). The scenario pages change under the normal Library overwrite; tasks and other seeded content follow the rules above, as in v5 to v6. Overwrite `docs/team/demo-questions.md` only if the store file equals `git show <marker.repo_commit>:showcase/team/demo-questions.md`. If a member edited it, keep their version and tell the coordinator.
- **`never_overwrite` files** (`docs/team/roster.md`, `docs/team/*/notes.md`, `docs/team/*/open-threads.md`) are patched in place by an explicit rule, never replaced from `showcase/`.
- **GitHub links, after every upgrade:** Overwriting `docs/ledgerly/**` and updating tracker links drops the GitHub links, so when `github_prs.mode` is `done`, repeat `github-prs.md` step 5 before you write the marker: add the `prs[pr].url` pull request link to every task that has a `pr` (this includes tasks that newly have one), then run `node showcase/github-prs.mjs link --store <root> --apply`. Run it once, after all other rules have written their pages. It only changes what is missing, so it is safe on a Project that never lost a link. When `mode` is `off`, skip it; when `mode` is `creating`, finish step 7 first.
- Update the marker's `seed_version` to `7` and add `upgraded_at`. Keep `github_prs` as it is.

## Checks

- Exactly one task per `seed_id`.
- Every seeded task has a non-empty description, external_notes, and links, and no `seed_id` in the description.
- Every PR page's `sha` resolves: `git cat-file -e <sha>`. Skip this when the clone is shallow (`git rev-parse --is-shallow-repository` prints `true`).
- `node showcase/check.mjs` passes before you copy anything.
- With GitHub PRs on: `github_prs.prs` has one entry per plan step plus PR-001, and each tracker task with a `pr` has that URL linked.
