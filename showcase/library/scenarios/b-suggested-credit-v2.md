---
seed_id: lib-scenario-b
title: "Scenario B: suggested credit v1 to v2"
scenario: B
owner_persona: backend
---

# Scenario B: suggested credit v1 to v2

**The change:** point the suggested-credit client at v2. **Starts with:** Backend. **Pulls in:** Frontend, QA.

The dispute detail page shows a suggested credit from `/api/{version}/disputes/[id]/suggested-credit`. v1 returns the disputed amount as submitted. v2 caps it at the invoice's plan price, the same rule the seed uses for the stored credit. The client still selects v1.

```mermaid
flowchart TD
  Const["SUGGESTED_CREDIT_API_VERSION = 'v1'<br/>lib/disputes/suggested-credit-api.ts"]:::backend
  V1["v1 route<br/>uncapped, Deprecation header"]:::backend
  V2["v2 route<br/>capped by lib/dispute-credit.ts"]:::backend
  Panel["SuggestedCredit panel<br/>dsp_1043 shows $400"]:::frontend
  Stored["Stored credit<br/>dsp_1043 = $249"]:::backend
  Test["tests/suggested-credit-api.test.ts<br/>expects v2 (red)"]:::qa
  Routes["tests/suggested-credit-routes.test.ts<br/>v1 and v2 (green)"]:::qa

  Const --> V1 --> Panel
  Const -. "after migration" .-> V2
  V2 --> Panel
  Stored -. "should match" .-> Panel
  Const --> Test
  V1 --> Routes
  V2 --> Routes

  classDef backend fill:#ecfdf5,stroke:#047857
  classDef frontend fill:#fffbeb,stroke:#b45309
  classDef qa fill:#fef2f2,stroke:#b91c1c
```

## Symptom

`/disputes/dsp_1043` says "Suggested credit $400.00 · Above the Scale catalog price of $249.00. Source: suggested-credit API v1." Lower on the same panel: "Recorded when this dispute was opened: $249.00."

## History

- PR-007 shipped the v1 route, the client, and the panel.
- PR-011 added v2 with the cap and marked v1 deprecated (`Deprecation: true` plus a `successor-version` link). See ADR 0002.
- PR-012 added the client contract test. It expects v2, so it is red until the client moves.
- Branch `backend/suggested-credit-client-v2` holds a draft: it adds the v2 response type and a deprecation note, but does not switch the constant.

## What the migration touches

| Place | Owner | Change |
| --- | --- | --- |
| `lib/disputes/suggested-credit-api.ts` | Backend | Set the constant to `"v2"` |
| SuggestedCredit panel | Frontend | No code change. The "Above the catalog price" warning stops showing for `dsp_1043`. |
| `tests/suggested-credit-api.test.ts` | QA | Turns green with no edits |
| v1 route | Backend | Stays until every consumer has moved |

## Tasks

| Task | State |
| --- | --- |
| Ship v2 suggested-credit route with catalog cap (PR-011) | Done |
| Client contract test expects v2 (PR-012) | Done, red by design |
| Triage dsp_1043 | Done |
| Migrate suggested-credit client to v2 | Queued |

## Ask

- From history: "Why does dsp_1043 show $400 when the stored credit is $249?"
- Routed to Backend: "Please ask the Backend: Can we delete the v1 suggested-credit route now?"
- Routed to QA: "Please ask the QA: Is the red contract test blocking the release?"
