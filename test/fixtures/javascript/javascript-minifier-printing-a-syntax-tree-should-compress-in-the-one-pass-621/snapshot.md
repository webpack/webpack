## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] name[16,17] )[17,18] return[18,24] ;[24,25] do[25,27] {[27,28] for[28,31] ([31,32] ;[32,33] ;[33,34] )[34,35] name[35,36] ([36,37] )[37,38] ;[38,39] name[39,40] ([40,41] )[41,42] }[42,43] while[43,48] ([48,49] num[49,50] )[50,51] }[51,52] function[52,60] name[61,62] ([62,63] )[63,64] {[64,65] if[65,67] ([67,68] name[68,69] )[69,70] return[70,76] ;[76,77] switch[77,83] ([83,84] name[84,85] )[85,86] {[86,87] case[87,91] num[92,93] :[93,94] name[94,95] ([95,96] )[96,97] ;[97,98] default[98,105] :[105,106] name[106,107] ([107,108] )[108,109] }[109,110] }[110,111] function[111,119] name[120,121] ([121,122] )[122,123] {[123,124] for[124,127] ([127,128] ;[128,129] ;[129,130] )[130,131] {[131,132] if[132,134] ([134,135] name[135,136] )[136,137] continue[137,145] ;[145,146] name[146,147] ([147,148] )[148,149] ;[149,150] switch[150,156] ([156,157] name[157,158] )[158,159] {[159,160] case[160,164] num[165,166] :[166,167] name[167,168] ([168,169] )[169,170] ;[170,171] default[171,178] :[178,179] name[179,180] ([180,181] )[181,182] }[182,183] }[183,184] }[184,185] function[185,193] name[194,195] ([195,196] )[196,197] {[197,198] if[198,200] ([200,201] name[201,202] )[202,203] return[203,209] ;[209,210] try[210,213] {[213,214] for[214,217] ([217,218] ;[218,219] ;[219,220] )[220,221] name[221,222] ([222,223] )[223,224] ;[224,225] name[225,226] ([226,227] )[227,228] }[228,229] finally[229,236] {[236,237] }[237,238] }[238,239] name[239,240] :[240,241] for[241,244] ([244,245] name[245,248] name[249,250] =[250,251] num[251,252] ;[252,253] name[253,254] </>/<=/>=[254,255] num[255,256] ;[256,257] name[257,258] ++/--[258,260] )[260,261] {[261,262] switch[262,268] ([268,269] name[269,270] )[270,271] {[271,272] case[272,276] num[277,278] :[278,279] continue[279,287] name[288,289] ;[289,290] default[290,297] :[297,298] break[298,303] name[304,305] }[305,306] }[306,307] for[307,310] ([310,311] ;[311,312] ;[312,313] )[313,314] {[314,315] if[315,317] ([317,318] name[318,319] )[319,320] continue[320,328] ;[328,329] break[329,334] }[334,335] end=335
```

## parses: tree

```
Program[0,335] sourceType="module"
  body[0]: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,52]
      body[0]: IfStatement[13,25]
        test: Identifier[16,17] name="x"
        consequent: ReturnStatement[18,25]
      body[1]: DoWhileStatement[25,51]
        body: BlockStatement[27,43]
          body[0]: ForStatement[28,39]
            body: ExpressionStatement[35,39]
              expression: CallExpression[35,38]
                callee: Identifier[35,36] name="g"
          body[1]: ExpressionStatement[39,42]
            expression: CallExpression[39,42]
              callee: Identifier[39,40] name="a"
        test: Literal[49,50] value=0 raw="0"
  body[1]: FunctionDeclaration[52,111]
    id: Identifier[61,62] name="k"
    body: BlockStatement[64,111]
      body[0]: IfStatement[65,77]
        test: Identifier[68,69] name="x"
        consequent: ReturnStatement[70,77]
      body[1]: SwitchStatement[77,110]
        discriminant: Identifier[84,85] name="d"
        cases[0]: SwitchCase[87,98]
          test: Literal[92,93] value=1 raw="1"
          consequent: ExpressionStatement[94,98]
            expression: CallExpression[94,97]
              callee: Identifier[94,95] name="a"
        cases[1]: SwitchCase[98,109]
          consequent: ExpressionStatement[106,109]
            expression: CallExpression[106,109]
              callee: Identifier[106,107] name="b"
  body[2]: FunctionDeclaration[111,185]
    id: Identifier[120,121] name="m"
    body: BlockStatement[123,185]
      body: ForStatement[124,184]
        body: BlockStatement[131,184]
          body[0]: IfStatement[132,146]
            test: Identifier[135,136] name="x"
            consequent: ContinueStatement[137,146]
          body[1]: ExpressionStatement[146,150]
            expression: CallExpression[146,149]
              callee: Identifier[146,147] name="g"
          body[2]: SwitchStatement[150,183]
            discriminant: Identifier[157,158] name="d"
            cases[0]: SwitchCase[160,171]
              test: Literal[165,166] value=1 raw="1"
              consequent: ExpressionStatement[167,171]
                expression: CallExpression[167,170]
                  callee: Identifier[167,168] name="a"
            cases[1]: SwitchCase[171,182]
              consequent: ExpressionStatement[179,182]
                expression: CallExpression[179,182]
                  callee: Identifier[179,180] name="b"
  body[3]: FunctionDeclaration[185,239]
    id: Identifier[194,195] name="n"
    body: BlockStatement[197,239]
      body[0]: IfStatement[198,210]
        test: Identifier[201,202] name="x"
        consequent: ReturnStatement[203,210]
      body[1]: TryStatement[210,238]
        block: BlockStatement[213,229]
          body[0]: ForStatement[214,225]
            body: ExpressionStatement[221,225]
              expression: CallExpression[221,224]
                callee: Identifier[221,222] name="g"
          body[1]: ExpressionStatement[225,228]
            expression: CallExpression[225,228]
              callee: Identifier[225,226] name="a"
        finalizer: BlockStatement[236,238]
  body[4]: LabeledStatement[239,307]
    label: Identifier[239,240] name="l"
    body: ForStatement[241,307]
      init: VariableDeclaration[245,252] kind="let"
        declarations: VariableDeclarator[249,252]
          id: Identifier[249,250] name="i"
          init: Literal[251,252] value=0 raw="0"
      test: BinaryExpression[253,256] operator="<"
        left: Identifier[253,254] name="i"
        right: Literal[255,256] value=1 raw="1"
      update: UpdateExpression[257,260] operator="++"
        argument: Identifier[257,258] name="i"
      body: BlockStatement[261,307]
        body: SwitchStatement[262,306]
          discriminant: Identifier[269,270] name="i"
          cases[0]: SwitchCase[272,290]
            test: Literal[277,278] value=0 raw="0"
            consequent: ContinueStatement[279,290]
              label: Identifier[288,289] name="l"
          cases[1]: SwitchCase[290,305]
            consequent: BreakStatement[298,305]
              label: Identifier[304,305] name="l"
  body[5]: ForStatement[307,335]
    body: BlockStatement[314,335]
      body[0]: IfStatement[315,329]
        test: Identifier[318,319] name="x"
        consequent: ContinueStatement[320,329]
      body[1]: BreakStatement[329,334]
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (x) return;
  do {
    for (;;) g();
    a();
  } while (0);
}
function k() {
  if (x) return;
  switch (d) {
    case 1:
    a();
    default:
    b();
  }
}
function m() {
  for (;;) {
    if (x) continue;
    g();
    switch (d) {
      case 1:
      a();
      default:
      b();
    }
  }
}
function n() {
  if (x) return;
  try {
    for (;;) g();
    a();
  } finally {}
}
l: for (let i = 0; i < 1; i++) {
  switch (i) {
    case 0:
    continue l;
    default:
    break l;
  }
}
for (;;) {
  if (x) continue;
  break;
}
```

## prints {"mode":"minify"}: code

```
function f(){if(x)return;do{for(;;)g();a()}while(0)}function k(){if(x)return;switch(d){case 1:a();default:b()}}function m(){for(;;){if(x)continue;g();switch(d){case 1:a();default:b()}}}function n(){if(x)return;try{for(;;)g();a()}finally{}}l:for(let i=0;i<1;i++){switch(i){case 0:continue l;default:break l}}for(;;){if(x)continue;break}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){if(!x){for(;;)g();a()}}function k(){if(!x){if(d===1)a();b()}}function m(){for(;;)if(!x){g();if(d===1)a();b()}}function n(){if(!x){for(;;)g();a()}}i:for(let i=0;i<1;i++){if(i===0)continue;break i}for(;;)if(!x)break;
```

## prints {"mode":"copy"}: code

```
function f(){if(x)return;do{for(;;)g();a()}while(0)}function k(){if(x)return;switch(d){case 1:a();default:b()}}function m(){for(;;){if(x)continue;g();switch(d){case 1:a();default:b()}}}function n(){if(x)return;try{for(;;)g();a()}finally{}}l:for(let i=0;i<1;i++){switch(i){case 0:continue l;default:break l}}for(;;){if(x)continue;break}
```
