---
seed_id: "pr-014"
pr: "PR-014"
title: "Read price copy from the catalog"
status: "Merged"
author: "Sam Okafor"
author_persona: "frontend"
reviewers: ["Maya Chen"]
branch: "sam/catalog-price-copy"
merged_on: "2026-08-17"
sha: "952f713b210a8c58db87216cb431ae4bbf074015"
short_sha: "952f713"
parent: "eb76c77"
scenarios: ["A"]
---

# PR-014: Read price copy from the catalog

**Author:** Sam Okafor · **Reviewed by:** Maya Chen · **Merged:** 2026-08-17 as `952f713` · **Branch:** `sam/catalog-price-copy`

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

Full diff: `git show 952f713`.

## Testing at `952f713`

| Command | Result |
| --- | --- |
| `npm test` | 1 failed, 14 passed (known failure: `tests/suggested-credit-api.test.ts`) |
| `npm run test:a11y` | 7 failed, 83 passed |
| `npm run lint` | Clean |
| `npm run build` | Succeeds |

## Review notes

- **Maya Chen:** Good. Any copy that quotes prices should read the catalog.
- **Sam Okafor:** All four now go through catalogSummary(). The only literal left is a code comment in lib/dispute-credit.ts.
