## tokenizes: tokens

```
!/~[0,1] name[1,2] .[2,3] name[3,4] ;[4,5] !/~[5,6] name[6,7] ?.[7,9] name[9,10] ;[10,11] typeof[11,17] name[18,19] .[19,20] name[20,21] ;[21,22] typeof[22,28] name[29,30] ;[30,31] delete[31,37] name[38,39] .[39,40] name[40,41] .[41,42] name[42,43] ([43,44] )[44,45] ;[45,46] delete[46,52] name[53,54] .[54,55] name[55,56] ;[56,57] delete[57,63] name[64,65] ;[65,66] delete[66,72] ([72,73] num[73,74] ,[74,75] name[75,76] )[76,77] ;[77,78] !/~[78,79] function[79,87] ([87,88] )[88,89] {[89,90] name[90,91] ([91,92] )[92,93] }[93,94] ([94,95] )[95,96] ;[96,97] !/~[97,98] ([98,99] name[99,100] ==/!=/===/!==[100,102] name[102,103] )[103,104] ;[104,105] name[105,106] ([106,107] )[107,108] ,[108,109] !/~[109,110] ([110,111] name[111,112] </>/<=/>=[112,113] name[113,114] )[114,115] ,[115,116] name[116,117] ([117,118] )[118,119] ;[119,120] void[120,124] ([124,125] name[125,126] =[126,127] name[127,128] )[128,129] ;[129,130] !/~[130,131] ([131,132] {[132,133] }[133,134] .[134,135] name[135,136] +/-[136,137] num[137,138] )[138,139] ;[139,140] name[140,143] ([143,144] )[144,145] ?[145,146] num[146,147] :[147,148] num[148,149] ;[149,150] name[150,153] ([153,154] )[154,155] ?[155,156] num[156,157] :[157,158] name[158,161] ([161,162] )[162,163] ;[163,164] name[164,167] ([167,168] )[168,169] ?[169,170] name[170,173] ([173,174] )[174,175] :[175,176] num[176,177] ;[177,178] ([178,179] name[179,180] ,[180,181] name[181,182] )[182,183] ?[183,184] num[184,185] :[185,186] name[186,187] ([187,188] )[188,189] ;[189,190] name[190,191] ??[191,193] name[193,194] ?[194,195] num[195,196] :[196,197] name[197,198] ([198,199] )[199,200] ;[200,201] name[201,202] =[202,203] name[203,206] ([206,207] )[207,208] ?[208,209] num[209,210] :[210,211] num[211,212] ;[212,213] name[213,214] ?[214,215] num[215,216] :[216,217] name[217,218] =[218,219] name[219,220] ;[220,221] name[221,222] ?[222,223] num[223,224] :[224,225] ([225,226] name[226,227] ,[227,228] name[228,229] )[229,230] ;[230,231] name[231,232] ?[232,233] name[233,234] :[234,235] num[235,236] end=236
```

## parses: tree

