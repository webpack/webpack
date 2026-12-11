## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] ;[5,6] )[6,7] if[7,9] ([9,10] name[10,11] )[11,12] break[12,17] ;[17,18] for[18,21] ([21,22] ;[22,23] ;[23,24] )[24,25] if[25,27] ([27,28] !/~[28,29] name[29,30] )[30,31] break[31,36] ;[36,37] for[37,40] ([40,41] ;[41,42] name[42,43] ;[43,44] )[44,45] {[45,46] if[46,48] ([48,49] name[49,50] )[50,51] break[51,56] ;[56,57] name[57,58] ([58,59] )[59,60] }[60,61] while[61,66] ([66,67] name[67,68] )[68,69] {[69,70] if[70,72] ([72,73] name[73,74] )[74,75] break[75,80] ;[80,81] name[81,82] ([82,83] )[83,84] }[84,85] while[85,90] ([90,91] num[91,92] )[92,93] {[93,94] if[94,96] ([96,97] name[97,98] ==/!=/===/!==[98,100] name[100,101] )[101,102] break[102,107] ;[107,108] name[108,109] ([109,110] )[110,111] }[111,112] for[112,115] ([115,116] ;[116,117] name[117,118] ||[118,120] name[120,121] ;[121,122] )[122,123] if[123,125] ([125,126] name[126,127] &&[127,129] name[129,130] )[130,131] break[131,136] ;[136,137] name[137,138] :[138,139] for[139,142] ([142,143] ;[143,144] ;[144,145] )[145,146] {[146,147] if[147,149] ([149,150] name[150,151] )[151,152] break[152,157] name[158,159] ;[159,160] name[160,161] ([161,162] )[162,163] }[163,164] for[164,167] ([167,168] ;[168,169] ;[169,170] )[170,171] {[171,172] if[172,174] ([174,175] name[175,176] )[176,177] continue[177,185] ;[185,186] name[186,187] ([187,188] )[188,189] }[189,190] for[190,193] ([193,194] ;[194,195] name[195,196] =[196,197] name[197,198] ;[198,199] )[199,200] if[200,202] ([202,203] name[203,204] )[204,205] break[205,210] ;[210,211] for[211,214] ([214,215] ;[215,216] name[216,217] ;[217,218] )[218,219] if[219,221] ([221,222] !/~[222,223] ([223,224] name[224,225] &&[225,227] name[227,228] )[228,229] )[229,230] break[230,235] ;[235,236] var[236,239] name[240,241] =[241,242] num[242,243] ;[243,244] for[244,247] ([247,248] ;[248,249] ;[249,250] )[250,251] {[251,252] if[252,254] ([254,255] name[255,256] )[256,257] break[257,262] ;[262,263] name[263,266] name[267,268] =[268,269] name[269,270] ([270,271] )[271,272] ;[272,273] name[273,274] ([274,275] name[275,276] ,[276,277] name[277,278] )[278,279] }[279,280] for[280,283] ([283,284] ;[284,285] ;[285,286] )[286,287] {[287,288] ;[288,289] if[289,291] ([291,292] name[292,293] )[293,294] break[294,299] ;[299,300] name[300,301] ([301,302] )[302,303] }[303,304] for[304,307] ([307,308] ;[308,309] true[309,313] ;[313,314] )[314,315] {[315,316] if[316,318] ([318,319] name[319,320] )[320,321] break[321,326] ;[326,327] name[327,328] ([328,329] )[329,330] }[330,331] end=331
```

## parses: tree

```
Program[0,331] sourceType="module"
  body[0]: ForStatement[0,18]
    body: IfStatement[7,18]
      test: Identifier[10,11] name="x"
      consequent: BreakStatement[12,18]
  body[1]: ForStatement[18,37]
    body: IfStatement[25,37]
      test: UnaryExpression[28,30] prefix operator="!"
        argument: Identifier[29,30] name="x"
      consequent: BreakStatement[31,37]
  body[2]: ForStatement[37,61]
    test: Identifier[42,43] name="a"
    body: BlockStatement[45,61]
      body[0]: IfStatement[46,57]
        test: Identifier[49,50] name="x"
        consequent: BreakStatement[51,57]
      body[1]: ExpressionStatement[57,60]
        expression: CallExpression[57,60]
          callee: Identifier[57,58] name="y"
  body[3]: WhileStatement[61,85]
    test: Identifier[67,68] name="x"
    body: BlockStatement[69,85]
      body[0]: IfStatement[70,81]
        test: Identifier[73,74] name="y"
        consequent: BreakStatement[75,81]
      body[1]: ExpressionStatement[81,84]
        expression: CallExpression[81,84]
          callee: Identifier[81,82] name="z"
  body[4]: WhileStatement[85,112]
    test: Literal[91,92] value=1 raw="1"
    body: BlockStatement[93,112]
      body[0]: IfStatement[94,108]
        test: BinaryExpression[97,101] operator="=="
          left: Identifier[97,98] name="a"
          right: Identifier[100,101] name="b"
        consequent: BreakStatement[102,108]
      body[1]: ExpressionStatement[108,111]
        expression: CallExpression[108,111]
          callee: Identifier[108,109] name="c"
  body[5]: ForStatement[112,137]
    test: LogicalExpression[117,121] operator="||"
      left: Identifier[117,118] name="a"
      right: Identifier[120,121] name="b"
    body: IfStatement[123,137]
      test: LogicalExpression[126,130] operator="&&"
        left: Identifier[126,127] name="c"
        right: Identifier[129,130] name="d"
      consequent: BreakStatement[131,137]
  body[6]: LabeledStatement[137,164]
    label: Identifier[137,138] name="l"
    body: ForStatement[139,164]
      body: BlockStatement[146,164]
        body[0]: IfStatement[147,160]
          test: Identifier[150,151] name="x"
          consequent: BreakStatement[152,160]
            label: Identifier[158,159] name="l"
        body[1]: ExpressionStatement[160,163]
          expression: CallExpression[160,163]
            callee: Identifier[160,161] name="y"
  body[7]: ForStatement[164,190]
    body: BlockStatement[171,190]
      body[0]: IfStatement[172,186]
        test: Identifier[175,176] name="x"
        consequent: ContinueStatement[177,186]
      body[1]: ExpressionStatement[186,189]
        expression: CallExpression[186,189]
          callee: Identifier[186,187] name="y"
  body[8]: ForStatement[190,211]
    test: AssignmentExpression[195,198] operator="="
      left: Identifier[195,196] name="a"
      right: Identifier[197,198] name="b"
    body: IfStatement[200,211]
      test: Identifier[203,204] name="x"
      consequent: BreakStatement[205,211]
  body[9]: ForStatement[211,236]
    test: Identifier[216,217] name="a"
    body: IfStatement[219,236]
      test: UnaryExpression[222,229] prefix operator="!"
        argument: LogicalExpression[224,228] operator="&&"
          left: Identifier[224,225] name="b"
          right: Identifier[227,228] name="c"
      consequent: BreakStatement[230,236]
  body[10]: VariableDeclaration[236,244] kind="var"
    declarations: VariableDeclarator[240,243]
      id: Identifier[240,241] name="x"
      init: Literal[242,243] value=1 raw="1"
  body[11]: ForStatement[244,280]
    body: BlockStatement[251,280]
      body[0]: IfStatement[252,263]
        test: Identifier[255,256] name="x"
        consequent: BreakStatement[257,263]
      body[1]: VariableDeclaration[263,273] kind="let"
        declarations: VariableDeclarator[267,272]
          id: Identifier[267,268] name="x"
          init: CallExpression[269,272]
            callee: Identifier[269,270] name="g"
      body[2]: ExpressionStatement[273,279]
        expression: CallExpression[273,279]
          callee: Identifier[273,274] name="h"
          arguments[0]: Identifier[275,276] name="x"
          arguments[1]: Identifier[277,278] name="x"
  body[12]: ForStatement[280,304]
    body: BlockStatement[287,304]
      body[0]: EmptyStatement[288,289]
      body[1]: IfStatement[289,300]
        test: Identifier[292,293] name="x"
        consequent: BreakStatement[294,300]
      body[2]: ExpressionStatement[300,303]
        expression: CallExpression[300,303]
          callee: Identifier[300,301] name="y"
  body[13]: ForStatement[304,331]
    test: Literal[309,313] value=true raw="true"
    body: BlockStatement[315,331]
      body[0]: IfStatement[316,327]
        test: Identifier[319,320] name="x"
        consequent: BreakStatement[321,327]
      body[1]: ExpressionStatement[327,330]
        expression: CallExpression[327,330]
          callee: Identifier[327,328] name="y"
