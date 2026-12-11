---
seed_id: "pr-002"
pr: "PR-002"
title: "Add design tokens, light and dark themes, and status badges"
status: "Merged"
author: "Noor Haddad"
author_persona: "design"
reviewers: ["Sam Okafor"]
branch: "noor/design-tokens"
merged_on: "2026-06-04"
sha: "3482d7c375c5b35bb915890479e46e316d9c5506"
short_sha: "3482d7c"
parent: "8fa5a21"
scenarios: ["D"]
---

# PR-002: Add design tokens, light and dark themes, and status badges

**Author:** Noor Haddad · **Reviewed by:** Sam Okafor · **Merged:** 2026-06-04 as `3482d7c` · **Branch:** `noor/design-tokens`

## Summary

Indigo reference palette as CSS variables in app/globals.css, with light and dark themes and success, warning, and danger pairs. Status badges map invoice and dispute statuses onto those pairs.

## Impact

Every badge, KPI arrow, and muted label reads these tokens. Six light pairs and one dark pair are below 4.5:1; nothing checked contrast yet. PR-010 found them.

Scenarios: [D](../scenarios/d-contrast-tokens.md)

## Files

| File | Added | Removed |
| --- | --- | --- |
| `CHANGELOG.md` | +1 | -0 |
| `app/globals.css` | +183 | -1 |
| `components/status-badge.tsx` | +34 | -0 |
| `lib/status.ts` | +37 | -0 |

## Diff excerpt (`app/globals.css`)

```diff
@@ -3,0 +14,15 @@
+  --indigo-page: #c7d2fe;
+  --indigo-page-soft: #e0e7ff;
+  --ink: #111827;
+  --ink-soft: #6b7280;
+  --paper: #f7f7fb;
+  --paper-elevated: #ffffff;
+  --line: #e5e7eb;
+  --success: #059669;
+  --success-soft: #d1fae5;
+  --warning: #d97706;
+  --warning-soft: #fef3c7;
+  --danger: #dc2626;
+  --danger-soft: #fee2e2;
+
+  --background: var(--paper);
```

Full diff: `git show 3482d7c`.

## Testing at `3482d7c`

| Command | Result |
| --- | --- |
| `npm test` | No test files yet |
| `npm run lint` | Clean |
| `npm run build` | Succeeds |

## Review notes

- **Sam Okafor:** Badges look right in both themes. Mapped invoice and dispute statuses to the three pairs.
- **Noor Haddad:** Thanks. I eyeballed contrast on the soft backgrounds; we should automate that.

## Follow-ups

- PR-010 contrast checks
