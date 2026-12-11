## tokenizes: tokens

```
for[0,3] ([4,5] ([5,6] name[6,9] )[9,10] name[11,13] name[14,17] )[17,18] ;[18,19] for[20,23] ([24,25] name[25,28] name[29,31] name[32,35] )[35,36] ;[36,37] for[38,41] ([42,43] name[43,46] name[47,49] name[50,53] .[53,54] name[54,55] )[55,56] ;[56,57] for[58,61] ([62,63] name[63,66] name[67,69] name[70,73] [[73,74] name[74,75] ][75,76] )[76,77] ;[77,78] for[79,82] ([83,84] ([84,85] name[85,88] .[88,89] name[89,90] )[90,91] name[92,94] name[95,98] )[98,99] ;[99,100] for[101,104] ([105,106] ([106,107] name[107,110] [[110,111] name[111,112] ][112,113] )[113,114] name[115,117] name[118,121] )[121,122] ;[122,123] for[124,127] ([128,129] ([129,130] name[130,133] )[133,134] ([134,135] )[135,136] .[136,137] name[137,138] name[139,141] name[142,145] )[145,146] ;[146,147] for[148,151] ([152,153] name[153,159] name[160,162] name[163,166] )[166,167] ;[167,168] for[170,173] ([174,175] ([175,176] name[176,179] .[179,180] name[180,181] )[181,182] in[183,185] name[186,189] )[189,190] ;[190,191] for[192,195] ([196,197] ([197,198] name[198,201] [[201,202] name[202,203] ][203,204] )[204,205] in[206,208] name[209,212] )[212,213] ;[213,214] for[216,219] ([220,221] name[221,224] name[225,227] name[228,230] name[231,234] )[234,235] ;[235,236] end=237
```

## parses: tree

```
Program[0,237] sourceType="script"
  body[0]: ForOfStatement[0,19]
    left: Identifier[6,9] name="let"
    right: Identifier[14,17] name="foo"
    body: EmptyStatement[18,19]
  body[1]: ForOfStatement[20,37]
    left: Identifier[25,28] name="foo"
    right: Identifier[32,35] name="let"
    body: EmptyStatement[36,37]
  body[2]: ForOfStatement[38,57]
    left: Identifier[43,46] name="foo"
    right: MemberExpression[50,55]
      object: Identifier[50,53] name="let"
      property: Identifier[54,55] name="a"
    body: EmptyStatement[56,57]
  body[3]: ForOfStatement[58,78]
    left: Identifier[63,66] name="foo"
    right: MemberExpression[70,76] computed
      object: Identifier[70,73] name="let"
      property: Identifier[74,75] name="a"
    body: EmptyStatement[77,78]
  body[4]: ForOfStatement[79,100]
    left: MemberExpression[85,90]
      object: Identifier[85,88] name="let"
      property: Identifier[89,90] name="a"
    right: Identifier[95,98] name="foo"
    body: EmptyStatement[99,100]
  body[5]: ForOfStatement[101,123]
    left: MemberExpression[107,113] computed
      object: Identifier[107,110] name="let"
      property: Identifier[111,112] name="a"
    right: Identifier[118,121] name="foo"
    body: EmptyStatement[122,123]
  body[6]: ForOfStatement[124,147]
    left: MemberExpression[129,138]
      object: CallExpression[129,136]
        callee: Identifier[130,133] name="let"
      property: Identifier[137,138] name="a"
    right: Identifier[142,145] name="foo"
    body: EmptyStatement[146,147]
  body[7]: ForOfStatement[148,168]
    left: Identifier[153,159] name="letFoo"
    right: Identifier[163,166] name="foo"
    body: EmptyStatement[167,168]
  body[8]: ForInStatement[170,191]
    left: MemberExpression[176,181]
      object: Identifier[176,179] name="let"
      property: Identifier[180,181] name="a"
    right: Identifier[186,189] name="foo"
    body: EmptyStatement[190,191]
  body[9]: ForInStatement[192,214]
    left: MemberExpression[198,204] computed
      object: Identifier[198,201] name="let"
      property: Identifier[202,203] name="a"
    right: Identifier[209,212] name="foo"
    body: EmptyStatement[213,214]
  body[10]: ForOfStatement[216,236]
    left: VariableDeclaration[221,227] kind="let"
      declarations: VariableDeclarator[225,227]
        id: Identifier[225,227] name="of"
    right: Identifier[231,234] name="let"
    body: EmptyStatement[235,236]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:6)
```
