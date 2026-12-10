## tokenizes: tokens

```
name[0,5] =[6,7] name[8,11] ([11,12] )[12,13] ;[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="script"
  body: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: Identifier[0,5] name="await"
      right: CallExpression[8,13]
        callee: Identifier[8,11] name="foo"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:6)
```
