---
"webpack": patch
---

Keep barrel imports resolved when export usage analysis is disabled and barrel exports independent of build order, and fail the build when a chunk includes a barrel whose imports are still deferred.
