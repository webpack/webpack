---
"webpack": minor
---

Redesign the experimental `SourceProcessor` after Babel: one `webpack.SourceProcessor` runs a language object (`new SourceProcessor(webpack.css.language)`, or your own `{ name, NodeType, parser, printer, path }`) in place of the per-language classes; run it with `processSync` or `processAsync`, which waits for asynchronous plugins, hooks, renderers and printers (`process` stays as a deprecated alias); keep a tree with `mode: "tree"`; register plugins as `use((api, options) => ({ name: "owner/plugin", stage, visitor, pre, post, inherits }), options)` or per run with `plugins`; and beautified CSS puts each top-level rule on its own line.
