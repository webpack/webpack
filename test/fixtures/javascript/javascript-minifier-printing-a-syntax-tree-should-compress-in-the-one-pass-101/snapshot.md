## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] =[20,21] typeof[22,28] name[29,30] ;[30,31] name[32,35] name[36,37] =[38,39] num[40,41] ;[41,42] return[43,49] name[50,51] }[52,53] function[54,62] name[63,64] ([64,65] )[65,66] {[66,67] return[68,74] name[75,76] }[77,78] const[79,84] name[85,86] =[87,88] num[89,90] ;[90,91] name[92,93] ([93,94] name[94,95] ([95,96] )[96,97] )[97,98] end=98
```

## parses: tree

```
Program[0,98] sourceType="module"
  body[0]: FunctionDeclaration[0,53]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,53]
      body[0]: VariableDeclaration[14,31] kind="var"
        declarations: VariableDeclarator[18,30]
          id: Identifier[18,19] name="a"
          init: UnaryExpression[22,30] prefix operator="typeof"
            argument: Identifier[29,30] name="x"
      body[1]: VariableDeclaration[32,42] kind="let"
        declarations: VariableDeclarator[36,41]
          id: Identifier[36,37] name="x"
          init: Literal[40,41] value=1 raw="1"
      body[2]: ReturnStatement[43,51]
        argument: Identifier[50,51] name="a"
  body[1]: FunctionDeclaration[54,78]
    id: Identifier[63,64] name="g"
    body: BlockStatement[66,78]
      body: ReturnStatement[68,76]
        argument: Identifier[75,76] name="k"
  body[2]: VariableDeclaration[79,91] kind="const"
    declarations: VariableDeclarator[85,90]
      id: Identifier[85,86] name="k"
      init: Literal[89,90] value=2 raw="2"
  body[3]: ExpressionStatement[92,98]
    expression: CallExpression[92,98]
      callee: Identifier[92,93] name="h"
      arguments: CallExpression[94,97]
        callee: Identifier[94,95] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = typeof x;
  let x = 1;
  return a;
}
function g() {
  return k;
}
const k = 2;
h(g());
```

## prints {"mode":"minify"}: code

```
function f(){var a=typeof x;let x=1;return a}function g(){return k}const k=2;h(g());
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){var n=typeof t;let t=1;return n}function g(){return k}const k=2;h(g());
```

## prints {"mode":"copy"}: code

```
function f(){ var a = typeof x; let x = 1; return a } function g(){ return k } const k = 2; h(g())
```
