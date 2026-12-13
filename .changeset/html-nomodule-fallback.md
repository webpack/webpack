---
"webpack": minor
---

Add `output.html.nomodule`: HTML pages get a classic-script fallback for each `<script type="module">`, loaded with `<script nomodule>` and built by a second webpack compilation as JSONP chunks (no SystemJS). Only ES module output gets it: it is built by default, with a warning, when the `browserslist` targets include browsers without ES modules, and the module build then targets only the browsers running ES modules. `true` always builds it, `false` never does, and classic output ignores it with a warning. Loaders see each build's ES features in `this.environment`, so `babel-loader` or `swc-loader` can transpile the fallback for older browsers.
