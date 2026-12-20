## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] regexp[10,15|11,14]=/[/]/ ;[15,16] name[17,24] ([24,25] string[25,30|26,29]="./a" )[30,31] ;[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="const"
    declarations: VariableDeclarator[6,15]
      id: Identifier[6,7] name="r"
      init: Literal[10,15] raw="/[/]/"
  body[1]: ExpressionStatement[17,32]
    expression: CallExpression[17,31]
      callee: Identifier[17,24] name="require"
      arguments: Literal[25,30] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const r = /[/]/;
require("./a");
```

## prints {"mode":"minify"}: code

```
const r=/[/]/;require("./a");
```

## prints {"mode":"copy"}: code

```
const r = /[/]/; require("./a");
```
