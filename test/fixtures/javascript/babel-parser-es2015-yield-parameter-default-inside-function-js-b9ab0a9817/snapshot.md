## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] name[12,13] =[14,15] name[16,21] )[21,22] {[23,24] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="script"
  body: FunctionDeclaration[0,25]
    id: Identifier[9,11] name="fn"
    params: AssignmentPattern[12,21]
      left: Identifier[12,13] name="x"
      right: Identifier[16,21] name="yield"
    body: BlockStatement[23,25]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:16)
```
