## tokenizes: tokens

```
with[0,4] ([5,6] name[6,9] )[9,10] name[11,12] ([12,13] )[13,14] ;[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="script"
  body: WithStatement[0,15]
    object: Identifier[6,9] name="obj"
    body: ExpressionStatement[11,15]
      expression: CallExpression[11,14]
        callee: Identifier[11,12] name="x"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```
