---
"webpack": patch
---

Read an SVG script's URL from `href` (and an HTML script's only from `src`), leave scripts inside `<noscript>` as written, keep an inlined script valid where `</script` follows a `<` operator, and escape line separators and reserved names in CSS module ids and HMR exports.
