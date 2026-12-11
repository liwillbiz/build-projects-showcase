---
seed_id: team-lena-notes
persona: persona:qa
---

# Lena's notes

Working notes. Not decisions: ask Lena before relying on them.

## Red contract test

- **`tests/suggested-credit-api.test.ts` is a known failure. It does not block a release until the client migration merges.** After that, it gates every release.

## Working notes

- No test covers list filtering. That's how PR-006 got through. I'll write one for both lists when Sam fixes the pills.
- After the contrast change, re-run `npm run test:a11y` in both themes and record the counts on the task.
