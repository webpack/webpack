## tokenizes: tokens

```
comment[0,23|2,21|0,2]/* name[24,31] ([31,32] string[32,37|33,36]="./a" )[37,38] ;[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[24,39]
    expression: CallExpression[24,38]
      callee: Identifier[24,31] name="require"
      arguments: Literal[32,37] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
require("./a");
```

## prints {"mode":"copy"}: code

```
/* require("./nope") */ require("./a");
```
