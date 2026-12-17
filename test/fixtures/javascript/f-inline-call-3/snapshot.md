## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] ([15,16] function[16,24] ([25,26] )[26,27] {[28,29] var[30,33] name[34,35] =[36,37] name[38,39] ([39,40] )[40,41] ;[41,42] if[43,45] ([46,47] name[47,48] )[48,49] name[50,51] ([51,52] name[52,53] )[53,54] ;[54,55] }[56,57] )[57,58] ([58,59] )[59,60] ;[60,61] name[62,63] ([63,64] )[64,65] ;[65,66] }[67,68] function[69,77] name[78,79] ([79,80] )[80,81] {[82,83] ([84,85] function[85,93] ([94,95] )[95,96] {[97,98] var[99,102] name[103,104] =[105,106] name[107,108] ([108,109] )[109,110] ;[110,111] if[112,114] ([115,116] name[116,117] )[117,118] name[119,120] ([120,121] name[121,122] )[122,123] ;[123,124] }[125,126] )[126,127] ([127,128] )[128,129] ;[129,130] name[131,132] ([132,133] )[133,134] ;[134,135] }[136,137] function[138,146] name[147,148] ([148,149] name[149,150] )[150,151] {[152,153] ([154,155] function[155,163] ([164,165] )[165,166] {[167,168] var[169,172] name[173,174] =[175,176] name[177,178] ([178,179] )[179,180] ;[180,181] if[182,184] ([185,186] name[186,187] )[187,188] name[189,190] ([190,191] name[191,192] )[192,193] ;[193,194] }[195,196] )[196,197] ([197,198] )[198,199] ;[199,200] name[201,202] ([202,203] name[203,204] )[204,205] ;[205,206] }[207,208] function[209,217] name[218,219] ([219,220] )[220,221] {[222,223] ([224,225] function[225,233] ([234,235] )[235,236] {[237,238] var[239,242] name[243,244] =[245,246] name[247,248] ([248,249] )[249,250] ;[250,251] if[252,254] ([255,256] name[256,257] )[257,258] name[259,260] ([260,261] name[261,262] )[262,263] ;[263,264] }[265,266] )[266,267] ([267,268] )[268,269] ;[269,270] ([271,272] function[272,280] ([281,282] )[282,283] {[284,285] var[286,289] name[290,291] =[292,293] name[294,295] ([295,296] )[296,297] ;[297,298] if[299,301] ([302,303] name[303,304] )[304,305] name[306,307] ([307,308] name[308,309] )[309,310] ;[310,311] }[312,313] )[313,314] ([314,315] )[315,316] ;[316,317] }[318,319] function[320,328] name[329,330] ([330,331] )[331,332] {[333,334] var[335,338] name[339,343] =[344,345] name[346,347] ([347,348] )[348,349] ;[349,350] ([351,352] function[352,360] ([361,362] )[362,363] {[364,365] var[366,369] name[370,375] =[376,377] name[378,379] ([379,380] )[380,381] ;[381,382] if[383,385] ([386,387] name[387,392] )[392,393] name[394,395] ([395,396] ([396,397] )[397,398] =>[399,401] name[402,407] )[407,408] ;[408,409] }[410,411] )[411,412] ([412,413] )[413,414] ;[414,415] name[416,417] ([417,418] name[418,422] )[422,423] ;[423,424] }[425,426] ([427,428] function[428,436] ([437,438] )[438,439] {[440,441] var[442,445] name[446,447] =[448,449] name[450,451] ([451,452] )[452,453] ;[453,454] if[455,457] ([458,459] name[459,460] )[460,461] name[462,463] ([463,464] name[464,465] )[465,466] ;[466,467] }[468,469] )[469,470] ([470,471] )[471,472] ;[472,473] name[474,475] ([475,476] )[476,477] ;[477,478] end=479
```

## parses: tree

```
Program[0,479] sourceType="module"
  body[0]: FunctionDeclaration[0,68]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,68]
      body[0]: ExpressionStatement[15,61]
        expression: CallExpression[15,60]
          callee: FunctionExpression[16,57]
            body: BlockStatement[28,57]
              body[0]: VariableDeclaration[30,42] kind="var"
                declarations: VariableDeclarator[34,41]
                  id: Identifier[34,35] name="v"
                  init: CallExpression[38,41]
                    callee: Identifier[38,39] name="f"
              body[1]: IfStatement[43,55]
                test: Identifier[47,48] name="v"
                consequent: ExpressionStatement[50,55]
                  expression: CallExpression[50,54]
                    callee: Identifier[50,51] name="g"
                    arguments: Identifier[52,53] name="v"
      body[1]: ExpressionStatement[62,66]
        expression: CallExpression[62,65]
          callee: Identifier[62,63] name="x"
  body[1]: FunctionDeclaration[69,137]
    id: Identifier[78,79] name="b"
    body: BlockStatement[82,137]
      body[0]: ExpressionStatement[84,130]
        expression: CallExpression[84,129]
          callee: FunctionExpression[85,126]
            body: BlockStatement[97,126]
              body[0]: VariableDeclaration[99,111] kind="var"
                declarations: VariableDeclarator[103,110]
                  id: Identifier[103,104] name="v"
                  init: CallExpression[107,110]
                    callee: Identifier[107,108] name="f"
              body[1]: IfStatement[112,124]
                test: Identifier[116,117] name="v"
                consequent: ExpressionStatement[119,124]
                  expression: CallExpression[119,123]
                    callee: Identifier[119,120] name="g"
                    arguments: Identifier[121,122] name="v"
      body[1]: ExpressionStatement[131,135]
        expression: CallExpression[131,134]
          callee: Identifier[131,132] name="v"
  body[2]: FunctionDeclaration[138,208]
    id: Identifier[147,148] name="c"
    params: Identifier[149,150] name="v"
    body: BlockStatement[152,208]
      body[0]: ExpressionStatement[154,200]
        expression: CallExpression[154,199]
          callee: FunctionExpression[155,196]
            body: BlockStatement[167,196]
              body[0]: VariableDeclaration[169,181] kind="var"
                declarations: VariableDeclarator[173,180]
                  id: Identifier[173,174] name="v"
                  init: CallExpression[177,180]
                    callee: Identifier[177,178] name="f"
              body[1]: IfStatement[182,194]
                test: Identifier[186,187] name="v"
                consequent: ExpressionStatement[189,194]
                  expression: CallExpression[189,193]
                    callee: Identifier[189,190] name="g"
                    arguments: Identifier[191,192] name="v"
      body[1]: ExpressionStatement[201,206]
        expression: CallExpression[201,205]
          callee: Identifier[201,202] name="x"
          arguments: Identifier[203,204] name="v"
  body[3]: FunctionDeclaration[209,319]
    id: Identifier[218,219] name="d"
    body: BlockStatement[222,319]
      body[0]: ExpressionStatement[224,270]
        expression: CallExpression[224,269]
          callee: FunctionExpression[225,266]
            body: BlockStatement[237,266]
              body[0]: VariableDeclaration[239,251] kind="var"
                declarations: VariableDeclarator[243,250]
                  id: Identifier[243,244] name="v"
                  init: CallExpression[247,250]
                    callee: Identifier[247,248] name="f"
              body[1]: IfStatement[252,264]
                test: Identifier[256,257] name="v"
                consequent: ExpressionStatement[259,264]
                  expression: CallExpression[259,263]
                    callee: Identifier[259,260] name="g"
                    arguments: Identifier[261,262] name="v"
      body[1]: ExpressionStatement[271,317]
        expression: CallExpression[271,316]
          callee: FunctionExpression[272,313]
            body: BlockStatement[284,313]
              body[0]: VariableDeclaration[286,298] kind="var"
                declarations: VariableDeclarator[290,297]
                  id: Identifier[290,291] name="v"
                  init: CallExpression[294,297]
                    callee: Identifier[294,295] name="f"
              body[1]: IfStatement[299,311]
                test: Identifier[303,304] name="v"
                consequent: ExpressionStatement[306,311]
                  expression: CallExpression[306,310]
                    callee: Identifier[306,307] name="g"
                    arguments: Identifier[308,309] name="v"
  body[4]: FunctionDeclaration[320,426]
    id: Identifier[329,330] name="e"
    body: BlockStatement[333,426]
      body[0]: VariableDeclaration[335,350] kind="var"
        declarations: VariableDeclarator[339,349]
          id: Identifier[339,343] name="keep"
          init: CallExpression[346,349]
            callee: Identifier[346,347] name="h"
      body[1]: ExpressionStatement[351,415]
        expression: CallExpression[351,414]
          callee: FunctionExpression[352,411]
            body: BlockStatement[364,411]
              body[0]: VariableDeclaration[366,382] kind="var"
                declarations: VariableDeclarator[370,381]
                  id: Identifier[370,375] name="other"
                  init: CallExpression[378,381]
                    callee: Identifier[378,379] name="f"
              body[1]: IfStatement[383,409]
                test: Identifier[387,392] name="other"
                consequent: ExpressionStatement[394,409]
                  expression: CallExpression[394,408]
                    callee: Identifier[394,395] name="g"
                    arguments: ArrowFunctionExpression[396,407] expression
                      body: Identifier[402,407] name="other"
      body[2]: ExpressionStatement[416,424]
        expression: CallExpression[416,423]
          callee: Identifier[416,417] name="x"
          arguments: Identifier[418,422] name="keep"
  body[5]: ExpressionStatement[427,473]
    expression: CallExpression[427,472]
      callee: FunctionExpression[428,469]
        body: BlockStatement[440,469]
          body[0]: VariableDeclaration[442,454] kind="var"
            declarations: VariableDeclarator[446,453]
              id: Identifier[446,447] name="v"
              init: CallExpression[450,453]
                callee: Identifier[450,451] name="f"
          body[1]: IfStatement[455,467]
            test: Identifier[459,460] name="v"
            consequent: ExpressionStatement[462,467]
              expression: CallExpression[462,466]
                callee: Identifier[462,463] name="g"
                arguments: Identifier[464,465] name="v"
  body[6]: ExpressionStatement[474,478]
    expression: CallExpression[474,477]
      callee: Identifier[474,475] name="x"
