## tokenizes: tokens

```
name[0,7] ([7,8] string[8,20|9,19]="..\\lib\\a" )[20,21] ;[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: CallExpression[0,21]
      callee: Identifier[0,7] name="require"
      arguments: Literal[8,20] value="..\\lib\\a" raw="\"..\\\\lib\\\\a\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
require("..\\lib\\a");
```
