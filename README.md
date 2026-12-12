# Ledgerly

Billing and collections operations for Fieldnote Workspace: invoices, an overdue book, customer disputes with catalog-capped credits, and a dashboard. All data is fictional. The catalog is Starter **$49**, Growth **$99**, and Scale **$249**.

## Use it as a Grok Build Project

Ledgerly doubles as a showcase for Grok Build Projects. Five team roles built it from June to August 2026, and everything they left behind is real: one commit per pull request on `main`, two unmerged branches, a page per PR, tracked tasks with worked descriptions and activity logs, and each role's decisions and notes.

1. Create a Project with this repo.
2. The first coordinator to read `AGENTS.md` seeds the Project once (`seed-project`): docs go to `docs/ledgerly/` and `docs/team/` in the Project store, and 18 tasks go to the tracker.
3. Optional: the seeding member gets one yes/no question about creating real GitHub pull requests for the history in their own copy of this repo. On yes, task and Library PR links open real diffs: PR-002 to PR-015 show as merged into a separate `showcase/history` branch, and the two open branches as open PRs into that same branch, so merging one never changes `main`. The default is no: nothing is written to GitHub and the Library PR pages work as before. The coordinator opens the PRs with ManagePullRequest, passing `skip_branch_prefix_check: true` (the branches carry role names such as `designer/…`, not `cursor/…`) and an explicit `base_branch` of `showcase/history`; `.cursor/skills/seed-project/github-prs.md` has the full procedure. Copies made from a template lack the history, so the PRs can't be created there.
4. Invite two to four people. Each claims a role ("I'm the Designer") to take a persona (`claim-persona`).
5. Play a scenario from `docs/ledgerly/start-here.md`, and ask the questions in `docs/team/demo-questions.md`.

No Linear, plugins, MCP servers, or extra environment setup.

| Role | Focus | Leads scenario |
| --- | --- | --- |
| PM | Product management | A. Catalog price change |
| Designer | Design and accessibility | D. Contrast tokens |
| Frontend | Pages and components | C. Shared FilterPills |
| Backend | Schema, seed, and APIs | B. Suggested credit v1 to v2 |
| QA | Tests and release checks | Checks every scenario |

### How a question gets answered

`ask-the-team` answers from shared history when it can, and otherwise asks the owner's coordinator.

```mermaid
sequenceDiagram
  participant M as Member (asker)
  participant C1 as Asker's coordinator
  participant L as Library + tracker
  participant C2 as Owner's coordinator
  M->>C1: Question
  C1->>L: Search docs, tasks, PR pages, decisions.md
  alt Shared history answers it
    C1-->>M: Answer + citations
  else Owner-specific
    C1->>L: Log thread in owner's open-threads.md
    C1->>C2: Direct message
    C2->>L: Read own notes.md, write answer to thread
    C2-->>C1: Reply
    C1-->>M: Answer, attributed to owner
  end
  Note over C1,L: No reply or no channel: a tracked "question" task owned by the claimed member
```

### What's in `showcase/`

| Path | Seeds |
| --- | --- |
| `showcase/library/` | `docs/ledgerly/`: overview, architecture, data model, scenarios A–D, ADRs, runbook, PR pages |
| `showcase/team/` | `docs/team/`: roster, ownership, how we work, questions to try, one folder per persona |
| `showcase/tasks.yaml` | Tracker tasks and labels. Each task sets `title`, `status`, `labels`, `description`, `external_notes`, `doc` (one primary Library page), and `activity` (a short dated log); `seed_id` goes only to the tracker's internal notes |
| `showcase/media/` | `media/ledgerly/`: screenshots |
| `showcase/canvases/` | Not seeded yet. Optional presenter views (a scenarios canvas and a start-here canvas) with demo prompts and expected answers. See `showcase/canvases/README.md` |
| `showcase/check.mjs` | Validates the seed against this clone's history: `node showcase/check.mjs` |

## Demo scenarios

Four scenarios are seeded from `showcase/library/scenarios/`; the questions come from `showcase/team/demo-questions.md`. QA touches every one.

| Scenario | What happens | Roles | From history | Routed to a teammate |
| --- | --- | --- | --- | --- |
| A. Catalog price change | Moving a plan price, such as Scale, ripples from `lib/plans.ts` into the credit cap, seed credits, dashboard MRR, price copy, and `tests/plans.test.ts`. | PM (leads), Backend, Frontend, QA | "What breaks if we change the Scale price?" | PM: "Can we move Scale to $299 this quarter?" |
| B. Suggested credit v1 to v2 | The suggested-credit client still selects v1, so `dsp_1043` shows $400 against a stored credit of $249 and the v2 contract test is red. | Backend (leads), Frontend, QA | "Why does dsp_1043 show $400 when the stored credit is $249?" | Backend: "Can we delete the v1 suggested-credit route now?" QA: "Is the red contract test blocking the release?" |
| C. Shared FilterPills | Overdue and Needs review show every row: `FilterPills` writes `?state=` while pages and APIs read `?status=`, and no test covers list filtering. | Frontend (leads), Backend, QA | "Which commit broke the Overdue filter, and why wasn't it caught?" | Frontend: "Should the filter fix change FilterPills or the pages and APIs?" |
| D. Contrast tokens | `npm run test:a11y` reports seven failing contrast pairs. The token fix is on a branch, and the dispute donut's literal hex colors would be left behind. | Designer (leads), Frontend, QA | "Which color pairs fail contrast, and by how much?" | Designer: "Can we merge the contrast-token branch now?" |

## Run it

Requires Node.js 20 or later. No database server, Docker, or `.env` file is needed.

```bash
npm install
npm run setup   # prisma generate + seed the SQLite book
npm run dev     # http://localhost:43173
```

## Test it

```bash
npm test           # unit and route tests
npm run test:a11y  # WCAG contrast and label checks
npm run lint
```

`tests/suggested-credit-api.test.ts` fails until the suggested-credit client moves from the v1 to the v2 API. `npm run test:a11y` fails on contrast until the token update lands. Both are tracked as open work.

## Stack

Next.js (App Router), React, Tailwind CSS, Prisma on SQLite (`prisma/dev.db`, created by the seed), Recharts, and Vitest.

| Path | What lives there |
| --- | --- |
| `app/` | Pages (dashboard, invoices, collections, disputes, settings) and API routes |
| `components/` | Shared components and `components/ui` primitives |
| `lib/` | Catalog, money, dates, data access, dispute credit, dashboard math |
| `prisma/` | Schema and the deterministic seed book |
| `prds/` | Product requirements |
| `tests/` | Vitest suites; `tests/a11y` runs separately |

The book date is fixed at 23 Aug 2026 (`lib/clock.ts`) so totals, aging, and screenshots stay stable.

## Troubleshoot

| Problem | What to do |
| --- | --- |
| Empty dashboard | Run `npm run db:reset`. |
| Missing Prisma client | Run `npx prisma generate`, then `npx prisma db seed`. |
| Port 43173 already in use | Stop the previous development server. |

## Credits

Ledgerly began as a copy of the xai-org/customer-education-workshops workshop app.

## License

Apache License, Version 2.0. See [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE).