```

## prints {"mode":"beautify"}: code

```
for (;;) if (x) break;
for (;;) if (!x) break;
for (;a;) {
  if (x) break;
  y();
}
while (x) {
  if (y) break;
  z();
}
while (1) {
  if (a == b) break;
  c();
}
for (;a || b;) if (c && d) break;
l: for (;;) {
  if (x) break l;
  y();
}
for (;;) {
  if (x) continue;
  y();
}
for (;a = b;) if (x) break;
for (;a;) if (!(b && c)) break;
var x = 1;
for (;;) {
  if (x) break;
  let x = g();
  h(x, x);
}
for (;;) {
  if (x) break;
  y();
}
for (;true;) {
  if (x) break;
  y();
}
```

## prints {"mode":"minify"}: code

```
for(;;)if(x)break;for(;;)if(!x)break;for(;a;){if(x)break;y()}while(x){if(y)break;z()}while(1){if(a==b)break;c()}for(;a||b;)if(c&&d)break;l:for(;;){if(x)break l;y()}for(;;){if(x)continue;y()}for(;a=b;)if(x)break;for(;a;)if(!(b&&c))break;var x=1;for(;;){if(x)break;let x=g();h(x,x)}for(;;){if(x)break;y()}for(;true;){if(x)break;y()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
for(;!x;);for(;x;);for(;a&&!x;)y();while(x&&!y)z();while(a!=b)c();for(;(a||b)&&!(c&&d););for(;!x;)y();for(;;)x||y();for(;(a=b)&&!x;);for(;a&&b&&c;);for(var x=1;;){if(r)break;let r=g();h(r,r)}for(;!x;)y();for(;!x;)y();
```

## prints {"mode":"copy"}: code

```
for(;;)if(x)break;for(;;)if(!x)break;for(;a;){if(x)break;y()}while(x){if(y)break;z()}while(1){if(a==b)break;c()}for(;a||b;)if(c&&d)break;l:for(;;){if(x)break l;y()}for(;;){if(x)continue;y()}for(;a=b;)if(x)break;for(;a;)if(!(b&&c))break;var x=1;for(;;){if(x)break;let x=g();h(x,x)}for(;;){;if(x)break;y()}for(;true;){if(x)break;y()}
```
