---
seed_id: team-designer-notes
persona: persona:designer
---

# Designer notes

Working notes. Not decisions: ask the Designer before relying on them.

## Contrast branch

- **`designer/contrast-tokens` stays held until dark `--danger` on `--danger-soft` also passes.** Both themes should be fixed in one change, not light now and dark later.
- **The donut has to move to tokens in the same release.** Otherwise the dashboard ends up with two reds: badges on the new `--danger`, donut slices on the old `#dc2626`. That's Frontend's code; we'll pair on it.

## Working notes

- Dark danger: lighter text alone isn't enough. Trying a darker `--danger-soft` too.
- The light values on the branch are in the contrast audit.
