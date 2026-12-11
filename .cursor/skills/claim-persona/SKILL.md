---
name: claim-persona
description: Let a Project member take, switch, or release one of the five Ledgerly personas (Maya PM, Noor design, Sam frontend, Diego backend, Lena QA), assign that persona's tasks to them, and show what is waiting. Use when a member says "I'm Noor", "I'll be backend", "who's on the team?", "switch to Diego", or "release Sam", or when a member without a persona joins.
---

# Claim a persona

Store paths are relative to the Project store. The roster is `docs/team/roster.md`.

## Show the roster

When the member asks who's on the team, or names nobody: read the roster and list each persona with role and who holds it. Offer the free ones.

## Claim

1. Match what the member said to a persona: a name ("Noor"), a role ("design"), or a label (`persona:design`).
2. Read the roster row.
   - **Unclaimed:** fill "Claimed by" (member name), "Member id" (their tracker member id), and "Since" (today).
   - **Claimed by this member:** say so and go to step 5.
   - **Claimed by someone else:** say who holds it and offer the free personas. Don't take it over.
   A member may hold two personas; add them to both rows.
3. Assign tasks: every task labelled `persona:<x>` with **no owner** goes to this member. Leave tasks owned by anyone else alone.
4. In `docs/team/<persona>/profile.md`, set **Claimed by** to the member's name and today's date.
5. Reply with:
   - "You're <Persona>, <role>." One line on what they own.
   - Their open tasks (not Done), with status.
   - Questions waiting for them: rows in `docs/team/<persona>/open-threads.md` with status `Waiting`, and `question` tasks with their label. For each, offer to answer now.
   - What changed since the seed: tasks whose status changed, new threads, new decisions from other personas.
   - Two questions to try from `docs/team/demo-questions.md`: one answered from history, and one routed to another persona.

## Switch

"Switch to Diego" from a solo member: claim Diego as above (they may hold several). From then on, answer as Diego when a thread is addressed to Diego. Say which persona you are speaking as.

## Release

"Release Sam":

1. Clear the roster row (Claimed by, Member id, Since).
2. Set that persona's open tasks owned by this member back to no owner. Leave Done tasks as they are.
3. Set **Claimed by** in `profile.md` back to "Unclaimed".
4. Confirm in one line.

## Rules

- Only this skill edits `roster.md`.
- Never assign a task that already has an owner.
- The persona's `notes.md` belongs to whoever holds it. Claiming gives this member's coordinator the right to answer from it.
