---
"webpack": patch
---

Minify in one pass a write of an object to a local whose one read follows, such as `s={a:s};return s` as `return{a:s}`.
