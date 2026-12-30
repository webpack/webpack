---
"webpack": patch
---

Fix minified redeclared functions and `?.` and `??` compiled to temporaries, preserve script-global call arguments, and fold small functions, late values, alias reads, strict helper calls, constants, unread writes, function types and statements in one pass.

<!-- cspell:ignore aryanraj -->

author: @alexander-akait
author: @aryanraj45
