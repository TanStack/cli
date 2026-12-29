---
'@tanstack/create': patch
---

Wrap Solid Start routers with `QueryClientProvider` when the `tanstack-query` add-on is enabled, and remove the unused `provider` integration entry from the Solid `tanstack-query` add-on metadata.
