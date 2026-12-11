---
seed_id: "pr-004"
pr: "PR-004"
title: "Add Collections Command Center PRD and team process"
status: "Merged"
author: "Maya Chen"
author_persona: "pm"
reviewers: ["Sam Okafor", "Diego Ramos"]
branch: "maya/collections-prd"
merged_on: "2026-06-15"
sha: "3969b25c93cee11894e3885b524f3ec68ae816a3"
short_sha: "3969b25"
parent: "5a38e3b"
scenarios: ["A"]
---

# PR-004: Add Collections Command Center PRD and team process

**Author:** Maya Chen · **Reviewed by:** Sam Okafor, Diego Ramos · **Merged:** 2026-06-15 as `3969b25` · **Branch:** `maya/collections-prd`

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

Full diff: `git show 3969b25`.

## Testing at `3969b25`

| Command | Result |
| --- | --- |
| `npm test` | 6 passed |
| `npm run lint` | Clean |
| `npm run build` | Succeeds |

## Review notes

- **Sam Okafor:** Scope works for one PR. I'll build the overdue queue first and leave the activity log for later.
- **Diego Ramos:** Nudge can be an endpoint that acknowledges and persists nothing until activities exist.

## Follow-ups

- PR-009 Collections page
