---
"webpack": minor
---

Redesign the experimental `SourceProcessor` after Babel: construct it from `{ parser, printer, path }`; run it with `processSync` or `processAsync`, which waits for asynchronous plugins, hooks, renderers and printer loaders (`process` stays as a deprecated alias); keep a tree with `mode: "tree"`; and register plugins as `use((api, options) => ({ name: "owner/plugin", stage, visitor, pre, post, inherits }), options)` or per run with `plugins`.
