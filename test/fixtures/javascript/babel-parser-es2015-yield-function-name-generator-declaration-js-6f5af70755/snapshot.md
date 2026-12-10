## tokenizes: tokens

```
function[0,8] *[8,9] name[10,15] ([15,16] )[16,17] {[18,19] }[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="script"
  body: FunctionDeclaration[0,20] generator
    id: Identifier[10,15] name="yield"
    body: BlockStatement[18,20]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:10)
```
