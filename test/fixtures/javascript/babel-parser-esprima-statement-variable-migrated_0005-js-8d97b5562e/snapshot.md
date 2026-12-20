## tokenizes: tokens

```
var[0,3] name[4,14] ,[14,15] name[16,25] ,[25,26] name[27,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="script"
  body: VariableDeclaration[0,34] kind="var"
    declarations[0]: VariableDeclarator[4,14]
      id: Identifier[4,14] name="implements"
    declarations[1]: VariableDeclarator[16,25]
      id: Identifier[16,25] name="interface"
    declarations[2]: VariableDeclarator[27,34]
      id: Identifier[27,34] name="package"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'implements' is reserved (1:4)
```
