## tokenizes: tokens

```
delete[0,6] name[7,8] ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="script"
  body: ExpressionStatement[0,9]
    expression: UnaryExpression[0,8] prefix operator="delete"
      argument: Identifier[7,8] name="a"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (1:0)
```
