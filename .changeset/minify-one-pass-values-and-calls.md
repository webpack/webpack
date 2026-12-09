---
"webpack": patch
---

Minify in one pass what a second pass still folded: `Object.keys({…})[i]`, a computed key built from a pure `||`, constant calls nested in constant calls, identity calls passing extra arguments that run code or a function called in place, a function whose body returns after statements printing nothing, `typeof` of a class's alias, a loop's call passing a name only its function writes, a loop head's `let` read once, sliced or negated array literals and guards ending in an assignment, and never print `void 0.x` for a read past an array's end.
