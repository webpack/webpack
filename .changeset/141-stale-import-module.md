---
"webpack": patch
---

Ignore modules a stray `importModule` adds after its build sealed, instead of crashing the next build and keeping both alive.
