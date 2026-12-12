---
name: claim-persona
description: Let a Project member take, switch, or release one of the five Ledgerly roles (PM, Designer, Frontend, Backend, QA), including swapping with the member who holds the role they want, assign that role's tasks to them, and show what is waiting. Use when a member says "I'm the Designer", "I'll be Backend", "who's on the team?", "switch to Backend", or "release Frontend", or when a member without a role joins.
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
   - **Claimed by someone else:** say who holds it. If this member holds no role, offer the free roles and stop; a taken role stays taken. If they hold a role, this is a switch to a taken role: run **Swap**. Release nothing until the other member confirms.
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

"Switch to Backend", "I'm now a Backend engineer", "switch to QA": the member keeps one role, so check the new one, release the current one, then claim the new one.

1. Read the roster and find the role this member holds now. If it is the role they asked for, say so and stop. If they hold none, just run **Claim**.
2. Read the new role's row.
   - **Unclaimed:** run **Release** on the current role, then **Claim** on the new one.
   - **Claimed by someone else:** run **Swap**. The current role stays with this member until the swap is confirmed.
3. After a release and claim, reply with "Released <Old>. You're the <New>." and the Claim reply (a swap replies as **Execute swap** step 4 says). From then on, answer as the new role when a thread is addressed to it. Say which role you are speaking as.

Threads and `question` tasks the member's coordinator was holding for the old role go back to waiting for whoever claims it next; nothing is answered on their behalf.

## Swap

Member A holds role X and asks for role Y, which member B holds. B must agree, and then A gets Y and B gets X in one step. Swap applies only when A holds a role; if A holds none, a taken role stays taken (see Claim). If A and B are the same member, there is nothing to do. If either of them is on two rows, run **Repair** first.

**Request (A's coordinator)**

1. Log a row in `docs/team/<Y>/open-threads.md`: today's date, From "A (X)", Question "Swap request: A (X) asks for Y; B (Y) would take X.", status `Waiting`. If the same request is already `Waiting`, reuse the row.
2. Message B's coordinator the way `ask-the-team` section 2 does for a role claimed by another member: the request word for word, A and A's role, the thread row, and reply-to A's coordinator.
3. Tell A the request is pending: "Asked <B> to swap <Y> for <X>. You're still the <X> until they confirm. If they decline or don't answer, nothing changes." Don't wait past this turn. If B's coordinator can't be messaged, the `Waiting` row is the channel: B's coordinator lists it under "Questions waiting for them" the next time it runs `claim-persona`.

**Answer (B's coordinator)**

On the message, or on finding a swap-request row `Waiting` in B's role thread file, ask B: "<A> (<X>) would like to swap roles with you. You'd become <X>. Swap?"

- **Decline**, or A withdraws: set the row to `Answered` with "Declined" and the date, and tell A's coordinator. Nothing changes.
- **Confirm:** run **Execute swap**. Whichever coordinator holds B's confirmation runs it.
- If B asks to switch to X while A's request is `Waiting`, treat B's ask as the confirmation.
- No answer: the row stays `Waiting`. If A moves to another role or releases in the meantime, the next Execute fails its check and the row expires.

**Execute swap**

1. Check, from a fresh read of the roster: A is on exactly one row, X; B is on exactly one row, Y; and the thread row is still `Waiting`. If not, set the row to `Answered` with "Expired: roles changed", tell both coordinators, and stop with nothing changed.
2. Commit: edit `roster.md` once, changing both rows together (row X gets B's name, member id, and today's date; row Y gets A's). This single write is the swap. The roster never shows a half swap, no member is ever without a role, and no member is ever on two rows. If the write fails, nothing has changed: say so and leave the request `Waiting`.
3. Then, for each of the two roles, bring the rest in line with the roster:
   - `profile.md`: **Claimed by** the new holder and today's date.
   - Tasks: set every open task labelled `persona:<role>` that the previous holder owns to no owner, then give every unowned open `persona:<role>` task to the new holder. Done tasks and tasks owned by anyone else stay as they are.
   - Open threads stay with the role, so each member now sees `Waiting` rows for their new role.
   - Set the swap row to `Answered` with "Swapped" and the date.
4. Reply to each member: "Swapped: you're now the <New>" plus the Claim reply for that role (open tasks, waiting questions, what changed). Message the other coordinator to confirm.

**If a step fails partway.** Before step 2 nothing has changed. After step 2 the roster is right, so never roll it back. Tell both members and both coordinators which step failed, then repeat step 3 for the affected role; it is safe to repeat, because it sets values from the roster and only touches tasks owned by the previous holder. `claim-persona` also repeats it whenever a `profile.md` **Claimed by** disagrees with the roster.

## Release

"Release Frontend":

1. Clear the roster row (Claimed by, Member id, Since).
2. Set that role's open tasks owned by this member, including `question` tasks, back to no owner. Leave Done tasks as they are.
3. Set **Claimed by** in `profile.md` back to "Unclaimed".
4. In `docs/team/<role>/open-threads.md`, leave rows with status `Answered` as they are, and leave `Waiting` rows `Waiting`, so `claim-persona` shows them to the next holder.
5. Confirm in one line.

## Repair

When a `profile.md` **Claimed by** disagrees with the roster, the roster wins: set the profile to match and repeat step 3 of **Execute swap** for that role.

When the roster shows one member on two rows, ask them which role to keep. Run **Release** on the other one, and say what you released. If they don't answer in this turn, change nothing and ask again next time.

## Rules

- Only this skill edits `roster.md`.
- One member, one role at a time. Claim and Switch release the current role only once the new role is confirmed free, or swapped with its holder by agreement.
- A swap changes both roster rows in one edit. Never swap without the other member's confirmation, and never take a role someone else holds.
- Never assign a task that already has an owner.
- A role's `notes.md` belongs to whoever holds it. Claiming gives this member's coordinator the right to answer from it.
