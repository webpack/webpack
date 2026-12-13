---
"webpack": patch
---

Fold more code in one minify pass, such as single-use values and compound writes, keeping the coercion of discarded comparisons and static class keys and the parentheses a folded branch needs.
