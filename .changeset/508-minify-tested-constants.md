---
"webpack": patch
---

Minify null checks and `if` tests of a constant object, a `-1` read past a call, a function called with a `catch` parameter, a write only its own value reads and an unread literal holding a called function in one pass.
