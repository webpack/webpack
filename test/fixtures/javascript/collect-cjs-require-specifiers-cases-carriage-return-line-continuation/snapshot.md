## tokenizes: tokens

```
name[0,7] ([7,8] string[8,17|9,16]="./ab" )[17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: CallExpression[0,18]
      callee: Identifier[0,7] name="require"
      arguments: Literal[8,17] value="./ab" raw="\"./a\\\r\nb\""
```

## prints {"mode":"beautify"}: code

```
require("./ab");
```

## prints {"mode":"copy"}: code

```
"require(\"./a\\\r\nb\");"
```
