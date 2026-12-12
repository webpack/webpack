## tokenizes: tokens

```
name[0,1] ([1,2] ([2,3] name[3,4] ([4,5] )[5,6] ||[6,8] !/~[8,9] num[9,10] )[10,11] &&[11,13] name[13,14] ([14,15] )[15,16] )[16,17] ;[17,18] name[18,19] ([19,20] ([20,21] name[21,22] ([22,23] )[23,24] &&[24,26] num[26,27] )[27,28] ||[28,30] name[30,31] ([31,32] )[32,33] )[33,34] ;[34,35] name[35,36] ([36,37] ([37,38] name[38,39] ([39,40] )[40,41] &&[41,43] num[43,44] )[44,45] &&[45,47] name[47,48] ([48,49] )[49,50] )[50,51] ;[51,52] name[52,53] ([53,54] name[54,55] ([55,56] )[56,57] &&[57,59] !/~[59,60] num[60,61] &&[61,63] name[63,64] )[64,65] ;[65,66] name[66,67] ([67,68] name[68,69] &&[69,71] num[71,72] &&[72,74] name[74,75] )[75,76] ;[76,77] name[77,78] ([78,79] name[79,80] ||[80,82] num[82,83] ||[83,85] null[85,89] )[89,90] ;[90,91] name[91,92] ([92,93] name[93,94] &&[94,96] string[96,99|97,98]="x" &&[99,101] name[101,102] )[102,103] ;[103,104] name[104,105] ([105,106] name[106,109] &&[109,111] false[111,116] ?[116,117] name[117,118] ([118,119] )[119,120] :[120,121] name[121,122] ([122,123] )[123,124] )[124,125] ;[125,126] name[126,127] ([127,128] typeof[128,134] name[135,136] ([136,137] )[137,138] ?[138,139] name[139,140] :[140,141] name[141,142] )[142,143] ;[143,144] name[144,145] =[145,146] void[146,150] num[151,152] ||[152,154] name[154,155] ;[155,156] ([156,157] name[157,158] ([158,159] )[159,160] ||[160,162] !/~[162,163] num[163,164] )[164,165] &&[165,167] name[167,168] ([168,169] )[169,170] end=170
```

## parses: tree

