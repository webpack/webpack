## tokenizes: tokens

```
name[0,5] ([5,6] name[7,8] =[9,10] class[11,16] {[17,18] name[19,20] =[21,22] name[23,28] }[29,30] )[30,31] ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="script"
  body: ExpressionStatement[0,32]
    expression: CallExpression[0,31]
      callee: Identifier[0,5] name="async"
      arguments: AssignmentExpression[7,30] operator="="
        left: Identifier[7,8] name="x"
        right: ClassExpression[11,30]
          body: ClassBody[17,30]
            body: PropertyDefinition[19,28]
              key: Identifier[19,20] name="x"
              value: Identifier[23,28] name="await"
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:23)
```
