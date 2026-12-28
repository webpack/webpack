---
"webpack": patch
---

Fix a build error for `Object.defineProperty(exports, "x", { value })` when `value` is a `require()` result.
