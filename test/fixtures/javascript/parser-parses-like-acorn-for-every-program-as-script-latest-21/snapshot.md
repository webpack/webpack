## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] num[10,11] ;[11,12] name[13,16] name[17,18] =[19,20] num[21,22] ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="script"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,7] name="let"
      init: Literal[10,11] value=1 raw="1"
  body[1]: VariableDeclaration[13,23] kind="let"
    declarations: VariableDeclarator[17,22]
      id: Identifier[17,18] name="x"
      init: Literal[21,22] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:4)
```
