## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] var[15,18] name[19,24] =[25,26] num[27,28] ;[28,29] var[30,33] name[34,39] =[40,41] num[42,43] ;[43,44] name[45,50] function[51,59] name[60,61] ([61,62] )[62,63] {[64,65] }[65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="script"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="yield"
      init: Literal[12,13] value=1 raw="1"
  body[1]: VariableDeclaration[15,29] kind="var"
    declarations: VariableDeclarator[19,28]
      id: Identifier[19,24] name="await"
      init: Literal[27,28] value=2 raw="2"
  body[2]: VariableDeclaration[30,44] kind="var"
    declarations: VariableDeclarator[34,43]
      id: Identifier[34,39] name="async"
      init: Literal[42,43] value=3 raw="3"
  body[3]: ExpressionStatement[45,50]
    expression: Identifier[45,50] name="async"
  body[4]: FunctionDeclaration[51,66]
    id: Identifier[60,61] name="f"
    body: BlockStatement[64,66]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:4)
```
