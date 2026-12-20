## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] name[15,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="script"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="await"
      init: Literal[12,13] value=1 raw="1"
  body[1]: ExpressionStatement[15,21]
    expression: Identifier[15,20] name="await"
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:4)
```
