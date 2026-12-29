---
'@tanstack/create': patch
'@tanstack/cli': patch
---

Enforce `routerOnly` from `.cta.json` when adding add-ons with `addToApp` and `promptForAddOns` (`tanstack add`), rejecting Start-only add-ons and only offering Router-only compatible add-ons during interactive selection.
