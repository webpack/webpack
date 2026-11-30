---
"webpack": patch
---

Keep workers, lazy chunks and the runtime chunk apart when they share a name, run a worker named like its entry when that entry has no runtime, and keep context modules apart for glob lists that differ only in commas, for `new URL()` and `require.context()` over one directory, for directory names holding `#`, and for lazy proxies in a strict layer.
