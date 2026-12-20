## tokenizes: tokens

```
name[0,3] comment[4,10|8,10|4,8]<!-- comment[11,17|15,17|11,15]<!-- comment[18,23|21,23|18,21]--> {[24,25] name[25,26] }[26,27] =[28,29] name[30,31] ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="script"
  body: VariableDeclaration[0,32] kind="let"
    declarations: VariableDeclarator[24,31]
      id: ObjectPattern[24,27]
        properties: Property[25,26] shorthand kind="init"
          key: Identifier[25,26] name="a"
          value: Identifier[25,26] name="a"
      init: Identifier[30,31] name="b"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