```

## prints {"mode":"beautify"}: code

```
function a() {
  (
    function () {
      var v = f();
      if (v) g(v);
    }
  )();
  x();
}
function b() {
  (
    function () {
      var v = f();
      if (v) g(v);
    }
  )();
  v();
}
function c(v) {
  (
    function () {
      var v = f();
      if (v) g(v);
    }
  )();
  x(v);
}
function d() {
  (
    function () {
      var v = f();
      if (v) g(v);
    }
  )();
  (
    function () {
      var v = f();
      if (v) g(v);
    }
  )();
}
function e() {
  var keep = h();
  (
    function () {
      var other = f();
      if (other) g(() => other);
    }
  )();
  x(keep);
}
(
  function () {
    var v = f();
    if (v) g(v);
  }
)();
x();
```

## prints {"mode":"minify"}: code

```
function a(){(function(){var v=f();if(v)g(v)})();x()}function b(){(function(){var v=f();if(v)g(v)})();v()}function c(v){(function(){var v=f();if(v)g(v)})();x(v)}function d(){(function(){var v=f();if(v)g(v)})();(function(){var v=f();if(v)g(v)})()}function e(){var keep=h();(function(){var other=f();if(other)g(()=>other)})();x(keep)}(function(){var v=f();if(v)g(v)})();x();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function a(){var v=f();if(v)g(v);x()}function b(){!function(){var v=f();if(v)g(v)}(),v()}function c(v){!function(){var v=f();if(v)g(v)}(),x(v)}function d(){var v=f();if(v)g(v);!function(){var v=f();if(v)g(v)}()}function e(){var v=h(),n=f();if(n)g(()=>n);x(v)}!function(){var v=f();if(v)g(v)}(),x();
```

## prints {"mode":"copy"}: code

```
function a() { (function () { var v = f(); if (v) g(v); })(); x(); }
function b() { (function () { var v = f(); if (v) g(v); })(); v(); }
function c(v) { (function () { var v = f(); if (v) g(v); })(); x(v); }
function d() { (function () { var v = f(); if (v) g(v); })(); (function () { var v = f(); if (v) g(v); })(); }
function e() { var keep = h(); (function () { var other = f(); if (other) g(() => other); })(); x(keep); }
(function () { var v = f(); if (v) g(v); })(); x();

```
