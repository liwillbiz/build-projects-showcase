---
name: claim-persona
description: Let a Project member take, switch, or release one of the five Ledgerly roles (PM, Designer, Frontend, Backend, QA), including swapping with the member who holds the role they want, assign that role's tasks to them, and show what is waiting. Use when a member says "I'm the Designer", "I'll be Backend", "who's on the team?", "switch to Backend", or "release Frontend", or when a member without a role joins (then ask with an interactive prompt that lists only the free roles).
---

# Claim a role

Store paths are relative to the Project store. The roster is `docs/team/roster.md`.

## Join (member has no role yet)

Run this when a member joins or runs this skill without naming a role. The roster is the only source of truth for who holds what; `profile.md` and the tracker follow it.

1. Read `docs/team/roster.md` and find the rows held by this member (match **Member id**).
   - **They already hold a role:** don't ask. Say "You're the <Role>." and show the Claim reply (step 5). Changing roles happens only when they ask (**Switch**).
   - **The roster is missing:** the Project isn't seeded. Run `seed-project` (or tell the member the coordinator must) and stop.
2. Build the free list: roster rows whose **Claimed by** is `Unclaimed`, in roster order. Taken roles are never shown as choices.
3. Ask once with `AskQuestion`, single-select (`allow_multiple` false): "Which role do you want on this team?" One option per free role, labelled `<Role> - <Focus>` (the option id is the role key: `pm`, `designer`, `frontend`, `backend`, `qa`). Add no other roles and no "Other" text of your own. If exactly one role is free, the tool needs two options, so add "Skip for now". Don't ask in plain text.
4. Run **Claim** with the answer. Before writing, re-read that roster row: if someone took it in the meantime, say who and ask again with the refreshed free list. "Skip for now" or no answer leaves the roster unchanged; say `ask-the-team` works without a role and they can claim later.
5. **All five roles are taken:** don't ask and don't invent a role. Say who holds each role, and that a member with no role can't take a held one. Offer: keep going with no role (`ask-the-team` still answers from shared history), or ask a holder to say "release <Role>" or to swap, after which they can run this again.

If `AskQuestion` isn't available in this session, list the free roles in text and take the reply as a normal **Claim**.

## Show the roster

When the member asks who's on the team, or names nobody: read the roster and list each role with its focus and who holds it. If they hold no role, continue with **Join** step 3 (or step 5 when none are free).

If the roster shows one member on two rows (possible in Projects seeded before the one-role rule), run **Repair** below.

## Claim

1. Match what the member said (or chose in the **Join** prompt) to a role: `"PM"` / `"product manager"`, `"Designer"` / `"design"`, `"Frontend"`, `"Backend"`, `"QA"`, or a label (`persona:pm`, `persona:designer`, `persona:frontend`, `persona:backend`, `persona:qa`).
2. Read the roster row.
   - **Unclaimed:** if this member holds a different role, run **Release** on it first and say "Released <Old>" in the reply. Then fill "Claimed by" (member name), "Member id" (their tracker member id), and "Since" (today).
   - **Claimed by this member:** say so and go to step 5.
   - **Claimed by someone else:** say who holds it. If this member holds no role, run **Join** steps 2 to 5 with the refreshed free list and stop; a taken role stays taken. If they hold a role, this is a switch to a taken role: run **Swap**.
   A member holds one role at a time, so no two rows ever carry the same member.
3. Assign tasks: every task labelled `persona:<role>` with **no owner** goes to this member. Leave tasks owned by anyone else alone.
4. In `docs/team/<role>/profile.md`, set **Claimed by** to the member's name and today's date.
5. Reply with:
   - "You're the <Role>." One line on what they own.
   - Their open tasks (not Done), with status.
   - Questions waiting for them: rows in `docs/team/<role>/open-threads.md` with status `Waiting`, and `question` tasks with their label. For each, offer to answer now: write the answer in the thread row and close any fallback `question` task, as `ask-the-team` section 3, steps 2 and 4, describe.
   - Notices: rows in `docs/team/<role>/open-threads.md` with status `Notice` that are addressed to this member (see **Swap**). Tell them what happened, then set the row's status to `Seen`.
   - What changed since the seed: tasks whose status changed, new threads, new decisions from other roles.
   - Two questions to try from `docs/team/demo-questions.md`: one answered from history, and one routed to another role.

## Switch

