## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] )[18,19] {[20,21] ([22,23] function[23,31] ([32,33] )[33,34] {[35,36] if[37,39] ([40,41] name[41,42] )[42,43] name[44,45] ([45,46] )[46,47] ;[47,48] return[49,55] name[56,57] ([57,58] )[58,59] ,[59,60] name[61,62] ;[62,63] }[64,65] )[65,66] ([66,67] )[67,68] ;[68,69] name[70,71] ([71,72] )[72,73] ;[73,74] }[75,76] export[77,83] function[84,92] name[93,94] ([94,95] )[95,96] {[97,98] ([99,100] function[100,108] ([109,110] )[110,111] {[112,113] if[114,116] ([117,118] name[118,119] )[119,120] name[121,122] ([122,123] )[123,124] ;[124,125] return[126,132] ;[132,133] }[134,135] )[135,136] ([136,137] )[137,138] ;[138,139] name[140,141] ([141,142] )[142,143] ;[143,144] }[145,146] export[147,153] function[154,162] name[163,164] ([164,165] )[165,166] {[167,168] return[169,175] function[176,184] ([185,186] )[186,187] {[188,189] if[190,192] ([193,194] name[194,195] )[195,196] name[197,198] ([198,199] )[199,200] ;[200,201] return[202,208] name[209,210] ([210,211] )[211,212] ;[212,213] }[214,215] ([215,216] )[216,217] ;[217,218] }[219,220] export[221,227] function[228,236] name[237,238] ([238,239] )[239,240] {[241,242] var[243,246] name[247,248] =[249,250] function[251,259] ([260,261] )[261,262] {[263,264] if[265,267] ([268,269] name[269,270] )[270,271] name[272,273] ([273,274] )[274,275] ;[275,276] return[277,283] name[284,285] ([285,286] )[286,287] ;[287,288] }[289,290] ([290,291] )[291,292] ;[292,293] name[294,295] ([295,296] )[296,297] ;[297,298] }[299,300] ([301,302] function[302,310] ([311,312] )[312,313] {[314,315] var[316,319] name[320,321] =[322,323] name[324,325] ([325,326] )[326,327] ;[327,328] if[329,331] ([332,333] name[333,334] )[334,335] name[336,337] ([337,338] name[338,339] )[339,340] ;[340,341] }[342,343] )[343,344] ([344,345] )[345,346] ;[346,347] name[348,349] ([349,350] )[350,351] ;[351,352] end=353
```

## parses: tree

```
Program[0,353] sourceType="module"
  body[0]: ExportNamedDeclaration[0,76]
    declaration: FunctionDeclaration[7,76]
      id: Identifier[16,17] name="a"
      body: BlockStatement[20,76]
        body[0]: ExpressionStatement[22,69]
          expression: CallExpression[22,68]
            callee: FunctionExpression[23,65]
              body: BlockStatement[35,65]
                body[0]: IfStatement[37,48]
                  test: Identifier[41,42] name="p"
                  consequent: ExpressionStatement[44,48]
                    expression: CallExpression[44,47]
                      callee: Identifier[44,45] name="q"
                body[1]: ReturnStatement[49,63]
                  argument: SequenceExpression[56,62]
                    expressions[0]: CallExpression[56,59]
                      callee: Identifier[56,57] name="r"
                    expressions[1]: Identifier[61,62] name="s"
        body[1]: ExpressionStatement[70,74]
          expression: CallExpression[70,73]
            callee: Identifier[70,71] name="x"
  body[1]: ExportNamedDeclaration[77,146]
    declaration: FunctionDeclaration[84,146]
      id: Identifier[93,94] name="b"
      body: BlockStatement[97,146]
        body[0]: ExpressionStatement[99,139]
          expression: CallExpression[99,138]
            callee: FunctionExpression[100,135]
              body: BlockStatement[112,135]
                body[0]: IfStatement[114,125]
                  test: Identifier[118,119] name="p"
                  consequent: ExpressionStatement[121,125]
                    expression: CallExpression[121,124]
                      callee: Identifier[121,122] name="q"
                body[1]: ReturnStatement[126,133]
        body[1]: ExpressionStatement[140,144]
          expression: CallExpression[140,143]
            callee: Identifier[140,141] name="x"
  body[2]: ExportNamedDeclaration[147,220]
    declaration: FunctionDeclaration[154,220]
      id: Identifier[163,164] name="c"
      body: BlockStatement[167,220]
        body: ReturnStatement[169,218]
          argument: CallExpression[176,217]
            callee: FunctionExpression[176,215]
              body: BlockStatement[188,215]
                body[0]: IfStatement[190,201]
                  test: Identifier[194,195] name="p"
                  consequent: ExpressionStatement[197,201]
                    expression: CallExpression[197,200]
                      callee: Identifier[197,198] name="q"
                body[1]: ReturnStatement[202,213]
                  argument: CallExpression[209,212]
                    callee: Identifier[209,210] name="r"
  body[3]: ExportNamedDeclaration[221,300]
    declaration: FunctionDeclaration[228,300]
      id: Identifier[237,238] name="d"
      body: BlockStatement[241,300]
        body[0]: VariableDeclaration[243,293] kind="var"
          declarations: VariableDeclarator[247,292]
            id: Identifier[247,248] name="k"
            init: CallExpression[251,292]
              callee: FunctionExpression[251,290]
                body: BlockStatement[263,290]
                  body[0]: IfStatement[265,276]
                    test: Identifier[269,270] name="p"
                    consequent: ExpressionStatement[272,276]
                      expression: CallExpression[272,275]
                        callee: Identifier[272,273] name="q"
                  body[1]: ReturnStatement[277,288]
                    argument: CallExpression[284,287]
                      callee: Identifier[284,285] name="r"
        body[1]: ExpressionStatement[294,298]
          expression: CallExpression[294,297]
            callee: Identifier[294,295] name="x"
  body[4]: ExpressionStatement[301,347]
    expression: CallExpression[301,346]
      callee: FunctionExpression[302,343]
        body: BlockStatement[314,343]
          body[0]: VariableDeclaration[316,328] kind="var"
            declarations: VariableDeclarator[320,327]
              id: Identifier[320,321] name="v"
              init: CallExpression[324,327]
                callee: Identifier[324,325] name="f"
          body[1]: IfStatement[329,341]
            test: Identifier[333,334] name="v"
            consequent: ExpressionStatement[336,341]
              expression: CallExpression[336,340]
                callee: Identifier[336,337] name="g"
                arguments: Identifier[338,339] name="v"
  body[5]: ExpressionStatement[348,352]
    expression: CallExpression[348,351]
      callee: Identifier[348,349] name="x"
