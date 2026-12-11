---
seed_id: team-backend-notes
persona: persona:backend
---

# Backend notes

Working notes. Not decisions: ask Backend before relying on them.

## v1 suggested credit

- **v1 has one remaining consumer: the planned month-end export.** It reads v1 because finance wants the claimed amount, not the capped one.
- **v1 can't be deleted until the export moves. Target: 2026-09-30.** Moving the client to v2 is fine now; deleting the route is not.

## Working notes

- The client draft is on `backend/suggested-credit-client-v2`. It needs the constant switched and a run of the contract test.
- Resolution: the cap must go through `suggestDisputeCredit`, same as the seed and v2.
