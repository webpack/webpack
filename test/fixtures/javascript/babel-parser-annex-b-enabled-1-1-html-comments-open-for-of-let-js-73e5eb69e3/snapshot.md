## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] comment[9,15|13,15|9,13]<!-- [[16,17] name[17,18] ][18,19] name[20,22] name[23,24] )[24,25] ;[25,26] for[27,30] ([31,32] name[32,35] comment[36,42|40,42|36,40]<!-- {[43,44] name[44,45] }[45,46] name[47,49] name[50,51] )[51,52] ;[52,53] end=54
```

## parses: tree

```
Program[0,54] sourceType="script"
  body[0]: ForOfStatement[0,26]
    left: VariableDeclaration[5,19] kind="let"
      declarations: VariableDeclarator[16,19]
        id: ArrayPattern[16,19]
          elements: Identifier[17,18] name="a"
    right: Identifier[23,24] name="b"
    body: EmptyStatement[25,26]
  body[1]: ForOfStatement[27,53]
    left: VariableDeclaration[32,46] kind="let"
      declarations: VariableDeclarator[43,46]
        id: ObjectPattern[43,46]
          properties: Property[44,45] shorthand kind="init"
            key: Identifier[44,45] name="a"
            value: Identifier[44,45] name="a"
    right: Identifier[50,51] name="b"
    body: EmptyStatement[52,53]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:5)
```
