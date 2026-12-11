---
seed_id: lib-architecture
title: Architecture
---

# Architecture

Ledgerly is a single Next.js App Router app. Pages are server components that read through `lib/data.ts`, which wraps Prisma on a local SQLite file. There is no auth and no external service.

```mermaid
flowchart LR
  subgraph Browser
    Pages["Pages<br/>dashboard, invoices, collections,<br/>disputes, settings"]
    Pills["FilterPills<br/>(writes ?state=)"]
    Panel["SuggestedCredit panel"]
  end

  subgraph Server["Next.js server"]
    Data["lib/data.ts"]
    Dash["lib/dashboard.ts<br/>(window math, donut colors)"]
    Plans["lib/plans.ts<br/>(catalog)"]
    Cap["lib/dispute-credit.ts<br/>(cap at plan price)"]
    Client["lib/disputes/suggested-credit-api.ts<br/>(selects v1)"]
    APIs["/api/invoices, /api/disputes<br/>(read ?status=)"]
    V1["/api/v1/.../suggested-credit<br/>(uncapped)"]
    V2["/api/v2/.../suggested-credit<br/>(capped)"]
    Resolve["/api/disputes/[id]/resolve<br/>(501)"]
  end

  DB[("SQLite<br/>prisma/dev.db")]

  Pages --> Data
  Pills -. "query string" .-> Pages
  Panel --> Client
  Client --> V1
  Client -. "after migration" .-> V2
  V2 --> Cap
  Cap --> Plans
  Data --> Dash
  Dash --> Plans
  APIs --> Data
  V1 --> Data
  V2 --> Data
  Data --> DB
```

## Where each scenario sits

| Scenario | Seam |
| --- | --- |
| A | `lib/plans.ts` feeds the credit cap, seed credits, dashboard MRR, Settings, and the Collections copy |
| B | `SUGGESTED_CREDIT_API_VERSION` in the client picks v1 or v2 |
| C | FilterPills writes `state`; the pages, APIs, and header search read `status` |
| D | Tokens in `app/globals.css`; the donut uses literal hex values in `lib/dashboard.ts` |
| E | `lib/disputes/resolve.ts`, the resolve route, and the Resolution panel |

## Conventions

- Money is integer cents, formatted with `formatUsd` at the edge.
- Dates are aged against `DEMO_AS_OF` (23 Aug 2026), never `Date.now()`.
- The seed is deterministic and safe to re-run (`npm run db:reset`).
