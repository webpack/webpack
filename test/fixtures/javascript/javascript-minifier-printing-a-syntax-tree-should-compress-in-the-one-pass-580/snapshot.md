## tokenizes: tokens

```
name[0,1] ?[1,2] name[2,3] :[3,4] ([4,5] name[5,6] ,[6,7] name[7,8] )[8,9] ;[9,10] name[10,11] ?[11,12] ([12,13] name[13,14] ,[14,15] name[15,16] )[16,17] :[17,18] name[18,19] ;[19,20] name[20,21] ?[21,22] name[22,23] ||[23,25] name[25,26] :[26,27] name[27,28] ;[28,29] name[29,30] =[30,31] name[31,32] ?[32,33] ([33,34] name[34,35] =[35,36] num[36,37] )[37,38] ||[38,40] name[40,41] :[41,42] name[42,43] ;[43,44] name[44,45] =[45,46] name[46,47] ?[47,48] name[48,49] &&[49,51] name[51,52] ||[52,54] name[54,55] :[55,56] name[56,57] ;[57,58] name[58,59] ([59,60] name[60,61] ?[61,62] name[62,63] :[63,64] ([64,65] name[65,66] ,[66,67] name[67,68] )[68,69] )[69,70] ;[70,71] name[71,72] =[72,73] ([73,74] name[74,75] ?[75,76] name[76,77] :[77,78] ([78,79] name[79,80] ,[80,81] name[81,82] )[82,83] )[83,84] .[84,85] name[85,86] ;[86,87] name[87,88] ?[88,89] name[89,90] :[90,91] ([91,92] name[92,93] ([93,94] )[94,95] ,[95,96] name[96,97] )[97,98] ;[98,99] ([99,100] name[100,101] ?[101,102] name[102,103] :[103,104] ([104,105] name[105,106] ,[106,107] name[107,108] )[108,109] )[109,110] `[110,111] template[111,111] `[111,112] ;[112,113] name[113,114] =[114,115] ([115,116] name[116,117] ,[117,118] name[118,119] )[119,120] ?[120,121] name[121,122] :[122,123] ([123,124] name[124,125] ,[125,126] name[126,127] )[127,128] ;[128,129] name[129,130] ??[130,132] name[132,133] ?[133,134] name[134,135] :[135,136] ([136,137] name[137,138] ,[138,139] name[139,140] )[140,141] end=141
```

## parses: tree

