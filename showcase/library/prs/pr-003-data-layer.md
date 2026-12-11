---
seed_id: "pr-003"
pr: "PR-003"
title: "Add Prisma schema, seed book, and data layer"
status: "Merged"
author: "Diego Ramos"
author_persona: "backend"
reviewers: ["Lena Park"]
branch: "diego/data-layer"
merged_on: "2026-06-09"
sha: "5a38e3b0f2609735ba11de2203e6c5287e32af59"
short_sha: "5a38e3b"
parent: "3482d7c"
scenarios: ["A", "C"]
---

# PR-003: Add Prisma schema, seed book, and data layer

**Author:** Diego Ramos · **Reviewed by:** Lena Park · **Merged:** 2026-06-09 as `5a38e3b` · **Branch:** `diego/data-layer`

## Summary

Prisma on SQLite with a deterministic seed for the Fieldnote book, fixed at the 23 Aug 2026 book date. Adds the plan catalog (Starter $49, Growth $99, Scale $249), money and date helpers, the credit cap used by the seed, and read-only invoice and dispute APIs that filter on `status`.

## Impact

Defines the catalog that scenario A changes, the credit cap that v2 reuses, and the `status` query key that the list APIs read (scenario C).

Scenarios: [A](../scenarios/a-catalog-price-change.md), [C](../scenarios/c-shared-filter-pills.md)

## Files

| File | Added | Removed |
| --- | --- | --- |
| `.cursor/environment.json` | +18 | -0 |
| `.cursor/rules/ledgerly.mdc` | +32 | -0 |
| `.cursor/skills/start-ledgerly/SKILL.md` | +53 | -0 |
| `.cursor/skills/write-prisma-query/SKILL.md` | +37 | -0 |
| `.env.example` | +3 | -0 |
| `AGENTS.md` | +25 | -2 |
| `CHANGELOG.md` | +1 | -0 |
| `README.md` | +32 | -2 |
| `app/api/disputes/[id]/route.ts` | +11 | -0 |
| `app/api/disputes/route.ts` | +10 | -0 |
| `app/api/invoices/[id]/route.ts` | +11 | -0 |
| `app/api/invoices/route.ts` | +11 | -0 |
| `lib/clock.ts` | +11 | -0 |
| `lib/data.ts` | +96 | -0 |
| `lib/dates.ts` | +14 | -0 |
| `lib/dispute-credit.ts` | +16 | -0 |
| `lib/money.ts` | +10 | -0 |
| `lib/plans.ts` | +37 | -0 |
| `lib/prisma.ts` | +13 | -0 |
| `package.json` | +8 | -1 |
| `prisma/schema.prisma` | +75 | -0 |
| `prisma/seed.ts` | +422 | -0 |
| `tests/dispute-credit.test.ts` | +14 | -0 |
| `tests/money.test.ts` | +16 | -0 |
| `tests/plans.test.ts` | +21 | -0 |

## Diff excerpt (`lib/dispute-credit.ts`)

```diff
@@ -0,0 +8,9 @@
+  disputedAmountCents: number;
+  planPriceCents: number;
+}): number {
+  if (input.disputedAmountCents < 0 || input.planPriceCents < 0) {
+    throw new Error("Credit inputs must be non-negative cents.");
+  }
+
+  return Math.min(input.disputedAmountCents, input.planPriceCents);
+}
```

Full diff: `git show 5a38e3b`.

## Testing at `5a38e3b`

| Command | Result |
| --- | --- |
| `npm test` | 6 passed |
| `npm run lint` | Clean |
| `npm run build` | Succeeds |

## Review notes

- **Lena Park:** Seed is deterministic, reran it three times and got the same counts. Money and plans tests pass. Please keep the cap in one place.
- **Diego Ramos:** It is: `suggestDisputeCredit`. The seed calls it, and any API that suggests a credit should too.

## Follow-ups

- ADR 0001
