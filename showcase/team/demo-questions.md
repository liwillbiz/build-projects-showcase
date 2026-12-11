---
seed_id: team-demo-questions
title: Questions to try
---

# Questions to try

Ask these in your own words. The first set is answered from shared history, with citations. The second set needs the owner, so it is routed to that persona's coordinator.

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
| A | "Can we move Scale to $299 this quarter?" | Maya |
| B | "Can we delete the v1 suggested-credit route now?" | Diego |
| C | "Should the filter fix change FilterPills or the pages and APIs?" | Sam |
| D | "Can we merge Noor's contrast-token branch now?" | Noor |
| B | "Is the red contract test blocking the release?" | Lena |

## Then do the work

- B: "Migrate the suggested-credit client to v2." Builds on `diego/suggested-credit-client-v2`.
- C: "Fix the Overdue and Needs review filters, with a regression test."
- D: "Finish the contrast token update" and "Move the donut colors to tokens."
- E: "Finish dispute resolution."

Playing alone? Claim one persona, ask a routed question, then "switch to Diego" and answer it.
