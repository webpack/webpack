## tokenizes: tokens

```
name[0,1] ++/--[1,3] &&[3,5] false[5,10] &&[10,12] name[12,13] ?[13,14] num[14,15] :[15,16] num[16,17] ;[17,18] name[18,19] ([19,20] )[20,21] &&[21,23] num[23,24] ?[24,25] num[25,26] :[26,27] num[27,28] ;[28,29] ([29,30] name[30,31] ([31,32] )[32,33] ||[33,35] num[35,36] )[36,37] &&[37,39] num[39,40] ;[40,41] name[41,42] ([42,43] )[43,44] ,[44,45] ([45,46] name[46,47] ([47,48] )[48,49] &&[49,51] num[51,52] )[52,53] ||[53,55] num[55,56] ,[56,57] name[57,58] ([58,59] )[59,60] ;[60,61] void[61,65] num[66,67] ?[67,68] name[68,69] =[69,70] num[70,71] :[71,72] num[72,73] ;[73,74] name[74,75] ([75,76] )[76,77] ,[77,78] void[78,82] num[83,84] ?[84,85] name[85,86] =[86,87] num[87,88] :[88,89] num[89,90] ,[90,91] name[91,92] ([92,93] )[93,94] ;[94,95] for[95,98] ([98,99] void[99,103] num[104,105] ?[105,106] name[106,107] =[107,108] num[108,109] :[109,110] num[110,111] ;[111,112] ;[112,113] )[113,114] ;[114,115] end=115
```

## parses: tree

```
Program[0,115] sourceType="module"
  body[0]: ExpressionStatement[0,18]
    expression: ConditionalExpression[0,17]
      test: LogicalExpression[0,13] operator="&&"
        left: LogicalExpression[0,10] operator="&&"
          left: UpdateExpression[0,3] operator="++"
            argument: Identifier[0,1] name="a"
          right: Literal[5,10] value=false raw="false"
        right: Identifier[12,13] name="b"
      consequent: Literal[14,15] value=0 raw="0"
      alternate: Literal[16,17] value=0 raw="0"
  body[1]: ExpressionStatement[18,29]
    expression: ConditionalExpression[18,28]
      test: LogicalExpression[18,24] operator="&&"
        left: CallExpression[18,21]
          callee: Identifier[18,19] name="c"
        right: Literal[23,24] value=0 raw="0"
      consequent: Literal[25,26] value=1 raw="1"
      alternate: Literal[27,28] value=2 raw="2"
  body[2]: ExpressionStatement[29,41]
    expression: LogicalExpression[29,40] operator="&&"
      left: LogicalExpression[30,36] operator="||"
        left: CallExpression[30,33]
          callee: Identifier[30,31] name="d"
        right: Literal[35,36] value=1 raw="1"
      right: Literal[39,40] value=2 raw="2"
  body[3]: ExpressionStatement[41,61]
    expression: SequenceExpression[41,60]
      expressions[0]: CallExpression[41,44]
        callee: Identifier[41,42] name="e"
      expressions[1]: LogicalExpression[45,56] operator="||"
        left: LogicalExpression[46,52] operator="&&"
          left: CallExpression[46,49]
            callee: Identifier[46,47] name="f"
          right: Literal[51,52] value=0 raw="0"
        right: Literal[55,56] value=2 raw="2"
      expressions[2]: CallExpression[57,60]
        callee: Identifier[57,58] name="g"
  body[4]: ExpressionStatement[61,74]
    expression: ConditionalExpression[61,73]
      test: UnaryExpression[61,67] prefix operator="void"
        argument: Literal[66,67] value=0 raw="0"
      consequent: AssignmentExpression[68,71] operator="="
        left: Identifier[68,69] name="h"
        right: Literal[70,71] value=1 raw="1"
      alternate: Literal[72,73] value=0 raw="0"
  body[5]: ExpressionStatement[74,95]
    expression: SequenceExpression[74,94]
      expressions[0]: CallExpression[74,77]
        callee: Identifier[74,75] name="i"
      expressions[1]: ConditionalExpression[78,90]
        test: UnaryExpression[78,84] prefix operator="void"
          argument: Literal[83,84] value=0 raw="0"
        consequent: AssignmentExpression[85,88] operator="="
          left: Identifier[85,86] name="j"
          right: Literal[87,88] value=1 raw="1"
        alternate: Literal[89,90] value=0 raw="0"
      expressions[2]: CallExpression[91,94]
        callee: Identifier[91,92] name="k"
  body[6]: ForStatement[95,115]
    init: ConditionalExpression[99,111]
      test: UnaryExpression[99,105] prefix operator="void"
        argument: Literal[104,105] value=0 raw="0"
      consequent: AssignmentExpression[106,109] operator="="
        left: Identifier[106,107] name="l"
        right: Literal[108,109] value=1 raw="1"
      alternate: Literal[110,111] value=0 raw="0"
    body: EmptyStatement[114,115]
```

## prints {"mode":"beautify"}: code

```
a++ && false && b ? 0 : 0;
c() && 0 ? 1 : 2;
(d() || 1) && 2;
e(), f() && 0 || 2, g();
void 0 ? h = 1 : 0;
i(), void 0 ? j = 1 : 0, k();
for (void 0 ? l = 1 : 0; ;) ;
```

## prints {"mode":"minify"}: code

```
a++&&false&&b?0:0;c()&&0?1:2;(d()||1)&&2;e(),f()&&0||2,g();void 0?h=1:0;i(),void 0?j=1:0,k();for(void 0?l=1:0;;);
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
a++,c(),d(),e(),f(),g(),i(),k();for(;;);
```

## prints {"mode":"copy"}: code

```
a++&&false&&b?0:0;c()&&0?1:2;(d()||1)&&2;e(),(f()&&0)||2,g();void 0?h=1:0;i(),void 0?j=1:0,k();for(void 0?l=1:0;;);
```
