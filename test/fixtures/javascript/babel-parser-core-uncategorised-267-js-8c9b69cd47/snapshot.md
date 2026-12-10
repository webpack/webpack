## tokenizes: tokens

```
with[0,4] ([5,6] name[6,7] )[7,8] {[9,10] name[11,14] =[15,16] name[17,20] }[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="script"
  body: WithStatement[0,22]
    object: Identifier[6,7] name="x"
    body: BlockStatement[9,22]
      body: ExpressionStatement[11,20]
        expression: AssignmentExpression[11,20] operator="="
          left: Identifier[11,14] name="foo"
          right: Identifier[17,20] name="bar"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```
