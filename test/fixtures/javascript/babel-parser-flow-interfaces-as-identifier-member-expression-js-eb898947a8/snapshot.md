## tokenizes: tokens

```
name[0,3] .[3,4] name[4,13] ;[13,14] name[15,24] .[24,25] name[25,28] ;[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="script"
  body[0]: ExpressionStatement[0,14]
    expression: MemberExpression[0,13]
      object: Identifier[0,3] name="foo"
      property: Identifier[4,13] name="interface"
  body[1]: ExpressionStatement[15,29]
    expression: MemberExpression[15,28]
      object: Identifier[15,24] name="interface"
      property: Identifier[25,28] name="foo"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'interface' is reserved (2:0)
```
