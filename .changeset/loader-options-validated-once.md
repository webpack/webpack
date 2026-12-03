---
"webpack": patch
---

Validate loader options once per distinct schema and options in a build, and remember options that passed in the persistent cache, so a warm build loads no schema validator for them.
