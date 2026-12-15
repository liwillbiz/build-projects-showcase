<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Ledgerly

Fictional billing ops app for Fieldnote Workspace. Operator Avery Quinn. No auth. No real companies.

## Grok Build Projects

This repo seeds a Grok Build Project with a five-role team's shared history. In a Project:

> Read `docs/ledgerly/.seed.json` in the Project store. If it is missing, run `seed-project`. If it exists and its `github_prs.mode` is `creating`, a GitHub PR run stopped partway: run `seed-project` to finish it. If it exists and its `seed_version` is older than `showcase/seed.json`'s, run `seed-project` to upgrade it. Otherwise skip seeding and run `claim-persona` for this member if they have not claimed one (it asks with a single-select prompt listing only the free roles). For questions about the team's work, use `ask-the-team`. Create GitHub pull requests for the history only after the seeding member explicitly says yes to `seed-project`'s one question; with no answer, create none.

| Role | Focus | Label |
| --- | --- | --- |
| PM | Product management | `persona:pm` |
| Designer | Design and accessibility | `persona:designer` |
| Frontend | Pages, components, dashboard | `persona:frontend` |
| Backend | Schema, seed, APIs, dispute credit | `persona:backend` |
| QA | Tests and release checks | `persona:qa` |

The seed lives in `showcase/` (`node showcase/check.mjs` validates it). `showcase/canvases/` holds optional presenter views that the seed does not create yet; they are never a source for `ask-the-team`. Product work follows the rest of this file.

Catalog prices are fixed: Starter **$49**, Growth **$99**, Scale **$249** (`lib/plans.ts`). Never invent a fourth price, live ARR, or a real customer name.

## Install, seed, run

```bash
npm install
npm run setup   # prisma generate + seed
npm run dev     # port 43173, not 3000
```

The SQLite file is `prisma/dev.db` (gitignored); the URL is hardcoded in `prisma/schema.prisma`. The seed runs `prisma db push` first and reloads deterministic data, so it is safe to re-run. The book date is **2026-08-23**.

## Tests

- `npm test` runs unit and route tests. `tests/suggested-credit-api.test.ts` fails until the suggested-credit client moves to v2.
- `npm run test:a11y` runs WCAG contrast and label checks separately. It fails on contrast until the token update lands.

Do not loosen or skip a test to make the suite green.

## Product constraints

- Prices only from `lib/plans.ts`. Format money with `formatUsd`; store cents.
- Customer names only from `prisma/seed.ts` and `prisma/extra-accounts.ts`. Emails use `.example`.
- Age anything against `DEMO_AS_OF` in `lib/clock.ts`, never `Date.now()`.
- Comments in code must not cite Slack, GitHub, or issue-tracker URLs.

## Agents and skills

| Path | Role |
| --- | --- |
| `.cursor/agents/ledgerly-reviewer.md` | Read-only review after code changes. Confirms the work runs. |
| `.cursor/agents/change-reviewer.md` | Diff inspection with high, warning, and suggestion findings. |
| `.cursor/skills/start-ledgerly/` | Start the app, seeding only when needed |
| `.cursor/skills/add-dashboard-widget/` | Add an on-brand KPI card or panel |
| `.cursor/skills/draft-collection-email/` | Draft a dunning or dispute email from seed data |
| `.cursor/skills/write-prisma-query/` | Invoice, dispute, and customer queries against the seed |
| `.cursor/skills/seed-project/` | Seed the Project store and tracker from `showcase/`, once; optionally mirror the history as GitHub PRs |
| `.cursor/skills/claim-persona/` | Join with a free-role prompt, switch, or release a persona |
| `.cursor/skills/ask-the-team/` | Answer from shared history, or route to the owner's coordinator |
