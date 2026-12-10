## tokenizes: tokens

```
name[0,3] comment[4,9|6,7|4,6]/* comment[10,15|13,15|10,13]--> [[16,17] name[17,18] ][18,19] =[20,21] name[22,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="script"
  body: VariableDeclaration[0,24] kind="let"
    declarations: VariableDeclarator[16,23]
      id: ArrayPattern[16,19]
        elements: Identifier[17,18] name="a"
      init: Identifier[22,23] name="b"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
