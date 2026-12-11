---
seed_id: "pr-index"
title: "Pull requests"
---

# Pull requests

One page per merged change on `main`, oldest first. Each page cites its real commit. Check any of them with `git show <sha>`.

| PR | Merged | Author | Title | Commit | Scenarios |
| --- | --- | --- | --- | --- | --- |
| [PR-001](pr-001-scaffold-app-shell.md) | 2026-06-01 | Sam Okafor | Scaffold Ledgerly app shell and UI primitives | `8fa5a21` | — |
| [PR-002](pr-002-design-tokens.md) | 2026-06-04 | Noor Haddad | Add design tokens, light and dark themes, and status badges | `3482d7c` | D |
| [PR-003](pr-003-data-layer.md) | 2026-06-09 | Diego Ramos | Add Prisma schema, seed book, and data layer | `5a38e3b` | A, C |
| [PR-004](pr-004-collections-prd.md) | 2026-06-15 | Maya Chen | Add Collections Command Center PRD and team process | `3969b25` | A |
| [PR-005](pr-005-invoices-settings.md) | 2026-06-22 | Sam Okafor | Add invoices list and detail, and Settings | `6e7a0c1` | C |
| [PR-006](pr-006-filter-pills-disputes.md) | 2026-06-29 | Sam Okafor | Add shared FilterPills and the Disputes list | `d30cb09` | C |
| [PR-007](pr-007-dispute-detail-v1-credit.md) | 2026-07-06 | Diego Ramos | Add dispute detail and v1 suggested credit | `2a931df` | B |
| [PR-008](pr-008-dashboard.md) | 2026-07-13 | Sam Okafor | Add dashboard KPIs, revenue chart, and dispute donut | `a7dc9fa` | A, D |
| [PR-009](pr-009-collections-page.md) | 2026-07-20 | Sam Okafor | Add Collections page and Nudge endpoint | `c391c7b` | A |
| [PR-010](pr-010-a11y-checks.md) | 2026-07-27 | Lena Park | Add WCAG contrast and label checks | `a4c6443` | D |
| [PR-011](pr-011-suggested-credit-v2-route.md) | 2026-08-03 | Diego Ramos | Add v2 suggested-credit route capped at the plan price | `27a0290` | B |
| [PR-012](pr-012-suggested-credit-contract-test.md) | 2026-08-05 | Lena Park | Add suggested-credit client contract test | `4ebd98b` | B |
| [PR-013](pr-013-resolve-scaffold.md) | 2026-08-10 | Diego Ramos | Add dispute resolution scaffold | `eb76c77` | E |
| [PR-014](pr-014-catalog-price-copy.md) | 2026-08-17 | Sam Okafor | Read price copy from the catalog | `952f713` | A |
| [PR-015](pr-015-extra-accounts.md) | 2026-08-21 | Diego Ramos | Expand the seed book with extra accounts | `fb21d3c` | — |

## Open branches

| Branch | Status | Author | Pushed | Head | Scenarios |
| --- | --- | --- | --- | --- | --- |
| [noor/contrast-tokens](branch-noor-contrast-tokens.md) | In review | Noor Haddad | 2026-08-19 | `9772b15` | D |
| [diego/suggested-credit-client-v2](branch-diego-suggested-credit-client-v2.md) | Draft | Diego Ramos | 2026-08-20 | `0c8b91b` | B |

## History

```mermaid
gitGraph
  commit id: "PR-001 8fa5a21"
  commit id: "PR-002 3482d7c"
  commit id: "PR-003 5a38e3b"
  commit id: "PR-004 3969b25"
  commit id: "PR-005 6e7a0c1"
  commit id: "PR-006 d30cb09"
  commit id: "PR-007 2a931df"
  commit id: "PR-008 a7dc9fa"
  commit id: "PR-009 c391c7b"
  commit id: "PR-010 a4c6443"
  commit id: "PR-011 27a0290"
  commit id: "PR-012 4ebd98b"
  commit id: "PR-013 eb76c77"
  commit id: "PR-014 952f713"
  branch noor/contrast-tokens
  commit id: "noor 9772b15"
  checkout main
  branch diego/suggested-credit-client-v2
  commit id: "diego 0c8b91b"
  checkout main
  commit id: "PR-015 fb21d3c"
```

The commit above PR-015 adds this showcase (`AGENTS.md`, the Projects skills, and `showcase/`). It is not a product change.
