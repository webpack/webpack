## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] try[13,16] {[16,17] return[17,23] name[24,25] ([25,26] )[26,27] }[27,28] catch[28,33] {[33,34] return[34,40] name[41,42] ([42,43] )[43,44] }[44,45] name[45,46] ([46,47] )[47,48] }[48,49] function[49,57] name[58,59] ([59,60] )[60,61] {[61,62] try[62,65] {[65,66] return[66,72] name[73,74] ([74,75] )[75,76] }[76,77] finally[77,84] {[84,85] name[85,86] ([86,87] )[87,88] }[88,89] name[89,90] ([90,91] )[91,92] }[92,93] function[93,101] name[102,103] ([103,104] )[104,105] {[105,106] try[106,109] {[109,110] return[110,116] name[117,118] ([118,119] )[119,120] }[120,121] catch[121,126] {[126,127] name[127,128] ([128,129] )[129,130] }[130,131] name[131,132] ([132,133] )[133,134] }[134,135] end=135
```

## parses: tree

```
Program[0,135] sourceType="module"
  body[0]: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,49]
      body[0]: TryStatement[13,45]
        block: BlockStatement[16,28]
          body: ReturnStatement[17,27]
            argument: CallExpression[24,27]
              callee: Identifier[24,25] name="g"
        handler: CatchClause[28,45]
          body: BlockStatement[33,45]
            body: ReturnStatement[34,44]
              argument: CallExpression[41,44]
                callee: Identifier[41,42] name="h"
      body[1]: ExpressionStatement[45,48]
        expression: CallExpression[45,48]
          callee: Identifier[45,46] name="i"
  body[1]: FunctionDeclaration[49,93]
    id: Identifier[58,59] name="k"
    body: BlockStatement[61,93]
      body[0]: TryStatement[62,89]
        block: BlockStatement[65,77]
          body: ReturnStatement[66,76]
            argument: CallExpression[73,76]
              callee: Identifier[73,74] name="g"
        finalizer: BlockStatement[84,89]
          body: ExpressionStatement[85,88]
            expression: CallExpression[85,88]
              callee: Identifier[85,86] name="h"
      body[1]: ExpressionStatement[89,92]
        expression: CallExpression[89,92]
          callee: Identifier[89,90] name="i"
  body[2]: FunctionDeclaration[93,135]
    id: Identifier[102,103] name="m"
    body: BlockStatement[105,135]
      body[0]: TryStatement[106,131]
        block: BlockStatement[109,121]
          body: ReturnStatement[110,120]
            argument: CallExpression[117,120]
              callee: Identifier[117,118] name="g"
        handler: CatchClause[121,131]
          body: BlockStatement[126,131]
            body: ExpressionStatement[127,130]
              expression: CallExpression[127,130]
                callee: Identifier[127,128] name="h"
      body[1]: ExpressionStatement[131,134]
        expression: CallExpression[131,134]
          callee: Identifier[131,132] name="i"
```

## prints {"mode":"beautify"}: code

```
function f() {
  try {
    return g();
  } catch {
    return h();
  }
  i();
}
function k() {
  try {
    return g();
  } finally {
    h();
  }
  i();
}
function m() {
  try {
    return g();
  } catch {
    h();
  }
  i();
}
```

## prints {"mode":"minify"}: code

```
function f(){try{return g()}catch{return h()}i()}function k(){try{return g()}finally{h()}i()}function m(){try{return g()}catch{h()}i()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){try{return g()}catch{return h()}}function k(){try{return g()}finally{h()}}function m(){try{return g()}catch{h()}i()}
```

## prints {"mode":"copy"}: code

```
function f(){try{return g()}catch{return h()}i()}function k(){try{return g()}finally{h()}i()}function m(){try{return g()}catch{h()}i()}
```
