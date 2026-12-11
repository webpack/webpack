## tokenizes: tokens

```
([0,1] name[1,2] ?.[2,4] name[4,5] )[5,6] ?.[6,8] name[8,9] ;[9,10] ([10,11] name[11,12] ?.[12,14] name[14,15] )[15,16] .[16,17] name[17,18] ;[18,19] ([19,20] name[20,21] ?.[21,23] name[23,24] )[24,25] ?.[25,27] ([27,28] )[28,29] ;[29,30] ([30,31] name[31,32] ?.[32,34] name[34,35] )[35,36] ?.[36,38] [[38,39] num[39,40] ][40,41] ;[41,42] ([42,43] name[43,44] ?.[44,46] name[46,47] )[47,48] ([48,49] )[49,50] ;[50,51] name[51,52] =[52,53] num[53,54] +/-[54,55] +/-[55,56] name[56,59] ;[59,60] name[60,61] =[61,62] +/-[62,63] name[63,66] +/-[66,67] num[67,68] ;[68,69] name[69,70] =[70,71] num[71,74]=1000 *[74,75] +/-[75,76] name[76,77] ;[77,78] name[78,79] =[79,80] num[80,81] |[81,82] +/-[82,83] name[83,84] ;[84,85] name[85,86] =[86,87] +/-[87,88] name[88,90] +/-[90,91] ([91,92] num[92,93] *[93,94] num[94,95] )[95,96] ;[96,97] name[97,98] =[98,99] name[99,100] +/-[100,101] +/-[101,102] name[102,103] ;[103,104] name[104,105] =[105,106] num[106,107] +/-[107,108] +/-[109,110] name[110,111] ;[111,112] name[112,113] =[113,114] num[114,115] +/-[115,116] +/-[116,117] +/-[117,118] name[118,119] ;[119,120] name[120,121] =[121,122] num[122,123] +/-[123,124] +/-[124,125] ([125,126] name[126,127] +/-[127,128] name[128,129] )[129,130] ;[130,131] name[131,132] =[132,133] ([133,134] +/-[134,135] name[135,136] )[136,137] **[137,139] num[139,140] ;[140,141] name[141,142] =[142,143] num[143,144] +/-[144,145] +/-[145,146] name[146,147] ++/--[147,149] ;[149,150] name[150,151] =[151,152] name[152,161] ==/!=/===/!==[161,163] name[163,166] ;[166,167] name[167,168] =[168,169] void[169,173] num[174,175] ==/!=/===/!==[175,177] name[177,180] ;[180,181] name[181,182] =[182,183] !/~[183,184] num[184,185] ==/!=/===/!==[185,187] name[187,188] ;[188,189] name[189,190] =[190,191] false[191,196] ==/!=/===/!==[196,198] name[198,199] ;[199,200] function[200,208] *[208,209] name[209,210] ([210,211] )[211,212] {[212,213] name[213,218] void[219,223] num[224,225] ;[225,226] name[226,231] *[231,232] void[232,236] num[237,238] ;[238,239] name[239,240] =[240,241] name[241,246] name[247,256] ;[256,257] name[257,262] void[263,267] name[268,269] ([269,270] )[270,271] }[271,272] end=272
```

## parses: tree

