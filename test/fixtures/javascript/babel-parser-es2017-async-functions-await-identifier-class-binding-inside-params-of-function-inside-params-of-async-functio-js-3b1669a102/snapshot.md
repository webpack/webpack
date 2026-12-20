## tokenizes: tokens

```
name[0,5] ([6,7] name[7,8] =[9,10] function[11,19] name[20,21] ([21,22] name[22,23] =[24,25] class[26,31] name[32,37] {[38,39] }[39,40] )[40,41] {[41,42] }[42,43] )[43,44] =>[45,47] {[48,49] }[49,50] end=51
```

## parses: tree

```
Program[0,51] sourceType="script"
  body: ExpressionStatement[0,50]
    expression: ArrowFunctionExpression[0,50] async
      params: AssignmentPattern[7,43]
        left: Identifier[7,8] name="x"
        right: FunctionExpression[11,43]
          id: Identifier[20,21] name="f"
          params: AssignmentPattern[22,40]
            left: Identifier[22,23] name="x"
            right: ClassExpression[26,40]
              id: Identifier[32,37] name="await"
              body: ClassBody[38,40]
          body: BlockStatement[41,43]
      body: BlockStatement[48,50]
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:32)
```
