---
"webpack": minor
---

Add `module.parser.javascript.classicWorker: "preserve"` to keep `type: "classic"` workers as scripts under `output.module`, reject module externals in classic workers, and skip resource hints in workers.
