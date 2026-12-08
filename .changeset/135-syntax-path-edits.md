---
"webpack": minor
---

Let `SourceProcessor` visitors edit the CSS, HTML and JavaScript trees they walk, take a CSS or HTML parse's tree out of the parser to read it again later, as JavaScript's already can, and keep a whole parse with `tree: true` to walk or print it later without parsing again.
