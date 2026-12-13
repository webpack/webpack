---
"webpack": patch
---

Minify in one pass a template that unread comparison or arithmetic holds and a `delete` of no reference that nobody reads, as `` a==`x${a}` ``, `` `x${a}`+true `` and `delete!a` now print `` a,`${a}` ``, `` `${a}` `` and `a`.
