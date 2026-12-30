---
"webpack": patch
---

Fix minified redeclared functions and `?.` and `??` compiled to temporaries, and fold late values, calls, constants, unread writes, function types and statements in one pass.

<!-- cspell:ignore aryanraj -->

author: @alexander-akait
author: @aryanraj45
