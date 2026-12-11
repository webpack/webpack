## tokenizes: tokens

```
with[0,4] ([5,6] name[6,7] )[7,8] ;[8,9] if[10,12] ([13,14] num[14,15] )[15,16] ;[16,17] else[18,22] if[23,25] ([26,27] num[27,28] )[28,29] ;[29,30] else[31,35] ;[35,36] for[37,40] ([41,42] ;[42,43] ;[43,44] )[44,45] ;[45,46] while[47,52] ([53,54] num[54,55] )[55,56] ;[56,57] for[58,61] ([62,63] var[63,66] name[67,68] in[69,71] name[72,73] )[73,74] ;[74,75] for[76,79] ([80,81] var[81,84] name[85,86] name[87,89] name[90,91] )[91,92] ;[92,93] do[94,96] ;[96,97] while[98,103] ([103,104] num[104,105] )[105,106] ;[106,107] end=108
```

## parses: tree

```
Program[0,108] sourceType="script"
  body[0]: WithStatement[0,9]
    object: Identifier[6,7] name="a"
    body: EmptyStatement[8,9]
  body[1]: IfStatement[10,36]
    test: Literal[14,15] value=1 raw="1"
    consequent: EmptyStatement[16,17]
    alternate: IfStatement[23,36]
      test: Literal[27,28] value=2 raw="2"
      consequent: EmptyStatement[29,30]
      alternate: EmptyStatement[35,36]
  body[2]: ForStatement[37,46]
    body: EmptyStatement[45,46]
  body[3]: WhileStatement[47,57]
    test: Literal[54,55] value=1 raw="1"
    body: EmptyStatement[56,57]
  body[4]: ForInStatement[58,75]
    left: VariableDeclaration[63,68] kind="var"
      declarations: VariableDeclarator[67,68]
        id: Identifier[67,68] name="i"
    right: Identifier[72,73] name="o"
    body: EmptyStatement[74,75]
  body[5]: ForOfStatement[76,93]
    left: VariableDeclaration[81,86] kind="var"
      declarations: VariableDeclarator[85,86]
        id: Identifier[85,86] name="i"
    right: Identifier[90,91] name="o"
    body: EmptyStatement[92,93]
  body[6]: DoWhileStatement[94,107]
    body: EmptyStatement[96,97]
    test: Literal[104,105] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```
