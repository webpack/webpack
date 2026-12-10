## tokenizes: tokens

```
var[0,3] name[4,14] ;[14,15] var[16,19] name[20,27] =[28,29] num[30,31] ;[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="script"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,14] name="implements"
  body[1]: VariableDeclaration[16,32] kind="var"
    declarations: VariableDeclarator[20,31]
      id: Identifier[20,27] name="package"
      init: Literal[30,31] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'implements' is reserved (1:4)
```
