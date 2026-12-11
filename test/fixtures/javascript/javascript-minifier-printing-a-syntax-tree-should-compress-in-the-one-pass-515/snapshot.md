## tokenizes: tokens

```
name[0,1] ([1,2] num[2,4]=0n ??[4,6] num[6,7] )[7,8] ;[8,9] name[9,10] ([10,11] regexp[11,14|12,13]=/./ ??[14,16] num[16,17] )[17,18] ;[18,19] name[19,20] ([20,21] {[21,22] }[22,23] ??[23,25] num[25,26] )[26,27] ;[27,28] name[28,29] ([29,30] ([30,31] ([31,32] )[32,33] =>[33,35] {[35,36] }[36,37] )[37,38] ??[38,40] num[40,41] )[41,42] ;[42,43] name[43,44] ([44,45] +/-[45,46] name[46,47] ??[47,49] num[49,50] )[50,51] ;[51,52] name[52,53] ([53,54] ([54,55] name[55,56] </>/<=/>=[56,57] name[57,58] )[58,59] ??[59,61] num[61,62] )[62,63] ;[63,64] name[64,65] ([65,66] name[66,67] ??[67,69] name[69,70] )[70,71] ;[71,72] name[72,73] =[73,74] name[74,75] &&[75,77] ([77,78] name[78,79] &&[79,81] name[81,82] &&[82,84] ([84,85] name[85,86] &&[86,88] name[88,89] )[89,90] )[90,91] ;[91,92] name[92,93] =[93,94] name[94,95] ||[95,97] ([97,98] name[98,99] ||[99,101] name[101,102] ||[102,104] ([104,105] name[105,106] ||[106,108] name[108,109] )[109,110] )[110,111] ;[111,112] name[112,113] =[113,114] name[114,115] ??[115,117] ([117,118] name[118,119] ??[119,121] name[121,122] ??[122,124] ([124,125] name[125,126] ??[126,128] name[128,129] )[129,130] )[130,131] ;[131,132] name[132,133] =[133,134] name[134,135] &&[135,137] ([137,138] name[138,139] ||[139,141] name[141,142] )[142,143] ;[143,144] if[144,146] ([146,147] ([147,148] name[148,149] |[149,150] +/-[150,151] name[151,152] )[152,153] ==/!=/===/!==[153,156] num[156,157] )[157,158] throw[158,163] num[164,165] ;[165,166] if[166,168] ([168,169] num[169,170] ==/!=/===/!==[170,172] ([172,173] name[173,174] &[174,175] +/-[175,176] name[176,177] )[177,178] )[178,179] throw[179,184] num[185,186] ;[186,187] if[187,189] ([189,190] ([190,191] name[191,192] ^[192,193] +/-[193,194] name[194,195] )[195,196] ==/!=/===/!==[196,199] num[199,200] )[200,201] throw[201,206] num[207,208] ;[208,209] if[209,211] ([211,212] num[212,213] ==/!=/===/!==[213,215] !/~[215,216] name[216,217] )[217,218] name[218,219] ([219,220] )[220,221] ;[221,222] name[222,223] =[223,224] !/~[224,225] ([225,226] ([226,227] name[227,228] |[228,229] name[229,230] )[230,231] ==/!=/===/!==[231,234] num[234,235] )[235,236] ;[236,237] if[237,239] ([239,240] name[240,241] <</>>/>>>[241,243] name[243,244] ==/!=/===/!==[244,247] num[247,248] )[248,249] name[249,250] ([250,251] )[251,252] ;[252,253] if[253,255] ([255,256] name[256,257] <</>>/>>>[257,259] name[259,260] ==/!=/===/!==[260,263] num[263,264] )[264,265] name[265,266] ([266,267] )[267,268] ;[268,269] name[269,270] =[270,271] ([271,272] name[272,273] |[273,274] name[274,275] )[275,276] ==/!=/===/!==[276,279] num[279,280] ?[280,281] num[281,282] :[282,283] num[283,284] ;[284,285] name[285,286] =[286,287] ([287,288] name[288,289] |[289,290] name[290,291] )[291,292] ==/!=/===/!==[292,295] num[295,296] ;[296,297] if[297,299] ([299,300] ([300,301] name[301,302] +/-[302,303] name[303,304] )[304,305] ==/!=/===/!==[305,308] num[308,309] )[309,310] name[310,311] ([311,312] )[312,313] ;[313,314] if[314,316] ([316,317] name[317,318] ==/!=/===/!==[318,321] num[321,322] )[322,323] name[323,324] ([324,325] )[325,326] end=326
```

