## tokenizes: tokens

```
name[0,4] ([4,5] )[5,6] ;[6,7] var[7,10] name[11,12] =[12,13] num[13,14] ;[14,15] function[15,23] name[24,25] ([25,26] )[26,27] {[27,28] return[28,34] name[35,36] }[36,37] export[37,43] {[43,44] name[44,45] }[45,46] ;[46,47] name[47,54] .[54,55] name[55,58] ([58,59] name[59,60] ([60,61] )[61,62] ,[62,63] name[63,64] ([64,65] )[65,66] )[66,67] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: CallExpression[0,6]
      callee: Identifier[0,4] name="init"
  body[1]: VariableDeclaration[7,15] kind="var"
    declarations: VariableDeclarator[11,14]
      id: Identifier[11,12] name="A"
      init: Literal[13,14] value=4 raw="4"
  body[2]: FunctionDeclaration[15,37]
    id: Identifier[24,25] name="f"
    body: BlockStatement[27,37]
      body: ReturnStatement[28,36]
        argument: Identifier[35,36] name="A"
  body[3]: ExportNamedDeclaration[37,47]
    specifiers: ExportSpecifier[44,45]
      local: Identifier[44,45] name="f"
      exported: Identifier[44,45] name="f"
  body[4]: ExpressionStatement[47,67]
    expression: CallExpression[47,67]
      callee: MemberExpression[47,58]
        object: Identifier[47,54] name="console"
        property: Identifier[55,58] name="log"
      arguments[0]: CallExpression[59,62]
        callee: Identifier[59,60] name="f"
      arguments[1]: CallExpression[63,66]
        callee: Identifier[63,64] name="f"
```

## prints {"mode":"beautify"}: code

```
init();
var A = 4;
function f() {
  return A;
}
export { f };
console.log(f(), f());
```

## prints {"mode":"minify"}: code

```
init();var A=4;function f(){return A}export{f};console.log(f(),f());
```

## prints {"mode":"copy"}: code

```
init();var A=4;function f(){return A}export{f};console.log(f(),f())
```

## prints {"mode":"minify","compress":{},"mangle":false,"sourceType":"module"}: code

```
init();var A=4;export function f(){return A}console.log(f(),f());
```
