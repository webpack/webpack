## tokenizes: tokens

```
if[0,2] ([3,4] num[4,5] )[5,6] function[7,15] name[16,17] ([17,18] )[18,19] {[20,21] }[21,22] name[23,26] name[27,28] ;[28,29] {[30,31] if[32,34] ([35,36] num[36,37] )[37,38] function[39,47] name[48,49] ([49,50] )[50,51] {[52,53] }[53,54] name[55,58] name[59,60] ;[60,61] }[62,63] end=64
```

## parses: tree

```
Program[0,64] sourceType="script"
  body[0]: IfStatement[0,22]
    test: Literal[4,5] value=0 raw="0"
    consequent: FunctionDeclaration[7,22]
      id: Identifier[16,17] name="f"
      body: BlockStatement[20,22]
  body[1]: VariableDeclaration[23,29] kind="let"
    declarations: VariableDeclarator[27,28]
      id: Identifier[27,28] name="f"
  body[2]: BlockStatement[30,63]
    body[0]: IfStatement[32,54]
      test: Literal[36,37] value=0 raw="0"
      consequent: FunctionDeclaration[39,54]
        id: Identifier[48,49] name="g"
        body: BlockStatement[52,54]
    body[1]: VariableDeclaration[55,61] kind="let"
      declarations: VariableDeclarator[59,60]
        id: Identifier[59,60] name="g"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:7)
```
