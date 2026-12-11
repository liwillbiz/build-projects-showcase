---
seed_id: "pr-006"
pr: "PR-006"
title: "Add shared FilterPills and the Disputes list"
status: "Merged"
author: "Frontend"
author_persona: "frontend"
reviewers: ["Backend"]
branch: "frontend/filter-pills-disputes"
merged_on: "2026-06-29"
sha: "b323737850067cc08ea9d17b273634a5feb21016"
short_sha: "b323737"
parent: "b3a212a"
scenarios: ["C"]
---

# PR-006: Add shared FilterPills and the Disputes list

**Author:** Frontend · **Reviewed by:** Backend · **Merged:** 2026-06-29 as `b323737` · **Branch:** `frontend/filter-pills-disputes`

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

Full diff: `git show b323737`.

## Testing at `b323737`

| Command | Result |
| --- | --- |
| `npm test` | 6 passed |
| `npm run lint` | Clean |
| `npm run build` | Succeeds |

## Review notes

- **Backend:** Pills render on both lists and the active pill highlights. Search still works. Approved.
- **Frontend:** Thanks. I checked layout at both breakpoints and the active state on every filter.

**Missed in review:** Neither reviewer clicked a filter and checked the rows. No test covers list filtering.

## Follow-ups

- Overdue and Needs review filters do nothing (task)
- Regression test for list filters (task)
