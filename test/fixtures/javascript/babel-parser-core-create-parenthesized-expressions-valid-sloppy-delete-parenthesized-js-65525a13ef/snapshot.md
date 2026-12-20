## tokenizes: tokens

```
delete[0,6] ([7,8] name[8,9] )[9,10] ;[10,11] delete[12,18] ([19,20] ([20,21] name[21,22] )[22,23] )[23,24] ;[24,25] delete[26,32] ([33,34] name[34,35] .[35,36] name[36,37] )[37,38] ;[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="script"
  body[0]: ExpressionStatement[0,11]
    expression: UnaryExpression[0,10] prefix operator="delete"
      argument: Identifier[8,9] name="a"
  body[1]: ExpressionStatement[12,25]
    expression: UnaryExpression[12,24] prefix operator="delete"
      argument: Identifier[21,22] name="a"
  body[2]: ExpressionStatement[26,39]
    expression: UnaryExpression[26,38] prefix operator="delete"
      argument: MemberExpression[34,37]
        object: Identifier[34,35] name="a"
        property: Identifier[36,37] name="b"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (1:0)
```
