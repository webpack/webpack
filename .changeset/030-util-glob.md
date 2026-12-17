---
"webpack": minor
---

Expose the `module.rules[].glob` matcher as `webpack.util.glob` with `compile`, `escape` and `scan`, and resolve `..` and expand braces (including `{1..3}` ranges) in path globs the way `path.matchesGlob` does.
