---
seed_id: lib-contrast-audit
title: Contrast audit
author_persona: design
---

# Contrast audit

Noor Haddad, 2026-07-28. Source: `npm run test:a11y` at PR-010. WCAG 1.4.3 needs 4.5:1 for body text.

## Failing pairs

| Theme | Text | Background | Ratio | Where it shows |
| --- | --- | --- | --- | --- |
| Light | `--success` #059669 | `--success-soft` #d1fae5 | 3.32:1 | Paid and Accepted badges |
| Light | `--warning` #d97706 | `--warning-soft` #fef3c7 | 2.86:1 | Open and dispute warning badges |
| Light | `--danger` #dc2626 | `--danger-soft` #fee2e2 | 3.95:1 | Overdue and Disputed badges, suggested-credit warning |
| Light | `--muted-foreground` #6b7280 | `--muted` #f3f4f6 | 4.39:1 | Muted badge, search placeholder |
| Light | `--muted-foreground` #6b7280 | `--indigo-soft` #eef2ff | 4.32:1 | Collections queue callout |
| Light | `--success` #059669 | `--card` #ffffff | 3.77:1 | KPI growth up |
| Dark | `--danger` #f87171 | `--danger-soft` #7f1d1d | 3.62:1 | Overdue and Disputed badges |

Everything else passes in both themes: 83 of 90 checks.

## Proposed light values

| Token | Now | Proposed | Worst pair after |
| --- | --- | --- | --- |
| `--success` | #059669 | #047857 | 4.84:1 on `--success-soft` |
| `--warning` | #d97706 | #b45309 | 4.51:1 on `--warning-soft` |
| `--danger` | #dc2626 | #b91c1c | 5.30:1 on `--danger-soft` |
| `--ink-soft` | #6b7280 | #4b5563 | 6.76:1 on `--indigo-soft` |

Dark `--danger` on `--danger-soft` has no proposal yet.

## Not covered by the tokens

The dashboard donut uses literal hex values in `lib/dashboard.ts`. They won't follow a token change.
