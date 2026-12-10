## tokenizes: tokens

```
var[0,3] name[4,9] ;[9,10] ([11,12] name[12,17] )[17,18] ;[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="script"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,9] name="await"
  body[1]: ExpressionStatement[11,19]
    expression: Identifier[12,17] name="await"
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:4)
```
