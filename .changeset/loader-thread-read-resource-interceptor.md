---
"webpack": patch
---

Keep a loader chain on the main thread when a `readResource` interceptor is registered, so the interceptor runs.
