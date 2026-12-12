## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] regexp[10,33|11,32]=/require\("\.\/nope"\)/ ;[33,34] name[35,42] ([42,43] string[43,48|44,47]="./a" )[48,49] ;[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body[0]: VariableDeclaration[0,34] kind="const"
    declarations: VariableDeclarator[6,33]
      id: Identifier[6,7] name="r"
      init: Literal[10,33] raw="/require\\(\"\\.\\/nope\"\\)/"
  body[1]: ExpressionStatement[35,50]
    expression: CallExpression[35,49]
      callee: Identifier[35,42] name="require"
      arguments: Literal[43,48] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const r = /require\("\.\/nope"\)/;
require("./a");
```

## prints {"mode":"minify"}: code

```
const r=/require\("\.\/nope"\)/;require("./a");
```

## prints {"mode":"copy"}: code

```
const r = /require\("\.\/nope"\)/; require("./a");
```
