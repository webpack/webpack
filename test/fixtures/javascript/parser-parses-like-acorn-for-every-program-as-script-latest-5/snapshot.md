## tokenizes: tokens

```
for[0,3] ([4,5] name[5,6] in[7,9] name[10,11] )[11,12] {[13,14] }[14,15] for[16,19] ([20,21] ([21,22] name[22,23] )[23,24] name[25,27] name[28,29] )[29,30] {[31,32] }[32,33] for[34,37] ([38,39] var[39,42] name[43,44] =[45,46] num[47,48] in[49,51] name[52,53] )[53,54] {[55,56] }[56,57] end=57
```

## parses: tree

```
Program[0,57] sourceType="script"
  body[0]: ForInStatement[0,15]
    left: Identifier[5,6] name="a"
    right: Identifier[10,11] name="b"
    body: BlockStatement[13,15]
  body[1]: ForOfStatement[16,33]
    left: Identifier[22,23] name="a"
    right: Identifier[28,29] name="b"
    body: BlockStatement[31,33]
  body[2]: ForInStatement[34,57]
    left: VariableDeclaration[39,48] kind="var"
      declarations: VariableDeclarator[43,48]
        id: Identifier[43,44] name="x"
        init: Literal[47,48] value=1 raw="1"
    right: Identifier[52,53] name="y"
    body: BlockStatement[55,57]
```

## prints {"mode":"beautify"}: code

```
throws: for-in loop variable declaration may not have an initializer (3:5)
```
