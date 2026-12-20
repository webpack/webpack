## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] ;[5,6] )[6,7] if[7,9] ([9,10] name[10,11] )[11,12] break[12,17] ;[17,18] else[18,22] name[23,24] ([24,25] )[25,26] ;[26,27] for[27,30] ([30,31] ;[31,32] name[32,33] ;[33,34] )[34,35] {[35,36] if[36,38] ([38,39] name[39,40] )[40,41] break[41,46] ;[46,47] else[47,51] name[52,53] ([53,54] )[54,55] ;[55,56] name[56,57] ([57,58] )[58,59] }[59,60] for[60,63] ([63,64] ;[64,65] ;[65,66] )[66,67] if[67,69] ([69,70] !/~[70,71] name[71,72] )[72,73] name[73,74] ([74,75] )[75,76] ;[76,77] else[77,81] break[82,87] ;[87,88] for[88,91] ([91,92] ;[92,93] name[93,94] ;[94,95] )[95,96] if[96,98] ([98,99] name[99,100] ||[100,102] name[102,103] )[103,104] {[104,105] name[105,106] ([106,107] )[107,108] ;[108,109] name[109,110] ([110,111] )[111,112] }[112,113] else[113,117] break[118,123] ;[123,124] for[124,127] ([127,128] ;[128,129] name[129,130] ||[130,132] name[132,133] ;[133,134] )[134,135] if[135,137] ([137,138] name[138,139] ,[139,140] name[140,141] )[141,142] name[142,143] ([143,144] )[144,145] ;[145,146] else[146,150] break[151,156] ;[156,157] for[157,160] ([160,161] ;[161,162] ;[162,163] )[163,164] if[164,166] ([166,167] name[167,168] )[168,169] {[169,170] name[170,173] name[174,175] =[175,176] name[176,177] ([177,178] )[178,179] ;[179,180] name[180,181] ([181,182] name[182,183] ,[183,184] name[184,185] )[185,186] }[186,187] else[187,191] break[192,197] ;[197,198] if[198,200] ([200,201] name[201,202] )[202,203] {[203,204] for[204,207] ([207,208] ;[208,209] ;[209,210] )[210,211] if[211,213] ([213,214] name[214,215] )[215,216] break[216,221] ;[221,222] else[222,226] if[227,229] ([229,230] name[230,231] )[231,232] name[232,233] ([233,234] )[234,235] }[235,236] else[236,240] name[241,242] ([242,243] )[243,244] end=244
```

## parses: tree

```
Program[0,244] sourceType="module"
  body[0]: ForStatement[0,27]
    body: IfStatement[7,27]
      test: Identifier[10,11] name="x"
      consequent: BreakStatement[12,18]
      alternate: ExpressionStatement[23,27]
        expression: CallExpression[23,26]
          callee: Identifier[23,24] name="y"
  body[1]: ForStatement[27,60]
    test: Identifier[32,33] name="a"
    body: BlockStatement[35,60]
      body[0]: IfStatement[36,56]
        test: Identifier[39,40] name="x"
        consequent: BreakStatement[41,47]
        alternate: ExpressionStatement[52,56]
          expression: CallExpression[52,55]
            callee: Identifier[52,53] name="y"
      body[1]: ExpressionStatement[56,59]
        expression: CallExpression[56,59]
          callee: Identifier[56,57] name="z"
  body[2]: ForStatement[60,88]
    body: IfStatement[67,88]
      test: UnaryExpression[70,72] prefix operator="!"
        argument: Identifier[71,72] name="x"
      consequent: ExpressionStatement[73,77]
        expression: CallExpression[73,76]
          callee: Identifier[73,74] name="y"
      alternate: BreakStatement[82,88]
  body[3]: ForStatement[88,124]
    test: Identifier[93,94] name="a"
    body: IfStatement[96,124]
      test: LogicalExpression[99,103] operator="||"
        left: Identifier[99,100] name="x"
        right: Identifier[102,103] name="w"
      consequent: BlockStatement[104,113]
        body[0]: ExpressionStatement[105,109]
          expression: CallExpression[105,108]
            callee: Identifier[105,106] name="y"
        body[1]: ExpressionStatement[109,112]
          expression: CallExpression[109,112]
            callee: Identifier[109,110] name="q"
      alternate: BreakStatement[118,124]
  body[4]: ForStatement[124,157]
    test: LogicalExpression[129,133] operator="||"
      left: Identifier[129,130] name="a"
      right: Identifier[132,133] name="b"
    body: IfStatement[135,157]
      test: SequenceExpression[138,141]
        expressions[0]: Identifier[138,139] name="c"
        expressions[1]: Identifier[140,141] name="d"
      consequent: ExpressionStatement[142,146]
        expression: CallExpression[142,145]
          callee: Identifier[142,143] name="y"
      alternate: BreakStatement[151,157]
  body[5]: ForStatement[157,198]
    body: IfStatement[164,198]
      test: Identifier[167,168] name="x"
      consequent: BlockStatement[169,187]
        body[0]: VariableDeclaration[170,180] kind="let"
          declarations: VariableDeclarator[174,179]
            id: Identifier[174,175] name="q"
            init: CallExpression[176,179]
              callee: Identifier[176,177] name="g"
        body[1]: ExpressionStatement[180,186]
          expression: CallExpression[180,186]
            callee: Identifier[180,181] name="y"
            arguments[0]: Identifier[182,183] name="q"
            arguments[1]: Identifier[184,185] name="q"
      alternate: BreakStatement[192,198]
  body[6]: IfStatement[198,244]
    test: Identifier[201,202] name="a"
    consequent: BlockStatement[203,236]
      body: ForStatement[204,235]
        body: IfStatement[211,235]
          test: Identifier[214,215] name="x"
          consequent: BreakStatement[216,222]
          alternate: IfStatement[227,235]
            test: Identifier[230,231] name="y"
            consequent: ExpressionStatement[232,235]
              expression: CallExpression[232,235]
                callee: Identifier[232,233] name="z"
    alternate: ExpressionStatement[241,244]
      expression: CallExpression[241,244]
        callee: Identifier[241,242] name="w"
```

## prints {"mode":"beautify"}: code

```
for (;;) if (x) break; else y();
for (;a;) {
  if (x) break; else y();
  z();
}
for (;;) if (!x) y(); else break;
for (;a;) if (x || w) {
  y();
  q();
} else break;
for (;a || b;) if (c, d) y(); else break;
for (;;) if (x) {
  let q = g();
  y(q, q);
} else break;
if (a) {
  for (;;) if (x) break; else if (y) z();
} else w();
```

## prints {"mode":"minify"}: code

```
for(;;)if(x)break;else y();for(;a;){if(x)break;else y();z()}for(;;)if(!x)y();else break;for(;a;)if(x||w){y();q()}else break;for(;a||b;)if(c,d)y();else break;for(;;)if(x){let q=g();y(q,q)}else break;if(a){for(;;)if(x)break;else if(y)z()}else w();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
for(;!x;)y();for(;a&&!x;)y(),z();for(;!x;)y();for(;a&&(x||w);)y(),q();for(;(a||b)&&(c,d);)y();for(;x;){let q=g();y(q,q)}if(a){for(;!x;)if(y)z()}else w();
```

## prints {"mode":"copy"}: code

```
for(;;)if(x)break;else y();for(;a;){if(x)break;else y();z()}for(;;)if(!x)y();else break;for(;a;)if(x||w){y();q()}else break;for(;a||b;)if(c,d)y();else break;for(;;)if(x){let q=g();y(q,q)}else break;if(a){for(;;)if(x)break;else if(y)z()}else w()
```
