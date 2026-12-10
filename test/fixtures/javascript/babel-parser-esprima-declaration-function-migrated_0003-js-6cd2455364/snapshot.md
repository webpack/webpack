## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] ,[15,16] name[17,18] )[18,19] {[20,21] }[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="script"
  body: FunctionDeclaration[0,23]
    id: Identifier[9,13] name="test"
    params[0]: Identifier[14,15] name="t"
    params[1]: Identifier[17,18] name="t"
    body: BlockStatement[20,23]
```

## prints {"mode":"beautify"}: code

```
throws: Argument name clash (1:17)
```
