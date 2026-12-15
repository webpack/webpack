---
"webpack": minor
---

Redesign the experimental `SourceProcessor`: construct it from `{ parser, printer, path }`, keep a tree with `mode: "tree"`, and register named, staged plugins with `use((api, options) => ({ name: "owner/plugin", stage, visitors, pre, post }), options)`.
