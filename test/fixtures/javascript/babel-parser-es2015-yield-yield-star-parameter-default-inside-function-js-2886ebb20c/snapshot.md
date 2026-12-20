## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] name[12,13] =[14,15] name[16,21] *[21,22] name[23,28] )[28,29] {[30,31] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="script"
  body: FunctionDeclaration[0,32]
    id: Identifier[9,11] name="fn"
    params: AssignmentPattern[12,28]
      left: Identifier[12,13] name="x"
      right: BinaryExpression[16,28] operator="*"
        left: Identifier[16,21] name="yield"
        right: Identifier[23,28] name="yield"
    body: BlockStatement[30,32]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:16)
```
