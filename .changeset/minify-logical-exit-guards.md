---
"webpack": patch
---

Print early returns guarding expressions as `a||b||(x(),y())` and `t||u&&x`, an `if` whose block holds one unused `let` as `t&&value`, and inline a function declaration a kept comment follows, when minifying.
