## tokenizes: tokens

```
name[0,7] ([7,8] string[8,16|9,15]="./a" )[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: CallExpression[0,17]
      callee: Identifier[0,7] name="require"
      arguments: Literal[8,16] value="./a" raw="\"\\x2e/a\""
```

## prints {"mode":"beautify"}: code

```
require("./a");
```

## prints {"mode":"copy"}: code

```
require("\x2e/a");
```
