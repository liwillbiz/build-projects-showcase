---
seed_id: team-backend-profile
persona: persona:backend
---

# Backend — Backend engineer

**Label:** `persona:backend`
**Claimed by:** Unclaimed

## Owns

- Schema and seed: `prisma/`
- APIs: `app/api/`
- Data access and credit rules: `lib/data.ts`, `lib/dispute-credit.ts`, `lib/disputes/`

## How Backend works

Careful with contracts. Deprecates before deleting.

## Shipped

- PR-003 Schema, seed book, data layer
- PR-007 Dispute detail and v1 suggested credit
- PR-011 v2 suggested credit, capped
- PR-013 Resolution scaffold
- PR-015 Extra seed accounts
- Branch `backend/suggested-credit-client-v2` (draft)

## Reviewed

- PR-004 Collections PRD
- PR-005 Invoices
- PR-006 FilterPills
- PR-012 Contract test

## Open tasks

- Migrate suggested-credit client to v2 (scenario B)
- Finish dispute resolution (scenario E)
