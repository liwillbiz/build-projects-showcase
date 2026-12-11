---
seed_id: "pr-011"
pr: "PR-011"
title: "Add v2 suggested-credit route capped at the plan price"
status: "Merged"
author: "Diego Ramos"
author_persona: "backend"
reviewers: ["Lena Park"]
branch: "diego/suggested-credit-v2-route"
merged_on: "2026-08-03"
sha: "27a0290538b1ec27dee5c16f5086498a11acb28b"
short_sha: "27a0290"
parent: "a4c6443"
scenarios: ["B"]
---

# PR-011: Add v2 suggested-credit route capped at the plan price

**Author:** Diego Ramos · **Reviewed by:** Lena Park · **Merged:** 2026-08-03 as `27a0290` · **Branch:** `diego/suggested-credit-v2-route`

## Summary

v2 suggested-credit route that caps the credit at the plan price, matching the stored credit. v1 stays as is. Route tests cover both versions.

## Impact

v2 returns the capped credit; v1 now sends `Deprecation: true` and a successor link. The client still calls v1.

Scenarios: [B](../scenarios/b-suggested-credit-v2.md)

## Files

| File | Added | Removed |
| --- | --- | --- |
| `CHANGELOG.md` | +1 | -0 |
| `app/api/v1/disputes/[id]/suggested-credit/route.ts` | +13 | -5 |
| `app/api/v2/disputes/[id]/suggested-credit/route.ts` | +27 | -0 |
| `lib/disputes/suggested-credit-api.ts` | +1 | -1 |
| `prisma/seed.ts` | +2 | -2 |
| `tests/suggested-credit-routes.test.ts` | +44 | -0 |

## Diff excerpt (`app/api/v2/disputes/[id]/suggested-credit/route.ts`)

```diff
@@ -0,0 +14,14 @@
+  }
+  if (!isPlanId(dispute.invoice.plan)) {
+    return NextResponse.json({ error: "Dispute invoice has an invalid plan" }, { status: 422 });
+  }
+
+  return NextResponse.json({
+    disputeId: dispute.id,
+    suggestedCreditCents: suggestDisputeCredit({
+      disputedAmountCents: dispute.disputedAmountCents,
+      planPriceCents: planPriceCents(dispute.invoice.plan),
+    }),
+    apiVersion: "v2",
+  });
+}
```

Full diff: `git show 27a0290`.

## Testing at `27a0290`

| Command | Result |
| --- | --- |
| `npm test` | 13 passed |
| `npm run test:a11y` | 7 failed, 83 passed |
| `npm run lint` | Clean |
| `npm run build` | Succeeds |

## Review notes

- **Lena Park:** Route tests cover v1 compatibility, the v2 cap on dsp_1043, and 404s for both. The client still picks v1, so the panel hasn't changed. I'll add a client test.
- **Diego Ramos:** Right. The client switch is a separate change.

## Follow-ups

- PR-012 client contract test
- ADR 0002
