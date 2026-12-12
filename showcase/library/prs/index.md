---
seed_id: "pr-index"
title: "Pull requests"
---

# Pull requests

One page per merged change on `main`, oldest first. Each page cites its real commit. Check any of them with `git show <sha>`.

| PR | Merged | Author | Title | Commit | Scenarios |
| --- | --- | --- | --- | --- | --- |
| [PR-001](pr-001-scaffold-app-shell.md) | 2026-06-01 | Frontend | Scaffold Ledgerly app shell and UI primitives | `c07cc7b` | — |
| [PR-002](pr-002-design-tokens.md) | 2026-06-04 | Designer | Add design tokens, light and dark themes, and status badges | `5dec22f` | D |
| [PR-003](pr-003-data-layer.md) | 2026-06-09 | Backend | Add Prisma schema, seed book, and data layer | `defb911` | A, C |
| [PR-004](pr-004-collections-prd.md) | 2026-06-15 | PM | Add Collections Command Center PRD and team process | `828ff81` | A |
| [PR-005](pr-005-invoices-settings.md) | 2026-06-22 | Frontend | Add invoices list and detail, and Settings | `b3a212a` | C |
| [PR-006](pr-006-filter-pills-disputes.md) | 2026-06-29 | Frontend | Add shared FilterPills and the Disputes list | `b323737` | C |
| [PR-007](pr-007-dispute-detail-v1-credit.md) | 2026-07-06 | Backend | Add dispute detail and v1 suggested credit | `888e36d` | B |
| [PR-008](pr-008-dashboard.md) | 2026-07-13 | Frontend | Add dashboard KPIs, revenue chart, and dispute donut | `f503198` | A, D |
| [PR-009](pr-009-collections-page.md) | 2026-07-20 | Frontend | Add Collections page and Nudge endpoint | `3a5fac7` | A |
| [PR-010](pr-010-a11y-checks.md) | 2026-07-27 | QA | Add WCAG contrast and label checks | `40176a0` | D |
| [PR-011](pr-011-suggested-credit-v2-route.md) | 2026-08-03 | Backend | Add v2 suggested-credit route capped at the plan price | `347c6a7` | B |
| [PR-012](pr-012-suggested-credit-contract-test.md) | 2026-08-05 | QA | Add suggested-credit client contract test | `90d1503` | B |
| [PR-013](pr-013-resolve-scaffold.md) | 2026-08-10 | Backend | Add dispute resolution scaffold | `208ea4e` | — |
| [PR-014](pr-014-catalog-price-copy.md) | 2026-08-17 | Frontend | Read price copy from the catalog | `654ce30` | A |
| [PR-015](pr-015-extra-accounts.md) | 2026-08-21 | Backend | Expand the seed book with extra accounts | `cc3ce04` | — |

## Open branches

| Branch | Status | Author | Pushed | Head | Scenarios |
| --- | --- | --- | --- | --- | --- |
| [designer/contrast-tokens](branch-designer-contrast-tokens.md) | In review | Designer | 2026-08-19 | `a556394` | D |
| [backend/suggested-credit-client-v2](branch-backend-suggested-credit-client-v2.md) | Draft | Backend | 2026-08-20 | `7d9a991` | B |

## History

```mermaid
gitGraph
  commit id: "PR-001 c07cc7b"
  commit id: "PR-002 5dec22f"
  commit id: "PR-003 defb911"
  commit id: "PR-004 828ff81"
  commit id: "PR-005 b3a212a"
  commit id: "PR-006 b323737"
  commit id: "PR-007 888e36d"
  commit id: "PR-008 f503198"
  commit id: "PR-009 3a5fac7"
  commit id: "PR-010 40176a0"
  commit id: "PR-011 347c6a7"
  commit id: "PR-012 90d1503"
  commit id: "PR-013 208ea4e"
  commit id: "PR-014 654ce30"
  branch designer/contrast-tokens
  commit id: "designer a556394"
  checkout main
  branch backend/suggested-credit-client-v2
  commit id: "backend 7d9a991"
  checkout main
  commit id: "PR-015 cc3ce04"
```

The commit above PR-015 adds this showcase (`AGENTS.md`, the Projects skills, and `showcase/`). It is not a product change.
