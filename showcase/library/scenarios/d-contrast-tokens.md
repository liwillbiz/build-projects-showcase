---
seed_id: lib-scenario-d
title: "Scenario D: contrast tokens"
scenario: D
owner_persona: designer
---

# Scenario D: contrast tokens

**The change:** make every text color pass WCAG 4.5:1. **Starts with:** Designer. **Pulls in:** Frontend, QA.

`npm run test:a11y` reports seven failing pairs: six in the light theme and one in the dark theme. The full list with ratios is in the [contrast audit](../contrast-audit.md).

```mermaid
flowchart TD
  Tokens["app/globals.css<br/>--success, --warning, --danger,<br/>--ink-soft (muted text)"]:::design
  Badges["Status badges<br/>every list and detail page"]:::frontend
  KPI["KPI growth arrows<br/>dashboard"]:::frontend
  Muted["Muted badges, search placeholder,<br/>Collections callout"]:::frontend
  Donut["Dispute donut<br/>lib/dashboard.ts literal hex"]:::frontend
  A11y["npm run test:a11y<br/>7 failing pairs"]:::qa

  Tokens --> Badges
  Tokens --> KPI
  Tokens --> Muted
  Tokens --> A11y
  Tokens -. "not linked: #dc2626, #d97706" .-> Donut

  classDef design fill:#eef2ff,stroke:#4f46e5
  classDef frontend fill:#fffbeb,stroke:#b45309
  classDef qa fill:#fef2f2,stroke:#b91c1c
```

## Cross-impact a token change misses

The dispute donut (PR-008) colors its slices with literal hex values in `lib/dashboard.ts`: `#dc2626` for Needs response, `#d97706` for In review, and `#4f46e5` for Resolved. The first two equal today's light `--danger` and `--warning`. Changing the tokens re-colors every badge, but leaves the donut on the old colors, so the dashboard ends up with two reds.

## History

- PR-002 (Designer) introduced the tokens.
- PR-010 (QA, with Designer) added `npm run test:a11y`, which found the seven pairs.
- Branch `designer/contrast-tokens` (2026-08-19) darkens the four light-theme tokens. With it, `test:a11y` drops to one failure: dark `--danger` on `--danger-soft`.

## Tasks

| Task | State |
| --- | --- |
| WCAG contrast and label checks (PR-010) | Done |
| Contrast audit | Done |
| Contrast token update | For review (Designer), on `designer/contrast-tokens` |
| Donut colors from tokens | Queued (Frontend) |

## Ask

- From history: "Which color pairs fail contrast, and by how much?"
- Routed to Designer: "Please ask the Designer: Can we merge the contrast-token branch now?"
