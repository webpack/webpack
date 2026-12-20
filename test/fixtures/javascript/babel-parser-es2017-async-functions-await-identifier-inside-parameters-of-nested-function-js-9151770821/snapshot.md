## tokenizes: tokens

```
name[0,5] function[6,14] name[15,17] ([17,18] )[18,19] {[20,21] function[24,32] name[33,34] ([34,35] name[35,36] =[37,38] name[39,44] )[44,45] {[46,47] }[47,48] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="script"
  body: FunctionDeclaration[0,50] async
    id: Identifier[15,17] name="fn"
    body: BlockStatement[20,50]
      body: FunctionDeclaration[24,48]
        id: Identifier[33,34] name="g"
        params: AssignmentPattern[35,44]
          left: Identifier[35,36] name="x"
          right: Identifier[39,44] name="await"
        body: BlockStatement[46,48]
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (2:17)
```
