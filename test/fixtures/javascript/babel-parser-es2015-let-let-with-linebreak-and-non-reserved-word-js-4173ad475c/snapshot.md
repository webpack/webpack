## tokenizes: tokens

```
name[0,3] name[4,9] name[10,13] name[14,19] name[20,23] name[24,29] name[30,33] name[34,36] name[37,40] name[41,47] name[48,51] name[52,55] name[56,59] name[60,67] end=68
```

## parses: tree

```
Program[0,68] sourceType="script"
  body[0]: VariableDeclaration[0,9] kind="let"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,9] name="yield"
  body[1]: VariableDeclaration[10,19] kind="let"
    declarations: VariableDeclarator[14,19]
      id: Identifier[14,19] name="await"
  body[2]: VariableDeclaration[20,29] kind="let"
    declarations: VariableDeclarator[24,29]
      id: Identifier[24,29] name="async"
  body[3]: VariableDeclaration[30,36] kind="let"
    declarations: VariableDeclarator[34,36]
      id: Identifier[34,36] name="of"
  body[4]: VariableDeclaration[37,47] kind="let"
    declarations: VariableDeclarator[41,47]
      id: Identifier[41,47] name="static"
  body[5]: VariableDeclaration[48,55] kind="let"
    declarations: VariableDeclarator[52,55]
      id: Identifier[52,55] name="iff"
  body[6]: VariableDeclaration[56,67] kind="let"
    declarations: VariableDeclarator[60,67]
      id: Identifier[60,67] name="nullish"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (2:0)
```
