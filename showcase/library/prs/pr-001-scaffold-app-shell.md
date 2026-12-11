---
seed_id: "pr-001"
pr: "PR-001"
title: "Scaffold Ledgerly app shell and UI primitives"
status: "Merged"
author: "Sam Okafor"
author_persona: "frontend"
reviewers: ["Noor Haddad"]
branch: "sam/scaffold"
merged_on: "2026-06-01"
sha: "8fa5a212356db720e7e092fb951d0778463c6b41"
short_sha: "8fa5a21"
parent: "none"
scenarios: []
---

# PR-001: Scaffold Ledgerly app shell and UI primitives

**Author:** Sam Okafor · **Reviewed by:** Noor Haddad · **Merged:** 2026-06-01 as `8fa5a21` · **Branch:** `sam/scaffold`

## Summary

Next.js App Router app with Tailwind 4, shadcn-style primitives in components/ui, the sidebar and header chrome, and a placeholder dashboard. Runs on port 43173.

## Impact

Sets up the stack and the shell. Later PRs add one nav link per screen.

Scenarios: None

## Files

| File | Added | Removed |
| --- | --- | --- |
| `.gitattributes` | +9 | -0 |
| `.gitignore` | +55 | -0 |
| `.gitleaks.toml` | +8 | -0 |
| `.pre-commit-config.yaml` | +16 | -0 |
| `AGENTS.md` | +22 | -0 |
| `CHANGELOG.md` | +7 | -0 |
| `LICENSE` | +202 | -0 |
| `NOTICE` | +5 | -0 |
| `README.md` | +16 | -0 |
| `SECURITY.md` | +3 | -0 |
| `app/error.tsx` | +24 | -0 |
| `app/globals.css` | +5 | -0 |
| `app/layout.tsx` | +49 | -0 |
| `app/loading.tsx` | +16 | -0 |
| `app/not-found.tsx` | +19 | -0 |
| `app/page.tsx` | +10 | -0 |
| `components.json` | +20 | -0 |
| `components/app-chrome.tsx` | +186 | -0 |
| `components/empty-state.tsx` | +35 | -0 |
| `components/logo.tsx` | +50 | -0 |
| `components/page-header.tsx` | +28 | -0 |
| `components/theme-toggle.tsx` | +51 | -0 |
| `components/ui/badge.tsx` | +36 | -0 |
| `components/ui/button.tsx` | +53 | -0 |
| `components/ui/card.tsx` | +61 | -0 |
| `components/ui/input.tsx` | +21 | -0 |
| `components/ui/label.tsx` | +17 | -0 |
| `components/ui/separator.tsx` | +27 | -0 |
| `components/ui/skeleton.tsx` | +13 | -0 |
| `components/ui/table.tsx` | +62 | -0 |
| `components/ui/textarea.tsx` | +20 | -0 |
| `eslint.config.mjs` | +18 | -0 |
| `lib/session.ts` | +8 | -0 |
| `lib/utils.ts` | +6 | -0 |
| `next.config.ts` | +8 | -0 |
| `package-lock.json` | +9504 | -0 |
| `package.json` | +49 | -0 |
| `postcss.config.mjs` | +7 | -0 |
| `public/favicon.svg` | +7 | -0 |
| `public/images/empty-disputes.svg` | +7 | -0 |
| `public/images/empty-invoices.svg` | +9 | -0 |
| `public/images/empty-settings.svg` | +9 | -0 |
| `public/images/favicon-mark.png` | +- | -- |
| `public/images/logo-mark.svg` | +7 | -0 |
| `public/images/pattern-rules.svg` | +5 | -0 |
| `public/logo.svg` | +8 | -0 |
| `tsconfig.json` | +34 | -0 |
| `vitest.config.ts` | +14 | -0 |

## Diff excerpt (`components/app-chrome.tsx`)

```diff
@@ -0,0 +16,15 @@
+  X,
+} from "lucide-react";
+import { Wordmark } from "@/components/logo";
+import { ThemeToggle } from "@/components/theme-toggle";
+import { CURRENT_OPERATOR } from "@/lib/session";
+import { cn } from "@/lib/utils";
+
+const NAV = [
+  { href: "/", label: "Dashboard", icon: LayoutDashboard },
+] as const;
+
+export function AppChrome({ children }: { children: ReactNode }) {
+  const pathname = usePathname();
+  const router = useRouter();
+  const [, startTransition] = useTransition();
```

Full diff: `git show 8fa5a21`.

## Testing at `8fa5a21`

| Command | Result |
| --- | --- |
| `npm test` | No test files yet |
| `npm run lint` | Clean |
| `npm run build` | Succeeds |

## Review notes

- **Noor Haddad:** Primitives follow the shadcn shapes, good. Colors are still Tailwind defaults; my tokens PR replaces the stylesheet.
- **Sam Okafor:** Yes. I kept globals.css to one import so your PR owns it.

## Follow-ups

- PR-002 design tokens
