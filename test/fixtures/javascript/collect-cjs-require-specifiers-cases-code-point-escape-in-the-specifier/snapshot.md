## tokenizes: tokens

```
name[0,7] ([7,8] string[8,18|9,17]="./a" )[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: CallExpression[0,19]
      callee: Identifier[0,7] name="require"
      arguments: Literal[8,18] value="./a" raw="\"\\u{2e}/a\""
```

## prints {"mode":"beautify"}: code

```
require("./a");
```

## prints {"mode":"copy"}: code

```
require("\u{2e}/a");
```
