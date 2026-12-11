---
seed_id: "pr-015"
pr: "PR-015"
title: "Expand the seed book with extra accounts"
status: "Merged"
author: "Diego Ramos"
author_persona: "backend"
reviewers: ["Lena Park"]
branch: "diego/extra-accounts"
merged_on: "2026-08-21"
sha: "fb21d3ca758f390a8a379cf091b5ee3597b1f10e"
short_sha: "fb21d3c"
parent: "952f713"
scenarios: []
---

# PR-015: Expand the seed book with extra accounts

**Author:** Diego Ramos · **Reviewed by:** Lena Park · **Merged:** 2026-08-21 as `fb21d3c` · **Branch:** `diego/extra-accounts`

## Summary

Fourteen extra Fieldnote accounts with one August invoice each, including two overdue from the July cycle. The original ten accounts and their invoices and disputes are unchanged.

## Impact

Lists and Collections get realistic volume. The original ten accounts, `dsp_1043`, and every test expectation are unchanged.

Scenarios: None

## Files

| File | Added | Removed |
| --- | --- | --- |
| `.cursor/agents/change-reviewer.md` | +1 | -1 |
| `.cursor/rules/ledgerly.mdc` | +1 | -1 |
| `AGENTS.md` | +1 | -1 |
| `CHANGELOG.md` | +1 | -0 |
| `CONTRIBUTING.md` | +1 | -1 |
| `prisma/extra-accounts.ts` | +158 | -0 |
| `prisma/seed.ts` | +61 | -1 |

## Diff excerpt (`prisma/seed.ts`)

```diff
@@ -402,4 +417,13 @@
       },
     });
   }
 
+  // Extra book accounts — one customer + one invoice each.
+  for (const [index, account] of EXTRA_ACCOUNTS.entries()) {
+    await prisma.customer.create({
+      data: {
+        id: account.customerId,
+        workspaceId: "ws_fieldnote",
+        name: account.name,
+        contactName: account.contactName,
+        email: account.email,
```

Full diff: `git show fb21d3c`.

## Testing at `fb21d3c`

| Command | Result |
| --- | --- |
| `npm test` | 1 failed, 14 passed (known failure: `tests/suggested-credit-api.test.ts`) |
| `npm run test:a11y` | 7 failed, 83 passed |
| `npm run lint` | Clean |
| `npm run build` | Succeeds |

## Review notes

- **Lena Park:** Counts are stable across reseeds. Unit tests unchanged. Both extra overdue accounts show up on Collections.
