---
seed_id: lib-overview
title: Ledgerly overview
---

# Ledgerly overview

Ledgerly runs billing operations for Fieldnote Workspace: invoices, the overdue book, customer disputes, and a dashboard. All companies, people, and amounts are fictional. The operator signed in to the app is Avery Quinn.

## Catalog

| Plan | Price |
| --- | --- |
| Starter | $49 |
| Growth | $99 |
| Scale | $249 |

Prices live only in `lib/plans.ts`. Credits are capped at the invoice's plan price (`lib/dispute-credit.ts`).

## Screens

| Screen | Path | Notes |
| --- | --- | --- |
| Dashboard | `/` | MRR, open, collected, and dispute KPIs; revenue chart; dispute donut |
| Invoices | `/invoices` | Status filter pills and search; detail at `/invoices/[id]` |
| Collections | `/collections` | Overdue queue with days past due |
| Disputes | `/disputes` | Status filter pills; detail at `/disputes/[id]` with suggested credit |
| Settings | `/settings` | Workspace, plan catalog, operator |

The book date is fixed at 23 Aug 2026, so totals and aging never drift.

## Team

| Role | Focus | Areas |
| --- | --- | --- |
| PM | Product management | `prds/`, `lib/plans.ts`, `CHANGELOG.md` |
| Designer | Design and accessibility | `app/globals.css`, `components/ui/`, `tests/a11y/` |
| Frontend | Frontend engineering | `app/`, `components/`, `lib/dashboard.ts` |
| Backend | Backend engineering | `prisma/`, `app/api/`, `lib/data.ts`, `lib/dispute-credit.ts`, `lib/disputes/` |
| QA | Quality assurance | `tests/`, Vitest configs, `.github/` |

The full map is in `docs/team/ownership.md`.

## Timeline

| Date | PR | What landed |
| --- | --- | --- |
| 2026-06-01 | PR-001 | App shell and UI primitives (Frontend) |
| 2026-06-04 | PR-002 | Design tokens and status badges (Designer) |
| 2026-06-09 | PR-003 | Schema, seed book, data layer (Backend) |
| 2026-06-15 | PR-004 | Collections Command Center PRD (PM) |
| 2026-06-22 | PR-005 | Invoices and Settings (Frontend) |
| 2026-06-29 | PR-006 | Shared FilterPills and the Disputes list (Frontend) |
| 2026-07-06 | PR-007 | Dispute detail and v1 suggested credit (Backend) |
| 2026-07-13 | PR-008 | Dashboard (Frontend) |
| 2026-07-20 | PR-009 | Collections page (Frontend) |
| 2026-07-27 | PR-010 | WCAG contrast and label checks (QA, with Designer) |
| 2026-08-03 | PR-011 | v2 suggested credit, capped (Backend) |
| 2026-08-05 | PR-012 | Client contract test expecting v2 (QA) |
| 2026-08-10 | PR-013 | Dispute resolution scaffold (Backend) |
| 2026-08-17 | PR-014 | Price copy from the catalog (Frontend) |
| 2026-08-21 | PR-015 | Extra seed accounts (Backend) |

Each row has a page in `docs/ledgerly/prs/`.

## Open work

| Work | Scenario | State |
| --- | --- | --- |
| Migrate the suggested-credit client to v2 | B | Queued; draft on `backend/suggested-credit-client-v2` |
| Overdue and Needs review filters do nothing | C | Queued |
| Contrast token update | D | For review on `designer/contrast-tokens` (light theme only) |
| Donut colors from tokens | D | Queued |
| Finish dispute resolution | E | Queued |

Two test results are expected to fail today. `tests/suggested-credit-api.test.ts` fails until the client moves to v2, and `npm run test:a11y` reports 7 contrast failures.
