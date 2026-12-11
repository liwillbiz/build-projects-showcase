---
seed_id: "pr-014"
pr: "PR-014"
title: "Read price copy from the catalog"
status: "Merged"
author: "Frontend"
author_persona: "frontend"
reviewers: ["PM"]
branch: "frontend/catalog-price-copy"
merged_on: "2026-08-17"
sha: "654ce30b4e873667d5a3549f7c029f0575158d3f"
short_sha: "654ce30"
parent: "208ea4e"
scenarios: ["A"]
---

# PR-014: Read price copy from the catalog

**Author:** Frontend · **Reviewed by:** PM · **Merged:** 2026-08-17 as `654ce30` · **Branch:** `frontend/catalog-price-copy`

## Summary

Four places typed the catalog prices by hand: the Collections and Invoices descriptions, the sidebar Collections callout, and the MRR card hint. They now read catalogSummary() in lib/plans.ts, so a catalog change updates all of them.

## Impact

UI copy now moves with the catalog. Found during the scenario A impact analysis, which listed every place that quoted a price.

Scenarios: [A](../scenarios/a-catalog-price-change.md)

## Files

| File | Added | Removed |
| --- | --- | --- |
| `CHANGELOG.md` | +1 | -0 |
| `app/collections/page.tsx` | +2 | -2 |
| `app/invoices/page.tsx` | +2 | -1 |
| `app/page.tsx` | +2 | -1 |
| `components/app-chrome.tsx` | +2 | -1 |
| `lib/plans.ts` | +6 | -1 |
| `tests/plans.test.ts` | +5 | -1 |

## Diff excerpt (`app/collections/page.tsx`)

```diff
@@ -25,9 +25,9 @@
     <div className="mx-auto flex max-w-6xl flex-col gap-6">
       <PageHeader
         eyebrow="Dunning"
         title="Collections"
-        description="Overdue folios as of the 23 Aug 2026 book date. Amounts stay on the catalog — Starter $49, Growth $99, Scale $249."
+        description={`Overdue folios as of the 23 Aug 2026 book date. Amounts stay on the catalog — ${catalogSummary()}.`}
       />
 
       {overdue.length === 0 ? (
         <EmptyState
```

Full diff: `git show 654ce30`.

## Testing at `654ce30`

| Command | Result |
| --- | --- |
| `npm test` | 1 failed, 14 passed (known failure: `tests/suggested-credit-api.test.ts`) |
| `npm run test:a11y` | 7 failed, 83 passed |
| `npm run lint` | Clean |
| `npm run build` | Succeeds |

## Review notes

- **PM:** Good. Any copy that quotes prices should read the catalog.
- **Frontend:** All four now go through catalogSummary(). The only literal left is a code comment in lib/dispute-credit.ts.
