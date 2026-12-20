## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="script"
  body: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="yield"
      init: Literal[12,13] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:4)
```
