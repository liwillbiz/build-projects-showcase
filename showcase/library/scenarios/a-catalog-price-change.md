---
seed_id: lib-scenario-a
title: "Scenario A: catalog price change"
scenario: A
owner_persona: pm
---

# Scenario A: catalog price change

**The change:** move a plan price, for example Scale. **Starts with:** PM. **Pulls in:** Backend, Frontend, QA.

The catalog is one object, `PLAN_PRICE_CENTS` in `lib/plans.ts`. Everything that shows or computes a price reads it, so one edit moves every place at once.

```mermaid
flowchart TD
  Plans["lib/plans.ts<br/>PLAN_PRICE_CENTS"]:::pm
  Cap["lib/dispute-credit.ts<br/>credit cap"]:::backend
  Seed["prisma/seed.ts<br/>stored suggestedCreditCents"]:::backend
  D1043["dsp_1043<br/>stored credit $249 today"]:::backend
  MRR["lib/dashboard.ts<br/>catalogMrrCents"]:::frontend
  Settings["Settings<br/>catalog card"]:::frontend
  Copy["catalogSummary()<br/>Collections and Invoices descriptions,<br/>sidebar callout, MRR card hint"]:::frontend
  Test["tests/plans.test.ts<br/>exact prices"]:::qa

  Plans --> Cap --> Seed --> D1043
  Plans --> MRR
  Plans --> Settings
  Plans --> Copy
  Plans --> Test

  classDef pm fill:#eef2ff,stroke:#4f46e5
  classDef backend fill:#ecfdf5,stroke:#047857
  classDef frontend fill:#fffbeb,stroke:#b45309
  classDef qa fill:#fef2f2,stroke:#b91c1c
```

## What moves

| Place | Owner | What happens |
| --- | --- | --- |
| `lib/dispute-credit.ts` cap | Backend | Caps change at once. A higher Scale price raises the cap on `dsp_1043`. |
| Seed credits | Backend | Stored credits are computed at seed time. They change only after `npm run db:reset`. |
| Dashboard MRR | Frontend | `catalogMrrCents` sums plan prices per customer, so MRR moves. |
| Settings catalog card | Frontend | Reads the catalog. Moves with it. |
| Price copy: Collections and Invoices descriptions, sidebar callout, MRR card hint | Frontend | Reads `catalogSummary()` since PR-014. Moves with it. |
| `tests/plans.test.ts` | QA | Asserts the exact prices, so it fails until updated in the same change. |

## History

- PR-003 created the catalog and the cap.
- PR-001, PR-005, PR-008, and PR-009 typed the prices by hand into the sidebar callout, the Invoices description, the MRR card hint, and the Collections description. A price change would have left all four stale.
- PR-014 replaced all four with `catalogSummary()`. The only literal left is a code comment in `lib/dispute-credit.ts`.

## Tasks

| Task | State |
| --- | --- |
| Catalog price impact analysis | Done |
| Read price copy from the catalog (PR-014) | Done |
| Decide: change the Scale price? | Queued (PM) |

## Ask

- From history: "What breaks if we change the Scale price?"
- Routed to PM: "Please ask the PM: Can we move Scale to $299 this quarter?"
