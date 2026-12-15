# Canvas reading views (prototype)

One canvas that presents existing `showcase/library/` content for reading instead of a long markdown file. Nothing here is read by the seed yet: `showcase/seed.json` does not list this folder. The canvas is an optional presenter view, not part of the Project's shared history.

The expected responses restate owner-only answers from the role notes on purpose. So `ask-the-team` treats this folder as presenter-only and never a history source, and `showcase/check.mjs` exempts it from its owner-only leak guard while asserting that the `ask-the-team` exclusion is present.

| Source | Canvas | Built from |
| --- | --- | --- |
| `start-here.canvas.tsx` | Start here tab | `library/start-here.md` |
| `start-here.canvas.tsx` | One tab per scenario (A to D) | `library/scenarios/a-*.md` to `d-*.md` |

The markdown stays the source of truth for the Project store, `ask-the-team`, and the task links. The canvas files restate that content as data (the `SCENARIOS`, `ROLES`, and `PATHS` constants), so a change to the library page needs the same change here. The library page links "Where things are" and the demo questions with relative markdown links (for example `overview.md` and `../team/demo-questions.md`); the canvas uses the same targets as absolute store paths built from `STORE_ROOT`.

## How the seed would create it

The file is one self-contained module that imports only from `cursor/canvas`. A canvas is created with `WriteCanvas`, not by writing a file:

1. Read `showcase/canvases/start-here.canvas.tsx` and call `WriteCanvas` once with `title: "Ledgerly: start here"` and the file, unchanged, as `contents`. Keep the returned `canvas_id` and `url`.
2. (Proposal; needs a marker schema change in the seed skill.) Record the `canvas_id` and URL in `docs/ledgerly/.seed.json` so a re-seed passes `canvas_id` and overwrites in place, rather than creating a duplicate.
3. (Proposal; an upgrade that overwrites `docs/ledgerly/start-here.md` would erase the link, so it needs an upgrade rule.) Link the URL from the top of `docs/ledgerly/start-here.md` (or from the first-run message) so members can find it.

The canvas needs no substitution. The Start here tab opens each scenario tab in place: every scenario name in its table is a pill that switches tabs, using the same persisted tab state as the tab bar. The store paths in "Where things are" and "Ask the team" are plain inline code, not links, because a link in a canvas opens the browser and there is no in-canvas action that opens a store file.

`WriteCanvas` returns `https://cursor.com/canvas/<storeId>/<canvasId>` for the run's store. Canvases live in the store of the run that wrote them, so the seed would write it from the seeding member's run. Whether other members can open it is not verified.

## Demo prompts

Each scenario tab opens with a "Demo prompt" table: the prompt, the expected response, and key citations. The expected responses are derived from the scenario pages, the PR pages, `showcase/team/demo-questions.md`, and the role notes in `showcase/team/*/notes.md` (the routed answers come from those notes, which are working notes, not published decisions). Update them when those sources change.

Each tab also lists the roles that should use the scenario: every role except the one making the change (the lead role in each scenario page's "Starts with" line, shown as "Who makes the change"). Below each expected response, a tinted tag says whether the answer comes from Project history or from a role's coordinator.

The canvas SDK documents no clipboard action. The Copy button calls `navigator.clipboard.writeText` directly and says "Copied" only when that call succeeds. If the host blocks it, the button shows "Copy is blocked here" and the prompt text stays selectable. This is unverified in the canvas host.

## Scope

- Scenarios A to D only.
- No change to `showcase/library/`, `seed.json`, `tasks.yaml`, or the seed skills.
