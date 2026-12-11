---
seed_id: "pr-005"
pr: "PR-005"
title: "Add invoices list and detail, and Settings"
status: "Merged"
author: "Sam Okafor"
author_persona: "frontend"
reviewers: ["Diego Ramos"]
branch: "sam/invoices"
merged_on: "2026-06-22"
sha: "6e7a0c157da998e5c8a2d33a60238e55acd1e3ba"
short_sha: "6e7a0c1"
parent: "3969b25"
scenarios: ["C"]
---

# PR-005: Add invoices list and detail, and Settings

**Author:** Sam Okafor · **Reviewed by:** Diego Ramos · **Merged:** 2026-06-22 as `6e7a0c1` · **Branch:** `sam/invoices`

## Summary

Invoices list with search, the invoice table, the invoice detail page with the collection-note draft, and Settings with the workspace and plan catalog.

## Impact

The Invoices list reads `?status=`, matching `/api/invoices`.

Scenarios: [C](../scenarios/c-shared-filter-pills.md)

## Files

| File | Added | Removed |
| --- | --- | --- |
| `CHANGELOG.md` | +1 | -0 |
| `app/invoices/[id]/page.tsx` | +150 | -0 |
| `app/invoices/loading.tsx` | +11 | -0 |
| `app/invoices/page.tsx` | +54 | -0 |
| `app/settings/page.tsx` | +85 | -0 |
| `components/app-chrome.tsx` | +2 | -0 |
| `components/copy-button.tsx` | +28 | -0 |
| `components/invoice-table.tsx` | +85 | -0 |
| `components/search-field.tsx` | +55 | -0 |
| `lib/collection-note.ts` | +14 | -0 |

## Diff excerpt (`app/invoices/page.tsx`)

```diff
@@ -0,0 +11,15 @@
+
+export default async function InvoicesPage({
+  searchParams,
+}: {
+  searchParams: Promise<{ status?: string; q?: string }>;
+}) {
+  const params = await searchParams;
+  const status = params.status ?? "ALL";
+  const q = params.q ?? "";
+  const invoices = await getInvoices({ status, q });
+
+  return (
+    <div className="mx-auto flex max-w-6xl flex-col gap-6">
+      <PageHeader
+        eyebrow="Receivables"
```

Full diff: `git show 6e7a0c1`.

## Testing at `6e7a0c1`

| Command | Result |
| --- | --- |
| `npm test` | 6 passed |
| `npm run lint` | Clean |
| `npm run build` | Succeeds |

## Review notes

- **Diego Ramos:** List reads `status`, same as `/api/invoices`. Detail page handles a missing invoice with notFound. Looks good.

## Follow-ups

- PR-006 status filter pills
