---
"webpack": patch
---

Read a `!` in a path, a wasm import name, an evaluated `__dirname` (also in `hot.accept` and `import.meta.resolve`) or an encoded CSS url as part of the name rather than as loader syntax, keep import attributes on `hot.accept`, and make `buildHttp` match its cache directory however it is spelled, keep loader syntax out of fetched code's requests, check locked redirects against `allowedUris`, send plain http through the proxy, report interrupted responses and a 304 without a cached result, and change locked content or its cache policy only on upgrade.
