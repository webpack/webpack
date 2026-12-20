## tokenizes: tokens

```
name[0,5] function[6,14] name[15,20] ([20,21] )[21,22] {[23,24] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="script"
  body: FunctionDeclaration[0,25] async
    id: Identifier[15,20] name="await"
    body: BlockStatement[23,25]
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:15)
```
