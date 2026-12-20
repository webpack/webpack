## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] num[10,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="script"
  body: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,7] name="let"
      init: Literal[10,11] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:4)
```
