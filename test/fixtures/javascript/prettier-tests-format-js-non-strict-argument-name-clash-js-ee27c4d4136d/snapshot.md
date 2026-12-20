## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] name[23,24] }[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="script"
  body: FunctionDeclaration[0,25]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="a"
    body: BlockStatement[15,25]
      body: ReturnStatement[16,24]
        argument: Identifier[23,24] name="a"
```

## prints {"mode":"beautify"}: code

```
throws: Argument name clash (1:13)
```
