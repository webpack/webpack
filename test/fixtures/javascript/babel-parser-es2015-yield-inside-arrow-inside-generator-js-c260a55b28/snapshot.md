## tokenizes: tokens

```
function[0,8] *[8,9] name[10,12] ([12,13] )[13,14] {[15,16] ([19,20] )[20,21] =>[22,24] name[25,30] ;[30,31] ([34,35] )[35,36] =>[37,39] {[40,41] name[42,47] }[48,49] ;[49,50] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="script"
  body: FunctionDeclaration[0,52] generator
    id: Identifier[10,12] name="fn"
    body: BlockStatement[15,52]
      body[0]: ExpressionStatement[19,31]
        expression: ArrowFunctionExpression[19,30] expression
          body: Identifier[25,30] name="yield"
      body[1]: ExpressionStatement[34,50]
        expression: ArrowFunctionExpression[34,49]
          body: BlockStatement[40,49]
            body: ExpressionStatement[42,47]
              expression: Identifier[42,47] name="yield"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (2:8)
```
