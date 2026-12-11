---
seed_id: "branch-diego-suggested-credit-client-v2"
title: "Draft: add v2 response type to the suggested-credit client"
status: "Draft"
author: "Diego Ramos"
author_persona: "backend"
branch: "diego/suggested-credit-client-v2"
head_sha: "0c8b91b989e40ddb87401ff2e37d0acbbf111f1d"
short_sha: "0c8b91b"
base: "PR-014 952f713"
pushed_on: "2026-08-20"
scenarios: ["B"]
---

# diego/suggested-credit-client-v2 (Draft)

**Author:** Diego Ramos · **Pushed:** 2026-08-20 · **Head:** `0c8b91b` on top of PR-014 (`952f713`) · **Not merged**

## Summary

Adds SuggestedCreditV2Response and marks v1 deprecated. Does not switch SUGGESTED_CREDIT_API_VERSION yet, so the contract test is still red.

## Where it stands

Adds the v2 response type and a deprecation note. The constant still says v1, so the contract test is still red.

Scenarios: [B](../scenarios/b-suggested-credit-v2.md)

## Diff excerpt (`lib/disputes/suggested-credit-api.ts`)

```diff
@@ -3,9 +3,13 @@
   suggestedCreditCents: number;
   apiVersion: "v1" | "v2";
 };
 
+/** v2 caps the credit at the catalog plan price. */
+export type SuggestedCreditV2Response = SuggestedCreditResponse & { apiVersion: "v2" };
+
 export type SuggestedCreditFetcher = (
   input: RequestInfo | URL,
   init?: RequestInit,
 ) => Promise<Response>;
 
+/**
```

Check it out with `git switch diego/suggested-credit-client-v2`.

## Testing at `0c8b91b`

| Command | Result |
| --- | --- |
| `npm test` | 1 failed, 14 passed (known failure: `tests/suggested-credit-api.test.ts`) |
| `npm run test:a11y` | 7 failed, 83 passed |
| `npm run lint` | Clean |
| `npm run build` | Succeeds |
