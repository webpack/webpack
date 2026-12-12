## tokenizes: tokens

```
([0,1] !/~[1,2] name[2,3] ||[3,5] name[5,6] ==/!=/===/!==[6,9] name[9,10] )[10,11] &&[11,13] name[13,14] ([14,15] )[15,16] ;[16,17] ([17,18] !/~[18,19] name[19,20] ||[20,22] !/~[22,23] name[23,24] )[24,25] &&[25,27] name[27,28] ([28,29] )[29,30] ;[30,31] ([31,32] name[32,33] ||[33,35] name[35,36] ==/!=/===/!==[36,39] name[39,40] )[40,41] &&[41,43] name[43,44] ([44,45] )[45,46] ;[46,47] ([47,48] !/~[48,49] name[49,50] &&[50,52] !/~[52,53] name[53,54] )[54,55] ||[55,57] name[57,58] ([58,59] )[59,60] ;[60,61] ([61,62] !/~[62,63] name[63,64] ||[64,66] name[66,67] ==/!=/===/!==[67,70] name[70,71] )[71,72] &&[72,74] ([74,75] name[75,76] ([76,77] )[77,78] ,[78,79] name[79,80] ([80,81] )[81,82] )[82,83] ;[83,84] ([84,85] !/~[85,86] name[86,87] ||[87,89] !/~[89,90] name[90,91] )[91,92] &&[92,94] ([94,95] name[95,96] ||[96,98] name[98,99] ([99,100] )[100,101] )[101,102] ;[102,103] !/~[103,104] name[104,105] ||[105,107] ([107,108] name[108,109] ||[109,111] name[111,112] ([112,113] )[113,114] )[114,115] ;[115,116] name[116,117] =[117,118] ([118,119] !/~[119,120] name[120,121] ||[121,123] name[123,124] ==/!=/===/!==[124,127] name[127,128] )[128,129] &&[129,131] name[131,132] ([132,133] )[133,134] end=134
```

## parses: tree

```
Program[0,134] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: LogicalExpression[0,16] operator="&&"
      left: LogicalExpression[1,10] operator="||"
        left: UnaryExpression[1,3] prefix operator="!"
          argument: Identifier[2,3] name="a"
        right: BinaryExpression[5,10] operator="==="
          left: Identifier[5,6] name="b"
          right: Identifier[9,10] name="c"
      right: CallExpression[13,16]
        callee: Identifier[13,14] name="d"
  body[1]: ExpressionStatement[17,31]
    expression: LogicalExpression[17,30] operator="&&"
      left: LogicalExpression[18,24] operator="||"
        left: UnaryExpression[18,20] prefix operator="!"
          argument: Identifier[19,20] name="a"
        right: UnaryExpression[22,24] prefix operator="!"
          argument: Identifier[23,24] name="b"
      right: CallExpression[27,30]
        callee: Identifier[27,28] name="c"
  body[2]: ExpressionStatement[31,47]
    expression: LogicalExpression[31,46] operator="&&"
      left: LogicalExpression[32,40] operator="||"
        left: Identifier[32,33] name="a"
        right: BinaryExpression[35,40] operator="==="
          left: Identifier[35,36] name="b"
          right: Identifier[39,40] name="c"
      right: CallExpression[43,46]
        callee: Identifier[43,44] name="d"
  body[3]: ExpressionStatement[47,61]
    expression: LogicalExpression[47,60] operator="||"
      left: LogicalExpression[48,54] operator="&&"
        left: UnaryExpression[48,50] prefix operator="!"
          argument: Identifier[49,50] name="a"
        right: UnaryExpression[52,54] prefix operator="!"
          argument: Identifier[53,54] name="b"
      right: CallExpression[57,60]
        callee: Identifier[57,58] name="c"
  body[4]: ExpressionStatement[61,84]
    expression: LogicalExpression[61,83] operator="&&"
      left: LogicalExpression[62,71] operator="||"
        left: UnaryExpression[62,64] prefix operator="!"
          argument: Identifier[63,64] name="a"
        right: BinaryExpression[66,71] operator="==="
          left: Identifier[66,67] name="b"
          right: Identifier[70,71] name="c"
      right: SequenceExpression[75,82]
        expressions[0]: CallExpression[75,78]
          callee: Identifier[75,76] name="d"
        expressions[1]: CallExpression[79,82]
          callee: Identifier[79,80] name="e"
  body[5]: ExpressionStatement[84,103]
    expression: LogicalExpression[84,102] operator="&&"
      left: LogicalExpression[85,91] operator="||"
        left: UnaryExpression[85,87] prefix operator="!"
          argument: Identifier[86,87] name="a"
        right: UnaryExpression[89,91] prefix operator="!"
          argument: Identifier[90,91] name="b"
      right: LogicalExpression[95,101] operator="||"
        left: Identifier[95,96] name="c"
        right: CallExpression[98,101]
          callee: Identifier[98,99] name="d"
  body[6]: ExpressionStatement[103,116]
    expression: LogicalExpression[103,115] operator="||"
      left: UnaryExpression[103,105] prefix operator="!"
        argument: Identifier[104,105] name="a"
      right: LogicalExpression[108,114] operator="||"
        left: Identifier[108,109] name="b"
        right: CallExpression[111,114]
          callee: Identifier[111,112] name="c"
  body[7]: ExpressionStatement[116,134]
    expression: AssignmentExpression[116,134] operator="="
      left: Identifier[116,117] name="x"
      right: LogicalExpression[118,134] operator="&&"
        left: LogicalExpression[119,128] operator="||"
          left: UnaryExpression[119,121] prefix operator="!"
            argument: Identifier[120,121] name="a"
          right: BinaryExpression[123,128] operator="==="
            left: Identifier[123,124] name="b"
            right: Identifier[127,128] name="c"
        right: CallExpression[131,134]
          callee: Identifier[131,132] name="d"
```

## prints {"mode":"beautify"}: code

```
(!a || b === c) && d();
(!a || !b) && c();
(a || b === c) && d();
!a && !b || c();
(!a || b === c) && (d(), e());
(!a || !b) && (c || d());
!a || (b || c());
x = (!a || b === c) && d();
```

## prints {"mode":"minify"}: code

```
(!a||b===c)&&d();(!a||!b)&&c();(a||b===c)&&d();!a&&!b||c();(!a||b===c)&&(d(),e());(!a||!b)&&(c||d());!a||(b||c());x=(!a||b===c)&&d();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a&&b!==c||d(),a&&b||c(),!a&&b!==c||d(),!a&&!b||c(),a&&b!==c||(d(),e()),a&&b||c||d(),a&&(b||c()),x=(!a||b===c)&&d();
```

## prints {"mode":"copy"}: code

```
(!a||b===c)&&d();(!a||!b)&&c();(a||b===c)&&d();(!a&&!b)||c();(!a||b===c)&&(d(),e());(!a||!b)&&(c||d());!a||(b||c());x=(!a||b===c)&&d()
```
