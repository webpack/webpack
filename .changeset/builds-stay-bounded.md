---
"webpack": patch
---

Keep builds bounded on unusual inputs: HTML nested deeply, a relative `<base href>` with many directories, deeply nested `<iframe srcdoc>` frames, long whitespace runs in style attributes, `.env` files and version ranges, long queries in hint requests and asset names, many globstars in `import.meta.glob` and symlinked directories in a context. A trailing `**` in a glob now matches every level below it, in `import.meta.glob` exclusions and the copy plugin alike. An extracted source map with invalid fields is dropped with a warning instead of crashing the build, and the lazy compilation backend answers and closes requests it does not serve.
