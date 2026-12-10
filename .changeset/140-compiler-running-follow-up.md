---
"webpack": patch
---

Let a multi-compiler run again after a plugin throws synchronously during `run`, and keep a newer run marked as running when a failed run's callback throws.
