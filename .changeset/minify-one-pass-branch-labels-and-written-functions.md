---
"webpack": patch
---

Minify in one pass a label dropped in a branch of `?:` and a function or class a `return` or `throw` gives, and no longer print a branch opening with a dropped label as an invalid `?{…}:`.
