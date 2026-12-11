## tokenizes: tokens

```
name[0,1] =[1,2] !/~[2,3] !/~[3,4] ([4,5] !/~[5,6] name[6,7] &&[7,9] name[9,10] )[10,11] ;[11,12] name[12,13] =[13,14] !/~[14,15] !/~[15,16] ([16,17] !/~[17,18] name[18,19] ||[19,21] name[21,22] )[22,23] ;[23,24] name[24,25] =[25,26] !/~[26,27] !/~[27,28] ([28,29] name[29,30] &&[30,32] !/~[32,33] name[33,34] )[34,35] ;[35,36] name[36,37] =[37,38] !/~[38,39] !/~[39,40] ([40,41] name[41,42] ||[42,44] !/~[44,45] name[45,46] )[46,47] ;[47,48] name[48,49] =[49,50] !/~[50,51] !/~[51,52] ([52,53] !/~[53,54] name[54,55] &&[55,57] !/~[57,58] name[58,59] )[59,60] ;[60,61] name[61,62] =[62,63] !/~[63,64] !/~[64,65] ([65,66] !/~[66,67] name[67,68] ||[68,70] !/~[70,71] name[71,72] )[72,73] ;[73,74] name[74,75] =[75,76] !/~[76,77] !/~[77,78] ([78,79] !/~[79,80] name[80,81] &&[81,83] name[83,84] .[84,85] name[85,86] )[86,87] ;[87,88] name[88,89] =[89,90] !/~[90,91] !/~[91,92] ([92,93] !/~[93,94] ([94,95] name[95,96] ,[96,97] name[97,98] )[98,99] &&[99,101] name[101,102] )[102,103] ;[103,104] name[104,105] =[105,106] !/~[106,107] !/~[107,108] ([108,109] !/~[109,110] ++/--[110,112] name[112,113] &&[113,115] name[115,116] )[116,117] ;[117,118] name[118,119] =[119,120] [[120,121] !/~[121,122] !/~[122,123] ([123,124] !/~[124,125] name[125,126] &&[126,128] name[128,129] )[129,130] ][130,131] ;[131,132] name[132,133] =[133,134] +/-[134,135] !/~[135,136] !/~[136,137] ([137,138] !/~[138,139] name[139,140] &&[140,142] name[142,143] )[143,144] ;[144,145] name[145,146] =[146,147] !/~[147,148] !/~[148,149] ([149,150] !/~[150,151] name[151,152] ??[152,154] name[154,155] )[155,156] ;[156,157] name[157,158] =[158,159] !/~[159,160] ([160,161] num[161,162] ||[162,164] !/~[164,165] name[165,166] )[166,167] ;[167,168] name[168,169] =[169,170] !/~[170,171] !/~[171,172] ([172,173] num[173,174] &&[174,176] ([176,177] name[177,178] </>/<=/>=[178,179] name[179,180] )[180,181] )[181,182] ;[182,183] name[183,184] =[184,185] !/~[185,186] ([186,187] num[187,188] ?[188,189] !/~[189,190] name[190,191] :[191,192] name[192,193] )[193,194] end=194
```

## parses: tree

