## tokenizes: tokens

```
name[0,4] ([4,5] )[5,6] ;[6,7] var[7,10] name[11,12] =[12,13] num[13,14] ;[14,15] export[15,21] function[22,30] name[31,32] ([32,33] )[33,34] {[34,35] return[35,41] name[42,43] }[43,44] function[44,52] name[53,54] ([54,55] )[55,56] {[56,57] return[57,63] name[64,65] }[65,66] name[66,73] .[73,74] name[74,77] ([77,78] name[78,79] ([79,80] )[80,81] ,[81,82] name[82,83] ([83,84] )[84,85] )[85,86] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: CallExpression[0,6]
      callee: Identifier[0,4] name="init"
  body[1]: VariableDeclaration[7,15] kind="var"
    declarations: VariableDeclarator[11,14]
      id: Identifier[11,12] name="A"
      init: Literal[13,14] value=4 raw="4"
  body[2]: ExportNamedDeclaration[15,44]
    declaration: FunctionDeclaration[22,44]
      id: Identifier[31,32] name="f"
      body: BlockStatement[34,44]
        body: ReturnStatement[35,43]
          argument: Identifier[42,43] name="A"
  body[3]: FunctionDeclaration[44,66]
    id: Identifier[53,54] name="g"
    body: BlockStatement[56,66]
      body: ReturnStatement[57,65]
        argument: Identifier[64,65] name="A"
  body[4]: ExpressionStatement[66,86]
    expression: CallExpression[66,86]
      callee: MemberExpression[66,77]
        object: Identifier[66,73] name="console"
        property: Identifier[74,77] name="log"
      arguments[0]: CallExpression[78,81]
        callee: Identifier[78,79] name="g"
      arguments[1]: CallExpression[82,85]
        callee: Identifier[82,83] name="g"
```

## prints {"mode":"beautify"}: code

```
init();
var A = 4;
export function f() {
  return A;
}
function g() {
  return A;
}
console.log(g(), g());
```

## prints {"mode":"minify"}: code

```
init();var A=4;export function f(){return A}function g(){return A}console.log(g(),g());
```

## prints {"mode":"copy"}: code

```
init();var A=4;export function f(){return A}function g(){return A}console.log(g(),g())
```

## prints {"mode":"minify","compress":{},"mangle":false,"sourceType":"module"}: code

```
init();var A=4;export function f(){return A}function g(){return A}console.log(g(),g());
```
