## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] name[16,17] &&[17,19] name[19,20] )[20,21] return[21,27] ;[27,28] name[28,29] ([29,30] )[30,31] ;[31,32] name[32,33] ([33,34] )[34,35] }[35,36] function[36,44] name[45,46] ([46,47] )[47,48] {[48,49] if[49,51] ([51,52] name[52,53] ==/!=/===/!==[53,56] name[56,57] )[57,58] return[58,64] ;[64,65] name[65,66] ([66,67] )[67,68] ;[68,69] name[69,70] ([70,71] )[71,72] }[72,73] function[73,81] name[82,83] ([83,84] )[84,85] {[85,86] if[86,88] ([88,89] name[89,90] </>/<=/>=[90,91] name[91,92] )[92,93] return[93,99] ;[99,100] name[100,101] ([101,102] )[102,103] ;[103,104] name[104,105] ([105,106] )[106,107] }[107,108] end=108
```

## parses: tree

```
Program[0,108] sourceType="module"
  body[0]: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,36]
      body[0]: IfStatement[13,28]
        test: LogicalExpression[16,20] operator="&&"
          left: Identifier[16,17] name="a"
          right: Identifier[19,20] name="b"
        consequent: ReturnStatement[21,28]
      body[1]: ExpressionStatement[28,32]
        expression: CallExpression[28,31]
          callee: Identifier[28,29] name="c"
      body[2]: ExpressionStatement[32,35]
        expression: CallExpression[32,35]
          callee: Identifier[32,33] name="d"
  body[1]: FunctionDeclaration[36,73]
    id: Identifier[45,46] name="g"
    body: BlockStatement[48,73]
      body[0]: IfStatement[49,65]
        test: BinaryExpression[52,57] operator="==="
          left: Identifier[52,53] name="a"
          right: Identifier[56,57] name="b"
        consequent: ReturnStatement[58,65]
      body[1]: ExpressionStatement[65,69]
        expression: CallExpression[65,68]
          callee: Identifier[65,66] name="c"
      body[2]: ExpressionStatement[69,72]
        expression: CallExpression[69,72]
          callee: Identifier[69,70] name="d"
  body[2]: FunctionDeclaration[73,108]
    id: Identifier[82,83] name="h"
    body: BlockStatement[85,108]
      body[0]: IfStatement[86,100]
        test: BinaryExpression[89,92] operator="<"
          left: Identifier[89,90] name="a"
          right: Identifier[91,92] name="b"
        consequent: ReturnStatement[93,100]
      body[1]: ExpressionStatement[100,104]
        expression: CallExpression[100,103]
          callee: Identifier[100,101] name="c"
      body[2]: ExpressionStatement[104,107]
        expression: CallExpression[104,107]
          callee: Identifier[104,105] name="d"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (a && b) return;
  c();
  d();
}
function g() {
  if (a === b) return;
  c();
  d();
}
function h() {
  if (a < b) return;
  c();
  d();
}
```

## prints {"mode":"minify"}: code

```
function f(){if(a&&b)return;c();d()}function g(){if(a===b)return;c();d()}function h(){if(a<b)return;c();d()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){if(a&&b)return;c(),d()}function g(){if(a!==b)c(),d()}function h(){if(!(a<b))c(),d()}
```

## prints {"mode":"copy"}: code

```
function f(){if(a&&b)return;c();d()}function g(){if(a===b)return;c();d()}function h(){if(a<b)return;c();d()}
```
