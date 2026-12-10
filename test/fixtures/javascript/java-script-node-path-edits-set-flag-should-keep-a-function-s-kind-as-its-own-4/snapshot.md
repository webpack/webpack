## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,22] ;[22,23] ([23,24] ([24,25] )[25,26] =>[26,28] name[28,33] )[33,34] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="script"
  body: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,35]
      body[0]: VariableDeclaration[13,23] kind="var"
        declarations: VariableDeclarator[17,22]
          id: Identifier[17,22] name="await"
      body[1]: ExpressionStatement[23,34]
        expression: ArrowFunctionExpression[24,33] expression
          body: Identifier[28,33] name="await"
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:17)
```
