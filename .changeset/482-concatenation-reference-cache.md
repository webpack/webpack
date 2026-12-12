---
"webpack": patch
---

Reuse decoded module references, incoming connections, concatenation lists, unchanged inner-module scope analysis and the scopes each module's build parse logged when concatenating modules, with fewer allocations and parses.
