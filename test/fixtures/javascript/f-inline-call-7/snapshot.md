## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] if[16,18] ([19,20] name[20,21] )[21,22] {[23,24] name[25,26] ([26,27] )[27,28] ;[28,29] return[30,36] ;[36,37] }[38,39] !/~[40,41] function[41,49] ([50,51] )[51,52] {[53,54] name[55,56] ([56,57] )[57,58] ;[58,59] if[60,62] ([63,64] name[64,65] )[65,66] name[67,68] ([68,69] )[69,70] ;[70,71] }[72,73] ([73,74] )[74,75] ;[75,76] }[77,78] function[79,87] name[88,90] ([90,91] name[91,92] )[92,93] {[94,95] function[96,104] name[105,106] ([106,107] )[107,108] {[109,110] name[111,112] ([112,113] )[113,114] ;[114,115] if[116,118] ([119,120] name[120,121] )[121,122] name[123,124] ([124,125] )[125,126] ;[126,127] }[128,129] if[130,132] ([133,134] name[134,135] )[135,136] {[137,138] name[139,140] ([140,141] )[141,142] ;[142,143] return[144,150] ;[150,151] }[152,153] name[154,155] ([155,156] )[156,157] ;[157,158] }[159,160] function[161,169] name[170,171] ([171,172] name[172,173] )[173,174] {[175,176] function[177,185] name[186,187] ([187,188] )[188,189] {[190,191] name[192,193] ([193,194] )[194,195] ;[195,196] if[197,199] ([200,201] name[201,202] )[202,203] name[204,205] ([205,206] )[206,207] ;[207,208] }[209,210] if[211,213] ([214,215] name[215,216] )[216,217] return[218,224] ;[224,225] name[226,227] ([227,228] )[228,229] ;[229,230] }[231,232] function[233,241] name[242,243] ([243,244] name[244,245] )[245,246] {[247,248] if[249,251] ([252,253] name[253,254] )[254,255] {[256,257] name[258,259] ([259,260] )[260,261] ;[261,262] return[263,269] ;[269,270] }[271,272] ([273,274] function[274,282] ([283,284] )[284,285] {[286,287] name[288,289] ([289,290] )[290,291] ;[291,292] if[293,295] ([296,297] name[297,298] )[298,299] name[300,301] ([301,302] )[302,303] ;[303,304] }[305,306] )[306,307] ([307,308] )[308,309] ;[309,310] }[311,312] end=313
```

## parses: tree

```
Program[0,313] sourceType="module"
  body[0]: FunctionDeclaration[0,78]
    id: Identifier[9,10] name="a"
    params: Identifier[11,12] name="c"
    body: BlockStatement[14,78]
      body[0]: IfStatement[16,39]
        test: Identifier[20,21] name="c"
        consequent: BlockStatement[23,39]
          body[0]: ExpressionStatement[25,29]
            expression: CallExpression[25,28]
              callee: Identifier[25,26] name="y"
          body[1]: ReturnStatement[30,37]
      body[1]: ExpressionStatement[40,76]
        expression: UnaryExpression[40,75] prefix operator="!"
          argument: CallExpression[41,75]
            callee: FunctionExpression[41,73]
              body: BlockStatement[53,73]
                body[0]: ExpressionStatement[55,59]
                  expression: CallExpression[55,58]
                    callee: Identifier[55,56] name="x"
                body[1]: IfStatement[60,71]
                  test: Identifier[64,65] name="b"
                  consequent: ExpressionStatement[67,71]
                    expression: CallExpression[67,70]
                      callee: Identifier[67,68] name="d"
  body[1]: FunctionDeclaration[79,160]
    id: Identifier[88,90] name="b2"
    params: Identifier[91,92] name="c"
    body: BlockStatement[94,160]
      body[0]: FunctionDeclaration[96,129]
        id: Identifier[105,106] name="t"
        body: BlockStatement[109,129]
          body[0]: ExpressionStatement[111,115]
            expression: CallExpression[111,114]
              callee: Identifier[111,112] name="x"
          body[1]: IfStatement[116,127]
            test: Identifier[120,121] name="b"
            consequent: ExpressionStatement[123,127]
              expression: CallExpression[123,126]
                callee: Identifier[123,124] name="d"
      body[1]: IfStatement[130,153]
        test: Identifier[134,135] name="c"
        consequent: BlockStatement[137,153]
          body[0]: ExpressionStatement[139,143]
            expression: CallExpression[139,142]
              callee: Identifier[139,140] name="y"
          body[1]: ReturnStatement[144,151]
      body[2]: ExpressionStatement[154,158]
        expression: CallExpression[154,157]
          callee: Identifier[154,155] name="t"
  body[2]: FunctionDeclaration[161,232]
    id: Identifier[170,171] name="e"
    params: Identifier[172,173] name="c"
    body: BlockStatement[175,232]
      body[0]: FunctionDeclaration[177,210]
        id: Identifier[186,187] name="t"
        body: BlockStatement[190,210]
          body[0]: ExpressionStatement[192,196]
            expression: CallExpression[192,195]
              callee: Identifier[192,193] name="x"
          body[1]: IfStatement[197,208]
            test: Identifier[201,202] name="b"
            consequent: ExpressionStatement[204,208]
              expression: CallExpression[204,207]
                callee: Identifier[204,205] name="d"
      body[1]: IfStatement[211,225]
        test: Identifier[215,216] name="c"
        consequent: ReturnStatement[218,225]
      body[2]: ExpressionStatement[226,230]
        expression: CallExpression[226,229]
          callee: Identifier[226,227] name="t"
  body[3]: FunctionDeclaration[233,312]
    id: Identifier[242,243] name="f"
    params: Identifier[244,245] name="c"
    body: BlockStatement[247,312]
      body[0]: IfStatement[249,272]
        test: Identifier[253,254] name="c"
        consequent: BlockStatement[256,272]
          body[0]: ExpressionStatement[258,262]
            expression: CallExpression[258,261]
              callee: Identifier[258,259] name="y"
          body[1]: ReturnStatement[263,270]
      body[1]: ExpressionStatement[273,310]
        expression: CallExpression[273,309]
          callee: FunctionExpression[274,306]
            body: BlockStatement[286,306]
              body[0]: ExpressionStatement[288,292]
                expression: CallExpression[288,291]
                  callee: Identifier[288,289] name="x"
              body[1]: IfStatement[293,304]
                test: Identifier[297,298] name="b"
                consequent: ExpressionStatement[300,304]
                  expression: CallExpression[300,303]
                    callee: Identifier[300,301] name="d"
