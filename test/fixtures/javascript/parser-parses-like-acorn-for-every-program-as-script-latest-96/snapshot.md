## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] }[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="script"
  body: FunctionDeclaration[0,19]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="a"
    body: BlockStatement[17,19]
```

## prints {"mode":"beautify"}: code

```
throws: Argument name clash (1:14)
```
