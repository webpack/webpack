## tokenizes: tokens

```
name[0,8] ([8,9] string[9,17|10,16]="./nope" )[17,18] ;[18,19] name[20,27] ([27,28] string[28,33|29,32]="./a" )[33,34] ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: ExpressionStatement[0,19]
    expression: CallExpression[0,18]
      callee: Identifier[0,8] name="$require"
      arguments: Literal[9,17] value="./nope" raw="\"./nope\""
  body[1]: ExpressionStatement[20,35]
    expression: CallExpression[20,34]
      callee: Identifier[20,27] name="require"
      arguments: Literal[28,33] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
$require("./nope");
require("./a");
```

## prints {"mode":"minify"}: code

```
$require("./nope");require("./a");
```

## prints {"mode":"copy"}: code

```
$require("./nope"); require("./a");
```
