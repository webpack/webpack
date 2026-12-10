## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] for[18,21] ([22,23] var[23,26] name[27,28] =[29,30] name[31,36] in[37,39] name[40,41] )[41,42] ;[42,43] for[46,49] ([50,51] var[51,54] name[55,56] =[57,58] name[59,64] name[65,70] in[71,73] name[74,75] )[75,76] ;[76,77] for[80,83] ([84,85] var[85,88] name[89,90] =[91,92] name[93,94] ?[95,96] name[97,98] :[99,100] name[101,106] in[107,109] name[110,111] )[111,112] ;[112,113] }[114,115] end=116
```

## parses: tree

```
Program[0,116] sourceType="script"
  body: FunctionDeclaration[0,115] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,115]
      body[0]: ForInStatement[18,43]
        left: VariableDeclaration[23,36] kind="var"
          declarations: VariableDeclarator[27,36]
            id: Identifier[27,28] name="x"
            init: YieldExpression[31,36]
        right: Identifier[40,41] name="z"
        body: EmptyStatement[42,43]
      body[1]: ForInStatement[46,77]
        left: VariableDeclaration[51,70] kind="var"
          declarations: VariableDeclarator[55,70]
            id: Identifier[55,56] name="y"
            init: YieldExpression[59,70]
              argument: YieldExpression[65,70]
        right: Identifier[74,75] name="z"
        body: EmptyStatement[76,77]
      body[2]: ForInStatement[80,113]
        left: VariableDeclaration[85,106] kind="var"
          declarations: VariableDeclarator[89,106]
            id: Identifier[89,90] name="w"
            init: ConditionalExpression[93,106]
              test: Identifier[93,94] name="a"
              consequent: Identifier[97,98] name="b"
              alternate: YieldExpression[101,106]
        right: Identifier[110,111] name="z"
        body: EmptyStatement[112,113]
```

## prints {"mode":"beautify"}: code

```
throws: for-in loop variable declaration may not have an initializer (2:7)
```
