## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] {[7,8] name[9,10] ([10,11] )[11,12] }[13,14] while[15,20] ([21,22] name[22,23] )[23,24] {[25,26] name[27,28] ++/--[28,30] }[31,32] for[33,36] ([37,38] ;[38,39] ;[39,40] )[40,41] {[42,43] name[44,45] ([45,46] )[46,47] }[48,49] name[50,51] :[51,52] {[53,54] name[55,56] ([56,57] )[57,58] }[59,60] with[61,65] ([66,67] name[67,68] )[68,69] {[70,71] name[72,73] ([73,74] )[74,75] }[76,77] do[78,80] {[81,82] name[83,84] ([84,85] )[85,86] }[87,88] while[89,94] ([95,96] name[96,97] )[97,98] ;[98,99] for[100,103] ([104,105] name[105,106] in[107,109] name[110,111] )[111,112] {[113,114] name[115,116] ([116,117] name[117,118] )[118,119] }[120,121] for[122,125] ([126,127] name[127,128] name[129,131] name[132,133] )[133,134] {[135,136] name[137,138] ([138,139] name[139,140] )[140,141] }[142,143] end=143
```

## parses: tree

```
Program[0,143] sourceType="script"
  body[0]: IfStatement[0,14]
    test: Identifier[4,5] name="a"
    consequent: BlockStatement[7,14]
      body: ExpressionStatement[9,12]
        expression: CallExpression[9,12]
          callee: Identifier[9,10] name="b"
  body[1]: WhileStatement[15,32]
    test: Identifier[22,23] name="a"
    body: BlockStatement[25,32]
      body: ExpressionStatement[27,30]
        expression: UpdateExpression[27,30] operator="--"
          argument: Identifier[27,28] name="a"
  body[2]: ForStatement[33,49]
    body: BlockStatement[42,49]
      body: ExpressionStatement[44,47]
        expression: CallExpression[44,47]
          callee: Identifier[44,45] name="g"
  body[3]: LabeledStatement[50,60]
    label: Identifier[50,51] name="l"
    body: BlockStatement[53,60]
      body: ExpressionStatement[55,58]
        expression: CallExpression[55,58]
          callee: Identifier[55,56] name="c"
  body[4]: WithStatement[61,77]
    object: Identifier[67,68] name="o"
    body: BlockStatement[70,77]
      body: ExpressionStatement[72,75]
        expression: CallExpression[72,75]
          callee: Identifier[72,73] name="d"
  body[5]: DoWhileStatement[78,99]
    body: BlockStatement[81,88]
      body: ExpressionStatement[83,86]
        expression: CallExpression[83,86]
          callee: Identifier[83,84] name="e"
    test: Identifier[96,97] name="a"
  body[6]: ForInStatement[100,121]
    left: Identifier[105,106] name="k"
    right: Identifier[110,111] name="o"
    body: BlockStatement[113,121]
      body: ExpressionStatement[115,119]
        expression: CallExpression[115,119]
          callee: Identifier[115,116] name="f"
          arguments: Identifier[117,118] name="k"
  body[7]: ForOfStatement[122,143]
    left: Identifier[127,128] name="k"
    right: Identifier[132,133] name="o"
    body: BlockStatement[135,143]
      body: ExpressionStatement[137,141]
        expression: CallExpression[137,141]
          callee: Identifier[137,138] name="f"
          arguments: Identifier[139,140] name="k"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:61)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a&&b();while(a)a--;for(;;)g();c();with(o)d();do{e()}while(a);for(k in o)f(k);for(k of o)f(k);
```
