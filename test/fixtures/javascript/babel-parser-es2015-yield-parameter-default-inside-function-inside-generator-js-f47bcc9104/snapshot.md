## tokenizes: tokens

```
function[0,8] *[8,9] name[10,12] ([12,13] )[13,14] {[15,16] function[19,27] name[28,31] ([31,32] name[32,33] =[34,35] name[36,41] )[41,42] {[43,44] }[44,45] }[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="script"
  body: FunctionDeclaration[0,47] generator
    id: Identifier[10,12] name="fn"
    body: BlockStatement[15,47]
      body: FunctionDeclaration[19,45]
        id: Identifier[28,31] name="fn2"
        params: AssignmentPattern[32,41]
          left: Identifier[32,33] name="x"
          right: Identifier[36,41] name="yield"
        body: BlockStatement[43,45]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (2:19)
```
