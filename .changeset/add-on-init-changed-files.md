---
"@tanstack/create": patch
---

Fix `tanstack add-on init` and `tanstack add-on dev` failing with `"undefined" is not valid JSON`, only extract files that changed since the project was generated, and copy binary files into the add-on without corrupting them.
