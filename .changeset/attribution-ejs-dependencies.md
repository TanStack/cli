---
'@tanstack/create': patch
---

Capture add-on dependency attribution from rendered package templates. Pass `onAddOnDependencies` to `createApp` and give the resulting list to `computeAttribution` to include conditional dependencies and distinguish runtime dependencies from dev dependencies.
