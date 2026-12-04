---
"webpack": patch
---

Minify more in one pass: constant objects tested or read at missing keys, rest parameter lengths, int32 values under `|0`, `a||(a=b)` as `a||=b`, and calls of functions moved to their call, wrapped in blocks or passed several arguments, a `catch` parameter or a constant call's value.