```
Program[0,236] sourceType="script"
  body[0]: ExpressionStatement[0,5]
    expression: UnaryExpression[0,4] prefix operator="!"
      argument: MemberExpression[1,4]
        object: Identifier[1,2] name="x"
        property: Identifier[3,4] name="y"
  body[1]: ExpressionStatement[5,11]
    expression: UnaryExpression[5,10] prefix operator="!"
      argument: ChainExpression[6,10]
        expression: MemberExpression[6,10] optional
          object: Identifier[6,7] name="x"
          property: Identifier[9,10] name="y"
  body[2]: ExpressionStatement[11,22]
    expression: UnaryExpression[11,21] prefix operator="typeof"
      argument: MemberExpression[18,21]
        object: Identifier[18,19] name="x"
        property: Identifier[20,21] name="y"
  body[3]: ExpressionStatement[22,31]
    expression: UnaryExpression[22,30] prefix operator="typeof"
      argument: Identifier[29,30] name="x"
  body[4]: ExpressionStatement[31,46]
    expression: UnaryExpression[31,45] prefix operator="delete"
      argument: CallExpression[38,45]
        callee: MemberExpression[38,43]
          object: MemberExpression[38,41]
            object: Identifier[38,39] name="x"
            property: Identifier[40,41] name="y"
          property: Identifier[42,43] name="z"
  body[5]: ExpressionStatement[46,57]
    expression: UnaryExpression[46,56] prefix operator="delete"
      argument: MemberExpression[53,56]
        object: Identifier[53,54] name="x"
        property: Identifier[55,56] name="y"
  body[6]: ExpressionStatement[57,66]
    expression: UnaryExpression[57,65] prefix operator="delete"
      argument: Identifier[64,65] name="x"
  body[7]: ExpressionStatement[66,78]
    expression: UnaryExpression[66,77] prefix operator="delete"
      argument: SequenceExpression[73,76]
        expressions[0]: Literal[73,74] value=0 raw="0"
        expressions[1]: Identifier[75,76] name="x"
  body[8]: ExpressionStatement[78,97]
    expression: UnaryExpression[78,96] prefix operator="!"
      argument: CallExpression[79,96]
        callee: FunctionExpression[79,94]
          body: BlockStatement[89,94]
            body: ExpressionStatement[90,93]
              expression: CallExpression[90,93]
                callee: Identifier[90,91] name="g"
  body[9]: ExpressionStatement[97,105]
    expression: UnaryExpression[97,104] prefix operator="!"
      argument: BinaryExpression[99,103] operator="=="
        left: Identifier[99,100] name="a"
        right: Identifier[102,103] name="b"
  body[10]: ExpressionStatement[105,120]
    expression: SequenceExpression[105,119]
      expressions[0]: CallExpression[105,108]
        callee: Identifier[105,106] name="f"
      expressions[1]: UnaryExpression[109,115] prefix operator="!"
        argument: BinaryExpression[111,114] operator="<"
          left: Identifier[111,112] name="a"
          right: Identifier[113,114] name="b"
      expressions[2]: CallExpression[116,119]
        callee: Identifier[116,117] name="g"
  body[11]: ExpressionStatement[120,130]
    expression: UnaryExpression[120,129] prefix operator="void"
      argument: AssignmentExpression[125,128] operator="="
        left: Identifier[125,126] name="a"
        right: Identifier[127,128] name="b"
  body[12]: ExpressionStatement[130,140]
    expression: UnaryExpression[130,139] prefix operator="!"
      argument: BinaryExpression[132,138] operator="+"
        left: MemberExpression[132,136]
          object: ObjectExpression[132,134]
          property: Identifier[135,136] name="a"
        right: Literal[137,138] value=1 raw="1"
  body[13]: ExpressionStatement[140,150]
    expression: ConditionalExpression[140,149]
      test: CallExpression[140,145]
        callee: Identifier[140,143] name="foo"
      consequent: Literal[146,147] value=1 raw="1"
      alternate: Literal[148,149] value=2 raw="2"
  body[14]: ExpressionStatement[150,164]
    expression: ConditionalExpression[150,163]
      test: CallExpression[150,155]
        callee: Identifier[150,153] name="foo"
      consequent: Literal[156,157] value=1 raw="1"
      alternate: CallExpression[158,163]
        callee: Identifier[158,161] name="bar"
  body[15]: ExpressionStatement[164,178]
    expression: ConditionalExpression[164,177]
      test: CallExpression[164,169]
        callee: Identifier[164,167] name="foo"
      consequent: CallExpression[170,175]
        callee: Identifier[170,173] name="bar"
      alternate: Literal[176,177] value=2 raw="2"
  body[16]: ExpressionStatement[178,190]
    expression: ConditionalExpression[178,189]
      test: SequenceExpression[179,182]
        expressions[0]: Identifier[179,180] name="a"
        expressions[1]: Identifier[181,182] name="b"
      consequent: Literal[184,185] value=1 raw="1"
      alternate: CallExpression[186,189]
        callee: Identifier[186,187] name="c"
  body[17]: ExpressionStatement[190,201]
    expression: ConditionalExpression[190,200]
      test: LogicalExpression[190,194] operator="??"
        left: Identifier[190,191] name="a"
        right: Identifier[193,194] name="b"
      consequent: Literal[195,196] value=1 raw="1"
      alternate: CallExpression[197,200]
        callee: Identifier[197,198] name="c"
  body[18]: ExpressionStatement[201,213]
    expression: AssignmentExpression[201,212] operator="="
      left: Identifier[201,202] name="x"
      right: ConditionalExpression[203,212]
        test: CallExpression[203,208]
          callee: Identifier[203,206] name="foo"
        consequent: Literal[209,210] value=1 raw="1"
        alternate: Literal[211,212] value=2 raw="2"
  body[19]: ExpressionStatement[213,221]
    expression: ConditionalExpression[213,220]
      test: Identifier[213,214] name="c"
      consequent: Literal[215,216] value=1 raw="1"
      alternate: AssignmentExpression[217,220] operator="="
        left: Identifier[217,218] name="a"
        right: Identifier[219,220] name="b"
  body[20]: ExpressionStatement[221,231]
    expression: ConditionalExpression[221,230]
      test: Identifier[221,222] name="c"
      consequent: Literal[223,224] value=1 raw="1"
      alternate: SequenceExpression[226,229]
        expressions[0]: Identifier[226,227] name="d"
        expressions[1]: Identifier[228,229] name="e"
  body[21]: ExpressionStatement[231,236]
    expression: ConditionalExpression[231,236]
      test: Identifier[231,232] name="c"
      consequent: Identifier[233,234] name="d"
      alternate: Literal[235,236] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (1:57)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x.y,x?.y,x.y,x.y.z(),delete x.y,delete x,x,g(),a==b,f(),a<b,g(),a=b,foo();foo()||bar();foo()&&bar();a,b||c(),(a??b)||c(),x=foo()?1:2,c||(a=b),c||(d,e),c&&d;
```
