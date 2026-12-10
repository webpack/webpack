---
"webpack": patch
---

Keep barrel imports resolved when export usage analysis is disabled and barrel exports and module graph independent of build order, fail the build when a chunk includes a barrel whose imports are still deferred, and release lazy barrel state before seal to lower peak memory.
