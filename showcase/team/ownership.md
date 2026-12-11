---
seed_id: team-ownership
title: Ownership map
---

# Ownership map

Who answers for each topic. Look up the role here, then the claimed member in `roster.md`. The repo's `.github/CODEOWNERS` lists the same paths.

| Topic | Paths | Role |
| --- | --- | --- |
| Catalog and pricing | `lib/plans.ts` | PM (`persona:pm`) |
| Product requirements, scope, release notes | `prds/`, `CHANGELOG.md` | PM (`persona:pm`) |
| Design tokens, themes | `app/globals.css` | Designer (`persona:designer`) |
| UI primitives | `components/ui/` | Designer (`persona:designer`) |
| Accessibility rules | `tests/a11y/` (with QA) | Designer (`persona:designer`) |
| Pages and layout | `app/` except `app/api/` | Frontend (`persona:frontend`) |
| Shared components, FilterPills, dashboard charts | `components/`, `lib/dashboard.ts` | Frontend (`persona:frontend`) |
| Schema and seed | `prisma/` | Backend (`persona:backend`) |
| APIs, suggested credit, resolution | `app/api/`, `lib/disputes/` | Backend (`persona:backend`) |
| Data access, credit cap | `lib/data.ts`, `lib/dispute-credit.ts` | Backend (`persona:backend`) |
| Tests and release checks | `tests/`, `vitest*.config.ts`, `.github/` | QA (`persona:qa`) |

## By scenario

| Scenario | Lead | Also affected |
| --- | --- | --- |
| A. Catalog price change | PM | Backend, Frontend, QA |
| B. Suggested credit v1 to v2 | Backend | Frontend, QA |
| C. Shared FilterPills | Frontend | Backend, QA |
| D. Contrast tokens | Designer | Frontend, QA |
| E. Dispute resolution | Backend | Frontend |
