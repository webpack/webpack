---
"webpack": patch
---

Minify in one pass what a second pass still folded: `===` against `-Infinity`, a one-case `switch` as `d===t&&e`, `if`s whose unused `var` prints nothing as `t&&e`, a literal read off a folded `?:` or a pure sequence, functions called in place inside an unread comparison, built-in calls on a folded receiver, unread classes keyed by numbers, and loops breaking at once through labels nothing names.
