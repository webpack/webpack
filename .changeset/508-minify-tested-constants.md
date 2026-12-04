---
"webpack": patch
---

Minify more in one pass: null checks and `if` tests of a constant object, a `-1` read past a call, writes only their own value reads, calls of functions moved to their one call or passed a `catch` parameter, and declarators set to constant calls.