```
Program[0,272] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: ChainExpression[0,9]
      expression: MemberExpression[0,9] optional
        object: ChainExpression[1,5]
          expression: MemberExpression[1,5] optional
            object: Identifier[1,2] name="a"
            property: Identifier[4,5] name="b"
        property: Identifier[8,9] name="c"
  body[1]: ExpressionStatement[10,19]
    expression: MemberExpression[10,18]
      object: ChainExpression[11,15]
        expression: MemberExpression[11,15] optional
          object: Identifier[11,12] name="a"
          property: Identifier[14,15] name="b"
      property: Identifier[17,18] name="c"
  body[2]: ExpressionStatement[19,30]
    expression: ChainExpression[19,29]
      expression: CallExpression[19,29] optional
        callee: ChainExpression[20,24]
          expression: MemberExpression[20,24] optional
            object: Identifier[20,21] name="a"
            property: Identifier[23,24] name="b"
  body[3]: ExpressionStatement[30,42]
    expression: ChainExpression[30,41]
      expression: MemberExpression[30,41] computed optional
        object: ChainExpression[31,35]
          expression: MemberExpression[31,35] optional
            object: Identifier[31,32] name="a"
            property: Identifier[34,35] name="b"
        property: Literal[39,40] value=0 raw="0"
  body[4]: ExpressionStatement[42,51]
    expression: CallExpression[42,50]
      callee: ChainExpression[43,47]
        expression: MemberExpression[43,47] optional
          object: Identifier[43,44] name="a"
          property: Identifier[46,47] name="b"
  body[5]: ExpressionStatement[51,60]
    expression: AssignmentExpression[51,59] operator="="
      left: Identifier[51,52] name="v"
      right: BinaryExpression[53,59] operator="-"
        left: Literal[53,54] value=1 raw="1"
        right: UnaryExpression[55,59] prefix operator="+"
          argument: Identifier[56,59] name="foo"
  body[6]: ExpressionStatement[60,69]
    expression: AssignmentExpression[60,68] operator="="
      left: Identifier[60,61] name="v"
      right: BinaryExpression[62,68] operator="-"
        left: UnaryExpression[62,66] prefix operator="+"
          argument: Identifier[63,66] name="foo"
        right: Literal[67,68] value=1 raw="1"
  body[7]: ExpressionStatement[69,78]
    expression: AssignmentExpression[69,77] operator="="
      left: Identifier[69,70] name="v"
      right: BinaryExpression[71,77] operator="*"
        left: Literal[71,74] value=1000 raw="1e3"
        right: UnaryExpression[75,77] prefix operator="+"
          argument: Identifier[76,77] name="d"
  body[8]: ExpressionStatement[78,85]
    expression: AssignmentExpression[78,84] operator="="
      left: Identifier[78,79] name="v"
      right: BinaryExpression[80,84] operator="|"
        left: Literal[80,81] value=5 raw="5"
        right: UnaryExpression[82,84] prefix operator="+"
          argument: Identifier[83,84] name="b"
  body[9]: ExpressionStatement[85,97]
    expression: AssignmentExpression[85,96] operator="="
      left: Identifier[85,86] name="v"
      right: BinaryExpression[87,96] operator="-"
        left: UnaryExpression[87,90] prefix operator="+"
          argument: Identifier[88,90] name="xs"
        right: BinaryExpression[92,95] operator="*"
          left: Literal[92,93] value=2 raw="2"
          right: Literal[94,95] value=3 raw="3"
  body[10]: ExpressionStatement[97,104]
    expression: AssignmentExpression[97,103] operator="="
      left: Identifier[97,98] name="v"
      right: BinaryExpression[99,103] operator="-"
        left: Identifier[99,100] name="a"
        right: UnaryExpression[101,103] prefix operator="+"
          argument: Identifier[102,103] name="b"
  body[11]: ExpressionStatement[104,112]
    expression: AssignmentExpression[104,111] operator="="
      left: Identifier[104,105] name="v"
      right: BinaryExpression[106,111] operator="+"
        left: Literal[106,107] value=1 raw="1"
        right: UnaryExpression[109,111] prefix operator="+"
          argument: Identifier[110,111] name="b"
  body[12]: ExpressionStatement[112,120]
    expression: AssignmentExpression[112,119] operator="="
      left: Identifier[112,113] name="v"
      right: BinaryExpression[114,119] operator="-"
        left: Literal[114,115] value=1 raw="1"
        right: UnaryExpression[116,119] prefix operator="+"
          argument: UnaryExpression[117,119] prefix operator="-"
            argument: Identifier[118,119] name="b"
  body[13]: ExpressionStatement[120,131]
    expression: AssignmentExpression[120,130] operator="="
      left: Identifier[120,121] name="v"
      right: BinaryExpression[122,130] operator="-"
        left: Literal[122,123] value=1 raw="1"
        right: UnaryExpression[124,130] prefix operator="+"
          argument: BinaryExpression[126,129] operator="+"
            left: Identifier[126,127] name="a"
            right: Identifier[128,129] name="b"
  body[14]: ExpressionStatement[131,141]
    expression: AssignmentExpression[131,140] operator="="
      left: Identifier[131,132] name="v"
      right: BinaryExpression[133,140] operator="**"
        left: UnaryExpression[134,136] prefix operator="+"
          argument: Identifier[135,136] name="a"
        right: Literal[139,140] value=2 raw="2"
  body[15]: ExpressionStatement[141,150]
    expression: AssignmentExpression[141,149] operator="="
      left: Identifier[141,142] name="v"
      right: BinaryExpression[143,149] operator="-"
        left: Literal[143,144] value=1 raw="1"
        right: UnaryExpression[145,149] prefix operator="+"
          argument: UpdateExpression[146,149] operator="++"
            argument: Identifier[146,147] name="x"
  body[16]: ExpressionStatement[150,167]
    expression: AssignmentExpression[150,166] operator="="
      left: Identifier[150,151] name="v"
      right: BinaryExpression[152,166] operator="!="
        left: Identifier[152,161] name="undefined"
        right: Identifier[163,166] name="foo"
  body[17]: ExpressionStatement[167,181]
    expression: AssignmentExpression[167,180] operator="="
      left: Identifier[167,168] name="v"
      right: BinaryExpression[169,180] operator="=="
        left: UnaryExpression[169,175] prefix operator="void"
          argument: Literal[174,175] value=0 raw="0"
        right: Identifier[177,180] name="foo"
  body[18]: ExpressionStatement[181,189]
    expression: AssignmentExpression[181,188] operator="="
      left: Identifier[181,182] name="v"
      right: BinaryExpression[183,188] operator="=="
        left: UnaryExpression[183,185] prefix operator="!"
          argument: Literal[184,185] value=0 raw="0"
        right: Identifier[187,188] name="y"
  body[19]: ExpressionStatement[189,200]
    expression: AssignmentExpression[189,199] operator="="
      left: Identifier[189,190] name="v"
      right: BinaryExpression[191,199] operator="!="
        left: Literal[191,196] value=false raw="false"
        right: Identifier[198,199] name="y"
  body[20]: FunctionDeclaration[200,272] generator
    id: Identifier[209,210] name="g"
    body: BlockStatement[212,272]
      body[0]: ExpressionStatement[213,226]
        expression: YieldExpression[213,225]
          argument: UnaryExpression[219,225] prefix operator="void"
            argument: Literal[224,225] value=0 raw="0"
      body[1]: ExpressionStatement[226,239]
        expression: YieldExpression[226,238] delegate
          argument: UnaryExpression[232,238] prefix operator="void"
            argument: Literal[237,238] value=0 raw="0"
      body[2]: ExpressionStatement[239,257]
        expression: AssignmentExpression[239,256] operator="="
          left: Identifier[239,240] name="x"
          right: YieldExpression[241,256]
            argument: Identifier[247,256] name="undefined"
      body[3]: ExpressionStatement[257,271]
        expression: YieldExpression[257,271]
          argument: UnaryExpression[263,271] prefix operator="void"
            argument: CallExpression[268,271]
              callee: Identifier[268,269] name="f"
```

