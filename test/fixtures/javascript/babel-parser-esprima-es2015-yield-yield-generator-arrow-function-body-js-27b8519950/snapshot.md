## tokenizes: tokens

```
function[0,8] *[9,10] name[10,11] ([11,12] )[12,13] {[14,15] ([16,17] name[17,18] )[18,19] =>[20,22] {[23,24] name[25,30] +/-[31,32] name[33,34] }[35,36] ;[36,37] }[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="script"
  body: FunctionDeclaration[0,39] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,39]
      body: ExpressionStatement[16,37]
        expression: ArrowFunctionExpression[16,36]
          params: Identifier[17,18] name="z"
          body: BlockStatement[23,36]
            body: ExpressionStatement[25,34]
              expression: BinaryExpression[25,34] operator="+"
                left: Identifier[25,30] name="yield"
                right: Identifier[33,34] name="z"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:25)
```
