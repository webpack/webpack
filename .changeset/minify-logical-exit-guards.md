---
"webpack": patch
---

Print early returns guarding expressions as `a||b||(x(),y())` and `t||u&&x`, an `if` whose block holds one unused `let` as `t&&value`, inline a function declaration a kept comment follows, fold a variable past `!0`, `-1`, `void 0` or `typeof x` into its use, inline a called function whose body declares a `var` where names are not mangled, and keep only the names a `with` body spells from being dropped, when minifying.
