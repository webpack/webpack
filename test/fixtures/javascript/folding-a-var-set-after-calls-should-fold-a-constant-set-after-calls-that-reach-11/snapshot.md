## tokenizes: tokens

```
name[0,4] ([4,5] )[5,6] ;[6,7] var[7,10] name[11,12] =[12,13] num[13,14] ;[14,15] export[15,21] default[22,29] function[30,38] ([38,39] )[39,40] {[40,41] return[41,47] name[48,49] }[49,50] function[50,58] name[59,60] ([60,61] )[61,62] {[62,63] return[63,69] name[70,71] }[71,72] name[72,79] .[79,80] name[80,83] ([83,84] name[84,85] ([85,86] )[86,87] ,[87,88] name[88,89] ([89,90] )[90,91] )[91,92] end=92
```

## parses: tree

```
Program[0,92] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: CallExpression[0,6]
      callee: Identifier[0,4] name="init"
  body[1]: VariableDeclaration[7,15] kind="var"
    declarations: VariableDeclarator[11,14]
      id: Identifier[11,12] name="A"
      init: Literal[13,14] value=4 raw="4"
  body[2]: ExportDefaultDeclaration[15,50]
    declaration: FunctionDeclaration[30,50]
      body: BlockStatement[40,50]
        body: ReturnStatement[41,49]
          argument: Identifier[48,49] name="A"
  body[3]: FunctionDeclaration[50,72]
    id: Identifier[59,60] name="g"
    body: BlockStatement[62,72]
      body: ReturnStatement[63,71]
        argument: Identifier[70,71] name="A"
  body[4]: ExpressionStatement[72,92]
    expression: CallExpression[72,92]
      callee: MemberExpression[72,83]
        object: Identifier[72,79] name="console"
        property: Identifier[80,83] name="log"
      arguments[0]: CallExpression[84,87]
        callee: Identifier[84,85] name="g"
      arguments[1]: CallExpression[88,91]
        callee: Identifier[88,89] name="g"
```

## prints {"mode":"beautify"}: code

```
init();
var A = 4;
export default function () {
  return A;
}
function g() {
  return A;
}
console.log(g(), g());
```

## prints {"mode":"minify"}: code

```
init();var A=4;export default function(){return A}function g(){return A}console.log(g(),g());
```

## prints {"mode":"copy"}: code

```
init();var A=4;export default function(){return A}function g(){return A}console.log(g(),g())
```

## prints {"mode":"minify","compress":{},"mangle":false,"sourceType":"module"}: code

```
init();var A=4;export default function(){return A}function g(){return A}console.log(g(),g());
```
