## tokenizes: tokens

```
name[0,5] ([6,7] name[8,9] =[10,11] ([12,13] name[13,18] )[18,19] =>[20,22] name[23,28] ([29,30] name[30,31] )[31,32] =>[33,35] {[36,37] }[37,38] )[39,40] ;[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="script"
  body: ExpressionStatement[0,41]
    expression: CallExpression[0,40]
      callee: Identifier[0,5] name="async"
      arguments: AssignmentExpression[8,38] operator="="
        left: Identifier[8,9] name="x"
        right: ArrowFunctionExpression[12,38] expression
          params: Identifier[13,18] name="await"
          body: ArrowFunctionExpression[23,38] async
            params: Identifier[30,31] name="y"
            body: BlockStatement[36,38]
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:18)
```