## prints {"mode":"beautify"}: code

```
(a?.b)?.c;
(a?.b).c;
(a?.b)?.();
(a?.b)?.[0];
(a?.b)();
v = 1 - +foo;
v = +foo - 1;
v = 1e3 * +d;
v = 5 | +b;
v = +xs - 2 * 3;
v = a - +b;
v = 1 + +b;
v = 1 - + -b;
v = 1 - +(a + b);
v = (+a) ** 2;
v = 1 - +x++;
v = undefined != foo;
v = void 0 == foo;
v = !0 == y;
v = false != y;
function* g() {
  yield void 0;
  yield* void 0;
  x = yield undefined;
  yield void f();
}
```

## prints {"mode":"minify"}: code

```
(a?.b)?.c;(a?.b).c;(a?.b)?.();(a?.b)?.[0];(a?.b)();v=1-+foo;v=+foo-1;v=1e3*+d;v=5|+b;v=+xs-2*3;v=a-+b;v=1+ +b;v=1-+-b;v=1-+(a+b);v=(+a)**2;v=1-+x++;v=undefined!=foo;v=void 0==foo;v=!0==y;v=false!=y;function*g(){yield void 0;yield*void 0;x=yield undefined;yield void f()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a?.b?.c,(a?.b).c,a?.b?.(),a?.b?.[0],(a?.b)(),v=1-foo,v=foo-1,v=1e3*d,v=5|b,v=xs-6,v=a-+b,v=+b+1,v=1-+-b,v=1-(a+b),v=(+a)**2,v=1-x++,v=null!=foo,v=null==foo,v=1==y,v=0!=y;function*g(){yield,yield*void 0,x=yield,yield void f()}
```

## prints {"mode":"copy"}: code

```
(a?.b)?.c;(a?.b).c;(a?.b)?.();(a?.b)?.[0];(a?.b)();v=1-+foo;v=+foo-1;v=1e3*+d;v=5|+b;v=+xs-(2*3);v=a-+b;v=1+ +b;v=1-+-b;v=1-+(a+b);v=(+a)**2;v=1-+x++;v=undefined!=foo;v=void 0==foo;v=!0==y;v=false!=y;function*g(){yield void 0;yield*void 0;x=yield undefined;yield void f()}
```
