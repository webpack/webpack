---
"webpack": minor
---

Add crash-safe shared plugin threads via `experiments.threads`, `compiler.worker()` and `compiler.getWorkerPool()`, with keyed calls that do not block other threads, the owning webpack as `this.webpack`, per-thread resource limits, idle-memory recycling, loader jobs that replace worn threads without stalling, loader-context file system overrides that stay on the main thread, custom loader option checks that run on every job and options that are revalidated after a change, safe error fields, `then` exports, shutdown that waits for fallback calls, explicit ArrayBuffer ownership transfer and transfers for source-only loader results.
