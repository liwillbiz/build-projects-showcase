---
seed_id: "pr-008"
pr: "PR-008"
title: "Add dashboard KPIs, revenue chart, and dispute donut"
status: "Merged"
author: "Frontend"
author_persona: "frontend"
reviewers: ["Designer"]
branch: "frontend/dashboard"
merged_on: "2026-07-13"
sha: "f503198b4594a646e26930b47404b9c3fa4d5d69"
short_sha: "f503198"
parent: "888e36d"
scenarios: ["A", "D"]
---

# PR-008: Add dashboard KPIs, revenue chart, and dispute donut

**Author:** Frontend · **Reviewed by:** Designer · **Merged:** 2026-07-13 as `f503198` · **Branch:** `frontend/dashboard`

## Summary

Dashboard with MRR, open, collected, and dispute KPIs against the prior window, a 30-day revenue chart, and a dispute-status donut. Window math lives in lib/dashboard.ts.

## Impact

MRR reads the catalog (scenario A). The donut colors are literal hex values equal to the light `--danger` and `--warning` tokens, so a token change won't reach them (scenario D).

Scenarios: [A](../scenarios/a-catalog-price-change.md), [D](../scenarios/d-contrast-tokens.md)

## Files

| File | Added | Removed |
| --- | --- | --- |
| `.cursor/skills/add-dashboard-widget/SKILL.md` | +29 | -0 |
| `AGENTS.md` | +1 | -0 |
| `CHANGELOG.md` | +1 | -0 |
| `app/page.tsx` | +103 | -6 |
| `components/charts/dispute-donut.tsx` | +67 | -0 |
| `components/charts/revenue-chart.tsx` | +146 | -0 |
| `components/kpi-card.tsx` | +68 | -0 |
| `lib/dashboard.ts` | +103 | -0 |
| `lib/data.ts` | +58 | -0 |
| `tests/dashboard.test.ts` | +20 | -0 |

## Diff excerpt (`lib/dashboard.ts`)

```diff
@@ -0,0 +85,15 @@
+export function disputeBreakdown(disputes: DisputeLike[]) {
+  const needsResponse = disputes.filter((dispute) => dispute.status === "NEEDS_REVIEW").length;
+  const inReview = disputes.filter((dispute) => dispute.status === "OPEN").length;
+  const resolved = disputes.filter(
+    (dispute) => dispute.status === "ACCEPTED" || dispute.status === "DECLINED",
+  ).length;
+  return [
+    { id: "needs", label: "Needs response", count: needsResponse, color: "#dc2626" },
+    { id: "review", label: "In review", count: inReview, color: "#d97706" },
+    { id: "resolved", label: "Resolved", color: "#4f46e5", count: resolved },
+  ] as const;
+}
+
+export const DASHBOARD_WINDOWS = {
+  currentStart: DEMO_WINDOW_START,
```

Full diff: `git show f503198`.

## Testing at `f503198`

| Command | Result |
| --- | --- |
| `npm test` | 9 passed |
| `npm run lint` | Clean |
| `npm run build` | Succeeds |

## Review notes

- **Designer:** Layout matches the mock. Could the donut use the tokens instead of hex?
- **Frontend:** Recharts wants a color string, so hex for now. I'll revisit if the palette changes.

## Follow-ups

- Donut colors from tokens (task)
