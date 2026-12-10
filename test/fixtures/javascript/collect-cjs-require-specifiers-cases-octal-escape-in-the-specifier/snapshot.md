## tokenizes: tokens

```
name[0,7] ([7,8] string[8,15|9,14]="./a" )[15,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="script"
  body: ExpressionStatement[0,17]
    expression: CallExpression[0,16]
      callee: Identifier[0,7] name="require"
      arguments: Literal[8,15] value="./a" raw="\"\\56/a\""
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (1:9)
```
