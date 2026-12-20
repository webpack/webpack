## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[15,16] =[17,18] {[19,20] name[21,26] }[27,28] ;[28,29] name[30,35] ([36,37] )[37,38] =>[39,41] num[42,43] ;[43,44] }[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="script"
  body: FunctionDeclaration[0,46]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,46]
      body[0]: ExpressionStatement[15,29]
        expression: AssignmentExpression[15,28] operator="="
          left: Identifier[15,16] name="x"
          right: ObjectExpression[19,28]
            properties: Property[21,26] shorthand kind="init"
              key: Identifier[21,26] name="await"
              value: Identifier[21,26] name="await"
      body[1]: ExpressionStatement[30,44]
        expression: ArrowFunctionExpression[30,43] expression async
          body: Literal[42,43] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:21)
```
