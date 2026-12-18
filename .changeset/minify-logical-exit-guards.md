---
"webpack": patch
---

Print a run of early returns guarding expressions as `a||b||(x(),y())`, an exit before `if(u)x` as `t||u&&x`, and an `if` whose block holds one unused `let` as `t&&value`, when minifying.
