---
'@tanstack/create': patch
---

Fix lint errors in fresh React apps that use the Ultracite Biome preset. Biome now reads the starter's Tailwind theme, so it sorts classes such as `text-sea-ink` correctly.

Custom starters that move or remove `src/styles.css` now get a Biome config that points at their Tailwind stylesheet, or no stylesheet entry when there isn't one.
