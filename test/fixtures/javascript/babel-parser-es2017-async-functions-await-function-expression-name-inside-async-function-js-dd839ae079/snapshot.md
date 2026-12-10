## tokenizes: tokens

```
name[0,5] function[6,14] name[15,17] ([17,18] )[18,19] {[20,21] ([24,25] function[25,33] name[34,39] ([39,40] )[40,41] {[42,43] }[43,44] )[44,45] ;[45,46] }[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="script"
  body: FunctionDeclaration[0,48] async
    id: Identifier[15,17] name="fn"
    body: BlockStatement[20,48]
      body: ExpressionStatement[24,46]
        expression: FunctionExpression[25,44]
          id: Identifier[34,39] name="await"
          body: BlockStatement[42,44]
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (2:12)
```
