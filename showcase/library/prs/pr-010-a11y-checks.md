---
seed_id: "pr-010"
pr: "PR-010"
title: "Add WCAG contrast and label checks"
status: "Merged"
author: "QA"
author_persona: "qa"
co_authors: ["Designer"]
reviewers: ["Frontend"]
branch: "qa/a11y-harness"
merged_on: "2026-07-27"
sha: "40176a0ca7057478791cae7047d8e7528c733958"
short_sha: "40176a0"
parent: "3a5fac7"
scenarios: ["D"]
---

# PR-010: Add WCAG contrast and label checks

**Author:** QA with Designer · **Reviewed by:** Frontend · **Merged:** 2026-07-27 as `40176a0` · **Branch:** `qa/a11y-harness`

## Summary

Separate Vitest suite for accessibility. Checks every text and background token pair the app renders against 4.5:1 in both themes, and checks that inputs have labels. It runs on its own with `npm run test:a11y`.

## Impact

Adds `npm run test:a11y`. It reports seven failing pairs (six light, one dark), recorded in the contrast audit. It runs separately so it doesn't block unrelated work.

Scenarios: [D](../scenarios/d-contrast-tokens.md)

## Files

| File | Added | Removed |
| --- | --- | --- |
| `AGENTS.md` | +1 | -0 |
| `CHANGELOG.md` | +1 | -0 |
| `CONTRIBUTING.md` | +1 | -1 |
| `README.md` | +4 | -1 |
| `package.json` | +1 | -0 |
| `tests/a11y/contrast.test.ts` | +62 | -0 |
| `tests/a11y/labels.test.tsx` | +135 | -0 |
| `tests/a11y/wcag.ts` | +112 | -0 |
| `vitest.a11y.config.ts` | +14 | -0 |
| `vitest.config.ts` | +3 | -1 |

## Diff excerpt (`tests/a11y/contrast.test.ts`)

```diff
@@ -0,0 +21,15 @@
+  { text: "--primary-foreground", background: "--primary", usedBy: "default button and badge" },
+  { text: "--primary-foreground", background: "--indigo", usedBy: "active filter pill, nav count" },
+  { text: "--secondary-foreground", background: "--secondary", usedBy: "secondary badge and button" },
+  { text: "--accent-foreground", background: "--accent", usedBy: "outline and ghost button hover" },
+  { text: "--indigo", background: "--indigo-soft", usedBy: "active nav link, avatar, icon chips" },
+  { text: "--indigo", background: "--background", usedBy: "page eyebrow" },
+  { text: "--indigo", background: "--card", usedBy: "notice bell links" },
+  { text: "--success", background: "--success-soft", usedBy: "Paid and Accepted badges" },
+  { text: "--warning", background: "--warning-soft", usedBy: "Open and dispute warning badges" },
+  { text: "--danger", background: "--danger-soft", usedBy: "Overdue, Disputed badges; suggested credit" },
+  { text: "--success", background: "--card", usedBy: "KPI growth up" },
+  { text: "--danger", background: "--card", usedBy: "KPI growth down" },
+];
+
+const tokens = loadThemeTokens();
```

Full diff: `git show 40176a0`.

## Testing at `40176a0`

| Command | Result |
| --- | --- |
| `npm test` | 9 passed |
| `npm run test:a11y` | 7 failed, 83 passed |
| `npm run lint` | Clean |
| `npm run build` | Succeeds |

## Review notes

- **Frontend:** Runs in about a second. The seven failures are real; I can see the warning badges are faint.
- **QA:** Kept it out of `npm test` on purpose. Designer will take the token changes.

## Follow-ups

- Contrast audit (doc)
- Contrast token update (task)
