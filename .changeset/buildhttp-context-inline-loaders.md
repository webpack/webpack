---
"webpack": patch
---

Stop `experiments.buildHttp` fetched content from running inline loaders through a context request (e.g. `import.meta.webpackContext("!!loader!dir")`).
