---
"webpack": minor
---

Expose the `module.rules[].glob` matcher as `webpack.util.glob` with `compile`, `escape` and `scan`, so tools such as `webpack-dev-server` can match globs without another package.
