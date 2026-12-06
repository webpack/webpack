---
"webpack": minor
---

Run loader chains on the shared threads instead of `thread-loader`: opt in per rule with `module.rules[].threads: true` under `experiments.threads`. Loaders keep the real `_module`, `_compilation`, `_compiler`, `emitFile` and whatever else plugins put on the loader context through synchronous proxies, with main-thread fallback for property definitions, circular inputs and symbol results. Loader jobs warm one thread at compile time and add threads only when they pay for their start-up. The new `NormalModule.getCompilationHooks(compilation).runLoaders` hook lets a plugin run a module's loader chain elsewhere, as the loader threads do.