"Switch to Backend", "I'm now a Backend engineer", "switch to QA": the member keeps one role, so check the new one, release the current one, then claim the new one.

1. Read the roster and find the role this member holds now. If it is the role they asked for, say so and stop. If they hold none, just run **Claim**.
2. Read the new role's row.
   - **Unclaimed:** run **Release** on the current role, then **Claim** on the new one.
   - **Claimed by someone else:** run **Swap**.
3. After a release and claim, reply with "Released <Old>. You're the <New>." and the Claim reply (a swap replies as **Swap** step 5 says). From then on, answer as the new role when a thread is addressed to it. Say which role you are speaking as.

Threads and `question` tasks the member's coordinator was holding for the old role go back to waiting for whoever claims it next; nothing is answered on their behalf.

## Swap

Member A holds role X and asks for role Y, which member B holds. A gets Y and B gets X, in one step, with no confirmation needed from B. B is told afterwards. Swap applies only when A holds a role; if A holds none, a taken role stays taken (see Claim). If A and B are the same member, there is nothing to do. If either of them is on two rows, run **Repair** first.

1. Check, from a fresh read of the roster: A is on exactly one row, X, and B is on exactly one row, Y. If not, stop with nothing changed and start again from **Switch** step 1 with what the roster shows now.
2. Commit: edit `roster.md` once, changing both rows together (row X gets B's name, member id, and today's date; row Y gets A's). This single write is the swap. The roster never shows a half swap, no member is ever without a role, and no member is ever on two rows. If the write fails, nothing has changed: say so.
3. Then, for each of the two roles, bring the rest in line with the roster:
   - `profile.md`: **Claimed by** the new holder and today's date.
   - Tasks: set every open task labelled `persona:<role>` that the previous holder owns to no owner, then give every unowned open `persona:<role>` task to the new holder. Done tasks and tasks owned by anyone else stay as they are.
   - Open threads stay with the role, so each member now sees the `Waiting` rows for their new role.
4. Tell B, as a notification and not a question. Log one row in `docs/team/<X>/open-threads.md` (B's new role): today's date, From "A (switched to Y)", Question "Notice for B: your role changed from Y to X because A switched to Y. Y's open tasks moved to A, and Y's threads stay with Y, which A now holds.", status `Notice`. If the same notice row already exists, reuse it. Then message B's coordinator the way `ask-the-team` section 2 does for a role claimed by another member, with the same text and the thread row, and say no reply is needed. B's coordinator tells B and sets the row to `Seen`. If it can't be reached, the row waits: `claim-persona` shows it under "Notices" the next time it runs for B.
5. Reply to A: "Swapped: you're now the <Y>. <B> is now the <X> and has been told." plus the Claim reply for Y (open tasks, waiting questions, what changed).

**If a step fails partway.** Before step 2 nothing has changed. After step 2 the roster is right, so never roll it back. Tell A which step failed, then repeat steps 3 and 4 for the affected role. They are safe to repeat: they set values from the roster, only touch tasks owned by the previous holder, and reuse an existing notice row. `claim-persona` also repeats step 3 whenever a `profile.md` **Claimed by** disagrees with the roster.

## Release

"Release Frontend":

1. Clear the roster row (Claimed by, Member id, Since).
2. Set that role's open tasks owned by this member, including `question` tasks, back to no owner. Leave Done tasks as they are.
3. Set **Claimed by** in `profile.md` back to "Unclaimed".
4. In `docs/team/<role>/open-threads.md`, leave rows with status `Answered` as they are, and leave `Waiting` rows `Waiting`, so `claim-persona` shows them to the next holder.
5. Confirm in one line.

## Repair

When a `profile.md` **Claimed by** disagrees with the roster, the roster wins: set the profile to match and repeat step 3 of **Swap** for that role.

When the roster shows one member on two rows, ask them which role to keep. Run **Release** on the other one, and say what you released. If they don't answer in this turn, change nothing and ask again next time.

## Rules

- Only this skill edits `roster.md`.
- The role prompt lists only roster rows that are `Unclaimed`, never asks a member who already holds a role, and never offers a role that isn't a roster row.
- One member, one role at a time. Claim and Switch release the current role only once the new role is known to be free, or swapped with its holder.
- A swap changes both roster rows in one edit, and only for a member who already holds a role. A member with no role never takes a role someone else holds.
- Never assign a task that already has an owner.
- A role's `notes.md` belongs to whoever holds it. Claiming gives this member's coordinator the right to answer from it.
