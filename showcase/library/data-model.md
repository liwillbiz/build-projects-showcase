---
seed_id: lib-data-model
title: Data model
---

# Data model

Schema: `prisma/schema.prisma` (PR-003). One workspace, `ws_fieldnote`, holds every row. Statuses and plans are strings validated in `lib/status.ts` and `lib/plans.ts`.

```mermaid
erDiagram
  Workspace ||--o{ Customer : has
  Workspace ||--o{ Invoice : has
  Workspace ||--o{ Dispute : has
  Customer ||--o{ Invoice : billed
  Invoice ||--o{ InvoiceLine : lists
  Invoice ||--o{ Dispute : "disputed by"

  Workspace {
    string id PK
    string name
    string slug UK
  }
  Customer {
    string id PK
    string name
    string contactName
    string email ".example only"
    string plan "STARTER | GROWTH | SCALE"
  }
  Invoice {
    string id PK
    string number UK
    string plan
    string status "DRAFT | OPEN | OVERDUE | PAID | VOID"
    datetime issuedOn
    datetime dueOn
    datetime paidOn
    int totalCents
    string collectionNote
  }
  InvoiceLine {
    string id PK
    string description
    int quantity
    int unitPriceCents
    int amountCents
  }
  Dispute {
    string id PK
    string status "OPEN | NEEDS_REVIEW | ACCEPTED | DECLINED"
    string reason
    int disputedAmountCents
    int suggestedCreditCents "capped at plan price"
    string reviewerNote
  }
```

## Seed book

- Ten Fieldnote accounts in `prisma/seed.ts` (PR-003), with their invoices and disputes.
- Fourteen extra accounts in `prisma/extra-accounts.ts` (PR-015), one August invoice each. Two are overdue from the July cycle.
- `dsp_1043` claims $400 against `inv_1043`, a $249 Scale invoice. The stored `suggestedCreditCents` is 24900 because the seed applies the cap.
