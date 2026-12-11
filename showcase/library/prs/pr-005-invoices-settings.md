---
seed_id: "pr-005"
pr: "PR-005"
title: "Add invoices list and detail, and Settings"
status: "Merged"
author: "Frontend"
author_persona: "frontend"
reviewers: ["Backend"]
branch: "frontend/invoices"
merged_on: "2026-06-22"
sha: "b3a212a88fb0e1d2542e284b55444537775cfb41"
short_sha: "b3a212a"
parent: "828ff81"
scenarios: ["C"]
---

# PR-005: Add invoices list and detail, and Settings

**Author:** Frontend · **Reviewed by:** Backend · **Merged:** 2026-06-22 as `b3a212a` · **Branch:** `frontend/invoices`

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

Full diff: `git show b3a212a`.

## Testing at `b3a212a`

| Command | Result |
| --- | --- |
| `npm test` | 6 passed |
| `npm run lint` | Clean |
| `npm run build` | Succeeds |

## Review notes

- **Backend:** List reads `status`, same as `/api/invoices`. Detail page handles a missing invoice with notFound. Looks good.

## Follow-ups

- PR-006 status filter pills
