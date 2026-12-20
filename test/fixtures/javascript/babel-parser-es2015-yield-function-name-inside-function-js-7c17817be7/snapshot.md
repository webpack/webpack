## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] )[12,13] {[14,15] function[18,26] name[27,32] ([32,33] )[33,34] {[35,36] }[36,37] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="script"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,11] name="fn"
    body: BlockStatement[14,39]
      body: FunctionDeclaration[18,37]
        id: Identifier[27,32] name="yield"
        body: BlockStatement[35,37]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (2:11)
```
