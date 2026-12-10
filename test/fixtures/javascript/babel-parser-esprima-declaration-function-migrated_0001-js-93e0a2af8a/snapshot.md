## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] }[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="script"
  body: FunctionDeclaration[0,19]
    id: Identifier[9,13] name="eval"
    body: BlockStatement[16,19]
```

## prints {"mode":"beautify"}: code

```
throws: Binding eval in strict mode (1:9)
```
