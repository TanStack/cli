---
'@tanstack/create': patch
---

Move the React Neon add-on client from `src/db.ts` to `src/lib/neon.ts` so combining the `neon` and `prisma` add-ons does not overwrite `src/db.ts` and break demo or Better Auth imports.
