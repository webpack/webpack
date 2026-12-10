## tokenizes: tokens

```
function[0,8] *[8,9] name[10,12] ([12,13] )[13,14] {[15,16] ([19,20] )[20,21] =>[22,24] ([25,26] name[26,31] )[31,32] =>[33,35] {[36,37] }[37,38] ;[38,39] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="script"
  body: FunctionDeclaration[0,41] generator
    id: Identifier[10,12] name="fn"
    body: BlockStatement[15,41]
      body: ExpressionStatement[19,39]
        expression: ArrowFunctionExpression[19,38] expression
          body: ArrowFunctionExpression[25,38]
            params: Identifier[26,31] name="yield"
            body: BlockStatement[36,38]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (2:9)
```
