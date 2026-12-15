---
seed_id: lib-start-here
title: Start here
---

# Start here

Ledgerly is the billing and collections app for Fieldnote Workspace. Five team roles have built it since June 2026. Everything in this Project comes from that team's real work: the git history, the pull request pages, the tracked tasks, and each role's notes.

You join as one of the five roles.

## 1. Take a role

Your coordinator asks you to pick from the roles nobody holds yet. Or say it yourself, for example "I'm the Designer". If all five are taken, you can still ask questions without a role. Ask "who's on the team?" to see the roster.

| Role | Focus | Owns |
| --- | --- | --- |
| PM | Product management | Catalog, PRDs, scope |
| Designer | Design and accessibility | Tokens, themes, accessibility |
| Frontend | Frontend engineering | Pages, shared components, dashboard |
| Backend | Backend engineering | Schema, seed, APIs, dispute credit |
| QA | Quality assurance | Tests, the a11y suite, release checks |

Your role's open tasks are assigned to you, and any questions waiting for that role are shown.

Every seeded task is complete when you open it: the description has the outcome, evidence, verification, worked notes, follow-ups, and a short dated Activity log; the external note is a one-line status; and one link opens the primary page in `docs/ledgerly/`. Other pages the description cites are plain store paths. The `seed_id` lives only in the task's internal notes.

## 2. Pick a scenario

Each scenario is a change in one area that affects other people's areas.

| Scenario | The change | Who makes the change | Then affects |
| --- | --- | --- | --- |
| [A. Catalog price change](scenarios/a-catalog-price-change.md) | Change the Scale price | PM | Backend, Frontend, QA |
| [B. Suggested credit v1 to v2](scenarios/b-suggested-credit-v2.md) | Move the client to the capped v2 API | Backend | Frontend, QA |
| [C. Shared FilterPills](scenarios/c-shared-filter-pills.md) | Fix the Overdue and Needs review filters | Frontend | Backend, QA |
| [D. Contrast tokens](scenarios/d-contrast-tokens.md) | Make every text color pass 4.5:1 | Designer | Frontend, QA |

## 3. Ask the team

Ask your coordinator anything about the team's work. If the shared history answers the question, you get the answer with citations. If only the owner would know, for example their intent, timing, or a decision they haven't published, the question goes to the owner's coordinator and the answer comes back attributed to them.

Try the questions in [`docs/team/demo-questions.md`](../team/demo-questions.md).

## Where things are

| Path | What it holds |
| --- | --- |
| [`docs/ledgerly/overview.md`](overview.md) | Product, team, and timeline |
| [`docs/ledgerly/architecture.md`](architecture.md) | How the app is put together |
| [`docs/ledgerly/data-model.md`](data-model.md) | Schema |
| [`docs/ledgerly/runbook.md`](runbook.md) | Run, seed, test |
| [`docs/ledgerly/prs/`](prs/index.md) | One page per merged pull request, each citing its real commit |
| [`docs/ledgerly/adr/`](adr/0001-sqlite-and-fixed-book-date.md) | Architecture decisions |
| [`docs/team/`](../team/roster.md) | Roster, ownership, how we work, and one folder per role |
