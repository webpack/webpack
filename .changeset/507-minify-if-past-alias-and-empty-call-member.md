---
"webpack": patch
---

Minify `if (t) return a; var b = c; return b` to one `return`, and an empty function's call read as a member's object to `(void 0)`.