```
Program[0,194] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,11] operator="="
      left: Identifier[0,1] name="a"
      right: UnaryExpression[2,11] prefix operator="!"
        argument: UnaryExpression[3,11] prefix operator="!"
          argument: LogicalExpression[5,10] operator="&&"
            left: UnaryExpression[5,7] prefix operator="!"
              argument: Identifier[6,7] name="b"
            right: Identifier[9,10] name="c"
  body[1]: ExpressionStatement[12,24]
    expression: AssignmentExpression[12,23] operator="="
      left: Identifier[12,13] name="a"
      right: UnaryExpression[14,23] prefix operator="!"
        argument: UnaryExpression[15,23] prefix operator="!"
          argument: LogicalExpression[17,22] operator="||"
            left: UnaryExpression[17,19] prefix operator="!"
              argument: Identifier[18,19] name="b"
            right: Identifier[21,22] name="c"
  body[2]: ExpressionStatement[24,36]
    expression: AssignmentExpression[24,35] operator="="
      left: Identifier[24,25] name="a"
      right: UnaryExpression[26,35] prefix operator="!"
        argument: UnaryExpression[27,35] prefix operator="!"
          argument: LogicalExpression[29,34] operator="&&"
            left: Identifier[29,30] name="b"
            right: UnaryExpression[32,34] prefix operator="!"
              argument: Identifier[33,34] name="c"
  body[3]: ExpressionStatement[36,48]
    expression: AssignmentExpression[36,47] operator="="
      left: Identifier[36,37] name="a"
      right: UnaryExpression[38,47] prefix operator="!"
        argument: UnaryExpression[39,47] prefix operator="!"
          argument: LogicalExpression[41,46] operator="||"
            left: Identifier[41,42] name="b"
            right: UnaryExpression[44,46] prefix operator="!"
              argument: Identifier[45,46] name="c"
  body[4]: ExpressionStatement[48,61]
    expression: AssignmentExpression[48,60] operator="="
      left: Identifier[48,49] name="a"
      right: UnaryExpression[50,60] prefix operator="!"
        argument: UnaryExpression[51,60] prefix operator="!"
          argument: LogicalExpression[53,59] operator="&&"
            left: UnaryExpression[53,55] prefix operator="!"
              argument: Identifier[54,55] name="b"
            right: UnaryExpression[57,59] prefix operator="!"
              argument: Identifier[58,59] name="c"
  body[5]: ExpressionStatement[61,74]
    expression: AssignmentExpression[61,73] operator="="
      left: Identifier[61,62] name="a"
      right: UnaryExpression[63,73] prefix operator="!"
        argument: UnaryExpression[64,73] prefix operator="!"
          argument: LogicalExpression[66,72] operator="||"
            left: UnaryExpression[66,68] prefix operator="!"
              argument: Identifier[67,68] name="b"
            right: UnaryExpression[70,72] prefix operator="!"
              argument: Identifier[71,72] name="c"
  body[6]: ExpressionStatement[74,88]
    expression: AssignmentExpression[74,87] operator="="
      left: Identifier[74,75] name="a"
      right: UnaryExpression[76,87] prefix operator="!"
        argument: UnaryExpression[77,87] prefix operator="!"
          argument: LogicalExpression[79,86] operator="&&"
            left: UnaryExpression[79,81] prefix operator="!"
              argument: Identifier[80,81] name="b"
            right: MemberExpression[83,86]
              object: Identifier[83,84] name="c"
              property: Identifier[85,86] name="d"
  body[7]: ExpressionStatement[88,104]
    expression: AssignmentExpression[88,103] operator="="
      left: Identifier[88,89] name="a"
      right: UnaryExpression[90,103] prefix operator="!"
        argument: UnaryExpression[91,103] prefix operator="!"
          argument: LogicalExpression[93,102] operator="&&"
            left: UnaryExpression[93,99] prefix operator="!"
              argument: SequenceExpression[95,98]
                expressions[0]: Identifier[95,96] name="b"
                expressions[1]: Identifier[97,98] name="c"
            right: Identifier[101,102] name="d"
  body[8]: ExpressionStatement[104,118]
    expression: AssignmentExpression[104,117] operator="="
      left: Identifier[104,105] name="a"
      right: UnaryExpression[106,117] prefix operator="!"
        argument: UnaryExpression[107,117] prefix operator="!"
          argument: LogicalExpression[109,116] operator="&&"
            left: UnaryExpression[109,113] prefix operator="!"
              argument: UpdateExpression[110,113] prefix operator="--"
                argument: Identifier[112,113] name="b"
            right: Identifier[115,116] name="c"
  body[9]: ExpressionStatement[118,132]
    expression: AssignmentExpression[118,131] operator="="
      left: Identifier[118,119] name="x"
      right: ArrayExpression[120,131]
        elements: UnaryExpression[121,130] prefix operator="!"
          argument: UnaryExpression[122,130] prefix operator="!"
            argument: LogicalExpression[124,129] operator="&&"
              left: UnaryExpression[124,126] prefix operator="!"
                argument: Identifier[125,126] name="b"
              right: Identifier[128,129] name="c"
  body[10]: ExpressionStatement[132,145]
    expression: AssignmentExpression[132,144] operator="="
      left: Identifier[132,133] name="x"
      right: UnaryExpression[134,144] prefix operator="-"
        argument: UnaryExpression[135,144] prefix operator="!"
          argument: UnaryExpression[136,144] prefix operator="!"
            argument: LogicalExpression[138,143] operator="&&"
              left: UnaryExpression[138,140] prefix operator="!"
                argument: Identifier[139,140] name="b"
              right: Identifier[142,143] name="c"
  body[11]: ExpressionStatement[145,157]
    expression: AssignmentExpression[145,156] operator="="
      left: Identifier[145,146] name="a"
      right: UnaryExpression[147,156] prefix operator="!"
        argument: UnaryExpression[148,156] prefix operator="!"
          argument: LogicalExpression[150,155] operator="??"
            left: UnaryExpression[150,152] prefix operator="!"
              argument: Identifier[151,152] name="b"
            right: Identifier[154,155] name="c"
  body[12]: ExpressionStatement[157,168]
    expression: AssignmentExpression[157,167] operator="="
      left: Identifier[157,158] name="a"
      right: UnaryExpression[159,167] prefix operator="!"
        argument: LogicalExpression[161,166] operator="||"
          left: Literal[161,162] value=0 raw="0"
          right: UnaryExpression[164,166] prefix operator="!"
            argument: Identifier[165,166] name="b"
  body[13]: ExpressionStatement[168,183]
    expression: AssignmentExpression[168,182] operator="="
      left: Identifier[168,169] name="a"
      right: UnaryExpression[170,182] prefix operator="!"
        argument: UnaryExpression[171,182] prefix operator="!"
          argument: LogicalExpression[173,181] operator="&&"
            left: Literal[173,174] value=1 raw="1"
            right: BinaryExpression[177,180] operator="<"
              left: Identifier[177,178] name="b"
              right: Identifier[179,180] name="c"
  body[14]: ExpressionStatement[183,194]
    expression: AssignmentExpression[183,194] operator="="
      left: Identifier[183,184] name="a"
      right: UnaryExpression[185,194] prefix operator="!"
        argument: ConditionalExpression[187,193]
          test: Literal[187,188] value=1 raw="1"
          consequent: UnaryExpression[189,191] prefix operator="!"
            argument: Identifier[190,191] name="b"
          alternate: Identifier[192,193] name="c"
```

