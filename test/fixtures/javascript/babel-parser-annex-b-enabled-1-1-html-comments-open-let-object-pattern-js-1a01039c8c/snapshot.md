## tokenizes: tokens

```
name[0,3] comment[4,10|8,10|4,8]<!-- {[11,12] name[12,13] }[13,14] =[15,16] name[17,18] ;[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="script"
  body: VariableDeclaration[0,19] kind="let"
    declarations: VariableDeclarator[11,18]
      id: ObjectPattern[11,14]
        properties: Property[12,13] shorthand kind="init"
          key: Identifier[12,13] name="a"
          value: Identifier[12,13] name="a"
      init: Identifier[17,18] name="b"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
