## tokenizes: tokens

```
name[0,10] ([10,11] string[11,19|12,18]="./nope" )[19,20] ;[20,21] name[22,29] ([29,30] string[30,35|31,34]="./a" )[35,36] ;[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body[0]: ExpressionStatement[0,21]
    expression: CallExpression[0,20]
      callee: Identifier[0,10] name="preRequire"
      arguments: Literal[11,19] value="./nope" raw="\"./nope\""
  body[1]: ExpressionStatement[22,37]
    expression: CallExpression[22,36]
      callee: Identifier[22,29] name="require"
      arguments: Literal[30,35] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
preRequire("./nope");
require("./a");
```

## prints {"mode":"minify"}: code

```
preRequire("./nope");require("./a");
```

## prints {"mode":"copy"}: code

```
preRequire("./nope"); require("./a");
```
