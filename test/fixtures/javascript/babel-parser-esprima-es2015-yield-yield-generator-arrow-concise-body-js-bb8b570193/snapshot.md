## tokenizes: tokens

```
function[0,8] *[9,10] name[10,11] ([11,12] )[12,13] {[14,15] ([16,17] name[17,18] )[18,19] =>[20,22] name[23,24] *[25,26] name[27,32] ;[32,33] }[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="script"
  body: FunctionDeclaration[0,35] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,35]
      body: ExpressionStatement[16,33]
        expression: ArrowFunctionExpression[16,32] expression
          params: Identifier[17,18] name="x"
          body: BinaryExpression[23,32] operator="*"
            left: Identifier[23,24] name="x"
            right: Identifier[27,32] name="yield"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:27)
```
