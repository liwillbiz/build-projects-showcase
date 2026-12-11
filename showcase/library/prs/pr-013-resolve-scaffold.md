---
seed_id: "pr-013"
pr: "PR-013"
title: "Add dispute resolution scaffold"
status: "Merged"
author: "Diego Ramos"
author_persona: "backend"
reviewers: ["Sam Okafor"]
branch: "diego/resolve-scaffold"
merged_on: "2026-08-10"
sha: "eb76c770ccc37d8c8d4895905e5fb41f100b04e4"
short_sha: "eb76c77"
parent: "4ebd98b"
scenarios: ["E"]
---

# PR-013: Add dispute resolution scaffold

**Author:** Diego Ramos · **Reviewed by:** Sam Okafor · **Merged:** 2026-08-10 as `eb76c77` · **Branch:** `diego/resolve-scaffold`

## Summary

Shape of dispute resolution: the resolveDispute helper (throws), POST /api/disputes/[id]/resolve (returns 501), and a Resolution panel with Accept and Decline disabled until the helper ships.

## Impact

Defines the resolution shape across three files. Accept and Decline stay disabled and the route returns 501 until the helper ships.

Scenarios: E (see the "Finish dispute resolution" task)

## Files

| File | Added | Removed |
| --- | --- | --- |
| `CHANGELOG.md` | +1 | -0 |
| `app/api/disputes/[id]/resolve/route.ts` | +42 | -0 |
| `app/disputes/[id]/page.tsx` | +28 | -3 |
| `lib/disputes/resolve.ts` | +24 | -0 |

## Diff excerpt (`app/api/disputes/[id]/resolve/route.ts`)

```diff
@@ -0,0 +32,11 @@
+  } catch (error) {
+    const message = error instanceof Error ? error.message : "Not implemented";
+    return NextResponse.json(
+      {
+        error: message,
+        hint: "Implement lib/disputes/resolve.ts and enable the panel on app/disputes/[id]/page.tsx.",
+      },
+      { status: 501 },
+    );
+  }
+}
```

Full diff: `git show eb76c77`.

## Testing at `eb76c77`

| Command | Result |
| --- | --- |
| `npm test` | 1 failed, 13 passed (known failure: `tests/suggested-credit-api.test.ts`) |
| `npm run test:a11y` | 7 failed, 83 passed |
| `npm run lint` | Clean |
| `npm run build` | Succeeds |

## Review notes

- **Sam Okafor:** Panel reads well with the buttons disabled. When this ships, the reviewer note needs to persist.
- **Diego Ramos:** Yes. The helper will cap through `suggestDisputeCredit` like everything else.

## Follow-ups

- Finish dispute resolution (task)