## prints {"mode":"beautify"}: code

```
a = !!(!b && c);
a = !!(!b || c);
a = !!(b && !c);
a = !!(b || !c);
a = !!(!b && !c);
a = !!(!b || !c);
a = !!(!b && c.d);
a = !!(!(b, c) && d);
a = !!(!--b && c);
x = [!!(!b && c)];
x = -!!(!b && c);
a = !!(!b ?? c);
a = !(0 || !b);
a = !!(1 && b < c);
a = !(1 ? !b : c);
```

## prints {"mode":"minify"}: code

```
a=!!(!b&&c);a=!!(!b||c);a=!!(b&&!c);a=!!(b||!c);a=!!(!b&&!c);a=!!(!b||!c);a=!!(!b&&c.d);a=!!(!(b,c)&&d);a=!!(!--b&&c);x=[!!(!b&&c)];x=-!!(!b&&c);a=!!(!b??c);a=!(0||!b);a=!!(1&&b<c);a=!(1?!b:c);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a=!(b||!c),a=!(b&&!c),a=!(!b||c),a=!(!b&&c),a=!(b||c),a=!(b&&c),a=!(b||!c.d),a=!((b,c)||!d),a=!(--b||!c),x=[!(b||!c)],x=-!(b||!c),a=!b,a=!!b,a=b<c,a=!!b;
```

## prints {"mode":"copy"}: code

```
a=!!(!b&&c);a=!!(!b||c);a=!!(b&&!c);a=!!(b||!c);a=!!(!b&&!c);a=!!(!b||!c);a=!!(!b&&c.d);a=!!(!(b,c)&&d);a=!!(!--b&&c);x=[!!(!b&&c)];x=-!!(!b&&c);a=!!(!b??c);a=!(0||!b);a=!!(1&&(b<c));a=!(1?!b:c)
```
