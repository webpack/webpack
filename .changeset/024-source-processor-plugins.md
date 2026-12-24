---
"webpack": patch
---

Isolate `SourceProcessor` plugins, accept an array of them, wait for `async` visitors in `processAsync` and report misuse.
