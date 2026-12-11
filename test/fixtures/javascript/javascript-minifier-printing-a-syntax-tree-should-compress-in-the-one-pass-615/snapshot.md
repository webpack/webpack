## tokenizes: tokens

```
while[0,5] ([5,6] name[6,7] )[7,8] {[8,9] if[9,11] ([11,12] name[12,13] )[13,14] continue[14,22] ;[22,23] name[23,24] ([24,25] )[25,26] ;[26,27] name[27,28] ([28,29] )[29,30] }[30,31] function[31,39] name[40,41] ([41,42] )[42,43] {[43,44] if[44,46] ([46,47] name[47,48] )[48,49] return[49,55] ;[55,56] name[56,57] ([57,58] )[58,59] ;[59,60] if[60,62] ([62,63] name[63,64] )[64,65] return[65,71] ;[71,72] name[72,73] ([73,74] )[74,75] ;[75,76] name[76,77] ([77,78] )[78,79] }[79,80] function[80,88] name[89,90] ([90,91] )[91,92] {[92,93] if[93,95] ([95,96] name[96,97] )[97,98] return[98,104] ;[104,105] name[105,106] ([106,107] )[107,108] ;[108,109] for[109,112] ([112,113] ;[113,114] ;[114,115] )[115,116] name[116,117] ([117,118] )[118,119] }[119,120] function[120,128] name[129,130] ([130,131] )[131,132] {[132,133] if[133,135] ([135,136] name[136,137] )[137,138] return[138,144] ;[144,145] name[145,146] ([146,147] )[147,148] ;[148,149] class[149,154] name[155,156] {[156,157] }[157,158] name[158,159] ([159,160] name[160,161] )[161,162] }[162,163] function[163,171] name[172,173] ([173,174] )[174,175] {[175,176] if[176,178] ([178,179] name[179,180] )[180,181] return[181,187] ;[187,188] name[188,189] ([189,190] )[190,191] ;[191,192] ;[192,193] name[193,194] ([194,195] )[195,196] }[196,197] end=197
```

## parses: tree

```
Program[0,197] sourceType="module"
  body[0]: WhileStatement[0,31]
    test: Identifier[6,7] name="x"
    body: BlockStatement[8,31]
      body[0]: IfStatement[9,23]
        test: Identifier[12,13] name="y"
        consequent: ContinueStatement[14,23]
      body[1]: ExpressionStatement[23,27]
        expression: CallExpression[23,26]
          callee: Identifier[23,24] name="z"
      body[2]: ExpressionStatement[27,30]
        expression: CallExpression[27,30]
          callee: Identifier[27,28] name="w"
  body[1]: FunctionDeclaration[31,80]
    id: Identifier[40,41] name="f"
    body: BlockStatement[43,80]
      body[0]: IfStatement[44,56]
        test: Identifier[47,48] name="x"
        consequent: ReturnStatement[49,56]
      body[1]: ExpressionStatement[56,60]
        expression: CallExpression[56,59]
          callee: Identifier[56,57] name="a"
      body[2]: IfStatement[60,72]
        test: Identifier[63,64] name="y"
        consequent: ReturnStatement[65,72]
      body[3]: ExpressionStatement[72,76]
        expression: CallExpression[72,75]
          callee: Identifier[72,73] name="b"
      body[4]: ExpressionStatement[76,79]
        expression: CallExpression[76,79]
          callee: Identifier[76,77] name="c"
  body[2]: FunctionDeclaration[80,120]
    id: Identifier[89,90] name="n"
    body: BlockStatement[92,120]
      body[0]: IfStatement[93,105]
        test: Identifier[96,97] name="x"
        consequent: ReturnStatement[98,105]
      body[1]: ExpressionStatement[105,109]
        expression: CallExpression[105,108]
          callee: Identifier[105,106] name="a"
      body[2]: ForStatement[109,119]
        body: ExpressionStatement[116,119]
          expression: CallExpression[116,119]
            callee: Identifier[116,117] name="b"
  body[3]: FunctionDeclaration[120,163]
    id: Identifier[129,130] name="m"
    body: BlockStatement[132,163]
      body[0]: IfStatement[133,145]
        test: Identifier[136,137] name="x"
        consequent: ReturnStatement[138,145]
      body[1]: ExpressionStatement[145,149]
        expression: CallExpression[145,148]
          callee: Identifier[145,146] name="a"
      body[2]: ClassDeclaration[149,158]
        id: Identifier[155,156] name="K"
        body: ClassBody[156,158]
      body[3]: ExpressionStatement[158,162]
        expression: CallExpression[158,162]
          callee: Identifier[158,159] name="b"
          arguments: Identifier[160,161] name="K"
  body[4]: FunctionDeclaration[163,197]
    id: Identifier[172,173] name="p"
    body: BlockStatement[175,197]
      body[0]: IfStatement[176,188]
        test: Identifier[179,180] name="x"
        consequent: ReturnStatement[181,188]
      body[1]: ExpressionStatement[188,192]
        expression: CallExpression[188,191]
          callee: Identifier[188,189] name="a"
      body[2]: EmptyStatement[192,193]
      body[3]: ExpressionStatement[193,196]
        expression: CallExpression[193,196]
          callee: Identifier[193,194] name="b"
```

## prints {"mode":"beautify"}: code

```
while (x) {
  if (y) continue;
  z();
  w();
}
function f() {
  if (x) return;
  a();
  if (y) return;
  b();
  c();
}
function n() {
  if (x) return;
  a();
  for (;;) b();
}
function m() {
  if (x) return;
  a();
  class K {}
  b(K);
}
function p() {
  if (x) return;
  a();
  b();
}
```

## prints {"mode":"minify"}: code

```
while(x){if(y)continue;z();w()}function f(){if(x)return;a();if(y)return;b();c()}function n(){if(x)return;a();for(;;)b()}function m(){if(x)return;a();class K{}b(K)}function p(){if(x)return;a();b()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
for(;x;)if(!y)z(),w();function f(){if(!x){a();if(!y)b(),c()}}function n(){if(!x)for(a();;)b()}function m(){if(!x)a(),b(class{})}function p(){if(!x)a(),b()}
```

## prints {"mode":"copy"}: code

```
while(x){if(y)continue;z();w()}function f(){if(x)return;a();if(y)return;b();c()}function n(){if(x)return;a();for(;;)b()}function m(){if(x)return;a();class K{}b(K)}function p(){if(x)return;a();;b()}
```
