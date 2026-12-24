---
"webpack": patch
---

Fix a stack overflow when the JavaScript minifier reads an element of a folded `?:`, `||` or `&&`.
