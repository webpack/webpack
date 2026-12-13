---
"webpack": patch
---

Treat pure `module.exports.<key> = value` writes as side-effect-free, but keep writes through a re-export.
