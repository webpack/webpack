## tokenizes: tokens

```
name[0,9] ([9,10] )[10,11] ;[11,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="script"
  body: ExpressionStatement[0,12]
    expression: CallExpression[0,11]
      callee: Identifier[0,9] name="interface"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
