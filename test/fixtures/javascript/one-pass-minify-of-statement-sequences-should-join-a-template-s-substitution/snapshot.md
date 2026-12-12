## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] `[6,7] template[7,8] ${[8,10] name[10,19] }[19,20] template[20,20] `[20,21] ;[21,22] function[22,30] name[31,32] ([32,33] name[33,42] )[42,43] {[43,44] return[44,50] `[50,51] template[51,52] ${[52,54] name[54,63] }[63,64] template[64,64] `[64,65] }[65,66] name[66,73] .[73,74] name[74,77] ([77,78] name[78,79] ,[79,80] name[80,81] ([81,82] num[82,83] )[83,84] )[84,85] ;[85,86] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="var"
    declarations: VariableDeclarator[4,21]
      id: Identifier[4,5] name="a"
      init: TemplateLiteral[6,21]
        quasis[0]: TemplateElement[7,8] value={"raw":"1","cooked":"1"}
        quasis[1]: TemplateElement[20,20] value={"raw":"","cooked":""} tail
        expressions: Identifier[10,19] name="undefined"
  body[1]: FunctionDeclaration[22,66]
    id: Identifier[31,32] name="f"
    params: Identifier[33,42] name="undefined"
    body: BlockStatement[43,66]
      body: ReturnStatement[44,65]
        argument: TemplateLiteral[50,65]
          quasis[0]: TemplateElement[51,52] value={"raw":"2","cooked":"2"}
          quasis[1]: TemplateElement[64,64] value={"raw":"","cooked":""} tail
          expressions: Identifier[54,63] name="undefined"
  body[2]: ExpressionStatement[66,86]
    expression: CallExpression[66,85]
      callee: MemberExpression[66,77]
        object: Identifier[66,73] name="console"
        property: Identifier[74,77] name="log"
      arguments[0]: Identifier[78,79] name="a"
      arguments[1]: CallExpression[80,84]
        callee: Identifier[80,81] name="f"
        arguments: Literal[82,83] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var a = `1${undefined}`;
function f(undefined) {
  return `2${undefined}`;
}
console.log(a, f(1));
```

## prints {"mode":"minify"}: code

```
var a=`1${undefined}`;function f(undefined){return`2${undefined}`}console.log(a,f(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a="1undefined";function f(undefined){return`2${undefined}`}console.log(a,f(1));
```

## prints {"mode":"copy"}: code

```
var a=`1${undefined}`;function f(undefined){return`2${undefined}`}console.log(a,f(1));
```
