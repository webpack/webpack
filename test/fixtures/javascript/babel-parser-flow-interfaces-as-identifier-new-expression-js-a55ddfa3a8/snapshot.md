## tokenizes: tokens

```
new[0,3] name[4,13] ([13,14] )[14,15] ;[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="script"
  body: ExpressionStatement[0,16]
    expression: NewExpression[0,15]
      callee: Identifier[4,13] name="interface"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'interface' is reserved (1:4)
```
