## tokenizes: tokens

```
name[0,3] comment[4,9|7,9|4,7]--> name[10,11] =[12,13] num[14,15] ;[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="script"
  body: VariableDeclaration[0,16] kind="let"
    declarations: VariableDeclarator[10,15]
      id: Identifier[10,11] name="x"
      init: Literal[14,15] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
