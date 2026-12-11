---
"webpack": patch
---

Write a stylesheet that an inline `<style>`, or a `text` or `css-style-sheet` stylesheet, `@import`s into that text only, instead of also into an unused JavaScript module. A page with such a `<style>` and an inline `<script>` no longer fails with "Multiple chunks emit assets to the same filename".
