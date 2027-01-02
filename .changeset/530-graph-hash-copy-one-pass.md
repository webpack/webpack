---
"webpack": patch
---

Copy unchanged module graph hashes in one pass on a rebuild that reuses the previous seal, with fewer lookups per module.
