---
"webpack": patch
---

Keep a CSS stylesheet imported under conditions identified as before, and keep an acyclic chain of conditional `@import`s from making a copy per import path: a conditional cycle is now decided from the importer and the chain of conditions it was imported under, so the build stays the same whichever path resolves first.
