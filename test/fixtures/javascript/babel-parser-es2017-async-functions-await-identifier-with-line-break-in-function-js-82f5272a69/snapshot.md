## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] name[19,24] name[27,30] ;[30,31] }[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="script"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,12] name="foo"
    body: BlockStatement[15,33]
      body[0]: ExpressionStatement[19,24]
        expression: Identifier[19,24] name="await"
      body[1]: ExpressionStatement[27,31]
        expression: Identifier[27,30] name="foo"
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (2:2)
```