```
Program[0,170] sourceType="module"
  body[0]: ExpressionStatement[0,18]
    expression: CallExpression[0,17]
      callee: Identifier[0,1] name="f"
      arguments: LogicalExpression[2,16] operator="&&"
        left: LogicalExpression[3,10] operator="||"
          left: CallExpression[3,6]
            callee: Identifier[3,4] name="x"
          right: UnaryExpression[8,10] prefix operator="!"
            argument: Literal[9,10] value=0 raw="0"
        right: CallExpression[13,16]
          callee: Identifier[13,14] name="y"
  body[1]: ExpressionStatement[18,35]
    expression: CallExpression[18,34]
      callee: Identifier[18,19] name="f"
      arguments: LogicalExpression[20,33] operator="||"
        left: LogicalExpression[21,27] operator="&&"
          left: CallExpression[21,24]
            callee: Identifier[21,22] name="x"
          right: Literal[26,27] value=0 raw="0"
        right: CallExpression[30,33]
          callee: Identifier[30,31] name="y"
  body[2]: ExpressionStatement[35,52]
    expression: CallExpression[35,51]
      callee: Identifier[35,36] name="f"
      arguments: LogicalExpression[37,50] operator="&&"
        left: LogicalExpression[38,44] operator="&&"
          left: CallExpression[38,41]
            callee: Identifier[38,39] name="x"
          right: Literal[43,44] value=0 raw="0"
        right: CallExpression[47,50]
          callee: Identifier[47,48] name="y"
  body[3]: ExpressionStatement[52,66]
    expression: CallExpression[52,65]
      callee: Identifier[52,53] name="f"
      arguments: LogicalExpression[54,64] operator="&&"
        left: LogicalExpression[54,61] operator="&&"
          left: CallExpression[54,57]
            callee: Identifier[54,55] name="x"
          right: UnaryExpression[59,61] prefix operator="!"
            argument: Literal[60,61] value=0 raw="0"
        right: Identifier[63,64] name="y"
  body[4]: ExpressionStatement[66,77]
    expression: CallExpression[66,76]
      callee: Identifier[66,67] name="f"
      arguments: LogicalExpression[68,75] operator="&&"
        left: LogicalExpression[68,72] operator="&&"
          left: Identifier[68,69] name="a"
          right: Literal[71,72] value=1 raw="1"
        right: Identifier[74,75] name="b"
  body[5]: ExpressionStatement[77,91]
    expression: CallExpression[77,90]
      callee: Identifier[77,78] name="f"
      arguments: LogicalExpression[79,89] operator="||"
        left: LogicalExpression[79,83] operator="||"
          left: Identifier[79,80] name="a"
          right: Literal[82,83] value=0 raw="0"
        right: Literal[85,89] raw="null"
  body[6]: ExpressionStatement[91,104]
    expression: CallExpression[91,103]
      callee: Identifier[91,92] name="f"
      arguments: LogicalExpression[93,102] operator="&&"
        left: LogicalExpression[93,99] operator="&&"
          left: Identifier[93,94] name="a"
          right: Literal[96,99] value="x" raw="\"x\""
        right: Identifier[101,102] name="b"
  body[7]: ExpressionStatement[104,126]
    expression: CallExpression[104,125]
      callee: Identifier[104,105] name="f"
      arguments: ConditionalExpression[106,124]
        test: LogicalExpression[106,116] operator="&&"
          left: Identifier[106,109] name="foo"
          right: Literal[111,116] value=false raw="false"
        consequent: CallExpression[117,120]
          callee: Identifier[117,118] name="a"
        alternate: CallExpression[121,124]
          callee: Identifier[121,122] name="b"
  body[8]: ExpressionStatement[126,144]
    expression: CallExpression[126,143]
      callee: Identifier[126,127] name="f"
      arguments: ConditionalExpression[128,142]
        test: UnaryExpression[128,138] prefix operator="typeof"
          argument: CallExpression[135,138]
            callee: Identifier[135,136] name="g"
        consequent: Identifier[139,140] name="a"
        alternate: Identifier[141,142] name="b"
  body[9]: ExpressionStatement[144,156]
    expression: AssignmentExpression[144,155] operator="="
      left: Identifier[144,145] name="x"
      right: LogicalExpression[146,155] operator="||"
        left: UnaryExpression[146,152] prefix operator="void"
          argument: Literal[151,152] value=0 raw="0"
        right: Identifier[154,155] name="c"
  body[10]: ExpressionStatement[156,170]
    expression: LogicalExpression[156,170] operator="&&"
      left: LogicalExpression[157,164] operator="||"
        left: CallExpression[157,160]
          callee: Identifier[157,158] name="x"
        right: UnaryExpression[162,164] prefix operator="!"
          argument: Literal[163,164] value=0 raw="0"
      right: CallExpression[167,170]
        callee: Identifier[167,168] name="y"
```

## prints {"mode":"beautify"}: code

```
f((x() || !0) && y());
f(x() && 0 || y());
f(x() && 0 && y());
f(x() && !0 && y);
f(a && 1 && b);
f(a || 0 || null);
f(a && "x" && b);
f(foo && false ? a() : b());
f(typeof g() ? a : b);
x = void 0 || c;
(x() || !0) && y();
```

## prints {"mode":"minify"}: code

```
f((x()||!0)&&y());f(x()&&0||y());f(x()&&0&&y());f(x()&&!0&&y);f(a&&1&&b);f(a||0||null);f(a&&"x"&&b);f(foo&&false?a():b());f(typeof g()?a:b);x=void 0||c;(x()||!0)&&y();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
f((x(),y())),f(x()&&0||y()),f(x()&&0),f(x()&&y),f(a&&b),f(a||null),f(a&&b),f((foo,b())),f((g(),a)),(x=c)(),y();
```

## prints {"mode":"copy"}: code

```
f((x()||!0)&&y());f((x()&&0)||y());f((x()&&0)&&y());f(x()&&!0&&y);f(a&&1&&b);f(a||0||null);f(a&&"x"&&b);f(foo&&false?a():b());f(typeof g()?a:b);x=void 0||c;(x()||!0)&&y()
```
