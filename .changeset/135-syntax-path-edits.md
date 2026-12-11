---
"webpack": minor
---

Let `SourceProcessor` visitors edit the CSS, HTML and JavaScript trees they walk, take a CSS or HTML parse's tree out of the parser to read it again later, as JavaScript's already can, keep a whole parse with `tree: true` to walk or print it later without parsing again, find a node again in a later parse by `path.ordinal()`, and edit the source text a node covers in a `mode: "copy"` run.
