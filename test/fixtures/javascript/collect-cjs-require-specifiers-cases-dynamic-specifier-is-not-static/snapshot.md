## tokenizes: tokens

```
name[0,7] ([7,8] name[8,12] )[12,13] ;[13,14] name[15,22] ([22,23] string[23,28|24,27]="./a" )[28,29] ;[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: CallExpression[0,13]
      callee: Identifier[0,7] name="require"
      arguments: Identifier[8,12] name="name"
  body[1]: ExpressionStatement[15,30]
    expression: CallExpression[15,29]
      callee: Identifier[15,22] name="require"
      arguments: Literal[23,28] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
require(name);
require("./a");
```

## prints {"mode":"minify"}: code

```
require(name);require("./a");
```

## prints {"mode":"copy"}: code

```
require(name); require("./a");
```
