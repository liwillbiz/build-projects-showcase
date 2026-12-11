---
seed_id: team-sam-notes
persona: persona:frontend
---

# Sam's notes

Working notes. Not decisions: ask Sam before relying on them.

## Filter bug

- **`status` is the canonical key.** The pages, both APIs, and the header search already read it. The fix goes in FilterPills only: one line, `params.set("status", …)`. Don't touch the pages or the API contract.
- **I want Lena's regression test to land in the same change**, covering both lists, so it can't regress quietly again.

## Working notes

- The donut hex values were mine, a shortcut in PR-008. Happy to move them to CSS variables when Noor's tokens land.
