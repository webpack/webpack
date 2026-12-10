## tokenizes: tokens

```
var[0,3] name[4,9] ;[9,10] end=11
```

## parses: tree

```
Program[0,11] sourceType="script"
  body: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,9] name="yield"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:4)
```
