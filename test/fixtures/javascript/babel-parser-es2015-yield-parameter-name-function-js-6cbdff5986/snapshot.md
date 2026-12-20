## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] name[12,17] )[17,18] {[19,20] }[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="script"
  body: FunctionDeclaration[0,21]
    id: Identifier[9,11] name="fn"
    params: Identifier[12,17] name="yield"
    body: BlockStatement[19,21]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:12)
```
