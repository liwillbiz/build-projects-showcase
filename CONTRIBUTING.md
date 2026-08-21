# Contributing

Ledgerly is built by a small product team. Every change follows the same path.

1. Branch from `main` as `<your-name>/<topic>`.
2. Keep the change to one area. The owners for each area are in `.github/CODEOWNERS`.
3. Run `npm test` and `npm run lint`. Run `npm run test:a11y` when you touch `app/globals.css` or `components/ui/`.
4. Open a pull request. Describe what changed and why, how you tested it, and what it affects for other owners.
5. Merge after an owner of each touched area has reviewed it.

## Product rules

- Prices come only from `lib/plans.ts`: Starter $49, Growth $99, Scale $249.
- Customer names come only from `prisma/seed.ts` and `prisma/extra-accounts.ts`. Emails use `.example`.
- Format money with `formatUsd` from `lib/money.ts`. Store cents.

## Security reports

Report security issues through the process in [`SECURITY.md`](SECURITY.md). Do not open a public issue for a vulnerability.

## License

Apache License, Version 2.0 (see [`LICENSE`](LICENSE)). Copyright 2026 SpaceX.
