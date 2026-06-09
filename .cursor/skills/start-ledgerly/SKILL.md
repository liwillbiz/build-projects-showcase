---
name: start-ledgerly
description: Start the Ledgerly Next.js app on port 43173 and seed SQLite only when the database is missing or empty. Use when the user asks to start the server, run the app, open Ledgerly in the browser, or seed if it has not been seeded.
---

# Start Ledgerly

Bring up the app. Do not reset data, restore files, or kill a healthy server.

The app listens on **43173**. The schema URL is `file:./dev.db` in `prisma/schema.prisma`. The seed is idempotent (`prisma db push`, then Fieldnote data), but skip it when data is already there.

## 1. Dependencies

If `node_modules` is missing:

```bash
npm install
npx prisma generate
```

## 2. Seed only if needed

The database needs a seed when `prisma/dev.db` is missing, Prisma cannot query `Customer`, or `customer.count()` is `0`.

```bash
npx tsx -e '
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
try {
  const n = await prisma.customer.count();
  console.log(n > 0 ? "seeded" : "empty");
} catch {
  console.log("missing");
} finally {
  await prisma.$disconnect();
}
'
```

- `seeded` — do not seed.
- `empty` or `missing` — run `npx prisma db seed`.

Never run `prisma migrate` or `npm run db:reset` from this skill.

## 3. Start the server

If a terminal already runs `npm run dev` on **43173**, or `http://127.0.0.1:43173` responds, leave it and report the URL.

Otherwise start it in the background with `npm run dev` and wait until the log shows Ready. Do not kill a process that holds 43173.

## 4. Confirm

Open **http://localhost:43173** and report the URL and whether you seeded or skipped the seed.
