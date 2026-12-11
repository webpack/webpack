## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] var[22,25] name[26,30] var[33,36] name[37,46] ;[46,47] }[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="script"
  body: FunctionDeclaration[0,49]
    id: Identifier[9,15] name="myfunc"
    body: BlockStatement[18,49]
      body[0]: VariableDeclaration[22,30] kind="var"
        declarations: VariableDeclarator[26,30]
          id: Identifier[26,30] name="eval"
      body[1]: VariableDeclaration[33,47] kind="var"
        declarations: VariableDeclarator[37,46]
          id: Identifier[37,46] name="arguments"
```

## prints {"mode":"beautify"}: code

```
throws: Binding eval in strict mode (2:6)
```
