---
"webpack": patch
---

Minify more in one pass: constant objects tested or read at missing keys, values never nullish under `??`, rest parameter lengths, int32 values under `|0` or `+0`, a module's `let` nothing writes, `a||(a=b)` as `a||=b`, repeated imports, and calls of functions moved to their call, wrapped in blocks or passed several arguments, a `catch` parameter or a constant call's value.
