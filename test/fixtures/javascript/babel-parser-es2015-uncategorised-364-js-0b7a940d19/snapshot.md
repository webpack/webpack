## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] }[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="script"
  body: FunctionDeclaration[0,19]
    id: Identifier[9,14] name="await"
    body: BlockStatement[17,19]
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:9)
```
