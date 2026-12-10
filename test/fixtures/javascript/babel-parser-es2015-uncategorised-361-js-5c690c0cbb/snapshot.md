## tokenizes: tokens

```
const[0,5] {[6,7] name[8,13] }[14,15] =[16,17] name[18,21] ([21,22] )[22,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="script"
  body: VariableDeclaration[0,24] kind="const"
    declarations: VariableDeclarator[6,23]
      id: ObjectPattern[6,15]
        properties: Property[8,13] shorthand kind="init"
          key: Identifier[8,13] name="await"
          value: Identifier[8,13] name="await"
      init: CallExpression[18,23]
        callee: Identifier[18,21] name="foo"
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:8)
```
