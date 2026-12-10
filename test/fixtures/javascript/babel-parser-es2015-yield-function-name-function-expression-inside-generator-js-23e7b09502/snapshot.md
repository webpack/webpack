## tokenizes: tokens

```
function[0,8] *[8,9] name[10,12] ([12,13] )[13,14] {[15,16] ([19,20] function[20,28] name[29,34] ([34,35] )[35,36] {[37,38] }[38,39] )[39,40] ;[40,41] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="script"
  body: FunctionDeclaration[0,43] generator
    id: Identifier[10,12] name="fn"
    body: BlockStatement[15,43]
      body: ExpressionStatement[19,41]
        expression: FunctionExpression[20,39]
          id: Identifier[29,34] name="yield"
          body: BlockStatement[37,39]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (2:12)
```
