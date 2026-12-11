---
seed_id: "pr-006"
pr: "PR-006"
title: "Add shared FilterPills and the Disputes list"
status: "Merged"
author: "Sam Okafor"
author_persona: "frontend"
reviewers: ["Diego Ramos"]
branch: "sam/filter-pills-disputes"
merged_on: "2026-06-29"
sha: "d30cb097dd76ed9b150bd4fcfd6426c27ed42d82"
short_sha: "d30cb09"
parent: "6e7a0c1"
scenarios: ["C"]
---

# PR-006: Add shared FilterPills and the Disputes list

**Author:** Sam Okafor · **Reviewed by:** Diego Ramos · **Merged:** 2026-06-29 as `d30cb09` · **Branch:** `sam/filter-pills-disputes`

## Summary

One FilterPills component shared by the Invoices and Disputes lists, the Disputes list page, and the open-dispute bell and nav count in the app shell.

## Impact

Both lists now render FilterPills. The pills write `?state=`, but the pages and APIs read `?status=`, so Overdue and Needs review show every row. Nobody caught it here.

Scenarios: [C](../scenarios/c-shared-filter-pills.md)

## Files

| File | Added | Removed |
| --- | --- | --- |
| `CHANGELOG.md` | +1 | -0 |
| `app/disputes/loading.tsx` | +15 | -0 |
| `app/disputes/page.tsx` | +78 | -0 |
| `app/invoices/page.tsx` | +11 | -0 |
| `app/layout.tsx` | +2 | -2 |
| `components/app-chrome.tsx` | +17 | -1 |
| `components/app-shell.tsx` | +23 | -0 |
| `components/filter-pills.tsx` | +40 | -0 |
| `components/notice-bell.tsx` | +93 | -0 |

## Diff excerpt (`components/filter-pills.tsx`)

```diff
@@ -0,0 +12,15 @@
+  extra?: Record<string, string | undefined>;
+  items: { id: string; label: string }[];
+}) {
+  return (
+    <div className="flex flex-wrap gap-1.5">
+      {items.map((item) => {
+        const params = new URLSearchParams();
+        if (item.id !== "ALL") params.set("state", item.id);
+        if (extra?.q) params.set("q", extra.q);
+        const href = params.toString() ? `${pathname}?${params}` : pathname;
+        const active = value === item.id;
+        return (
+          <Link
+            key={item.id}
+            href={href}
```

Full diff: `git show d30cb09`.

## Testing at `d30cb09`

| Command | Result |
| --- | --- |
| `npm test` | 6 passed |
| `npm run lint` | Clean |
| `npm run build` | Succeeds |

## Review notes

- **Diego Ramos:** Pills render on both lists and the active pill highlights. Search still works. Approved.
- **Sam Okafor:** Thanks. I checked layout at both breakpoints and the active state on every filter.

**Missed in review:** Neither reviewer clicked a filter and checked the rows. No test covers list filtering.

## Follow-ups

- Overdue and Needs review filters do nothing (task)
- Regression test for list filters (task)
