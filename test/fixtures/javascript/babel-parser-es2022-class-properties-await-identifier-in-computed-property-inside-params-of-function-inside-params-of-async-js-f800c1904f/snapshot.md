## tokenizes: tokens

```
name[0,5] ([6,7] name[7,8] =[9,10] function[11,19] name[20,21] ([21,22] name[22,23] =[24,25] class[26,31] {[32,33] [[34,35] name[35,40] ][40,41] }[42,43] )[43,44] {[44,45] }[45,46] )[46,47] =>[48,50] {[51,52] }[52,53] end=54
```

## parses: tree

```
Program[0,54] sourceType="script"
  body: ExpressionStatement[0,53]
    expression: ArrowFunctionExpression[0,53] async
      params: AssignmentPattern[7,46]
        left: Identifier[7,8] name="x"
        right: FunctionExpression[11,46]
          id: Identifier[20,21] name="f"
          params: AssignmentPattern[22,43]
            left: Identifier[22,23] name="x"
            right: ClassExpression[26,43]
              body: ClassBody[32,43]
                body: PropertyDefinition[34,41] computed
                  key: Identifier[35,40] name="await"
          body: BlockStatement[44,46]
      body: BlockStatement[51,53]
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:35)
```
