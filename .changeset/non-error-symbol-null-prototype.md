---
"webpack": patch
---

Safely format `Symbol` and null-prototype objects in `NonErrorEmittedError`, `ModuleBuildError`, `ModuleError`, and `ModuleWarning` instead of throwing a `TypeError`.
