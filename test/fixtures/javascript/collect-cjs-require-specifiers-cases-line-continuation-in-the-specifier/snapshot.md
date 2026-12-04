## tokenizes: tokens

```
name[0,7] ([7,8] string[8,16|9,15]="./ab" )[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: CallExpression[0,17]
      callee: Identifier[0,7] name="require"
      arguments: Literal[8,16] value="./ab" raw="\"./a\\\nb\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
require("./ab");
```
