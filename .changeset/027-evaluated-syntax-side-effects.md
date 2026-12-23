---
"webpack": patch
---

Keep modules whose destructuring, `switch` cases or `in` checks have side effects, and drop ones that only read a namespace or built-in member.
