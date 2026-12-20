## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] function[23,31] name[32,33] ([33,34] name[34,35] =[36,37] name[38,43] ([43,44] name[44,49] )[49,50] )[50,51] {[52,53] }[53,54] }[55,56] end=57
```

## parses: tree

```
Program[0,57] sourceType="script"
  body: FunctionDeclaration[0,56] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,56]
      body: FunctionDeclaration[23,54]
        id: Identifier[32,33] name="g"
        params: AssignmentPattern[34,50]
          left: Identifier[34,35] name="x"
          right: CallExpression[38,50]
            callee: Identifier[38,43] name="async"
            arguments: Identifier[44,49] name="await"
        body: BlockStatement[52,54]
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (2:23)
```
