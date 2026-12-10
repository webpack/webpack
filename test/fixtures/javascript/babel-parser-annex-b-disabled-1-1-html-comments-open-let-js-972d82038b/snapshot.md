## tokenizes: tokens

```
name[0,3] comment[4,10|8,10|4,8]<!-- name[11,12] =[13,14] num[15,16] ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="script"
  body: VariableDeclaration[0,17] kind="let"
    declarations: VariableDeclarator[11,16]
      id: Identifier[11,12] name="x"
      init: Literal[15,16] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
