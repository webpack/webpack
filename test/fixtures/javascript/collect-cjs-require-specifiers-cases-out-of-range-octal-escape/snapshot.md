## tokenizes: tokens

```
name[0,7] ([7,8] string[8,16|9,15]="?7/a" )[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="script"
  body: ExpressionStatement[0,18]
    expression: CallExpression[0,17]
      callee: Identifier[0,7] name="require"
      arguments: Literal[8,16] value="?7/a" raw="\"\\777/a\""
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (1:9)
```
