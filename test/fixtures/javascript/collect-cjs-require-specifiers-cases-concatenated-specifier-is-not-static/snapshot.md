## tokenizes: tokens

```
name[0,7] ([7,8] string[8,13|9,12]="./a" +/-[14,15] name[16,17] )[17,18] ;[18,19] name[20,27] ([27,28] string[28,33|29,32]="./b" )[33,34] ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: ExpressionStatement[0,19]
    expression: CallExpression[0,18]
      callee: Identifier[0,7] name="require"
      arguments: BinaryExpression[8,17] operator="+"
        left: Literal[8,13] value="./a" raw="\"./a\""
        right: Identifier[16,17] name="x"
  body[1]: ExpressionStatement[20,35]
    expression: CallExpression[20,34]
      callee: Identifier[20,27] name="require"
      arguments: Literal[28,33] value="./b" raw="\"./b\""
```

## prints {"mode":"beautify"}: code

```
require("./a" + x);
require("./b");
```

## prints {"mode":"minify"}: code

```
require("./a"+x);require("./b");
```

## prints {"mode":"copy"}: code

```
require("./a" + x); require("./b");
```
