## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[18,19] name[20,25] name[26,31] name[32,33] =[34,35] name[36,37] ([37,38] )[38,39] ;[39,40] name[41,42] ([42,43] name[43,44] )[44,45] }[46,47] name[48,53] function[54,62] name[63,64] ([64,65] )[65,66] {[66,67] name[68,73] name[74,79] name[80,81] =[82,83] name[84,85] ([85,86] )[86,87] ,[87,88] name[89,90] =[91,92] name[93,94] ([94,95] name[95,96] )[96,97] ;[97,98] name[99,100] ([100,101] name[101,102] )[102,103] }[104,105] function[106,114] name[115,116] ([116,117] )[117,118] {[118,119] name[120,125] name[126,127] =[128,129] name[130,131] ([131,132] )[132,133] ;[133,134] name[135,136] ([136,137] name[137,138] )[138,139] }[140,141] end=141
```

## parses: tree

```
Program[0,141] sourceType="module"
  body[0]: FunctionDeclaration[0,47] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[18,47]
      body[0]: VariableDeclaration[20,40] kind="await using"
        declarations: VariableDeclarator[32,39]
          id: Identifier[32,33] name="x"
          init: CallExpression[36,39]
            callee: Identifier[36,37] name="g"
      body[1]: ExpressionStatement[41,45]
        expression: CallExpression[41,45]
          callee: Identifier[41,42] name="h"
          arguments: Identifier[43,44] name="x"
  body[1]: FunctionDeclaration[48,105] async
    id: Identifier[63,64] name="k"
    body: BlockStatement[66,105]
      body[0]: VariableDeclaration[68,98] kind="await using"
        declarations[0]: VariableDeclarator[80,87]
          id: Identifier[80,81] name="y"
          init: CallExpression[84,87]
            callee: Identifier[84,85] name="g"
        declarations[1]: VariableDeclarator[89,97]
          id: Identifier[89,90] name="z"
          init: CallExpression[93,97]
            callee: Identifier[93,94] name="q"
            arguments: Identifier[95,96] name="y"
      body[1]: ExpressionStatement[99,103]
        expression: CallExpression[99,103]
          callee: Identifier[99,100] name="h"
          arguments: Identifier[101,102] name="z"
  body[2]: FunctionDeclaration[106,141]
    id: Identifier[115,116] name="m"
    body: BlockStatement[118,141]
      body[0]: VariableDeclaration[120,134] kind="using"
        declarations: VariableDeclarator[126,133]
          id: Identifier[126,127] name="w"
          init: CallExpression[130,133]
            callee: Identifier[130,131] name="g"
      body[1]: ExpressionStatement[135,139]
        expression: CallExpression[135,139]
          callee: Identifier[135,136] name="h"
          arguments: Identifier[137,138] name="w"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await using x = g();
  h(x);
}
async function k() {
  await using y = g(), z = q(y);
  h(z);
}
function m() {
  using w = g();
  h(w);
}
```

## prints {"mode":"minify"}: code

```
async function f(){await using x=g();h(x)}async function k(){await using y=g(),z=q(y);h(z)}function m(){using w=g();h(w)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
async function f(){await using n=g();h(n)}async function k(){await using n=g(),i=q(n);h(i)}function m(){using n=g();h(n)}
```

## prints {"mode":"copy"}: code

```
async function f(){ await using x = g(); h(x) } async function k(){ await using y = g(), z = q(y); h(z) } function m(){ using w = g(); h(w) }
```
