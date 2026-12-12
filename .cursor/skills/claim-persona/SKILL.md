---
name: claim-persona
description: Let a Project member take, switch, or release one of the five Ledgerly roles (PM, Designer, Frontend, Backend, QA), assign that role's tasks to them, and show what is waiting. Use when a member says "I'm the Designer", "I'll be Backend", "who's on the team?", "switch to Backend", or "release Frontend", or when a member without a role joins.
---

# Claim a role

Store paths are relative to the Project store. The roster is `docs/team/roster.md`.

## Show the roster

When the member asks who's on the team, or names nobody: read the roster and list each role with its focus and who holds it. Offer the free ones.

If the roster shows one member on two rows (possible in Projects seeded before the one-role rule), run **Repair** below.

## Claim

1. Match what the member said to a role: `"PM"` / `"product manager"`, `"Designer"` / `"design"`, `"Frontend"`, `"Backend"`, `"QA"`, or a label (`persona:pm`, `persona:designer`, `persona:frontend`, `persona:backend`, `persona:qa`).
2. Read the roster row.
   - **Unclaimed:** if this member holds a different role, run **Release** on it first and say "Released <Old>" in the reply, without asking for confirmation. Then fill "Claimed by" (member name), "Member id" (their tracker member id), and "Since" (today).
   - **Claimed by this member:** say so and go to step 5.
   - **Claimed by someone else:** say who holds it and offer the free roles. Don't take it over, and don't release the member's current role.
   A member holds one role at a time, so no two rows ever carry the same member.
3. Assign tasks: every task labelled `persona:<role>` with **no owner** goes to this member. Leave tasks owned by anyone else alone.
4. In `docs/team/<role>/profile.md`, set **Claimed by** to the member's name and today's date.
5. Reply with:
   - "You're the <Role>." One line on what they own.
   - Their open tasks (not Done), with status.
   - Questions waiting for them: rows in `docs/team/<role>/open-threads.md` with status `Waiting`, and `question` tasks with their label. For each, offer to answer now: write the answer in the thread row and close any fallback `question` task, as `ask-the-team` section 3, steps 2 and 4, describe.
   - What changed since the seed: tasks whose status changed, new threads, new decisions from other roles.
   - Two questions to try from `docs/team/demo-questions.md`: one answered from history, and one routed to another role.

## Switch

"Switch to Backend", "I'm now a Backend engineer", "switch to QA": the member keeps one role, so check the new one is free, release the current one, then claim the new one.

1. Read the roster and find the role this member holds now. If it is the role they asked for, say so and stop. If they hold none, just run **Claim**.
2. Read the new role's row. If someone else holds it, say who, offer the free roles, and stop. Keep the member's current role; release nothing.
3. Run **Release** on the current role.
4. Run **Claim** on the new role (the row is free, and nothing is left to release).
5. Reply with "Released <Old>. You're the <New>." and the Claim reply. From then on, answer as the new role when a thread is addressed to it. Say which role you are speaking as.

Threads and `question` tasks the member's coordinator was holding for the old role go back to waiting for whoever claims it next; nothing is answered on their behalf.

## Release

"Release Frontend":

1. Clear the roster row (Claimed by, Member id, Since).
2. Set that role's open tasks owned by this member, including `question` tasks, back to no owner. Leave Done tasks as they are.
3. Set **Claimed by** in `profile.md` back to "Unclaimed".
4. In `docs/team/<role>/open-threads.md`, leave rows with status `Answered` as they are, and leave `Waiting` rows `Waiting`, so `claim-persona` shows them to the next holder.
5. Confirm in one line.

## Repair

When the roster shows one member on two rows, ask them which role to keep. Run **Release** on the other one, and say what you released. If they don't answer in this turn, change nothing and ask again next time.

## Rules

- Only this skill edits `roster.md`.
- One member, one role at a time. Claim and Switch release the current role only once the new role is confirmed free.
- Never assign a task that already has an owner.
- A role's `notes.md` belongs to whoever holds it. Claiming gives this member's coordinator the right to answer from it.
