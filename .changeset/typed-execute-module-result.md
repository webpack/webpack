---
"webpack": patch
---

Export `ExecuteModuleResult` and let it take the type of the module's exports, so a `compilation.executeModule` callback can name it as `ExecuteModuleResult<MyExports>`.
