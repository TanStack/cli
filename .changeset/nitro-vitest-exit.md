---
'@tanstack/create': patch
---

Upgrade Nitro to 3.0.261211-rc in the Nitro, Railway, Render, and Vercel deployment templates, so Vitest in generated apps exits right after the tests finish instead of waiting 10 seconds, and declare Node 22.22 or later in those templates, as this Nitro release requires.
