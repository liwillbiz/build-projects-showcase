---
seed_id: "branch-noor-contrast-tokens"
title: "Darken light-theme status and muted tokens to pass 4.5:1"
status: "In review"
author: "Noor Haddad"
author_persona: "design"
branch: "noor/contrast-tokens"
head_sha: "9772b15fd69daff62b12fb70351701b90a761ca3"
short_sha: "9772b15"
base: "PR-014 952f713"
pushed_on: "2026-08-19"
scenarios: ["D"]
---

# noor/contrast-tokens (In review)

**Author:** Noor Haddad · **Pushed:** 2026-08-19 · **Head:** `9772b15` on top of PR-014 (`952f713`) · **Not merged**

## Summary

Light theme only. success, warning, and danger move one step darker so each passes on its -soft background and on cards; ink-soft moves to #4b5563 for muted text on muted and indigo-soft. Dark --danger on --danger-soft still fails (3.62:1).

## Where it stands

Fixes the six light-theme pairs. Dark `--danger` on `--danger-soft` still fails, and the donut still uses the old hex values.

Scenarios: [D](../scenarios/d-contrast-tokens.md)

## Diff excerpt (`app/globals.css`)

```diff
@@ -21,9 +21,9 @@
-  --success: #059669;
+  --success: #047857;
   --success-soft: #d1fae5;
-  --warning: #d97706;
+  --warning: #b45309;
   --warning-soft: #fef3c7;
-  --danger: #dc2626;
+  --danger: #b91c1c;
   --danger-soft: #fee2e2;
 
   --background: var(--paper);
   --foreground: var(--ink);
```

Check it out with `git switch noor/contrast-tokens`.

## Testing at `9772b15`

| Command | Result |
| --- | --- |
| `npm test` | 1 failed, 14 passed (known failure: `tests/suggested-credit-api.test.ts`) |
| `npm run test:a11y` | 1 failed, 89 passed |
| `npm run lint` | Clean |
| `npm run build` | Succeeds |
