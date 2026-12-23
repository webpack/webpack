---
"webpack": patch
---

Make watch rebuilds that reuse the module graph faster: skip pruning when imports are kept, check only snapshots of changed files, and stop keeping stale resolution records.