```

## prints {"mode":"beautify"}: code

```
function a(c) {
  if (c) {
    y();
    return;
  }
  !function () {
    x();
    if (b) d();
  }();
}
function b2(c) {
  function t() {
    x();
    if (b) d();
  }
  if (c) {
    y();
    return;
  }
  t();
}
function e(c) {
  function t() {
    x();
    if (b) d();
  }
  if (c) return;
  t();
}
function f(c) {
  if (c) {
    y();
    return;
  }
  (
    function () {
      x();
      if (b) d();
    }
  )();
}
```

## prints {"mode":"minify"}: code

```
function a(c){if(c){y();return}!function(){x();if(b)d()}()}function b2(c){function t(){x();if(b)d()}if(c){y();return}t()}function e(c){function t(){x();if(b)d()}if(c)return;t()}function f(c){if(c){y();return}(function(){x();if(b)d()})()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function a(c){if(c)y();else{x();if(b)d()}}function b2(c){if(c)y();else{x();if(b)d()}}function e(c){if(!c){x();if(b)d()}}function f(c){if(c){y();return}x();if(b)d()}
```

## prints {"mode":"copy"}: code

```
function a(c) { if (c) { y(); return; } !function () { x(); if (b) d(); }(); }
function b2(c) { function t() { x(); if (b) d(); } if (c) { y(); return; } t(); }
function e(c) { function t() { x(); if (b) d(); } if (c) return; t(); }
function f(c) { if (c) { y(); return; } (function () { x(); if (b) d(); })(); }

```
