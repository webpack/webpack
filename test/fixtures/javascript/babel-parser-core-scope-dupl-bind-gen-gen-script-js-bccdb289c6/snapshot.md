## tokenizes: tokens

```
function[0,8] *[9,10] name[10,13] ([13,14] )[14,15] {[16,17] }[17,18] ;[18,19] function[20,28] *[29,30] name[30,33] ([33,34] )[34,35] {[36,37] }[37,38] ;[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="script"
  body[0]: FunctionDeclaration[0,18] generator
    id: Identifier[10,13] name="foo"
    body: BlockStatement[16,18]
  body[1]: EmptyStatement[18,19]
  body[2]: FunctionDeclaration[20,38] generator
    id: Identifier[30,33] name="foo"
    body: BlockStatement[36,38]
  body[3]: EmptyStatement[38,39]
```

## prints {"mode":"beautify"}: code

```
throws: Identifier 'foo' has already been declared (2:10)
```
