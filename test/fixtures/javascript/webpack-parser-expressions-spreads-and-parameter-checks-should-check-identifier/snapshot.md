## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] return[19,25] name[26,27] ;[27,28] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="script"
  body: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="a"
    body: BlockStatement[17,30]
      body: ReturnStatement[19,28]
        argument: Identifier[26,27] name="a"
```

## prints {"mode":"beautify"}: code

```
throws: Argument name clash (1:14)
```
