---
"webpack": minor
---

Make `compiler.watch(watchOptions)` work without a handler and read its builds with `for await (const stats of watching)`; leaving the loop closes the watching.
