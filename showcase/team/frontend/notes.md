---
seed_id: team-frontend-notes
persona: persona:frontend
---

# Frontend notes

Working notes. Not decisions: ask Frontend before relying on them.

## Filter bug

- **`status` is the canonical key.** The pages, both APIs, and the header search already read it. The fix goes in FilterPills only: one line, `params.set("status", …)`. Don't touch the pages or the API contract.
- **QA's regression test should land in the same change**, covering both lists, so it can't regress quietly again.

## Working notes

- The donut hex values were a shortcut in PR-008. Moving them to CSS variables once Designer's tokens land.
