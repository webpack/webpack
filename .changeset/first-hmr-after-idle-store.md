---
"webpack": patch
---

Postpone serializing the filesystem cache when a rebuild starts during the idle store, so the first HMR update no longer waits for the whole store.
