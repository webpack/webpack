## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,16] )[16,17] {[18,19] }[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="script"
  body: FunctionDeclaration[0,20]
    id: Identifier[9,10] name="f"
    params: Identifier[11,16] name="yield"
    body: BlockStatement[18,20]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:11)
```
