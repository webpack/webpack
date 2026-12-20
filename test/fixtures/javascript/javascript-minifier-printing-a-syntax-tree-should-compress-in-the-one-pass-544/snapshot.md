## tokenizes: tokens

```
([0,1] name[1,2] ?[2,3] name[3,4] :[4,5] num[5,6] )[6,7] &&[7,9] name[9,10] ([10,11] )[11,12] ;[12,13] ([13,14] name[14,15] ?[15,16] num[16,17] :[17,18] name[18,19] )[19,20] &&[20,22] name[22,23] ([23,24] )[24,25] ;[25,26] ([26,27] name[27,28] ?[28,29] num[29,30] :[30,31] name[31,32] )[32,33] &&[33,35] name[35,36] ([36,37] )[37,38] ;[38,39] ([39,40] name[40,41] ?[41,42] name[42,43] :[43,44] string[44,46|45,45]="" )[46,47] ||[47,49] name[49,50] ([50,51] )[51,52] ;[52,53] ([53,54] name[54,55] ?[55,56] name[56,57] :[57,58] num[58,59] )[59,60] ||[60,62] name[62,63] ([63,64] )[64,65] ;[65,66] ([66,67] name[67,68] ?[68,69] num[69,70] :[70,71] name[71,72] )[72,73] ||[73,75] name[75,76] ([76,77] )[77,78] ;[78,79] if[79,81] ([81,82] name[82,83] ?[83,84] name[84,85] :[85,86] name[86,89] )[89,90] name[90,91] ([91,92] )[92,93] ;[93,94] name[94,95] =[95,96] ([96,97] name[97,98] ?[98,99] name[99,100] :[100,101] +/-[101,102] num[102,103] )[103,104] ?[104,105] num[105,106] :[106,107] num[107,108] ;[108,109] name[109,110] =[110,111] !/~[111,112] ([112,113] name[113,114] ?[114,115] name[115,116] :[116,117] num[117,118] )[118,119] ;[119,120] if[120,122] ([122,123] name[123,124] ?[124,125] !/~[125,126] !/~[126,127] name[127,128] :[128,129] !/~[129,130] !/~[130,131] name[131,132] )[132,133] name[133,134] ([134,135] )[135,136] end=136
```

## parses: tree