```

## prints {"mode":"beautify"}: code

```
export function a() {
  (
    function () {
      if (p) q();
      return r(), s;
    }
  )();
  x();
}
export function b() {
  (
    function () {
      if (p) q();
      return;
    }
  )();
  x();
}
export function c() {
  return function () {
    if (p) q();
    return r();
  }();
}
export function d() {
  var k =
    function () {
      if (p) q();
      return r();
    }();
  x();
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
export function a(){(function(){if(p)q();return r(),s})();x()}export function b(){(function(){if(p)q();return})();x()}export function c(){return function(){if(p)q();return r()}()}export function d(){var k=function(){if(p)q();return r()}();x()}(function(){var v=f();if(v)g(v)})();x();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"module":true}: code

```
export function a(){if(p)q();r(),s,x()}export function b(){if(p)q();x()}export function c(){return function(){if(p)q();return r()}()}export function d(){if(p)q();r(),x()}var v=f();if(v)g(v);x();
```

## prints {"mode":"copy"}: code

```
export function a() { (function () { if (p) q(); return r(), s; })(); x(); }
export function b() { (function () { if (p) q(); return; })(); x(); }
export function c() { return function () { if (p) q(); return r(); }(); }
export function d() { var k = function () { if (p) q(); return r(); }(); x(); }
(function () { var v = f(); if (v) g(v); })(); x();

```
