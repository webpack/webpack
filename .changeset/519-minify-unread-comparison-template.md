---
"webpack": patch
---

Minify in one pass a template held by an unread comparison, a `delete` of a template literal whose text is unread, and a `delete` of a non-reference whose value is unread: `` a==`x${a}` ``, `` delete`x${a}` ``, and `delete!a` now print `` a,`${a}` ``, `` `${a}` ``, and `a`.
