## tokenizes: tokens

```
with[0,4] ([5,6] name[6,7] )[7,8] name[9,12] =[13,14] name[15,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="script"
  body: WithStatement[0,19]
    object: Identifier[6,7] name="x"
    body: ExpressionStatement[9,19]
      expression: AssignmentExpression[9,18] operator="="
        left: Identifier[9,12] name="foo"
        right: Identifier[15,18] name="bar"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```
