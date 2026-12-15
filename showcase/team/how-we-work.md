---
seed_id: team-how-we-work
title: How we work
---

# How we work

## Roles

- A member who joins without a role is asked to pick one from a prompt that lists only the free roles; "I'm the Backend" skips the prompt. Either way `claim-persona` records it. A member holds one role at a time. "Switch to QA" releases your current role and claims QA if it is free. If someone else holds QA, you and they swap: you get QA, they get your role, and they are told what changed. If you hold no role, a taken role stays taken. "Release Backend" gives it back.
- Claiming assigns that role's unowned tasks to you and shows the questions waiting for you.

## Tasks

- A task's description holds the context and the Activity log. The external note is its one-line status. The link is its primary Library page. Internal notes hold only the `seed_id`.
- When you change a task, add a dated line to Activity ("2026-08-24 Frontend: opened PR-016; PM reviewed") and keep the external note current.

## Your folder

`docs/team/<role>/` belongs to whoever holds the role.

| File | Who writes | What goes in |
| --- | --- | --- |
| `profile.md` | `claim-persona`, then the owner | Role, areas, who plays it |
| `decisions.md` | The owner | Published decisions others can rely on |
| `notes.md` | The owner | Working notes: intent, timing, things not yet decided |
| `open-threads.md` | Anyone logs; the owner answers | Questions for this role and their answers |

The store is readable by everyone, so this is etiquette, not access control. Don't quote another role's `notes.md` as if it were decided. Ask them.

## Asking a question (`ask-the-team`)

1. **Shared history first.** If `docs/ledgerly/`, the tracker, PR pages, or someone's `decisions.md` answers it, you get the answer with citations.
2. **You hold the owning role.** Your coordinator answers as that role from its notes and decisions. Nothing is routed.
3. **Owner-only questions go to the owner's coordinator.** Intent, timing, a pending decision, or anything only in someone's `notes.md`:
   - Your coordinator logs the thread in the owner's `open-threads.md`.
   - It messages the owner's coordinator with the question, links, and where to reply.
   - The owner's coordinator answers from its member's notes, asks its member if needed, and writes the answer to the thread (and to `decisions.md` if it is a decision).
   - Your coordinator relays the answer, attributed to the owner.
4. **Fallback.** If the owner's coordinator can't be messaged or doesn't reply within the wait time, your coordinator opens a `question` task with the role label, owned by the claimed member, and tells you where the answer will land.
5. **Role unclaimed.** Your coordinator answers from the owner's notes, marks the answer unconfirmed, names the owner, and leaves an unowned `question` task for whoever claims that role.

**Wait time:** provisional, set after the dry runs. Until then, wait one exchange: if the owner's coordinator has not replied by the time your coordinator would otherwise finish its turn, open the `question` task.

## Changes

- Branch as `<role>/<topic>`. Keep a change to one area.
- Say which task a change closes. Get a review from each area you touch (see `ownership.md`).
- Don't loosen a test to go green. The two known failures are tracked tasks.
