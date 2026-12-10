---
"webpack": patch
---

Run an `experiments.threads` loader on the main thread when its worker thread runs out of memory, instead of failing the module and poisoning the persistent cache.
