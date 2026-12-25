## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] function[15,23] name[24,27] ([27,28] name[28,29] )[29,30] {[31,32] name[33,40] .[40,41] name[41,44] ([44,45] name[45,46] )[46,47] ;[47,48] }[49,50] name[51,54] ([54,55] num[55,56] )[56,57] ;[57,58] name[59,60] ([60,61] )[61,62] ;[62,63] }[64,65] function[66,74] name[75,76] ([76,77] )[77,78] {[79,80] function[81,89] name[90,91] ([91,92] )[92,93] {[94,95] if[96,98] ([99,100] name[100,101] )[101,102] name[103,104] ([104,105] )[105,106] ;[106,107] name[108,109] ([109,110] )[110,111] ;[111,112] }[113,114] name[115,116] ([116,117] )[117,118] ;[118,119] name[120,121] ([121,122] )[122,123] ;[123,124] }[125,126] function[127,135] name[136,137] ([137,138] )[138,139] {[140,141] var[142,145] name[146,147] =[148,149] function[150,158] ([159,160] )[160,161] {[162,163] if[164,166] ([167,168] name[168,169] )[169,170] name[171,172] ([172,173] )[173,174] ;[174,175] name[176,177] ([177,178] )[178,179] ;[179,180] }[181,182] ;[182,183] name[184,185] ([185,186] )[186,187] ;[187,188] }[189,190] function[191,199] name[200,201] ([201,202] )[202,203] {[204,205] function[206,214] name[215,216] ([216,217] )[217,218] {[219,220] name[221,224] name[225,226] =[227,228] name[229,230] ([230,231] )[231,232] ;[232,233] if[234,236] ([237,238] name[238,239] )[239,240] name[241,242] ([242,243] )[243,244] ;[244,245] name[246,247] ([247,248] name[248,249] )[249,250] ;[250,251] }[252,253] name[254,255] ([255,256] )[256,257] ;[257,258] name[259,260] ([260,261] )[261,262] ;[262,263] }[264,265] function[266,274] name[275,276] ([276,277] )[277,278] {[279,280] function[281,289] name[290,291] ([291,292] )[292,293] {[294,295] if[296,298] ([299,300] name[300,301] )[301,302] name[303,304] ([304,305] )[305,306] ;[306,307] name[308,309] ([309,310] )[310,311] ;[311,312] }[313,314] return[315,321] name[322,323] ([323,324] )[324,325] ;[325,326] }[327,328] function[329,337] name[338,339] ([339,340] )[340,341] {[342,343] ([344,345] function[345,353] ([354,355] )[355,356] {[357,358] if[359,361] ([362,363] name[363,364] )[364,365] name[366,367] ([367,368] )[368,369] ;[369,370] name[371,372] ([372,373] )[373,374] ;[374,375] }[376,377] )[377,378] ([378,379] )[379,380] ;[380,381] name[382,383] ([383,384] )[384,385] ;[385,386] }[387,388] function[389,397] name[398,399] ([399,400] )[400,401] {[402,403] function[404,412] name[413,414] ([414,415] name[415,416] )[416,417] {[418,419] if[420,422] ([423,424] name[424,425] )[425,426] name[427,428] ([428,429] )[429,430] ;[430,431] name[432,433] ([433,434] name[434,435] )[435,436] ;[436,437] }[438,439] name[440,441] ([441,442] num[442,443] )[443,444] ;[444,445] name[446,447] ([447,448] )[448,449] ;[449,450] }[451,452] function[453,461] name[462,463] ([463,464] )[464,465] {[466,467] function[468,476] name[477,478] ([478,479] )[479,480] {[481,482] if[483,485] ([486,487] name[487,488] )[488,489] name[490,491] ([491,492] )[492,493] ;[493,494] name[495,496] ([496,497] )[497,498] ;[498,499] }[500,501] name[502,503] ([503,504] name[504,505] )[505,506] ;[506,507] }[508,509] end=510
```

## parses: tree

```
Program[0,510] sourceType="module"
  body[0]: FunctionDeclaration[0,65]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,65]
      body[0]: FunctionDeclaration[15,50]
        id: Identifier[24,27] name="log"
        params: Identifier[28,29] name="n"
        body: BlockStatement[31,50]
          body: ExpressionStatement[33,48]
            expression: CallExpression[33,47]
              callee: MemberExpression[33,44]
                object: Identifier[33,40] name="console"
                property: Identifier[41,44] name="log"
              arguments: Identifier[45,46] name="n"
      body[1]: ExpressionStatement[51,58]
        expression: CallExpression[51,57]
          callee: Identifier[51,54] name="log"
          arguments: Literal[55,56] value=1 raw="1"
      body[2]: ExpressionStatement[59,63]
        expression: CallExpression[59,62]
          callee: Identifier[59,60] name="x"
  body[1]: FunctionDeclaration[66,126]
    id: Identifier[75,76] name="b"
    body: BlockStatement[79,126]
      body[0]: FunctionDeclaration[81,114]
        id: Identifier[90,91] name="t"
        body: BlockStatement[94,114]
          body[0]: IfStatement[96,107]
            test: Identifier[100,101] name="p"
            consequent: ExpressionStatement[103,107]
              expression: CallExpression[103,106]
                callee: Identifier[103,104] name="q"
          body[1]: ExpressionStatement[108,112]
            expression: CallExpression[108,111]
              callee: Identifier[108,109] name="r"
      body[1]: ExpressionStatement[115,119]
        expression: CallExpression[115,118]
          callee: Identifier[115,116] name="t"
      body[2]: ExpressionStatement[120,124]
        expression: CallExpression[120,123]
          callee: Identifier[120,121] name="x"
  body[2]: FunctionDeclaration[127,190]
    id: Identifier[136,137] name="c"
    body: BlockStatement[140,190]
      body[0]: VariableDeclaration[142,183] kind="var"
        declarations: VariableDeclarator[146,182]
          id: Identifier[146,147] name="t"
          init: FunctionExpression[150,182]
            body: BlockStatement[162,182]
              body[0]: IfStatement[164,175]
                test: Identifier[168,169] name="p"
                consequent: ExpressionStatement[171,175]
                  expression: CallExpression[171,174]
                    callee: Identifier[171,172] name="q"
              body[1]: ExpressionStatement[176,180]
                expression: CallExpression[176,179]
                  callee: Identifier[176,177] name="r"
      body[1]: ExpressionStatement[184,188]
        expression: CallExpression[184,187]
          callee: Identifier[184,185] name="t"
  body[3]: FunctionDeclaration[191,265]
    id: Identifier[200,201] name="d"
    body: BlockStatement[204,265]
      body[0]: FunctionDeclaration[206,253]
        id: Identifier[215,216] name="t"
        body: BlockStatement[219,253]
          body[0]: VariableDeclaration[221,233] kind="let"
            declarations: VariableDeclarator[225,232]
              id: Identifier[225,226] name="v"
              init: CallExpression[229,232]
                callee: Identifier[229,230] name="p"
          body[1]: IfStatement[234,245]
            test: Identifier[238,239] name="v"
            consequent: ExpressionStatement[241,245]
              expression: CallExpression[241,244]
                callee: Identifier[241,242] name="q"
          body[2]: ExpressionStatement[246,251]
            expression: CallExpression[246,250]
              callee: Identifier[246,247] name="r"
              arguments: Identifier[248,249] name="v"
      body[1]: ExpressionStatement[254,258]
        expression: CallExpression[254,257]
          callee: Identifier[254,255] name="t"
      body[2]: ExpressionStatement[259,263]
        expression: CallExpression[259,262]
          callee: Identifier[259,260] name="x"
  body[4]: FunctionDeclaration[266,328]
    id: Identifier[275,276] name="e"
    body: BlockStatement[279,328]
      body[0]: FunctionDeclaration[281,314]
        id: Identifier[290,291] name="t"
        body: BlockStatement[294,314]
          body[0]: IfStatement[296,307]
            test: Identifier[300,301] name="p"
            consequent: ExpressionStatement[303,307]
              expression: CallExpression[303,306]
                callee: Identifier[303,304] name="q"
          body[1]: ExpressionStatement[308,312]
            expression: CallExpression[308,311]
              callee: Identifier[308,309] name="r"
      body[1]: ReturnStatement[315,326]
        argument: CallExpression[322,325]
          callee: Identifier[322,323] name="t"
  body[5]: FunctionDeclaration[329,388]
    id: Identifier[338,339] name="f"
    body: BlockStatement[342,388]
      body[0]: ExpressionStatement[344,381]
        expression: CallExpression[344,380]
          callee: FunctionExpression[345,377]
            body: BlockStatement[357,377]
              body[0]: IfStatement[359,370]
                test: Identifier[363,364] name="p"
                consequent: ExpressionStatement[366,370]
                  expression: CallExpression[366,369]
                    callee: Identifier[366,367] name="q"
              body[1]: ExpressionStatement[371,375]
                expression: CallExpression[371,374]
                  callee: Identifier[371,372] name="r"
      body[1]: ExpressionStatement[382,386]
        expression: CallExpression[382,385]
          callee: Identifier[382,383] name="x"
  body[6]: FunctionDeclaration[389,452]
    id: Identifier[398,399] name="g"
    body: BlockStatement[402,452]
      body[0]: FunctionDeclaration[404,439]
        id: Identifier[413,414] name="t"
        params: Identifier[415,416] name="n"
        body: BlockStatement[418,439]
          body[0]: IfStatement[420,431]
            test: Identifier[424,425] name="n"
            consequent: ExpressionStatement[427,431]
              expression: CallExpression[427,430]
                callee: Identifier[427,428] name="q"
          body[1]: ExpressionStatement[432,437]
            expression: CallExpression[432,436]
              callee: Identifier[432,433] name="r"
              arguments: Identifier[434,435] name="n"
      body[1]: ExpressionStatement[440,445]
        expression: CallExpression[440,444]
          callee: Identifier[440,441] name="t"
          arguments: Literal[442,443] value=2 raw="2"
      body[2]: ExpressionStatement[446,450]
        expression: CallExpression[446,449]
          callee: Identifier[446,447] name="x"
  body[7]: FunctionDeclaration[453,509]
    id: Identifier[462,463] name="h"
    body: BlockStatement[466,509]
      body[0]: FunctionDeclaration[468,501]
        id: Identifier[477,478] name="t"
        body: BlockStatement[481,501]
          body[0]: IfStatement[483,494]
            test: Identifier[487,488] name="p"
            consequent: ExpressionStatement[490,494]
              expression: CallExpression[490,493]
                callee: Identifier[490,491] name="q"
          body[1]: ExpressionStatement[495,499]
            expression: CallExpression[495,498]
              callee: Identifier[495,496] name="r"
      body[1]: ExpressionStatement[502,507]
        expression: CallExpression[502,506]
          callee: Identifier[502,503] name="t"
          arguments: Identifier[504,505] name="y"