## parses: tree

```
Program[0,326] sourceType="module"
  body[0]: ExpressionStatement[0,9]
    expression: CallExpression[0,8]
      callee: Identifier[0,1] name="x"
      arguments: LogicalExpression[2,7] operator="??"
        left: Literal[2,4] value=0n raw="0n"
        right: Literal[6,7] value=1 raw="1"
  body[1]: ExpressionStatement[9,19]
    expression: CallExpression[9,18]
      callee: Identifier[9,10] name="x"
      arguments: LogicalExpression[11,17] operator="??"
        left: Literal[11,14] raw="/./"
        right: Literal[16,17] value=1 raw="1"
  body[2]: ExpressionStatement[19,28]
    expression: CallExpression[19,27]
      callee: Identifier[19,20] name="x"
      arguments: LogicalExpression[21,26] operator="??"
        left: ObjectExpression[21,23]
        right: Literal[25,26] value=1 raw="1"
  body[3]: ExpressionStatement[28,43]
    expression: CallExpression[28,42]
      callee: Identifier[28,29] name="x"
      arguments: LogicalExpression[30,41] operator="??"
        left: ArrowFunctionExpression[31,37]
          body: BlockStatement[35,37]
        right: Literal[40,41] value=1 raw="1"
  body[4]: ExpressionStatement[43,52]
    expression: CallExpression[43,51]
      callee: Identifier[43,44] name="x"
      arguments: LogicalExpression[45,50] operator="??"
        left: UnaryExpression[45,47] prefix operator="+"
          argument: Identifier[46,47] name="y"
        right: Literal[49,50] value=1 raw="1"
  body[5]: ExpressionStatement[52,64]
    expression: CallExpression[52,63]
      callee: Identifier[52,53] name="x"
      arguments: LogicalExpression[54,62] operator="??"
        left: BinaryExpression[55,58] operator="<"
          left: Identifier[55,56] name="y"
          right: Identifier[57,58] name="z"
        right: Literal[61,62] value=1 raw="1"
  body[6]: ExpressionStatement[64,72]
    expression: CallExpression[64,71]
      callee: Identifier[64,65] name="x"
      arguments: LogicalExpression[66,70] operator="??"
        left: Identifier[66,67] name="a"
        right: Identifier[69,70] name="b"
  body[7]: ExpressionStatement[72,92]
    expression: AssignmentExpression[72,91] operator="="
      left: Identifier[72,73] name="x"
      right: LogicalExpression[74,91] operator="&&"
        left: Identifier[74,75] name="a"
        right: LogicalExpression[78,90] operator="&&"
          left: LogicalExpression[78,82] operator="&&"
            left: Identifier[78,79] name="b"
            right: Identifier[81,82] name="c"
          right: LogicalExpression[85,89] operator="&&"
            left: Identifier[85,86] name="d"
            right: Identifier[88,89] name="e"
  body[8]: ExpressionStatement[92,112]
    expression: AssignmentExpression[92,111] operator="="
      left: Identifier[92,93] name="x"
      right: LogicalExpression[94,111] operator="||"
        left: Identifier[94,95] name="a"
        right: LogicalExpression[98,110] operator="||"
          left: LogicalExpression[98,102] operator="||"
            left: Identifier[98,99] name="b"
            right: Identifier[101,102] name="c"
          right: LogicalExpression[105,109] operator="||"
            left: Identifier[105,106] name="d"
            right: Identifier[108,109] name="e"
  body[9]: ExpressionStatement[112,132]
    expression: AssignmentExpression[112,131] operator="="
      left: Identifier[112,113] name="x"
      right: LogicalExpression[114,131] operator="??"
        left: Identifier[114,115] name="a"
        right: LogicalExpression[118,130] operator="??"
          left: LogicalExpression[118,122] operator="??"
            left: Identifier[118,119] name="b"
            right: Identifier[121,122] name="c"
          right: LogicalExpression[125,129] operator="??"
            left: Identifier[125,126] name="d"
            right: Identifier[128,129] name="e"
  body[10]: ExpressionStatement[132,144]
    expression: AssignmentExpression[132,143] operator="="
      left: Identifier[132,133] name="x"
      right: LogicalExpression[134,143] operator="&&"
        left: Identifier[134,135] name="a"
        right: LogicalExpression[138,142] operator="||"
          left: Identifier[138,139] name="b"
          right: Identifier[141,142] name="c"
  body[11]: IfStatement[144,166]
    test: BinaryExpression[147,157] operator="!=="
      left: BinaryExpression[148,152] operator="|"
        left: Identifier[148,149] name="a"
        right: UnaryExpression[150,152] prefix operator="+"
          argument: Identifier[151,152] name="b"
      right: Literal[156,157] value=0 raw="0"
    consequent: ThrowStatement[158,166]
      argument: Literal[164,165] value=0 raw="0"
  body[12]: IfStatement[166,187]
    test: BinaryExpression[169,178] operator="!="
      left: Literal[169,170] value=0 raw="0"
      right: BinaryExpression[173,177] operator="&"
        left: Identifier[173,174] name="a"
        right: UnaryExpression[175,177] prefix operator="+"
          argument: Identifier[176,177] name="b"
    consequent: ThrowStatement[179,187]
      argument: Literal[185,186] value=0 raw="0"
  body[13]: IfStatement[187,209]
    test: BinaryExpression[190,200] operator="==="
      left: BinaryExpression[191,195] operator="^"
        left: Identifier[191,192] name="a"
        right: UnaryExpression[193,195] prefix operator="+"
          argument: Identifier[194,195] name="b"
      right: Literal[199,200] value=0 raw="0"
    consequent: ThrowStatement[201,209]
      argument: Literal[207,208] value=0 raw="0"
  body[14]: IfStatement[209,222]
    test: BinaryExpression[212,217] operator="=="
      left: Literal[212,213] value=0 raw="0"
      right: UnaryExpression[215,217] prefix operator="~"
        argument: Identifier[216,217] name="a"
    consequent: ExpressionStatement[218,222]
      expression: CallExpression[218,221]
        callee: Identifier[218,219] name="f"
  body[15]: ExpressionStatement[222,237]
    expression: AssignmentExpression[222,236] operator="="
      left: Identifier[222,223] name="x"
      right: UnaryExpression[224,236] prefix operator="!"
        argument: BinaryExpression[226,235] operator="==="
          left: BinaryExpression[227,230] operator="|"
            left: Identifier[227,228] name="a"
            right: Identifier[229,230] name="b"
          right: Literal[234,235] value=0 raw="0"
  body[16]: IfStatement[237,253]
    test: BinaryExpression[240,248] operator="!=="
      left: BinaryExpression[240,244] operator=">>"
        left: Identifier[240,241] name="a"
        right: Identifier[243,244] name="b"
      right: Literal[247,248] value=0 raw="0"
    consequent: ExpressionStatement[249,253]
      expression: CallExpression[249,252]
        callee: Identifier[249,250] name="g"
  body[17]: IfStatement[253,269]
    test: BinaryExpression[256,264] operator="==="
      left: BinaryExpression[256,260] operator=">>"
        left: Identifier[256,257] name="a"
        right: Identifier[259,260] name="b"
      right: Literal[263,264] value=0 raw="0"
    consequent: ExpressionStatement[265,269]
      expression: CallExpression[265,268]
        callee: Identifier[265,266] name="g"
  body[18]: ExpressionStatement[269,285]
    expression: AssignmentExpression[269,284] operator="="
      left: Identifier[269,270] name="x"
      right: ConditionalExpression[271,284]
        test: BinaryExpression[271,280] operator="!=="
          left: BinaryExpression[272,275] operator="|"
            left: Identifier[272,273] name="a"
            right: Identifier[274,275] name="b"
          right: Literal[279,280] value=0 raw="0"
        consequent: Literal[281,282] value=1 raw="1"
        alternate: Literal[283,284] value=2 raw="2"
  body[19]: ExpressionStatement[285,297]
    expression: AssignmentExpression[285,296] operator="="
      left: Identifier[285,286] name="x"
      right: BinaryExpression[287,296] operator="!=="
        left: BinaryExpression[288,291] operator="|"
          left: Identifier[288,289] name="a"
          right: Identifier[290,291] name="b"
        right: Literal[295,296] value=0 raw="0"
  body[20]: IfStatement[297,314]
    test: BinaryExpression[300,309] operator="!=="
      left: BinaryExpression[301,304] operator="+"
        left: Identifier[301,302] name="a"
        right: Identifier[303,304] name="b"
      right: Literal[308,309] value=0 raw="0"
    consequent: ExpressionStatement[310,314]
      expression: CallExpression[310,313]
        callee: Identifier[310,311] name="h"
  body[21]: IfStatement[314,326]
    test: BinaryExpression[317,322] operator="!=="
      left: Identifier[317,318] name="a"
      right: Literal[321,322] value=0 raw="0"
    consequent: ExpressionStatement[323,326]
      expression: CallExpression[323,326]
        callee: Identifier[323,324] name="k"
```

