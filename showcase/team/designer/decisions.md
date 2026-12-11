---
seed_id: team-designer-decisions
persona: persona:designer
---

# Designer decisions

Published decisions anyone can rely on. New decisions from answered threads are added here.

| Date | Decision | Detail | Source |
| --- | --- | --- | --- |
| 2026-06-04 | Indigo reference palette | Status colors map to success, warning, and danger pairs, each with a `-soft` background. Components use tokens, never hex. | PR-002 |
| 2026-07-27 | 4.5:1 for every text pair | Every text and background pair the app renders must pass 4.5:1 in both themes. `npm run test:a11y` is the check. | PR-010 |
