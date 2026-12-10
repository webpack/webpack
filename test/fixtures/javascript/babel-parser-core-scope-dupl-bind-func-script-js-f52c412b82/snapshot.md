## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] }[16,17] function[18,26] name[27,30] ([30,31] )[31,32] {[33,34] }[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="script"
  body[0]: FunctionDeclaration[0,17]
    id: Identifier[9,12] name="foo"
    body: BlockStatement[15,17]
  body[1]: FunctionDeclaration[18,35]
    id: Identifier[27,30] name="foo"
    body: BlockStatement[33,35]
```

## prints {"mode":"beautify"}: code

```
throws: Identifier 'foo' has already been declared (2:9)
```
