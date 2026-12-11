---
name: seed-project
description: Seed this Grok Build Project with the Ledgerly team's shared history — Library docs, PR pages, persona folders, and tracked tasks — exactly once. Use when AGENTS.md says the seed marker is missing, when the user asks to seed or reseed the Project, or when showcase/seed.json has a newer seed_version than the marker.
---

# Seed the Project

Copy `showcase/` from this repo into the Project store and the tracker. Safe to run more than once: the marker, the lock, and `seed_id` (in the task's internal notes) keep it to one seed.

**Project store** below means the shared store for this Project (the one with `project-context.md` at its root). All store paths are relative to it. Run this as the coordinator: it needs tracker write access. A worker without tracker tools reports to its coordinator instead.

## 1. Check the marker

Read `docs/ledgerly/.seed.json`.

- Present, and its `seed_version` equals `showcase/seed.json` `seed_version`: stop. Say "Already seeded on <seeded_at> by <seeded_by_member>" and go to `claim-persona` if this member has no persona.
- Present but older: run steps 2–6 as an **upgrade** (see Upgrade rules).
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
   | links | one document link from `doc`: the absolute Project store path (the Project store root plus the store-relative `doc`, for example `<store root>/docs/ledgerly/prs/pr-014-catalog-price-copy.md`) |
   | internal_notes | `seed_id: <seed_id>` and nothing else |
   | owner | none. `claim-persona` assigns owners |

3. `seed_id` goes only in `internal_notes`, never in the description or external_notes. The tracker takes one document link per task, so other store paths named in the description stay plain text. Don't invent URLs.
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
  "seed_version": 2,
  "seeded_at": "<ISO time>",
  "seeded_by_member": "<member name>",
  "seeded_by_member_id": "<member id>",
  "repo_commit": "<git rev-parse --short HEAD>",
  "counts": { "docs": 0, "tasks": 0, "labels": 0 }
}
```

Fill the counts with what you created or updated. Then delete `docs/ledgerly/.seed.lock`.

## 6. Report

Tell the member, in two or three sentences, what was seeded and where to start: `docs/ledgerly/start-here.md`. Then run `claim-persona` for them.

## Upgrade rules

When the marker is older than `showcase/seed.json`:

- Overwrite `docs/ledgerly/**` files whose `seed_id` matches.
- In `docs/team/`, overwrite `profile.md`, `decisions.md`, `ownership.md`, `how-we-work.md`, and `demo-questions.md` only if nobody has edited them since the last seed. Never overwrite `roster.md`, any `notes.md`, or any `open-threads.md`.
- For tasks: match by `internal_notes` of `seed_id: <seed_id>`, or, for tasks seeded under v1, by a first notes line of `seed_id: <seed_id>`. Update title, labels, description (with the Activity section), external_notes, links (the `doc` link), and internal_notes (`seed_id: <seed_id>` only). This fills those fields on tasks that v1 left blank, and removes the `seed_id` line and v1 notes text from the description. Never change an owner, and never change a status a member has changed.
- If a member edited a task's description since the last seed, keep their text and append the Activity section.
- Update the marker's `seed_version` and add `upgraded_at`.

## Checks

- Exactly one task per `seed_id`.
- Every seeded task has a non-empty description, external_notes, and links, and no `seed_id` in the description.
- Every PR page's `sha` resolves: `git cat-file -e <sha>`. Skip this when the clone is shallow (`git rev-parse --is-shallow-repository` prints `true`).
- `node showcase/check.mjs` passes before you copy anything.
