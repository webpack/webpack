## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] var[15,18] name[19,20] =[21,22] name[23,24] ([24,25] )[25,26] ;[26,27] ([28,29] function[29,37] ([38,39] )[39,40] {[41,42] if[43,45] ([46,47] num[47,48] )[48,49] {[50,51] var[52,55] name[56,57] =[58,59] num[60,61] ;[61,62] }[63,64] name[65,66] ([66,67] name[67,68] )[68,69] ;[69,70] }[71,72] )[72,73] ([73,74] )[74,75] ;[75,76] name[77,78] ([78,79] name[79,80] )[80,81] ;[81,82] }[83,84] function[85,93] name[94,95] ([95,96] )[96,97] {[98,99] var[100,103] name[104,105] =[106,107] name[108,109] ([109,110] )[110,111] ;[111,112] ([113,114] function[114,122] ([123,124] )[124,125] {[126,127] switch[128,134] ([135,136] num[136,137] )[137,138] {[139,140] case[141,145] num[146,147] :[147,148] var[149,152] name[153,154] =[155,156] num[157,158] ;[158,159] break[160,165] ;[165,166] case[167,171] num[172,173] :[173,174] name[175,176] ([176,177] name[177,178] )[178,179] ;[179,180] }[181,182] }[183,184] )[184,185] ([185,186] )[186,187] ;[187,188] name[189,190] ([190,191] name[191,192] )[192,193] ;[193,194] }[195,196] function[197,205] name[206,207] ([207,208] )[208,209] {[210,211] ([212,213] function[213,221] ([222,223] )[223,224] {[225,226] if[227,229] ([230,231] num[231,232] )[232,233] {[234,235] var[236,239] name[240,241] =[242,243] num[244,245] ;[245,246] }[247,248] name[249,250] ([250,251] name[251,252] )[252,253] ;[253,254] }[255,256] )[256,257] ([257,258] )[258,259] ;[259,260] name[261,262] ([262,263] name[263,264] )[264,265] ;[265,266] }[267,268] ([269,270] function[270,278] ([279,280] )[280,281] {[282,283] if[284,286] ([287,288] num[288,289] )[289,290] {[291,292] var[293,296] name[297,298] =[299,300] num[301,302] ;[302,303] }[304,305] name[306,307] ([307,308] name[308,309] )[309,310] ;[310,311] }[312,313] )[313,314] ([314,315] )[315,316] ;[316,317] name[318,319] ([319,320] )[320,321] ;[321,322] end=323
```

## parses: tree

```
Program[0,323] sourceType="module"
  body[0]: FunctionDeclaration[0,84]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,84]
      body[0]: VariableDeclaration[15,27] kind="var"
        declarations: VariableDeclarator[19,26]
          id: Identifier[19,20] name="v"
          init: CallExpression[23,26]
            callee: Identifier[23,24] name="f"
      body[1]: ExpressionStatement[28,76]
        expression: CallExpression[28,75]
          callee: FunctionExpression[29,72]
            body: BlockStatement[41,72]
              body[0]: IfStatement[43,64]
                test: Literal[47,48] value=0 raw="0"
                consequent: BlockStatement[50,64]
                  body: VariableDeclaration[52,62] kind="var"
                    declarations: VariableDeclarator[56,61]
                      id: Identifier[56,57] name="v"
                      init: Literal[60,61] value=1 raw="1"
              body[1]: ExpressionStatement[65,70]
                expression: CallExpression[65,69]
                  callee: Identifier[65,66] name="h"
                  arguments: Identifier[67,68] name="v"
      body[2]: ExpressionStatement[77,82]
        expression: CallExpression[77,81]
          callee: Identifier[77,78] name="h"
          arguments: Identifier[79,80] name="v"
  body[1]: FunctionDeclaration[85,196]
    id: Identifier[94,95] name="b"
    body: BlockStatement[98,196]
      body[0]: VariableDeclaration[100,112] kind="var"
        declarations: VariableDeclarator[104,111]
          id: Identifier[104,105] name="v"
          init: CallExpression[108,111]
            callee: Identifier[108,109] name="f"
      body[1]: ExpressionStatement[113,188]
        expression: CallExpression[113,187]
          callee: FunctionExpression[114,184]
            body: BlockStatement[126,184]
              body: SwitchStatement[128,182]
                discriminant: Literal[136,137] value=1 raw="1"
                cases[0]: SwitchCase[141,166]
                  test: Literal[146,147] value=0 raw="0"
                  consequent[0]: VariableDeclaration[149,159] kind="var"
                    declarations: VariableDeclarator[153,158]
                      id: Identifier[153,154] name="v"
                      init: Literal[157,158] value=1 raw="1"
                  consequent[1]: BreakStatement[160,166]
                cases[1]: SwitchCase[167,180]
                  test: Literal[172,173] value=1 raw="1"
                  consequent: ExpressionStatement[175,180]
                    expression: CallExpression[175,179]
                      callee: Identifier[175,176] name="h"
                      arguments: Identifier[177,178] name="v"
      body[2]: ExpressionStatement[189,194]
        expression: CallExpression[189,193]
          callee: Identifier[189,190] name="h"
          arguments: Identifier[191,192] name="v"
  body[2]: FunctionDeclaration[197,268]
    id: Identifier[206,207] name="c"
    body: BlockStatement[210,268]
      body[0]: ExpressionStatement[212,260]
        expression: CallExpression[212,259]
          callee: FunctionExpression[213,256]
            body: BlockStatement[225,256]
              body[0]: IfStatement[227,248]
                test: Literal[231,232] value=0 raw="0"
                consequent: BlockStatement[234,248]
                  body: VariableDeclaration[236,246] kind="var"
                    declarations: VariableDeclarator[240,245]
                      id: Identifier[240,241] name="v"
                      init: Literal[244,245] value=1 raw="1"
              body[1]: ExpressionStatement[249,254]
                expression: CallExpression[249,253]
                  callee: Identifier[249,250] name="h"
                  arguments: Identifier[251,252] name="v"
      body[1]: ExpressionStatement[261,266]
        expression: CallExpression[261,265]
          callee: Identifier[261,262] name="h"
          arguments: Identifier[263,264] name="w"
  body[3]: ExpressionStatement[269,317]
    expression: CallExpression[269,316]
      callee: FunctionExpression[270,313]
        body: BlockStatement[282,313]
          body[0]: IfStatement[284,305]
            test: Literal[288,289] value=0 raw="0"
            consequent: BlockStatement[291,305]
              body: VariableDeclaration[293,303] kind="var"
                declarations: VariableDeclarator[297,302]
                  id: Identifier[297,298] name="v"
                  init: Literal[301,302] value=1 raw="1"
          body[1]: ExpressionStatement[306,311]
            expression: CallExpression[306,310]
              callee: Identifier[306,307] name="h"
              arguments: Identifier[308,309] name="v"
  body[4]: ExpressionStatement[318,322]
    expression: CallExpression[318,321]
      callee: Identifier[318,319] name="x"
