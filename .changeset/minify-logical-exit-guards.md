---
"webpack": patch
---

Print a run of early returns guarding expressions as `a||b||(x(),y())`, and an `if` whose block holds one unused `let` as `t&&value`, when minifying.
