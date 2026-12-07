---
"webpack": patch
---

Minify in one pass an `if` returning before expressions and a `return`, as `return t?x:(a(),y)`, and a comparison guarding the expressions after it.
