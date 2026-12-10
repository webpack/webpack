## tokenizes: tokens

```
name[0,5] ([5,6] name[7,8] =[9,10] class[11,16] {[17,18] [[19,20] name[20,25] ][25,26] =[27,28] name[29,30] }[31,32] )[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="script"
  body: ExpressionStatement[0,33]
    expression: CallExpression[0,33]
      callee: Identifier[0,5] name="async"
      arguments: AssignmentExpression[7,32] operator="="
        left: Identifier[7,8] name="x"
        right: ClassExpression[11,32]
          body: ClassBody[17,32]
            body: PropertyDefinition[19,30] computed
              key: Identifier[20,25] name="await"
              value: Identifier[29,30] name="x"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:25)
```