```

## prints {"mode":"beautify"}: code

```
function a() {
  function log(n) {
    console.log(n);
  }
  log(1);
  x();
}
function b() {
  function t() {
    if (p) q();
    r();
  }
  t();
  x();
}
function c() {
  var t = function () {
    if (p) q();
    r();
  };
  t();
}
function d() {
  function t() {
    let v = p();
    if (v) q();
    r(v);
  }
  t();
  x();
}
function e() {
  function t() {
    if (p) q();
    r();
  }
  return t();
}
function f() {
  (
    function () {
      if (p) q();
      r();
    }
  )();
  x();
}
function g() {
  function t(n) {
    if (n) q();
    r(n);
  }
  t(2);
  x();
}
function h() {
  function t() {
    if (p) q();
    r();
  }
  t(y);
}
```

## prints {"mode":"minify"}: code

```
function a(){function log(n){console.log(n)}log(1);x()}function b(){function t(){if(p)q();r()}t();x()}function c(){var t=function(){if(p)q();r()};t()}function d(){function t(){let v=p();if(v)q();r(v)}t();x()}function e(){function t(){if(p)q();r()}return t()}function f(){(function(){if(p)q();r()})();x()}function g(){function t(n){if(n)q();r(n)}t(2);x()}function h(){function t(){if(p)q();r()}t(y)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function a(){console.log(1),x()}function b(){if(p)q();r(),x()}function c(){if(p)q();r()}function d(){{let v=p();if(v)q();r(v)}x()}function e(){if(p)q();r()}function f(){if(p)q();r(),x()}function g(){q(),r(2),x()}function h(){!function(){if(p)q();r()}(y)}
```

## prints {"mode":"copy"}: code

```
function a() { function log(n) { console.log(n); } log(1); x(); }
function b() { function t() { if (p) q(); r(); } t(); x(); }
function c() { var t = function () { if (p) q(); r(); }; t(); }
function d() { function t() { let v = p(); if (v) q(); r(v); } t(); x(); }
function e() { function t() { if (p) q(); r(); } return t(); }
function f() { (function () { if (p) q(); r(); })(); x(); }
function g() { function t(n) { if (n) q(); r(n); } t(2); x(); }
function h() { function t() { if (p) q(); r(); } t(y); }

```
