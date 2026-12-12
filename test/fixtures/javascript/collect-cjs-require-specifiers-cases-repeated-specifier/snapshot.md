## tokenizes: tokens

```
name[0,7] ([7,8] string[8,13|9,12]="./a" )[13,14] ;[14,15] name[16,23] ([23,24] string[24,29|25,28]="./a" )[29,30] ;[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: CallExpression[0,14]
      callee: Identifier[0,7] name="require"
      arguments: Literal[8,13] value="./a" raw="\"./a\""
  body[1]: ExpressionStatement[16,31]
    expression: CallExpression[16,30]
      callee: Identifier[16,23] name="require"
      arguments: Literal[24,29] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
require("./a");
require("./a");
```

## prints {"mode":"minify"}: code

```
require("./a");require("./a");
```

## prints {"mode":"copy"}: code

```
require("./a"); require("./a");
```