```
Program[0,141] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: ConditionalExpression[0,9]
      test: Identifier[0,1] name="a"
      consequent: Identifier[2,3] name="c"
      alternate: SequenceExpression[5,8]
        expressions[0]: Identifier[5,6] name="b"
        expressions[1]: Identifier[7,8] name="c"
  body[1]: ExpressionStatement[10,20]
    expression: ConditionalExpression[10,19]
      test: Identifier[10,11] name="a"
      consequent: SequenceExpression[13,16]
        expressions[0]: Identifier[13,14] name="b"
        expressions[1]: Identifier[15,16] name="c"
      alternate: Identifier[18,19] name="c"
  body[2]: ExpressionStatement[20,29]
    expression: ConditionalExpression[20,28]
      test: Identifier[20,21] name="a"
      consequent: LogicalExpression[22,26] operator="||"
        left: Identifier[22,23] name="b"
        right: Identifier[25,26] name="c"
      alternate: Identifier[27,28] name="c"
  body[3]: ExpressionStatement[29,44]
    expression: AssignmentExpression[29,43] operator="="
      left: Identifier[29,30] name="x"
      right: ConditionalExpression[31,43]
        test: Identifier[31,32] name="a"
        consequent: LogicalExpression[33,41] operator="||"
          left: AssignmentExpression[34,37] operator="="
            left: Identifier[34,35] name="y"
            right: Literal[36,37] value=1 raw="1"
          right: Identifier[40,41] name="c"
        alternate: Identifier[42,43] name="c"
  body[4]: ExpressionStatement[44,58]
    expression: AssignmentExpression[44,57] operator="="
      left: Identifier[44,45] name="x"
      right: ConditionalExpression[46,57]
        test: Identifier[46,47] name="a"
        consequent: LogicalExpression[48,55] operator="||"
          left: LogicalExpression[48,52] operator="&&"
            left: Identifier[48,49] name="b"
            right: Identifier[51,52] name="d"
          right: Identifier[54,55] name="c"
        alternate: Identifier[56,57] name="c"
  body[5]: ExpressionStatement[58,71]
    expression: CallExpression[58,70]
      callee: Identifier[58,59] name="f"
      arguments: ConditionalExpression[60,69]
        test: Identifier[60,61] name="a"
        consequent: Identifier[62,63] name="c"
        alternate: SequenceExpression[65,68]
          expressions[0]: Identifier[65,66] name="b"
          expressions[1]: Identifier[67,68] name="c"
  body[6]: ExpressionStatement[71,87]
    expression: AssignmentExpression[71,86] operator="="
      left: Identifier[71,72] name="x"
      right: MemberExpression[73,86]
        object: ConditionalExpression[74,83]
          test: Identifier[74,75] name="a"
          consequent: Identifier[76,77] name="c"
          alternate: SequenceExpression[79,82]
            expressions[0]: Identifier[79,80] name="b"
            expressions[1]: Identifier[81,82] name="c"
        property: Identifier[85,86] name="y"
  body[7]: ExpressionStatement[87,99]
    expression: ConditionalExpression[87,98]
      test: Identifier[87,88] name="a"
      consequent: Identifier[89,90] name="c"
      alternate: SequenceExpression[92,97]
        expressions[0]: CallExpression[92,95]
          callee: Identifier[92,93] name="f"
        expressions[1]: Identifier[96,97] name="c"
  body[8]: ExpressionStatement[99,113]
    expression: TaggedTemplateExpression[99,112]
      tag: ConditionalExpression[100,109]
        test: Identifier[100,101] name="a"
        consequent: Identifier[102,103] name="c"
        alternate: SequenceExpression[105,108]
          expressions[0]: Identifier[105,106] name="b"
          expressions[1]: Identifier[107,108] name="c"
      quasi: TemplateLiteral[110,112]
        quasis: TemplateElement[111,111] value={"raw":"","cooked":""} tail
  body[9]: ExpressionStatement[113,129]
    expression: AssignmentExpression[113,128] operator="="
      left: Identifier[113,114] name="x"
      right: ConditionalExpression[115,128]
        test: SequenceExpression[116,119]
          expressions[0]: Identifier[116,117] name="a"
          expressions[1]: Identifier[118,119] name="b"
        consequent: Identifier[121,122] name="c"
        alternate: SequenceExpression[124,127]
          expressions[0]: Identifier[124,125] name="d"
          expressions[1]: Identifier[126,127] name="c"
  body[10]: ExpressionStatement[129,141]
    expression: ConditionalExpression[129,141]
      test: LogicalExpression[129,133] operator="??"
        left: Identifier[129,130] name="a"
        right: Identifier[132,133] name="b"
      consequent: Identifier[134,135] name="c"
      alternate: SequenceExpression[137,140]
        expressions[0]: Identifier[137,138] name="d"
        expressions[1]: Identifier[139,140] name="c"
```

## prints {"mode":"beautify"}: code

```
a ? c : (b, c);
a ? (b, c) : c;
a ? b || c : c;
x = a ? (y = 1) || c : c;
x = a ? b && d || c : c;
f(a ? c : (b, c));
x = (a ? c : (b, c)).y;
a ? c : (f(), c);
(a ? c : (b, c))``;
x = (a, b) ? c : (d, c);
a ?? b ? c : (d, c);
```

## prints {"mode":"minify"}: code

```
a?c:(b,c);a?(b,c):c;a?b||c:c;x=a?(y=1)||c:c;x=a?b&&d||c:c;f(a?c:(b,c));x=(a?c:(b,c)).y;a?c:(f(),c);(a?c:(b,c))``;x=(a,b)?c:(d,c);a??b?c:(d,c);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a||b,c,a&&b,c,a&&b||c,x=a?y=1:c,x=a&&b&&d||c,f((a||b,c)),x=(a||b,c).y,a||f(),c,(a||b,c)``,x=((a,b)||d,c),(a??b)||d,c;
```

## prints {"mode":"copy"}: code

```
a?c:(b,c);a?(b,c):c;a?b||c:c;x=a?(y=1)||c:c;x=a?b&&d||c:c;f(a?c:(b,c));x=(a?c:(b,c)).y;a?c:(f(),c);(a?c:(b,c))``;x=(a,b)?c:(d,c);a??b?c:(d,c)
```
