---
seed_id: lib-runbook
title: Runbook
---

# Runbook

## Run

```bash
npm install
npm run setup   # prisma generate + seed
npm run dev     # http://localhost:43173
```

`npm run db:reset` rebuilds `prisma/dev.db` and reseeds. The seed is deterministic, so the totals are always the same.

## Test

| Command | Today's result | Why |
| --- | --- | --- |
| `npm test` | 1 failed, 14 passed | `tests/suggested-credit-api.test.ts` expects v2; the client selects v1 (scenario B) |
| `npm run test:a11y` | 7 failed, 83 passed | Six light-theme pairs and one dark-theme pair are below 4.5:1 (scenario D) |
| `npm run lint` | Clean | |
| `npm run build` | Succeeds | |

Do not skip or loosen either failing test. Each one turns green when its task lands.

## Checks per area

| You touched | Run |
| --- | --- |
| `lib/`, `app/api/`, `prisma/`, `tests/` | `npm test` |
| `app/globals.css`, `components/ui/` | `npm run test:a11y` |
| Anything | `npm run lint` and `npm run build` |

## Troubleshoot

| Problem | Fix |
| --- | --- |
| Empty dashboard | `npm run db:reset` |
| Missing Prisma client | `npx prisma generate`, then `npx prisma db seed` |
| Port 43173 in use | Stop the previous dev server |
