---
"webpack": minor
---

Add crash-safe shared plugin threads via `experiments.threads` and `compiler.worker()`, with keyed calls that do not block other threads, per-thread resource limits, idle-memory recycling, safe error fields, `then` exports and shutdown that waits for fallback calls.
