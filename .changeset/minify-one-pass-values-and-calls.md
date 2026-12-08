---
"webpack": patch
---

Minify in one pass what a second pass still folded: `Object.keys({…})[i]`, a computed key built from a pure `||`, constant calls nested in constant calls, identity calls passing extra arguments that run code or a function called in place, a function whose body returns after statements printing nothing, and `typeof` of a class's alias.
