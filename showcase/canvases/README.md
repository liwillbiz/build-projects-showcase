# Canvas reading views (prototype)

Two canvases that present existing `showcase/library/` content for reading instead of a long markdown file. Nothing here is read by the seed yet: `showcase/seed.json` does not list this folder. The canvases are optional presenter views, not part of the Project's shared history.

The expected responses restate owner-only answers from the role notes on purpose. So `ask-the-team` treats this folder as presenter-only and never a history source, and `showcase/check.mjs` exempts it from its owner-only leak guard while asserting that the `ask-the-team` exclusion is present.

| Source | Canvas | Built from |
| --- | --- | --- |
| `scenarios.canvas.tsx` | Scenarios, one tab per scenario (A to D) | `library/scenarios/a-*.md` to `d-*.md` |
| `start-here.canvas.tsx` | Start here | `library/start-here.md` |

The markdown stays the source of truth for the Project store, `ask-the-team`, and the task links. The canvas files restate that content as data (the `SCENARIOS`, `ROLES`, and `PATHS` constants), so a change to the library page needs the same change here.

## How the seed would create them

Each file is one self-contained module that imports only from `cursor/canvas`. A canvas is created with `WriteCanvas`, not by writing a file:

1. Read `showcase/canvases/scenarios.canvas.tsx` and call `WriteCanvas` with `title: "Ledgerly scenarios (A to D)"` and the file as `contents`. Keep the returned `canvas_id` and `url`.
2. Read `showcase/canvases/start-here.canvas.tsx`, replace the value of `SCENARIOS_CANVAS_URL` with the `url` from step 1, replace the value of `STORE_ROOT` with the Project store root (`/cursor/stores/<project-store-id>`), and call `WriteCanvas` with `title: "Ledgerly: start here"`. Keep that `canvas_id` and `url`.
3. (Proposal; needs a marker schema change in the seed skill.) Record both `canvas_id` values and URLs in `docs/ledgerly/.seed.json` so a re-seed passes `canvas_id` and overwrites in place, rather than creating duplicates.
4. (Proposal; an upgrade that overwrites `docs/ledgerly/start-here.md` would erase the link, so it needs an upgrade rule.) Link the two URLs from the top of `docs/ledgerly/start-here.md` (or from the first-run message) so members can find them.

Step 2 depends on step 1 because the start-here canvas links to the scenarios canvas. The `SCENARIOS_CANVAS_URL` in `start-here.canvas.tsx` is the URL of the prototype scenarios canvas in the author's store. Anyone else must replace it (step 2) or the link will not open for them. `STORE_ROOT` is the one place the seed sets the store path. The "Where things are" links and `DEMO_QUESTIONS_URL` are built from it, so they are store paths rather than canvas URLs. It is unverified whether a store-path link opens from inside a canvas.

`WriteCanvas` returns `https://cursor.com/canvas/<storeId>/<canvasId>` for the run's store. Canvases live in the store of the run that wrote them, so the seed would write them from the seeding member's run. Whether other members can open them is not verified.

## Demo prompts

Each scenario tab opens with a "Demo prompt" table: the prompt, the expected response, and key citations. The expected responses are derived from the scenario pages, the PR pages, `showcase/team/demo-questions.md`, and the role notes in `showcase/team/*/notes.md` (the routed answers come from those notes, which are working notes, not published decisions). Update them when those sources change.

Each tab also lists the roles that should use the scenario: every role except the one making the change (the lead role in each scenario page's "Starts with" line, shown as "Who makes the change"). Below each expected response, a tinted tag says whether the answer comes from Project history or from a role's coordinator.

The canvas SDK documents no clipboard action. The Copy button calls `navigator.clipboard.writeText` directly and says "Copied" only when that call succeeds. If the host blocks it, the button shows "Copy is blocked here" and the prompt text stays selectable. This is unverified in the canvas host.

## Scope

- Scenarios A to D only.
- No change to `showcase/library/`, `seed.json`, `tasks.yaml`, or the seed skills.
