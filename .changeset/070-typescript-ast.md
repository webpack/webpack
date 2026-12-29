---
"webpack": minor
---

Add a full TypeScript AST to `webpack.javascript.syntax`: `parseProgram(code, 0, { typescript: true })` writes types and every other TypeScript node, and `typescript: "strip"` skips them as before.
