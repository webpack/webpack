## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] {[5,6] do[6,8] {[8,9] for[9,12] ([12,13] ;[13,14] ;[14,15] )[15,16] name[16,17] ([17,18] )[18,19] ;[19,20] name[20,21] ([21,22] )[22,23] ;[23,24] break[24,29] }[29,30] while[30,35] ([35,36] name[36,37] )[37,38] }[38,39] if[39,41] ([41,42] name[42,43] )[43,44] {[44,45] do[45,47] {[47,48] for[48,51] ([51,52] ;[52,53] ;[53,54] )[54,55] name[55,56] ([56,57] )[57,58] ;[58,59] name[59,60] ([60,61] )[61,62] }[62,63] while[63,68] ([68,69] num[69,70] )[70,71] }[71,72] if[72,74] ([74,75] name[75,76] )[76,77] {[77,78] try[78,81] {[81,82] }[82,83] finally[83,90] {[90,91] for[91,94] ([94,95] ;[95,96] ;[96,97] )[97,98] name[98,99] ([99,100] )[100,101] ;[101,102] name[102,103] ([103,104] )[104,105] }[105,106] }[106,107] for[107,110] ([110,111] ;[111,112] ;[112,113] )[113,114] {[114,115] do[115,117] {[117,118] for[118,121] ([121,122] ;[122,123] ;[123,124] )[124,125] name[125,126] ([126,127] )[127,128] ;[128,129] name[129,130] ([130,131] )[131,132] ;[132,133] break[133,138] }[138,139] while[139,144] ([144,145] name[145,146] )[146,147] }[147,148] if[148,150] ([150,151] name[151,152] )[152,153] {[153,154] try[154,157] {[157,158] for[158,161] ([161,162] ;[162,163] ;[163,164] )[164,165] name[165,166] ([166,167] )[167,168] ;[168,169] name[169,170] ([170,171] )[171,172] }[172,173] finally[173,180] {[180,181] }[181,182] }[182,183] end=183
```

## parses: tree

```
Program[0,183] sourceType="module"
  body[0]: IfStatement[0,39]
    test: Identifier[3,4] name="a"
    consequent: BlockStatement[5,39]
      body: DoWhileStatement[6,38]
        body: BlockStatement[8,30]
          body[0]: ForStatement[9,20]
            body: ExpressionStatement[16,20]
              expression: CallExpression[16,19]
                callee: Identifier[16,17] name="g"
          body[1]: ExpressionStatement[20,24]
            expression: CallExpression[20,23]
              callee: Identifier[20,21] name="f"
          body[2]: BreakStatement[24,29]
        test: Identifier[36,37] name="x"
  body[1]: IfStatement[39,72]
    test: Identifier[42,43] name="a"
    consequent: BlockStatement[44,72]
      body: DoWhileStatement[45,71]
        body: BlockStatement[47,63]
          body[0]: ForStatement[48,59]
            body: ExpressionStatement[55,59]
              expression: CallExpression[55,58]
                callee: Identifier[55,56] name="g"
          body[1]: ExpressionStatement[59,62]
            expression: CallExpression[59,62]
              callee: Identifier[59,60] name="f"
        test: Literal[69,70] value=0 raw="0"
  body[2]: IfStatement[72,107]
    test: Identifier[75,76] name="a"
    consequent: BlockStatement[77,107]
      body: TryStatement[78,106]
        block: BlockStatement[81,83]
        finalizer: BlockStatement[90,106]
          body[0]: ForStatement[91,102]
            body: ExpressionStatement[98,102]
              expression: CallExpression[98,101]
                callee: Identifier[98,99] name="g"
          body[1]: ExpressionStatement[102,105]
            expression: CallExpression[102,105]
              callee: Identifier[102,103] name="f"
  body[3]: ForStatement[107,148]
    body: BlockStatement[114,148]
      body: DoWhileStatement[115,147]
        body: BlockStatement[117,139]
          body[0]: ForStatement[118,129]
            body: ExpressionStatement[125,129]
              expression: CallExpression[125,128]
                callee: Identifier[125,126] name="g"
          body[1]: ExpressionStatement[129,133]
            expression: CallExpression[129,132]
              callee: Identifier[129,130] name="f"
          body[2]: BreakStatement[133,138]
        test: Identifier[145,146] name="x"
  body[4]: IfStatement[148,183]
    test: Identifier[151,152] name="a"
    consequent: BlockStatement[153,183]
      body: TryStatement[154,182]
        block: BlockStatement[157,173]
          body[0]: ForStatement[158,169]
            body: ExpressionStatement[165,169]
              expression: CallExpression[165,168]
                callee: Identifier[165,166] name="g"
          body[1]: ExpressionStatement[169,172]
            expression: CallExpression[169,172]
              callee: Identifier[169,170] name="f"
        finalizer: BlockStatement[180,182]
```

## prints {"mode":"beautify"}: code

```
if (a) {
  do {
    for (;;) g();
    f();
    break;
  } while (x);
}
if (a) {
  do {
    for (;;) g();
    f();
  } while (0);
}
if (a) {
  try {} finally {
    for (;;) g();
    f();
  }
}
for (;;) {
  do {
    for (;;) g();
    f();
    break;
  } while (x);
}
if (a) {
  try {
    for (;;) g();
    f();
  } finally {}
}
```

## prints {"mode":"minify"}: code

```
if(a){do{for(;;)g();f();break}while(x)}if(a){do{for(;;)g();f()}while(0)}if(a){try{}finally{for(;;)g();f()}}for(;;){do{for(;;)g();f();break}while(x)}if(a){try{for(;;)g();f()}finally{}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
if(a){for(;;)g();f()}if(a){for(;;)g();f()}if(a){for(;;)g();f()}for(;;){for(;;)g();f()}if(a){for(;;)g();f()}
```

## prints {"mode":"copy"}: code

```
if(a){do{for(;;)g();f();break}while(x)}if(a){do{for(;;)g();f()}while(0)}if(a){try{}finally{for(;;)g();f()}}for(;;){do{for(;;)g();f();break}while(x)}if(a){try{for(;;)g();f()}finally{}}
```
