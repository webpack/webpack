---
"webpack": patch
---

Fix `Maximum call stack size exceeded` in production builds with a long chain of side-effect-free modules importing each other.