## prints {"mode":"beautify"}: code

```
x(0n ?? 1);
x(/./ ?? 1);
x({} ?? 1);
x((() => {}) ?? 1);
x(+y ?? 1);
x(y < z ?? 1);
x(a ?? b);
x = a && (b && c && (d && e));
x = a || (b || c || (d || e));
x = a ?? (b ?? c ?? (d ?? e));
x = a && (b || c);
if ((a | +b) !== 0) throw 0;
if (0 != (a & +b)) throw 0;
if ((a ^ +b) === 0) throw 0;
if (0 == ~a) f();
x = !((a | b) === 0);
if (a >> b !== 0) g();
if (a >> b === 0) g();
x = (a | b) !== 0 ? 1 : 2;
x = (a | b) !== 0;
if (a + b !== 0) h();
if (a !== 0) k();
```

## prints {"mode":"minify"}: code

```
x(0n??1);x(/./??1);x({}??1);x((()=>{})??1);x(+y??1);x(y<z??1);x(a??b);x=a&&(b&&c&&(d&&e));x=a||(b||c||(d||e));x=a??(b??c??(d??e));x=a&&(b||c);if((a|+b)!==0)throw 0;if(0!=(a&+b))throw 0;if((a^+b)===0)throw 0;if(0==~a)f();x=!((a|b)===0);if(a>>b!==0)g();if(a>>b===0)g();x=(a|b)!==0?1:2;x=(a|b)!==0;if(a+b!==0)h();if(a!==0)k();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x(0n),x(/./),x({}),x(()=>{}),x(+y),x(y<z),x(a??b),x=a&&b&&c&&d&&e,x=a||b||c||d||e,x=a??b??c??d??e,x=a&&(b||c);if(a|+b||a&+b||!(a^+b))throw 0;if(!~a)f();x=(a|b)!==0;if(a>>b!==0)g();if(a>>b===0)g();x=(a|b)!==0?1:2,x=(a|b)!==0;if(a+b!==0)h();if(a!==0)k();
```

## prints {"mode":"copy"}: code

```
x(0n??1);x(/./??1);x({}??1);x((()=>{})??1);x(+y??1);x((y<z)??1);x(a??b);x=a&&(b&&c&&(d&&e));x=a||(b||c||(d||e));x=a??(b??c??(d??e));x=a&&(b||c);if((a|+b)!==0)throw 0;if(0!=(a&+b))throw 0;if((a^+b)===0)throw 0;if(0==~a)f();x=!((a|b)===0);if(a>>b!==0)g();if(a>>b===0)g();x=(a|b)!==0?1:2;x=(a|b)!==0;if((a+b)!==0)h();if(a!==0)k()
```
