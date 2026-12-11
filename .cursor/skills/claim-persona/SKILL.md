---
name: claim-persona
description: Let a Project member take, switch, or release one of the five Ledgerly roles (PM, Designer, Frontend, Backend, QA), assign that role's tasks to them, and show what is waiting. Use when a member says "I'm the Designer", "I'll be Backend", "who's on the team?", "switch to Backend", or "release Frontend", or when a member without a role joins.
---

# Claim a role

Store paths are relative to the Project store. The roster is `docs/team/roster.md`.

## Show the roster

When the member asks who's on the team, or names nobody: read the roster and list each role with its focus and who holds it. Offer the free ones.

## Claim

1. Match what the member said to a role: `"PM"` / `"product manager"`, `"Designer"` / `"design"`, `"Frontend"`, `"Backend"`, `"QA"`, or a label (`persona:pm`, `persona:designer`, `persona:frontend`, `persona:backend`, `persona:qa`).
2. Read the roster row.
   - **Unclaimed:** fill "Claimed by" (member name), "Member id" (their tracker member id), and "Since" (today).
   - **Claimed by this member:** say so and go to step 5.
   - **Claimed by someone else:** say who holds it and offer the free roles. Don't take it over.
   A member may hold two roles; add them to both rows.
3. Assign tasks: every task labelled `persona:<role>` with **no owner** goes to this member. Leave tasks owned by anyone else alone.
4. In `docs/team/<role>/profile.md`, set **Claimed by** to the member's name and today's date.
5. Reply with:
   - "You're the <Role>." One line on what they own.
   - Their open tasks (not Done), with status.
   - Questions waiting for them: rows in `docs/team/<role>/open-threads.md` with status `Waiting`, and `question` tasks with their label. For each, offer to answer now.
   - What changed since the seed: tasks whose status changed, new threads, new decisions from other roles.
   - Two questions to try from `docs/team/demo-questions.md`: one answered from history, and one routed to another role.

## Switch

"Switch to Backend" from a solo member: claim Backend as above (they may hold several). From then on, answer as Backend when a thread is addressed to Backend. Say which role you are speaking as.

## Release

"Release Frontend":

1. Clear the roster row (Claimed by, Member id, Since).
2. Set that role's open tasks owned by this member back to no owner. Leave Done tasks as they are.
3. Set **Claimed by** in `profile.md` back to "Unclaimed".
4. Confirm in one line.

## Rules

- Only this skill edits `roster.md`.
- Never assign a task that already has an owner.
- A role's `notes.md` belongs to whoever holds it. Claiming gives this member's coordinator the right to answer from it.
