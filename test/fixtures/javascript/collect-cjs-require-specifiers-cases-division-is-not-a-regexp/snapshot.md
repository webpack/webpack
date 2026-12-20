## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,11] /[12,13] name[14,15] ;[15,16] name[17,24] ([24,25] string[25,30|26,29]="./a" )[30,31] ;[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="const"
    declarations: VariableDeclarator[6,15]
      id: Identifier[6,7] name="x"
      init: BinaryExpression[10,15] operator="/"
        left: Identifier[10,11] name="a"
        right: Identifier[14,15] name="b"
  body[1]: ExpressionStatement[17,32]
    expression: CallExpression[17,31]
      callee: Identifier[17,24] name="require"
      arguments: Literal[25,30] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const x = a / b;
require("./a");
```

## prints {"mode":"minify"}: code

```
const x=a/b;require("./a");
```

## prints {"mode":"copy"}: code

```
const x = a / b; require("./a");
```
