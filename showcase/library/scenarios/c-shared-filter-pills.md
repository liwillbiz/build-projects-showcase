---
seed_id: lib-scenario-c
title: "Scenario C: shared FilterPills"
scenario: C
owner_persona: frontend
---

# Scenario C: shared FilterPills

**The change:** fix the status filters. **Starts with:** Frontend. **Pulls in:** Backend, QA.

Clicking Overdue on Invoices, or Needs review on Disputes, shows every row. One shared component, `components/filter-pills.tsx`, writes the filter to `?state=`. Everything that reads the filter reads `?status=`.

```mermaid
flowchart LR
  Pills["FilterPills<br/>params.set('state', …)"]:::frontend
  InvPage["app/invoices/page.tsx<br/>reads status"]:::frontend
  DspPage["app/disputes/page.tsx<br/>reads status"]:::frontend
  InvAPI["/api/invoices<br/>reads status"]:::backend
  DspAPI["/api/disputes<br/>reads status"]:::backend
  Search["app-chrome search<br/>keeps status"]:::frontend
  Test["no list-filter test"]:::qa

  Pills -- "?state=OVERDUE" --> InvPage
  Pills -- "?state=NEEDS_REVIEW" --> DspPage
  InvPage -. "same key as" .- InvAPI
  DspPage -. "same key as" .- DspAPI
  Search -. "same key as" .- InvPage
  Pills -. "nothing caught it" .- Test

  classDef frontend fill:#fffbeb,stroke:#b45309
  classDef backend fill:#ecfdf5,stroke:#047857
  classDef qa fill:#fef2f2,stroke:#b91c1c
```

## History

- PR-003 (Backend) added `/api/invoices` and `/api/disputes`, both filtering on `status`.
- PR-005 (Frontend) added the Invoices list, which reads `status`.
- PR-006 (Frontend) added FilterPills to both lists and the Disputes page. The pills write `state`. Review checked layout and the active state, not the query string. See the PR-006 page.
- No test covers list filtering.

## The decision

There are two ways to make the keys agree:

1. Change FilterPills to write `status`. One file.
2. Change the two pages, two APIs, and the header search to read `state`. Five files and an API contract.

Frontend owns this decision; the backend API contract constrains it.

## Tasks

| Task | State |
| --- | --- |
| Shared FilterPills and Disputes list (PR-006) | Done |
| Overdue and Needs review filters do nothing | Queued (frontend) |
| Regression test for list filters | Queued (QA) |

## Ask

- From history: "Which commit broke the Overdue filter, and why wasn't it caught?"
- Routed to Frontend: "Please ask the Frontend: Should the filter fix change FilterPills or the pages and APIs?"
