## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] {[13,14] name[15,20] }[21,22] )[22,23] {[24,25] }[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="script"
  body: FunctionDeclaration[0,26]
    id: Identifier[9,12] name="foo"
    params: ObjectPattern[13,22]
      properties: Property[15,20] shorthand kind="init"
        key: Identifier[15,20] name="await"
        value: Identifier[15,20] name="await"
    body: BlockStatement[24,26]
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:15)
```
