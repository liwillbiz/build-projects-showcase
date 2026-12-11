---
seed_id: team-frontend-decisions
persona: persona:frontend
---

# Frontend decisions

Published decisions anyone can rely on. New decisions from answered threads are added here.

| Date | Decision | Detail | Source |
| --- | --- | --- | --- |
| 2026-06-29 | One shared FilterPills | Invoices and Disputes use one `FilterPills` component, so both lists filter the same way. | PR-006 |
| 2026-07-13 | Dashboard math in lib/dashboard.ts | Windows, MRR, and the dispute breakdown are plain functions with tests. Pages only render. | PR-008 |
