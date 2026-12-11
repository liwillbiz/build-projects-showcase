---
seed_id: "pr-004"
pr: "PR-004"
title: "Add Collections Command Center PRD and team process"
status: "Merged"
author: "PM"
author_persona: "pm"
reviewers: ["Frontend", "Backend"]
branch: "pm/collections-prd"
merged_on: "2026-06-15"
sha: "828ff81b58f36e8bf9b2cffa2c9f76ce70ed2077"
short_sha: "828ff81"
parent: "defb911"
scenarios: ["A"]
---

# PR-004: Add Collections Command Center PRD and team process

**Author:** PM · **Reviewed by:** Frontend, Backend · **Merged:** 2026-06-15 as `828ff81` · **Branch:** `pm/collections-prd`

## Summary

Product requirements for the Collections Command Center: the overdue queue, Nudge reminders, and tier rules. Adds CODEOWNERS by function and the contributing workflow.

## Impact

Scopes the Collections page (PR-009) and Nudge. Adds CODEOWNERS so each change gets a review from the owning area.

Scenarios: [A](../scenarios/a-catalog-price-change.md)

## Files

| File | Added | Removed |
| --- | --- | --- |
| `.github/CODEOWNERS` | +30 | -0 |
| `CHANGELOG.md` | +1 | -0 |
| `CONTRIBUTING.md` | +23 | -0 |
| `README.md` | +1 | -0 |
| `prds/prd-01-collections-command-center.md` | +175 | -0 |

## Diff excerpt (`prds/prd-01-collections-command-center.md`)

```diff
@@ -0,0 +76,15 @@
+- FR-6: Saved notes appear in reverse-chronological order in an Account Activity/Notes panel.
+- FR-7: Notes are editable by their author within [X minutes] of creation; not deletable (audit trail).
+
+
+
+### 6.3 Nudge (reminder)
+
+- FR-8: A rep can trigger a **Nudge** from the account or a specific invoice — a reminder sent to the customer's on-file contact (email in v1).
+- FR-9: Sending a Nudge automatically creates an **Activity** record: type `NUDGE_SENT`, timestamp, sender, channel, and linked invoice (if applicable).
+- FR-10: Nudge content is a system-default reminder template in v1 (no custom composition); template references invoice #, balance due, and due date.
+- FR-11: Nudge send failures (bad email, bounce) surface as a failed-activity state, not a silent failure.
+
+
+
+### 6.4 Payments
```

Full diff: `git show 828ff81`.

## Testing at `828ff81`

| Command | Result |
| --- | --- |
| `npm test` | 6 passed |
| `npm run lint` | Clean |
| `npm run build` | Succeeds |

## Review notes

- **Frontend:** Scope works for one PR. I'll build the overdue queue first and leave the activity log for later.
- **Backend:** Nudge can be an endpoint that acknowledges and persists nothing until activities exist.

## Follow-ups

- PR-009 Collections page
