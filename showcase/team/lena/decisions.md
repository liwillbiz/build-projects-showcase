---
seed_id: team-lena-decisions
persona: persona:qa
---

# Lena's decisions

Published decisions anyone can rely on. New decisions from answered threads are added here.

| Date | Decision | Detail | Source |
| --- | --- | --- | --- |
| 2026-07-27 | a11y runs on its own | `npm run test:a11y` is separate from `npm test`, so contrast work doesn't block unrelated changes. | PR-010 |
| 2026-08-05 | Contract tests describe the target | A contract test states where the code must end up, even if that means it starts red. Nobody loosens it to go green. | PR-012 |