```
Program[0,136] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: LogicalExpression[0,12] operator="&&"
      left: ConditionalExpression[1,6]
        test: Identifier[1,2] name="x"
        consequent: Identifier[3,4] name="y"
        alternate: Literal[5,6] value=0 raw="0"
      right: CallExpression[9,12]
        callee: Identifier[9,10] name="f"
  body[1]: ExpressionStatement[13,26]
    expression: LogicalExpression[13,25] operator="&&"
      left: ConditionalExpression[14,19]
        test: Identifier[14,15] name="x"
        consequent: Literal[16,17] value=0 raw="0"
        alternate: Identifier[18,19] name="y"
      right: CallExpression[22,25]
        callee: Identifier[22,23] name="f"
  body[2]: ExpressionStatement[26,39]
    expression: LogicalExpression[26,38] operator="&&"
      left: ConditionalExpression[27,32]
        test: Identifier[27,28] name="x"
        consequent: Literal[29,30] value=1 raw="1"
        alternate: Identifier[31,32] name="y"
      right: CallExpression[35,38]
        callee: Identifier[35,36] name="f"
  body[3]: ExpressionStatement[39,53]
    expression: LogicalExpression[39,52] operator="||"
      left: ConditionalExpression[40,46]
        test: Identifier[40,41] name="x"
        consequent: Identifier[42,43] name="y"
        alternate: Literal[44,46] raw="\"\""
      right: CallExpression[49,52]
        callee: Identifier[49,50] name="f"
  body[4]: ExpressionStatement[53,66]
    expression: LogicalExpression[53,65] operator="||"
      left: ConditionalExpression[54,59]
        test: Identifier[54,55] name="x"
        consequent: Identifier[56,57] name="y"
        alternate: Literal[58,59] value=1 raw="1"
      right: CallExpression[62,65]
        callee: Identifier[62,63] name="f"
  body[5]: ExpressionStatement[66,79]
    expression: LogicalExpression[66,78] operator="||"
      left: ConditionalExpression[67,72]
        test: Identifier[67,68] name="x"
        consequent: Literal[69,70] value=0 raw="0"
        alternate: Identifier[71,72] name="y"
      right: CallExpression[75,78]
        callee: Identifier[75,76] name="f"
  body[6]: IfStatement[79,94]
    test: ConditionalExpression[82,89]
      test: Identifier[82,83] name="x"
      consequent: Identifier[84,85] name="y"
      alternate: Identifier[86,89] name="NaN"
    consequent: ExpressionStatement[90,94]
      expression: CallExpression[90,93]
        callee: Identifier[90,91] name="f"
  body[7]: ExpressionStatement[94,109]
    expression: AssignmentExpression[94,108] operator="="
      left: Identifier[94,95] name="a"
      right: ConditionalExpression[96,108]
        test: ConditionalExpression[97,103]
          test: Identifier[97,98] name="x"
          consequent: Identifier[99,100] name="y"
          alternate: UnaryExpression[101,103] prefix operator="-"
            argument: Literal[102,103] value=0 raw="0"
        consequent: Literal[105,106] value=1 raw="1"
        alternate: Literal[107,108] value=2 raw="2"
  body[8]: ExpressionStatement[109,120]
    expression: AssignmentExpression[109,119] operator="="
      left: Identifier[109,110] name="a"
      right: UnaryExpression[111,119] prefix operator="!"
        argument: ConditionalExpression[113,118]
          test: Identifier[113,114] name="x"
          consequent: Identifier[115,116] name="y"
          alternate: Literal[117,118] value=0 raw="0"
  body[9]: IfStatement[120,136]
    test: ConditionalExpression[123,132]
      test: Identifier[123,124] name="c"
      consequent: UnaryExpression[125,128] prefix operator="!"
        argument: UnaryExpression[126,128] prefix operator="!"
          argument: Identifier[127,128] name="b"
      alternate: UnaryExpression[129,132] prefix operator="!"
        argument: UnaryExpression[130,132] prefix operator="!"
          argument: Identifier[131,132] name="d"
    consequent: ExpressionStatement[133,136]
      expression: CallExpression[133,136]
        callee: Identifier[133,134] name="f"
```

## prints {"mode":"beautify"}: code

```
(x ? y : 0) && f();
(x ? 0 : y) && f();
(x ? 1 : y) && f();
(x ? y : "") || f();
(x ? y : 1) || f();
(x ? 0 : y) || f();
if (x ? y : NaN) f();
a = (x ? y : -0) ? 1 : 2;
a = !(x ? y : 0);
if (c ? !!b : !!d) f();
```

## prints {"mode":"minify"}: code

```
(x?y:0)&&f();(x?0:y)&&f();(x?1:y)&&f();(x?y:"")||f();(x?y:1)||f();(x?0:y)||f();if(x?y:NaN)f();a=(x?y:-0)?1:2;a=!(x?y:0);if(c?!!b:!!d)f();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x&&y&&f(),!x&&y&&f(),(x||y)&&f(),x&&y||f(),!x||y||f(),!x&&y||f(),x&&y&&f(),a=x&&y?1:2,a=!(x&&y);if(c?b:d)f();
```

## prints {"mode":"copy"}: code

```
(x?y:0)&&f();(x?0:y)&&f();(x?1:y)&&f();(x?y:"")||f();(x?y:1)||f();(x?0:y)||f();if(x?y:NaN)f();a=(x?y:-0)?1:2;a=!(x?y:0);if(c?!!b:!!d)f()
```
