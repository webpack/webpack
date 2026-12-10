## tokenizes: tokens

```
name[0,5] ([6,7] name[7,8] =[9,10] function[11,19] name[20,25] ([25,26] )[26,27] {[28,29] }[29,30] )[30,31] =>[32,34] {[35,36] }[36,37] ;[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="script"
  body: ExpressionStatement[0,38]
    expression: ArrowFunctionExpression[0,37] async
      params: AssignmentPattern[7,30]
        left: Identifier[7,8] name="x"
        right: FunctionExpression[11,30]
          id: Identifier[20,25] name="await"
          body: BlockStatement[28,30]
      body: BlockStatement[35,37]
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:20)
```
