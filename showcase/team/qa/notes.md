---
seed_id: team-qa-notes
persona: persona:qa
---

# QA notes

Working notes. Not decisions: ask QA before relying on them.

## Red contract test

- **`tests/suggested-credit-api.test.ts` is a known failure. It does not block a release until the client migration merges.** After that, it gates every release.

## Working notes

- No test covers list filtering. That's how PR-006 got through. Writing one for both lists when Frontend fixes the pills.
- After the contrast change, re-run `npm run test:a11y` in both themes and record the counts on the task.
