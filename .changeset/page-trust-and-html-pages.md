---
"webpack": patch
---

Take an automatic `publicPath` from `document.baseURI` when there is no current script instead of scanning the page's scripts, ignore inherited keys in chunk file name lookups, keep `output.charset` for classic scripts under `futureDefaults`, decode `data:` URL scripts and stylesheets in their declared charset, keep remote scripts and module preloads pinned by `integrity` as written, give extracted inline scripts `crossorigin`, `integrity` and (on non-UTF-8 pages) `charset`, merge only inline scripts with the same `nonce`, keep an HTML page's UTF-8 byte order mark, and keep each page's own html options after renaming or when its module moves to another chunk.
