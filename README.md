# Ledgerly

Billing and collections operations for Fieldnote Workspace: invoices, an overdue book, customer disputes with catalog-capped credits, and a dashboard. All data is fictional. The catalog is Starter **$49**, Growth **$99**, and Scale **$249**.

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

## License

Apache License, Version 2.0. See [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE).
