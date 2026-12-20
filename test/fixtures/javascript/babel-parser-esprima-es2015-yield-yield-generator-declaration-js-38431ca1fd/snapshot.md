## tokenizes: tokens

```
function[0,8] *[9,10] name[10,15] ([15,16] )[16,17] {[17,18] }[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="script"
  body: FunctionDeclaration[0,19] generator
    id: Identifier[10,15] name="yield"
    body: BlockStatement[17,19]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:10)
```
