---
seed_id: lib-adr-0002
title: "ADR 0002: suggested credit v2 caps at the plan price"
status: Accepted
date: 2026-08-03
author_persona: backend
---

# ADR 0002: suggested credit v2 caps at the plan price

**Status:** Accepted, 2026-08-03 (PR-011). **Decided by:** Diego Ramos. **Reviewed by:** Lena Park.

## Context

v1 (PR-007) returns the amount the customer disputed. A dispute can claim more than the invoice charged: `dsp_1043` claims $400 on a $249 Scale invoice. The stored credit is already capped by the seed, so the panel and the record disagree.

## Decision

- Add `/api/v2/disputes/[id]/suggested-credit`, which returns `min(disputed, plan price)` through `suggestDisputeCredit` in `lib/dispute-credit.ts`.
- Keep v1 unchanged and mark it deprecated: `Deprecation: true` and a `Link` header with `rel="successor-version"`.
- Move the client in a separate change. The contract test (PR-012) records the target.

## Consequences

- Until the client moves, the panel shows the uncapped v1 amount, and `tests/suggested-credit-api.test.ts` is red.
- v1 can be removed only after every consumer has moved.
