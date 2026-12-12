## tokenizes: tokens

```
if[0,2] ([2,3] !/~[3,4] !/~[4,5] !/~[5,6] !/~[6,7] name[7,8] )[8,9] name[9,10] ([10,11] )[11,12] ;[12,13] !/~[13,14] !/~[14,15] !/~[15,16] !/~[16,17] name[17,18] ;[18,19] !/~[19,20] !/~[20,21] !/~[21,22] name[22,23] .[23,24] name[24,25] ;[25,26] name[26,27] ([27,28] )[28,29] ,[29,30] !/~[30,31] !/~[31,32] !/~[32,33] ([33,34] name[34,35] =[35,36] num[36,37] )[37,38] ;[38,39] name[39,40] ||[40,42] !/~[42,43] !/~[43,44] ([44,45] name[45,46] =[46,47] num[47,48] )[48,49] ;[49,50] if[50,52] ([52,53] !/~[53,54] !/~[54,55] !/~[55,56] name[56,57] )[57,58] ;[58,59] if[59,61] ([61,62] !/~[62,63] ([63,64] name[64,65] |[65,66] +/-[66,67] name[67,68] )[68,69] )[69,70] ;[70,71] name[71,78] ([78,79] !/~[79,80] !/~[80,81] name[81,82] )[82,83] ;[83,84] [[84,85] !/~[85,86] name[86,87] ([87,88] )[88,89] ,[89,90] name[90,91] ][91,92] ;[92,93] !/~[93,94] !/~[94,95] name[95,96] ([96,97] )[97,98] ,[98,99] name[99,100] ([100,101] )[101,102] ;[102,103] if[103,105] ([105,106] !/~[106,107] ([107,108] name[108,109] =[109,110] name[110,111] ([111,112] )[112,113] )[113,114] )[114,115] ;[115,116] name[116,117] ([117,118] !/~[118,119] !/~[119,120] name[120,121] )[121,122] ;[122,123] end=123
```

## parses: tree

```
Program[0,123] sourceType="module"
  body[0]: IfStatement[0,13]
    test: UnaryExpression[3,8] prefix operator="!"
      argument: UnaryExpression[4,8] prefix operator="!"
        argument: UnaryExpression[5,8] prefix operator="!"
          argument: UnaryExpression[6,8] prefix operator="!"
            argument: Identifier[7,8] name="a"
    consequent: ExpressionStatement[9,13]
      expression: CallExpression[9,12]
        callee: Identifier[9,10] name="u"
  body[1]: ExpressionStatement[13,19]
    expression: UnaryExpression[13,18] prefix operator="!"
      argument: UnaryExpression[14,18] prefix operator="!"
        argument: UnaryExpression[15,18] prefix operator="!"
          argument: UnaryExpression[16,18] prefix operator="!"
            argument: Identifier[17,18] name="a"
  body[2]: ExpressionStatement[19,26]
    expression: UnaryExpression[19,25] prefix operator="!"
      argument: UnaryExpression[20,25] prefix operator="!"
        argument: UnaryExpression[21,25] prefix operator="!"
          argument: MemberExpression[22,25]
            object: Identifier[22,23] name="a"
            property: Identifier[24,25] name="b"
  body[3]: ExpressionStatement[26,39]
    expression: SequenceExpression[26,38]
      expressions[0]: CallExpression[26,29]
        callee: Identifier[26,27] name="b"
      expressions[1]: UnaryExpression[30,38] prefix operator="!"
        argument: UnaryExpression[31,38] prefix operator="!"
          argument: UnaryExpression[32,38] prefix operator="!"
            argument: AssignmentExpression[34,37] operator="="
              left: Identifier[34,35] name="x"
              right: Literal[36,37] value=1 raw="1"
  body[4]: ExpressionStatement[39,50]
    expression: LogicalExpression[39,49] operator="||"
      left: Identifier[39,40] name="c"
      right: UnaryExpression[42,49] prefix operator="!"
        argument: UnaryExpression[43,49] prefix operator="!"
          argument: AssignmentExpression[45,48] operator="="
            left: Identifier[45,46] name="x"
            right: Literal[47,48] value=1 raw="1"
  body[5]: IfStatement[50,59]
    test: UnaryExpression[53,57] prefix operator="!"
      argument: UnaryExpression[54,57] prefix operator="!"
        argument: UnaryExpression[55,57] prefix operator="!"
          argument: Identifier[56,57] name="d"
    consequent: EmptyStatement[58,59]
  body[6]: IfStatement[59,71]
    test: UnaryExpression[62,69] prefix operator="!"
      argument: BinaryExpression[64,68] operator="|"
        left: Identifier[64,65] name="e"
        right: UnaryExpression[66,68] prefix operator="+"
          argument: Identifier[67,68] name="f"
    consequent: EmptyStatement[70,71]
  body[7]: ExpressionStatement[71,84]
    expression: CallExpression[71,83]
      callee: Identifier[71,78] name="Boolean"
      arguments: UnaryExpression[79,82] prefix operator="!"
        argument: UnaryExpression[80,82] prefix operator="!"
          argument: Identifier[81,82] name="g"
  body[8]: ExpressionStatement[84,93]
    expression: ArrayExpression[84,92]
      elements[0]: UnaryExpression[85,89] prefix operator="!"
        argument: CallExpression[86,89]
          callee: Identifier[86,87] name="h"
      elements[1]: Identifier[90,91] name="i"
  body[9]: ExpressionStatement[93,103]
    expression: SequenceExpression[93,102]
      expressions[0]: UnaryExpression[93,98] prefix operator="!"
        argument: UnaryExpression[94,98] prefix operator="!"
          argument: CallExpression[95,98]
            callee: Identifier[95,96] name="j"
      expressions[1]: CallExpression[99,102]
        callee: Identifier[99,100] name="k"
  body[10]: IfStatement[103,116]
    test: UnaryExpression[106,114] prefix operator="!"
      argument: AssignmentExpression[108,113] operator="="
        left: Identifier[108,109] name="o"
        right: CallExpression[110,113]
          callee: Identifier[110,111] name="l"
    consequent: EmptyStatement[115,116]
  body[11]: ExpressionStatement[116,123]
    expression: CallExpression[116,122]
      callee: Identifier[116,117] name="m"
      arguments: UnaryExpression[118,121] prefix operator="!"
        argument: UnaryExpression[119,121] prefix operator="!"
          argument: Identifier[120,121] name="n"
```

## prints {"mode":"beautify"}: code

```
if (!!!!a) u();
!!!!a;
!!!a.b;
b(), !!!(x = 1);
c || !!(x = 1);
if (!!!d) ;
if (!(e | +f)) ;
Boolean(!!g);
[!h(), i];
!!j(), k();
if (!(o = l())) ;
m(!!n);
```

## prints {"mode":"minify"}: code

```
if(!!!!a)u();!!!!a;!!!a.b;b(),!!!(x=1);c||!!(x=1);if(!!!d);if(!(e|+f));Boolean(!!g);[!h(),i];!!j(),k();if(!(o=l()));m(!!n);
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
a&&u(),a,a.b,b(),x=1,c||(x=1),d,e|+f,g,h(),i,j(),k(),o=l(),m(!!n);
```

## prints {"mode":"copy"}: code

```
if(!!!!a)u();!!!!a;!!!a.b;b(),!!!(x=1);c||!!(x=1);if(!!!d);if(!(e|+f));Boolean(!!g);[!h(),i];!!j(),k();if(!(o=l()));m(!!n);
```
