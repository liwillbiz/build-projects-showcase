---
name: ask-the-team
description: Answer a member's question about the Ledgerly team's work from shared history with citations, or route an owner-only question to the owning persona's coordinator and relay the answer. Use for questions like "why does dsp_1043 show $400?", "which commit broke the filter?", "can we delete v1?", "can we merge Noor's branch?", or anything about intent, timing, or decisions of another persona. Also use when another coordinator sends a routed question for a persona your member holds.
---

# Ask the team

Store paths are relative to the Project store. Personas, paths, and owners are in `docs/team/ownership.md`; who plays each persona is in `docs/team/roster.md`.

## 1. Try shared history

Search, in order:

1. `docs/ledgerly/` — scenarios, ADRs, the contrast audit, the runbook.
2. `docs/ledgerly/prs/` — PR pages, with commit SHAs, diff excerpts, and review notes.
3. The tracker — task descriptions (with their Activity log), external notes, and the linked page. `internal_notes` hold only the `seed_id`.
4. Every persona's `decisions.md`.
5. The repo itself: `git log`, `git show <sha>`, the code.

If that answers the question, reply with the answer and cite each source by path, PR number, and short SHA. Stop.

Other personas' `notes.md` and `open-threads.md` are **not** shared history. Don't answer from them in this step.

## 2. Route owner-only questions

The question needs the owner when it is about intent, timing, a pending decision, or anything that only appears in someone's `notes.md`. Find the owning persona in `ownership.md`, then the roster row.

### Owner claimed by another member (preferred path)

1. Log a row in `docs/team/<persona>/open-threads.md`: today's date, the asker (member and persona), the question, the scenario, a related task, status `Waiting`.
2. Message the owner's coordinator directly with:
   - the question, word for word
   - the asker
   - links: the thread row, and the docs or tasks you already found
   - reply-to: you (the asker's coordinator)
3. Tell your member it was sent to <Persona> (<member name>), and what you already found.
4. When the reply comes, update the thread row (status `Answered`, the answer, the date) if the owner's coordinator hasn't. Relay it attributed: "Diego says: …".

**Wait time:** provisional, set after the dry runs. Until then, if no reply arrives before you would otherwise end your turn, use the fallback.

### Fallback (no direct channel, or no reply)

Create a tracked task:

- Title: `Question for <Persona>: <short question>`
- Labels: `question`, `persona:<x>`, and the scenario label
- Owner: the member who holds the persona
- Status: `queued`
- Notes: first line `thread: docs/team/<persona>/open-threads.md`, then the question, the asker, and links

Tell your member the answer will land in that thread and on the task.

### Owner unclaimed (solo fallback)

1. Answer from `docs/team/<persona>/notes.md`, and say plainly that it's unconfirmed: "Per Diego's notes (backend, unclaimed): … Diego owns this; this isn't confirmed."
2. Log the thread with status `Waiting` and create the `question` task with **no owner**, so `claim-persona` shows it to whoever claims that persona.

## 3. Answering a routed question

When another coordinator sends you a question for a persona your member holds:

1. Read `docs/team/<persona>/notes.md` and `decisions.md`. If they answer it, reply. If not, or if it needs a decision, ask your member first.
2. Write the answer in the thread row (status `Answered`). If it's a decision, add a row to `decisions.md`.
3. Reply to the asker's coordinator with the answer and the thread path.
4. If a fallback `question` task exists, put the answer in its notes and mark it `done`.

## Rules

- Never present someone's `notes.md` as a decision.
- Cite paths and SHAs, not invented URLs.
- One thread per question. Reuse the row if the same question comes back.
