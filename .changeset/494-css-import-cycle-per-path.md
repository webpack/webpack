---
"webpack": patch
---

Decide a conditional CSS `@import` cycle per import path for every `exportType`, so a stylesheet shared by several paths keeps its conditions on those where the import is no cycle, whichever path resolves first.
