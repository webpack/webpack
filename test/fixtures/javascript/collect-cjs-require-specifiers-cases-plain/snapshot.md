## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,17] ([17,18] string[18,23|19,22]="./a" )[23,24] ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: VariableDeclaration[0,25] kind="const"
    declarations: VariableDeclarator[6,24]
      id: Identifier[6,7] name="a"
      init: CallExpression[10,24]
        callee: Identifier[10,17] name="require"
        arguments: Literal[18,23] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const a = require("./a");
```

## prints {"mode":"minify"}: code

```
const a=require("./a");
```
