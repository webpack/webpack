## tokenizes: tokens

```
{[0,1] function[2,10] name[11,12] ([12,13] )[13,14] {[15,16] }[16,17] function[18,26] name[27,28] ([28,29] )[29,30] {[31,32] }[32,33] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="script"
  body: BlockStatement[0,35]
    body[0]: FunctionDeclaration[2,17]
      id: Identifier[11,12] name="f"
      body: BlockStatement[15,17]
    body[1]: FunctionDeclaration[18,33]
      id: Identifier[27,28] name="f"
      body: BlockStatement[31,33]
```

## prints {"mode":"beautify"}: code

```
throws: Identifier 'f' has already been declared (1:27)
```
