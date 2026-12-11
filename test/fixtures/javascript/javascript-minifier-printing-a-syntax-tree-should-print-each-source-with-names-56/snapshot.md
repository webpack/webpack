## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] name[4,5] )[5,6] +/-[7,8] name[9,10] ;[10,11] +/-[12,13] ([13,14] name[14,15] +/-[16,17] name[18,19] )[19,20] ;[20,21] ([22,23] name[23,24] +/-[25,26] name[27,28] )[28,29] .[29,30] name[30,31] ;[31,32] ([33,34] name[34,35] +/-[36,37] name[38,39] )[39,40] ([40,41] )[41,42] ;[42,43] name[44,45] ??[46,48] ([49,50] name[50,51] &&[52,54] name[55,56] )[56,57] ;[57,58] ([59,60] name[60,61] ||[62,64] name[65,66] )[66,67] ??[68,70] name[71,72] ;[72,73] name[74,75] +/-[76,77] ([78,79] name[79,80] +/-[81,82] name[83,84] )[84,85] ;[85,86] ([87,88] name[88,89] **[90,92] name[93,94] )[94,95] **[96,98] name[99,100] ;[100,101] name[102,103] **[104,106] name[107,108] **[109,111] name[112,113] ;[113,114] name[115,116] *[117,118] ([119,120] name[120,121] +/-[122,123] name[124,125] )[125,126] ;[126,127] ([128,129] name[129,130] =[131,132] name[133,134] )[134,135] +/-[136,137] name[138,139] ;[139,140] end=140
```

## parses: tree

```
Program[0,140] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: BinaryExpression[0,10] operator="+"
      left: SequenceExpression[1,5]
        expressions[0]: Identifier[1,2] name="a"
        expressions[1]: Identifier[4,5] name="b"
      right: Identifier[9,10] name="c"
  body[1]: ExpressionStatement[12,21]
    expression: UnaryExpression[12,20] prefix operator="-"
      argument: BinaryExpression[14,19] operator="+"
        left: Identifier[14,15] name="a"
        right: Identifier[18,19] name="b"
  body[2]: ExpressionStatement[22,32]
    expression: MemberExpression[22,31]
      object: BinaryExpression[23,28] operator="+"
        left: Identifier[23,24] name="a"
        right: Identifier[27,28] name="b"
      property: Identifier[30,31] name="c"
  body[3]: ExpressionStatement[33,43]
    expression: CallExpression[33,42]
      callee: BinaryExpression[34,39] operator="+"
        left: Identifier[34,35] name="a"
        right: Identifier[38,39] name="b"
  body[4]: ExpressionStatement[44,58]
    expression: LogicalExpression[44,57] operator="??"
      left: Identifier[44,45] name="a"
      right: LogicalExpression[50,56] operator="&&"
        left: Identifier[50,51] name="b"
        right: Identifier[55,56] name="c"
  body[5]: ExpressionStatement[59,73]
    expression: LogicalExpression[59,72] operator="??"
      left: LogicalExpression[60,66] operator="||"
        left: Identifier[60,61] name="a"
        right: Identifier[65,66] name="b"
      right: Identifier[71,72] name="c"
  body[6]: ExpressionStatement[74,86]
    expression: BinaryExpression[74,85] operator="-"
      left: Identifier[74,75] name="a"
      right: BinaryExpression[79,84] operator="-"
        left: Identifier[79,80] name="b"
        right: Identifier[83,84] name="c"
  body[7]: ExpressionStatement[87,101]
    expression: BinaryExpression[87,100] operator="**"
      left: BinaryExpression[88,94] operator="**"
        left: Identifier[88,89] name="a"
        right: Identifier[93,94] name="b"
      right: Identifier[99,100] name="c"
  body[8]: ExpressionStatement[102,114]
    expression: BinaryExpression[102,113] operator="**"
      left: Identifier[102,103] name="a"
      right: BinaryExpression[107,113] operator="**"
        left: Identifier[107,108] name="b"
        right: Identifier[112,113] name="c"
  body[9]: ExpressionStatement[115,127]
    expression: BinaryExpression[115,126] operator="*"
      left: Identifier[115,116] name="a"
      right: BinaryExpression[120,125] operator="+"
        left: Identifier[120,121] name="b"
        right: Identifier[124,125] name="c"
  body[10]: ExpressionStatement[128,140]
    expression: BinaryExpression[128,139] operator="+"
      left: AssignmentExpression[129,134] operator="="
        left: Identifier[129,130] name="a"
        right: Identifier[133,134] name="b"
      right: Identifier[138,139] name="c"
```

## prints {"mode":"beautify"}: code

```
(a, b) + c;
-(a + b);
(a + b).c;
(a + b)();
a ?? (b && c);
(a || b) ?? c;
a - (b - c);
(a ** b) ** c;
a ** (b ** c);
a * (b + c);
(a = b) + c;
```

## prints {"mode":"minify"}: code

```
(a,b)+c;-(a+b);(a+b).c;(a+b)();a??(b&&c);(a||b)??c;a-(b-c);(a**b)**c;a**(b**c);a*(b+c);(a=b)+c;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
a,b+c,-(a+b),(a+b).c,(a+b)(),a??(b&&c),(a||b)??c,a-(b-c),(a**b)**c,a**(b**c),a*(b+c),(a=b)+c;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
a,b+c,-(a+b),(a+b).c,(a+b)(),a??(b&&c),(a||b)??c,a-(b-c),(a**b)**c,a**(b**c),a*(b+c),(a=b)+c;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
a,b+c,-(a+b),(a+b).c,(a+b)(),a??(b&&c),(a||b)??c,a-(b-c),(a**b)**c,a**(b**c),a*(b+c),(a=b)+c;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
a,b+c,-(a+b),(a+b).c,(a+b)(),a??(b&&c),(a||b)??c,a-(b-c),(a**b)**c,a**(b**c),a*(b+c),(a=b)+c

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
a,b+c,-(a+b),(a+b).c,(a+b)(),a??(b&&c),(a||b)??c,a-(b-c),(a**b)**c,a**(b**c),a*(b+c),(a=b)+c;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
a,b+c,-(a+b),(a+b).c,(a+b)(),a??(b&&c),(a||b)??c,a-(b-c),(a**b)**c,a**(b**c),a*(b+c),(a=b)+c;
```

## prints {"mode":"copy"}: code

```
(a, b) + c; -(a + b); (a + b).c; (a + b)(); a ?? (b && c); (a || b) ?? c; a - (b - c); (a ** b) ** c; a ** b ** c; a * (b + c); (a = b) + c;
```
