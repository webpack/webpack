## tokenizes: tokens

```
([0,1] name[1,2] ?[2,3] true[3,7] :[7,8] false[8,13] )[13,14] &&[14,16] name[16,17] ([17,18] )[18,19] ;[19,20] ([20,21] name[21,22] ?[22,23] true[23,27] :[27,28] name[28,29] )[29,30] &&[30,32] name[32,33] ([33,34] )[34,35] ;[35,36] ([36,37] name[37,38] &&[38,40] true[40,44] )[44,45] &&[45,47] name[47,48] ([48,49] )[49,50] ;[50,51] ([51,52] name[52,53] ||[53,55] false[55,60] )[60,61] &&[61,63] name[63,64] ([64,65] )[65,66] ;[66,67] name[67,68] ?[68,69] true[69,73] :[73,74] false[74,79] ;[79,80] name[80,81] ?[81,82] false[82,87] :[87,88] true[88,92] ;[92,93] name[93,94] =[94,95] ([95,96] name[96,97] ?[97,98] !/~[98,99] num[99,100] :[100,101] !/~[101,102] num[102,103] )[103,104] ||[104,106] name[106,107] ;[107,108] name[108,109] =[109,110] name[110,111] &&[111,113] ([113,114] name[114,115] ?[115,116] !/~[116,117] num[117,118] :[118,119] !/~[119,120] num[120,121] )[121,122] ;[122,123] name[123,124] =[124,125] ([125,126] name[126,127] ?[127,128] !/~[128,129] num[129,130] :[130,131] !/~[131,132] num[132,133] )[133,134] .[134,135] name[135,136] ;[136,137] name[137,138] =[138,139] ([139,140] name[140,141] </>/<=/>=[141,142] name[142,143] ?[143,144] !/~[144,145] num[145,146] :[146,147] !/~[147,148] num[148,149] )[149,150] &&[150,152] name[152,153] ;[153,154] name[154,155] =[155,156] ([156,157] name[157,158] ?[158,159] !/~[159,160] num[160,161] :[161,162] !/~[162,163] num[163,164] )[164,165] +/-[165,166] num[166,167] ;[167,168] ([168,169] name[169,170] +/-[170,171] name[171,172] ?[172,173] !/~[173,174] num[174,175] :[175,176] !/~[176,177] num[177,178] )[178,179] &&[179,181] name[181,182] ([182,183] )[183,184] ;[184,185] name[185,186] =[186,187] ([187,188] name[188,189] ?[189,190] !/~[190,191] num[191,192] :[192,193] !/~[193,194] num[194,195] )[195,196] **[196,198] num[198,199] ;[199,200] name[200,201] =[201,202] ([202,203] name[203,204] ?[204,205] !/~[205,206] num[206,207] :[207,208] !/~[208,209] num[209,210] )[210,211] ?[211,212] num[212,213] :[213,214] num[214,215] end=215
```

## parses: tree

