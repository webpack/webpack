---
"webpack": patch
---

Every module keeps the charset it declares (a byte order mark, `@charset`, `<meta charset>`) in `buildInfo.charset`, and a page passes its own to the files it loads as `info.charset` in their asset info: the CSS minifier writes no `@charset` for a stylesheet only pages in UTF-8 load, and always writes it for one a UTF-16 page loads.
