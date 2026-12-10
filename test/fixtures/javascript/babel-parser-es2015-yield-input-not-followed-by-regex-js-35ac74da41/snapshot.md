## tokenizes: tokens

```
function[0,8] *[9,10] name[10,12] ([12,13] )[13,14] {[15,16] ([17,18] )[18,19] =>[20,22] name[23,28] error[30,34]:unterminated-reg-exp end=30
```

## parses: tree

```
Program[0,35] sourceType="script"
  body: FunctionDeclaration[0,34] generator
    id: Identifier[10,12] name="f2"
    body: BlockStatement[15,34]
      body: ExpressionStatement[17,32]
        expression: ArrowFunctionExpression[17,32] expression
          body: BinaryExpression[23,32] operator="/"
            left: Identifier[23,28] name="yield"
            right: Literal[31,32] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:23)
```
