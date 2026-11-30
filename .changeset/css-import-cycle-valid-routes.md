---
"webpack": patch
---

Decide and order a conditional CSS `@import` cycle by the import routes that repeat no stylesheet: an import is kept only where such a route takes it, and a stylesheet is placed where such a route first reaches it, for linked and merged (`text`, `css-style-sheet`) output alike.
