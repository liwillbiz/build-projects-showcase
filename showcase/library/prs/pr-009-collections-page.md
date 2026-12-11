---
seed_id: "pr-009"
pr: "PR-009"
title: "Add Collections page and Nudge endpoint"
status: "Merged"
author: "Sam Okafor"
author_persona: "frontend"
reviewers: ["Maya Chen"]
branch: "sam/collections"
merged_on: "2026-07-20"
sha: "c391c7bf0635d31834ee8c4998297fab7cb3b7f3"
short_sha: "c391c7b"
parent: "a7dc9fa"
scenarios: ["A"]
---

# PR-009: Add Collections page and Nudge endpoint

**Author:** Sam Okafor · **Reviewed by:** Maya Chen · **Merged:** 2026-07-20 as `c391c7b` · **Branch:** `sam/collections`

## Summary

Collections page listing overdue invoices with days past due, plus the Nudge endpoint the PRD describes. Nothing is persisted yet.

## Impact

The page description types the catalog prices as literals, like the Invoices description, the sidebar callout, and the MRR hint before it. If a price changes, this copy goes stale. PR-014 fixed all four.

Scenarios: [A](../scenarios/a-catalog-price-change.md)

## Files

| File | Added | Removed |
| --- | --- | --- |
| `.cursor/skills/draft-collection-email/SKILL.md` | +28 | -0 |
| `AGENTS.md` | +1 | -0 |
| `CHANGELOG.md` | +1 | -0 |
| `app/api/nudge/route.ts` | +44 | -0 |
| `app/collections/loading.tsx` | +11 | -0 |
| `app/collections/page.tsx` | +81 | -0 |
| `components/app-chrome.tsx` | +1 | -0 |

## Diff excerpt (`app/collections/page.tsx`)

```diff
@@ -0,0 +22,15 @@
+  );
+
+  return (
+    <div className="mx-auto flex max-w-6xl flex-col gap-6">
+      <PageHeader
+        eyebrow="Dunning"
+        title="Collections"
+        description="Overdue folios as of the 23 Aug 2026 book date. Amounts stay on the catalog — Starter $49, Growth $99, Scale $249."
+      />
+
+      {overdue.length === 0 ? (
+        <EmptyState
+          title="No overdue invoices"
+          body="Nothing is past due in this book. Open invoices still sit on the invoice list."
+          imageSrc="/images/empty-invoices.svg"
```

Full diff: `git show c391c7b`.

## Testing at `c391c7b`

| Command | Result |
| --- | --- |
| `npm test` | 9 passed |
| `npm run lint` | Clean |
| `npm run build` | Succeeds |

## Review notes

- **Maya Chen:** Matches the PRD's overdue queue. The description quotes prices by hand; fine for now since the catalog isn't moving.

## Follow-ups

- PR-014 price copy from the catalog
