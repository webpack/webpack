## tokenizes: tokens

```
name[0,5] ([6,7] name[7,8] =[9,10] function[11,19] *[19,20] name[21,26] ([26,27] )[27,28] {[29,30] }[30,31] )[31,32] =>[33,35] {[36,37] }[37,38] ;[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="script"
  body: ExpressionStatement[0,39]
    expression: ArrowFunctionExpression[0,38] async
      params: AssignmentPattern[7,31]
        left: Identifier[7,8] name="x"
        right: FunctionExpression[11,31] generator
          id: Identifier[21,26] name="await"
          body: BlockStatement[29,31]
      body: BlockStatement[36,38]
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:21)
```
