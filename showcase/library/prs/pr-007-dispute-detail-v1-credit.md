---
seed_id: "pr-007"
pr: "PR-007"
title: "Add dispute detail and v1 suggested credit"
status: "Merged"
author: "Diego Ramos"
author_persona: "backend"
reviewers: ["Sam Okafor"]
branch: "diego/dispute-detail"
merged_on: "2026-07-06"
sha: "2a931df8834c9c22eb79b2b91e8d0bea611ef045"
short_sha: "2a931df"
parent: "d30cb09"
scenarios: ["B"]
---

# PR-007: Add dispute detail and v1 suggested credit

**Author:** Diego Ramos · **Reviewed by:** Sam Okafor · **Merged:** 2026-07-06 as `2a931df` · **Branch:** `diego/dispute-detail`

## Summary

Dispute detail page with the linked invoice and a suggested-credit panel. The panel reads the v1 route through a small client. v1 returns the disputed amount as submitted; the stored credit is capped by the seed.

## Impact

The panel shows the v1 amount. For `dsp_1043` that is $400 against a $249 Scale invoice, while the stored credit is $249.

Scenarios: [B](../scenarios/b-suggested-credit-v2.md)

## Files

| File | Added | Removed |
| --- | --- | --- |
| `CHANGELOG.md` | +1 | -0 |
| `app/api/v1/disputes/[id]/suggested-credit/route.ts` | +19 | -0 |
| `app/disputes/[id]/page.tsx` | +91 | -0 |
| `components/disputes/suggested-credit.tsx` | +79 | -0 |
| `lib/disputes/suggested-credit-api.ts` | +31 | -0 |
| `prisma/seed.ts` | +2 | -1 |

## Diff excerpt (`lib/disputes/suggested-credit-api.ts`)

```diff
@@ -0,0 +5,15 @@
+};
+
+export type SuggestedCreditFetcher = (
+  input: RequestInfo | URL,
+  init?: RequestInit,
+) => Promise<Response>;
+
+export const SUGGESTED_CREDIT_API_VERSION = "v1";
+
+export function suggestedCreditPath(disputeId: string): string {
+  return `/api/${SUGGESTED_CREDIT_API_VERSION}/disputes/${encodeURIComponent(disputeId)}/suggested-credit`;
+}
+
+export async function getSuggestedCredit(
+  disputeId: string,
```

Full diff: `git show 2a931df`.

## Testing at `2a931df`

| Command | Result |
| --- | --- |
| `npm test` | 6 passed |
| `npm run lint` | Clean |
| `npm run build` | Succeeds |

## Review notes

- **Sam Okafor:** Panel flags when the suggestion is above the catalog price, nice. dsp_1043 shows the warning.
- **Diego Ramos:** That's v1 returning the raw claim. I'll add a capped version rather than change v1 under existing callers.

## Follow-ups

- PR-011 v2 route
