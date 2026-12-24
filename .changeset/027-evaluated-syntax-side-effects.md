---
"webpack": patch
---

Keep modules that throw or run code in destructuring, `switch` cases, `in` checks, templates with unknown values, `extends` or early reads, and drop ones that only read a namespace or built-in member.
