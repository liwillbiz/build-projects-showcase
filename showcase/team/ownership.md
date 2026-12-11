---
seed_id: team-ownership
title: Ownership map
---

# Ownership map

Who answers for each topic. Look up the persona here, then the claimed member in `roster.md`. The repo's `.github/CODEOWNERS` lists the same paths.

| Topic | Paths | Persona |
| --- | --- | --- |
| Catalog and pricing | `lib/plans.ts` | Maya (pm) |
| Product requirements, scope, release notes | `prds/`, `CHANGELOG.md` | Maya (pm) |
| Design tokens, themes | `app/globals.css` | Noor (design) |
| UI primitives | `components/ui/` | Noor (design) |
| Accessibility rules | `tests/a11y/` (with Lena) | Noor (design) |
| Pages and layout | `app/` except `app/api/` | Sam (frontend) |
| Shared components, FilterPills, dashboard charts | `components/`, `lib/dashboard.ts` | Sam (frontend) |
| Schema and seed | `prisma/` | Diego (backend) |
| APIs, suggested credit, resolution | `app/api/`, `lib/disputes/` | Diego (backend) |
| Data access, credit cap | `lib/data.ts`, `lib/dispute-credit.ts` | Diego (backend) |
| Tests and release checks | `tests/`, `vitest*.config.ts`, `.github/` | Lena (qa) |

## By scenario

| Scenario | Lead | Also affected |
| --- | --- | --- |
| A. Catalog price change | Maya | Diego, Sam, Lena |
| B. Suggested credit v1 to v2 | Diego | Sam, Lena |
| C. Shared FilterPills | Sam | Diego, Lena |
| D. Contrast tokens | Noor | Sam, Lena |
| E. Dispute resolution | Diego | Sam |
