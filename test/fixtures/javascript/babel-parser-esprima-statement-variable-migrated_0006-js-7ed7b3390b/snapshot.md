## tokenizes: tokens

```
var[0,3] name[4,11] ,[11,12] name[13,22] ,[22,23] name[24,30] ,[30,31] name[32,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="script"
  body: VariableDeclaration[0,38] kind="var"
    declarations[0]: VariableDeclarator[4,11]
      id: Identifier[4,11] name="private"
    declarations[1]: VariableDeclarator[13,22]
      id: Identifier[13,22] name="protected"
    declarations[2]: VariableDeclarator[24,30]
      id: Identifier[24,30] name="public"
    declarations[3]: VariableDeclarator[32,38]
      id: Identifier[32,38] name="static"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'private' is reserved (1:4)
```
