---
"webpack": patch
---

Remove the hash of an asset from the manifest keys of its related files, such as its source map, when `output.hashDigest` is not `hex`, so `main.<hash>.js.map` is listed as `main.js.map`.
