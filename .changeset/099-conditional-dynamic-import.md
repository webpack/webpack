---
"webpack": patch
---

Load each branch of `import(a ? "./x" : "./y")` instead of an empty context.
