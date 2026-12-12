## tokenizes: tokens

```
name[0,7] ([7,8] string[8,16|9,15]="./a\tb" )[16,17] ;[17,18] name[19,26] ([26,27] string[27,32|28,31]="./c" )[32,33] ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: ExpressionStatement[0,18]
    expression: CallExpression[0,17]
      callee: Identifier[0,7] name="require"
      arguments: Literal[8,16] value="./a\tb" raw="\"./a\\tb\""
  body[1]: ExpressionStatement[19,34]
    expression: CallExpression[19,33]
      callee: Identifier[19,26] name="require"
      arguments: Literal[27,32] value="./c" raw="\"./c\""
```

## prints {"mode":"beautify"}: code

```
require("./a\tb");
require("./c");
```

## prints {"mode":"minify"}: code

```
require("./a\tb");require("./c");
```

## prints {"mode":"copy"}: code

```
require("./a\tb"); require("./c");
```
