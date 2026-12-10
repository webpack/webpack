## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] name[14,17] ([17,18] )[18,19] ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="script"
  body: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,19]
      id: Identifier[6,11] name="await"
      init: CallExpression[14,19]
        callee: Identifier[14,17] name="foo"
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:6)
```
