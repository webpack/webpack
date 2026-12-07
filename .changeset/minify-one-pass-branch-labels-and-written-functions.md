---
"webpack": patch
---

Minify in one pass dropped labels in `?:` branches, functions or classes a `return` or `throw` gives, `if(t)return x;a();return y` as `return t?x:(a(),y)` and comparisons guarding the expressions after them, and no longer print a branch opening with a dropped label as an invalid `?{…}:`.
