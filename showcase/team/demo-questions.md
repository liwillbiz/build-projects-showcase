---
seed_id: team-demo-questions
title: Questions to try
---

# Questions to try

Ask these in your own words. The first set is answered from shared history, with citations. The second set needs the owner, so each question names the role, and it is routed to that role's coordinator. Keep the role name when you rephrase.

## Answered from history

| Scenario | Ask | Answer comes from |
| --- | --- | --- |
| A | "What breaks if we change the Scale price?" | Scenario A doc and impact graph; PR-009 and PR-014 pages |
| B | "Why does dsp_1043 show $400 when the stored credit is $249?" | "Triage dsp_1043" task; ADR 0002; PR-007, PR-011, PR-012 pages |
| C | "Which commit broke the Overdue filter, and why wasn't it caught?" | PR-006 page: commit, diff excerpt with `params.set("state", …)`, review notes |
| D | "Which color pairs fail contrast, and by how much?" | Contrast audit; PR-010 page |

## Routed to the owner

| Scenario | Ask | Routed to |
| --- | --- | --- |
| A | "Please ask the PM: Can we move Scale to $299 this quarter?" | PM |
| B | "Please ask the Backend: Can we delete the v1 suggested-credit route now?" | Backend |
| C | "Please ask the Frontend: Should the filter fix change FilterPills or the pages and APIs?" | Frontend |
| D | "Please ask the Designer: Can we merge the contrast-token branch now?" | Designer |
| B | "Please ask the QA: Is the red contract test blocking the release?" | QA |

## Then do the work

- B: "Migrate the suggested-credit client to v2." Builds on `backend/suggested-credit-client-v2`.
- C: "Fix the Overdue and Needs review filters, with a regression test."
- D: "Finish the contrast token update" and "Move the donut colors to tokens."

Playing alone? Claim any role but Backend, then ask a Backend question. Backend is unclaimed, so you get an answer from Backend's notes marked unconfirmed, and the question waits in Backend's open threads. Now say "switch to Backend". That releases your first role, claims Backend, and shows the waiting question so you can answer it. You hold one role at a time.
