## tokenizes: tokens

```
name[0,5] ([5,6] name[7,8] =[9,10] class[11,16] {[17,18] privateId[19,21|20,21]="x" =[22,23] name[24,29] }[30,31] )[31,32] ;[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="script"
  body: ExpressionStatement[0,33]
    expression: CallExpression[0,32]
      callee: Identifier[0,5] name="async"
      arguments: AssignmentExpression[7,31] operator="="
        left: Identifier[7,8] name="x"
        right: ClassExpression[11,31]
          body: ClassBody[17,31]
            body: PropertyDefinition[19,29]
              key: PrivateIdentifier[19,21] name="x"
              value: Identifier[24,29] name="await"
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:24)
```