```
Program[0,215] sourceType="module"
  body[0]: ExpressionStatement[0,20]
    expression: LogicalExpression[0,19] operator="&&"
      left: ConditionalExpression[1,13]
        test: Identifier[1,2] name="x"
        consequent: Literal[3,7] value=true raw="true"
        alternate: Literal[8,13] value=false raw="false"
      right: CallExpression[16,19]
        callee: Identifier[16,17] name="y"
  body[1]: ExpressionStatement[20,36]
    expression: LogicalExpression[20,35] operator="&&"
      left: ConditionalExpression[21,29]
        test: Identifier[21,22] name="x"
        consequent: Literal[23,27] value=true raw="true"
        alternate: Identifier[28,29] name="y"
      right: CallExpression[32,35]
        callee: Identifier[32,33] name="y"
  body[2]: ExpressionStatement[36,51]
    expression: LogicalExpression[36,50] operator="&&"
      left: LogicalExpression[37,44] operator="&&"
        left: Identifier[37,38] name="x"
        right: Literal[40,44] value=true raw="true"
      right: CallExpression[47,50]
        callee: Identifier[47,48] name="y"
  body[3]: ExpressionStatement[51,67]
    expression: LogicalExpression[51,66] operator="&&"
      left: LogicalExpression[52,60] operator="||"
        left: Identifier[52,53] name="x"
        right: Literal[55,60] value=false raw="false"
      right: CallExpression[63,66]
        callee: Identifier[63,64] name="y"
  body[4]: ExpressionStatement[67,80]
    expression: ConditionalExpression[67,79]
      test: Identifier[67,68] name="a"
      consequent: Literal[69,73] value=true raw="true"
      alternate: Literal[74,79] value=false raw="false"
  body[5]: ExpressionStatement[80,93]
    expression: ConditionalExpression[80,92]
      test: Identifier[80,81] name="a"
      consequent: Literal[82,87] value=false raw="false"
      alternate: Literal[88,92] value=true raw="true"
  body[6]: ExpressionStatement[93,108]
    expression: AssignmentExpression[93,107] operator="="
      left: Identifier[93,94] name="x"
      right: LogicalExpression[95,107] operator="||"
        left: ConditionalExpression[96,103]
          test: Identifier[96,97] name="a"
          consequent: UnaryExpression[98,100] prefix operator="!"
            argument: Literal[99,100] value=0 raw="0"
          alternate: UnaryExpression[101,103] prefix operator="!"
            argument: Literal[102,103] value=1 raw="1"
        right: Identifier[106,107] name="b"
  body[7]: ExpressionStatement[108,123]
    expression: AssignmentExpression[108,122] operator="="
      left: Identifier[108,109] name="x"
      right: LogicalExpression[110,122] operator="&&"
        left: Identifier[110,111] name="y"
        right: ConditionalExpression[114,121]
          test: Identifier[114,115] name="a"
          consequent: UnaryExpression[116,118] prefix operator="!"
            argument: Literal[117,118] value=0 raw="0"
          alternate: UnaryExpression[119,121] prefix operator="!"
            argument: Literal[120,121] value=1 raw="1"
  body[8]: ExpressionStatement[123,137]
    expression: AssignmentExpression[123,136] operator="="
      left: Identifier[123,124] name="x"
      right: MemberExpression[125,136]
        object: ConditionalExpression[126,133]
          test: Identifier[126,127] name="a"
          consequent: UnaryExpression[128,130] prefix operator="!"
            argument: Literal[129,130] value=1 raw="1"
          alternate: UnaryExpression[131,133] prefix operator="!"
            argument: Literal[132,133] value=0 raw="0"
        property: Identifier[135,136] name="b"
  body[9]: ExpressionStatement[137,154]
    expression: AssignmentExpression[137,153] operator="="
      left: Identifier[137,138] name="x"
      right: LogicalExpression[139,153] operator="&&"
        left: ConditionalExpression[140,149]
          test: BinaryExpression[140,143] operator="<"
            left: Identifier[140,141] name="a"
            right: Identifier[142,143] name="b"
          consequent: UnaryExpression[144,146] prefix operator="!"
            argument: Literal[145,146] value=0 raw="0"
          alternate: UnaryExpression[147,149] prefix operator="!"
            argument: Literal[148,149] value=1 raw="1"
        right: Identifier[152,153] name="c"
  body[10]: ExpressionStatement[154,168]
    expression: AssignmentExpression[154,167] operator="="
      left: Identifier[154,155] name="x"
      right: BinaryExpression[156,167] operator="+"
        left: ConditionalExpression[157,164]
          test: Identifier[157,158] name="a"
          consequent: UnaryExpression[159,161] prefix operator="!"
            argument: Literal[160,161] value=0 raw="0"
          alternate: UnaryExpression[162,164] prefix operator="!"
            argument: Literal[163,164] value=1 raw="1"
        right: Literal[166,167] value=1 raw="1"
  body[11]: ExpressionStatement[168,185]
    expression: LogicalExpression[168,184] operator="&&"
      left: ConditionalExpression[169,178]
        test: BinaryExpression[169,172] operator="+"
          left: Identifier[169,170] name="a"
          right: Identifier[171,172] name="b"
        consequent: UnaryExpression[173,175] prefix operator="!"
          argument: Literal[174,175] value=0 raw="0"
        alternate: UnaryExpression[176,178] prefix operator="!"
          argument: Literal[177,178] value=1 raw="1"
      right: CallExpression[181,184]
        callee: Identifier[181,182] name="c"
  body[12]: ExpressionStatement[185,200]
    expression: AssignmentExpression[185,199] operator="="
      left: Identifier[185,186] name="x"
      right: BinaryExpression[187,199] operator="**"
        left: ConditionalExpression[188,195]
          test: Identifier[188,189] name="a"
          consequent: UnaryExpression[190,192] prefix operator="!"
            argument: Literal[191,192] value=1 raw="1"
          alternate: UnaryExpression[193,195] prefix operator="!"
            argument: Literal[194,195] value=0 raw="0"
        right: Literal[198,199] value=2 raw="2"
  body[13]: ExpressionStatement[200,215]
    expression: AssignmentExpression[200,215] operator="="
      left: Identifier[200,201] name="x"
      right: ConditionalExpression[202,215]
        test: ConditionalExpression[203,210]
          test: Identifier[203,204] name="a"
          consequent: UnaryExpression[205,207] prefix operator="!"
            argument: Literal[206,207] value=0 raw="0"
          alternate: UnaryExpression[208,210] prefix operator="!"
            argument: Literal[209,210] value=1 raw="1"
        consequent: Literal[212,213] value=1 raw="1"
        alternate: Literal[214,215] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
(x ? true : false) && y();
(x ? true : y) && y();
x && true && y();
(x || false) && y();
a ? true : false;
a ? false : true;
x = (a ? !0 : !1) || b;
x = y && (a ? !0 : !1);
x = (a ? !1 : !0).b;
x = (a < b ? !0 : !1) && c;
x = (a ? !0 : !1) + 1;
(a + b ? !0 : !1) && c();
x = (a ? !1 : !0) ** 2;
x = (a ? !0 : !1) ? 1 : 2;
```

## prints {"mode":"minify"}: code

```
(x?true:false)&&y();(x?true:y)&&y();x&&true&&y();(x||false)&&y();a?true:false;a?false:true;x=(a?!0:!1)||b;x=y&&(a?!0:!1);x=(a?!1:!0).b;x=(a<b?!0:!1)&&c;x=(a?!0:!1)+1;(a+b?!0:!1)&&c();x=(a?!1:!0)**2;x=(a?!0:!1)?1:2;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x&&y(),(x||y)&&y(),x&&y(),x&&y(),a,a,x=!!a||b,x=y&&!!a,x=(!a).b,x=a<b&&c,x=!!a+1,a+b&&c(),x=(!a)**2,x=a?1:2;
```

## prints {"mode":"copy"}: code

```
(x?true:false)&&y();(x?true:y)&&y();(x&&true)&&y();(x||false)&&y();a?true:false;a?false:true;x=(a?!0:!1)||b;x=y&&(a?!0:!1);x=(a?!1:!0).b;x=(a<b?!0:!1)&&c;x=(a?!0:!1)+1;(a+b?!0:!1)&&c();x=(a?!1:!0)**2;x=(a?!0:!1)?1:2
```
