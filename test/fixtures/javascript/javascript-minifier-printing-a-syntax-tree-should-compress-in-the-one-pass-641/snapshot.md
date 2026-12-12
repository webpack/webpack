## tokenizes: tokens

```
name[0,5] function[6,14] *[14,15] name[15,16] ([16,17] )[17,18] {[18,19] return[19,25] void[26,30] num[31,32] }[32,33] name[33,38] function[39,47] *[47,48] name[48,49] ([49,50] )[50,51] {[51,52] name[52,53] ([53,54] )[54,55] ;[55,56] return[56,62] void[63,67] num[68,69] }[69,70] function[70,78] name[79,80] ([80,81] )[81,82] {[82,83] name[83,84] ([84,85] )[85,86] ;[86,87] return[87,93] void[94,98] num[99,100] }[100,101] end=101
```

## parses: tree

```
Program[0,101] sourceType="module"
  body[0]: FunctionDeclaration[0,33] generator async
    id: Identifier[15,16] name="g"
    body: BlockStatement[18,33]
      body: ReturnStatement[19,32]
        argument: UnaryExpression[26,32] prefix operator="void"
          argument: Literal[31,32] value=0 raw="0"
  body[1]: FunctionDeclaration[33,70] generator async
    id: Identifier[48,49] name="h"
    body: BlockStatement[51,70]
      body[0]: ExpressionStatement[52,56]
        expression: CallExpression[52,55]
          callee: Identifier[52,53] name="x"
      body[1]: ReturnStatement[56,69]
        argument: UnaryExpression[63,69] prefix operator="void"
          argument: Literal[68,69] value=0 raw="0"
  body[2]: FunctionDeclaration[70,101]
    id: Identifier[79,80] name="k"
    body: BlockStatement[82,101]
      body[0]: ExpressionStatement[83,87]
        expression: CallExpression[83,86]
          callee: Identifier[83,84] name="x"
      body[1]: ReturnStatement[87,100]
        argument: UnaryExpression[94,100] prefix operator="void"
          argument: Literal[99,100] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
async function* g() {
  return void 0;
}
async function* h() {
  x();
  return void 0;
}
function k() {
  x();
  return void 0;
}
```

## prints {"mode":"minify"}: code

```
async function*g(){return void 0}async function*h(){x();return void 0}function k(){x();return void 0}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
async function*g(){return void 0}async function*h(){return x(),void 0}function k(){x()}
```

## prints {"mode":"copy"}: code

```
async function*g(){return void 0}async function*h(){x();return void 0}function k(){x();return void 0}
```
