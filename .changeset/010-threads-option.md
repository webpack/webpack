---
"webpack": minor
---

Add crash-safe shared plugin threads via `experiments.threads` and `compiler.worker()`, with keyed calls that do not block other threads, safe error fields, `then` exports and shutdown that waits for fallback calls.