```

## prints {"mode":"beautify"}: code

```
function a() {
  var v = f();
  (
    function () {
      if (0) {
        var v = 1;
      }
      h(v);
    }
  )();
  h(v);
}
function b() {
  var v = f();
  (
    function () {
      switch (1) {
        case 0:
          var v = 1;
          break;
        case 1:
          h(v);
      }
    }
  )();
  h(v);
}
function c() {
  (
    function () {
      if (0) {
        var v = 1;
      }
      h(v);
    }
  )();
  h(w);
}
(
  function () {
    if (0) {
      var v = 1;
    }
    h(v);
  }
)();
x();
```

## prints {"mode":"minify"}: code

```
function a(){var v=f();(function(){if(0){var v=1}h(v)})();h(v)}function b(){var v=f();(function(){switch(1){case 0:var v=1;break;case 1:h(v)}})();h(v)}function c(){(function(){if(0){var v=1}h(v)})();h(w)}(function(){if(0){var v=1}h(v)})();x();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function a(){var v=f();h(void 0);h(v)}function b(){var v=f();h(void 0);h(v)}function c(){h(void 0);h(w)}h(void 0);x();
```

## prints {"mode":"copy"}: code

```
function a() { var v = f(); (function () { if (0) { var v = 1; } h(v); })(); h(v); }
function b() { var v = f(); (function () { switch (1) { case 0: var v = 1; break; case 1: h(v); } })(); h(v); }
function c() { (function () { if (0) { var v = 1; } h(v); })(); h(w); }
(function () { if (0) { var v = 1; } h(v); })();
x();

```
