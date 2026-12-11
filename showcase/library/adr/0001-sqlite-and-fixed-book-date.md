---
seed_id: lib-adr-0001
title: "ADR 0001: SQLite seed book with a fixed book date"
status: Accepted
date: 2026-06-09
author_persona: backend
---

# ADR 0001: SQLite seed book with a fixed book date

**Status:** Accepted, 2026-06-09 (PR-003). **Decided by:** Diego Ramos, with Lena Park.

## Context

Ledgerly needs data that every teammate, reviewer, and test sees the same way. Aging, overdue status, and dashboard windows all depend on "today".

## Decision

- Store data in SQLite through Prisma (`prisma/dev.db`, gitignored). No database server.
- Load it from a deterministic seed (`prisma/seed.ts`) that resets the file on every run.
- Fix "today" at 23 Aug 2026 (`DEMO_AS_OF` in `lib/clock.ts`). Nothing reads `Date.now()`.
- Store money as integer cents. Format with `formatUsd` at the edge.

## Consequences

- Screenshots, totals, and test expectations are stable.
- Anything time-based has to take the book date as input.
- Adding accounts means editing the seed (PR-015 added `prisma/extra-accounts.ts`).
