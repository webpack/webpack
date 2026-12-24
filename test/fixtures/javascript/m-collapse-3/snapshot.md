## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] var[16,19] name[20,21] =[22,23] [[24,25] name[25,26] ][26,27] ;[27,28] name[29,30] ([30,31] )[31,32] ;[32,33] name[34,35] ([35,36] name[36,37] )[37,38] ;[38,39] }[40,41] function[42,50] name[51,52] ([52,53] name[53,54] )[54,55] {[56,57] var[58,61] name[62,63] =[64,65] {[66,67] name[68,69] :[69,70] name[71,72] }[73,74] ;[74,75] if[76,78] ([79,80] name[80,81] ([81,82] )[82,83] )[83,84] name[85,86] ([86,87] name[87,88] )[88,89] ;[89,90] }[91,92] function[93,101] name[102,103] ([103,104] name[104,105] )[105,106] {[107,108] var[109,112] name[113,114] =[115,116] [[117,118] name[118,119] ][119,120] ;[120,121] name[122,123] ([123,124] )[124,125] ;[125,126] for[127,130] ([131,132] ;[132,133] ;[133,134] )[134,135] name[136,137] ([137,138] name[138,139] )[139,140] ;[140,141] }[142,143] function[144,152] name[153,154] ([154,155] name[155,156] )[156,157] {[158,159] var[160,163] name[164,165] =[166,167] [[168,169] name[169,170] ][170,171] ;[171,172] name[173,174] ([174,175] ([175,176] )[176,177] =>[178,180] name[181,182] )[182,183] ;[183,184] }[185,186] function[187,195] name[196,197] ([197,198] name[198,199] )[199,200] {[201,202] var[203,206] name[207,208] =[209,210] [[211,212] name[212,213] ][213,214] ;[214,215] name[216,217] ([217,218] )[218,219] ;[219,220] {[221,222] name[223,226] name[227,228] =[229,230] name[231,232] ([232,233] )[233,234] ;[234,235] name[236,237] ([237,238] name[238,239] ,[239,240] name[241,242] )[242,243] ;[243,244] }[245,246] }[247,248] function[249,257] name[258,259] ([259,260] name[260,261] )[261,262] {[263,264] var[265,268] name[269,270] =[271,272] [[273,274] name[274,275] ][275,276] ;[276,277] name[278,279] ([279,280] )[280,281] ;[281,282] try[283,286] {[287,288] name[289,290] ([290,291] name[291,292] )[292,293] ;[293,294] }[295,296] catch[297,302] ([303,304] name[304,305] )[305,306] {[307,308] name[309,310] ([310,311] name[311,312] )[312,313] ;[313,314] }[315,316] }[317,318] function[319,327] name[328,330] ([330,331] name[331,332] )[332,333] {[334,335] var[336,339] name[340,341] =[342,343] [[344,345] name[345,346] ][346,347] ,[347,348] name[349,350] =[351,352] name[353,354] ([354,355] )[355,356] ;[356,357] name[358,359] ([359,360] )[360,361] ;[361,362] name[363,364] ([364,365] name[365,366] ,[366,367] name[368,369] )[369,370] ;[370,371] }[372,373] end=374
```

## parses: tree

```
Program[0,374] sourceType="module"
  body[0]: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="a"
    params: Identifier[11,12] name="p"
    body: BlockStatement[14,41]
      body[0]: VariableDeclaration[16,28] kind="var"
        declarations: VariableDeclarator[20,27]
          id: Identifier[20,21] name="o"
          init: ArrayExpression[24,27]
            elements: Identifier[25,26] name="p"
      body[1]: ExpressionStatement[29,33]
        expression: CallExpression[29,32]
          callee: Identifier[29,30] name="g"
      body[2]: ExpressionStatement[34,39]
        expression: CallExpression[34,38]
          callee: Identifier[34,35] name="h"
          arguments: Identifier[36,37] name="o"
  body[1]: FunctionDeclaration[42,92]
    id: Identifier[51,52] name="b"
    params: Identifier[53,54] name="p"
    body: BlockStatement[56,92]
      body[0]: VariableDeclaration[58,75] kind="var"
        declarations: VariableDeclarator[62,74]
          id: Identifier[62,63] name="o"
          init: ObjectExpression[66,74]
            properties: Property[68,72] kind="init"
              key: Identifier[68,69] name="x"
              value: Identifier[71,72] name="p"
      body[1]: IfStatement[76,90]
        test: CallExpression[80,83]
          callee: Identifier[80,81] name="g"
        consequent: ExpressionStatement[85,90]
          expression: CallExpression[85,89]
            callee: Identifier[85,86] name="h"
            arguments: Identifier[87,88] name="o"
  body[2]: FunctionDeclaration[93,143]
    id: Identifier[102,103] name="c"
    params: Identifier[104,105] name="p"
    body: BlockStatement[107,143]
      body[0]: VariableDeclaration[109,121] kind="var"
        declarations: VariableDeclarator[113,120]
          id: Identifier[113,114] name="o"
          init: ArrayExpression[117,120]
            elements: Identifier[118,119] name="p"
      body[1]: ExpressionStatement[122,126]
        expression: CallExpression[122,125]
          callee: Identifier[122,123] name="g"
      body[2]: ForStatement[127,141]
        body: ExpressionStatement[136,141]
          expression: CallExpression[136,140]
            callee: Identifier[136,137] name="h"
            arguments: Identifier[138,139] name="o"
  body[3]: FunctionDeclaration[144,186]
    id: Identifier[153,154] name="d"
    params: Identifier[155,156] name="p"
    body: BlockStatement[158,186]
      body[0]: VariableDeclaration[160,172] kind="var"
        declarations: VariableDeclarator[164,171]
          id: Identifier[164,165] name="o"
          init: ArrayExpression[168,171]
            elements: Identifier[169,170] name="p"
      body[1]: ExpressionStatement[173,184]
        expression: CallExpression[173,183]
          callee: Identifier[173,174] name="g"
          arguments: ArrowFunctionExpression[175,182] expression
            body: Identifier[181,182] name="o"
  body[4]: FunctionDeclaration[187,248]
    id: Identifier[196,197] name="e"
    params: Identifier[198,199] name="p"
    body: BlockStatement[201,248]
      body[0]: VariableDeclaration[203,215] kind="var"
        declarations: VariableDeclarator[207,214]
          id: Identifier[207,208] name="o"
          init: ArrayExpression[211,214]
            elements: Identifier[212,213] name="p"
      body[1]: ExpressionStatement[216,220]
        expression: CallExpression[216,219]
          callee: Identifier[216,217] name="g"
      body[2]: BlockStatement[221,246]
        body[0]: VariableDeclaration[223,235] kind="let"
          declarations: VariableDeclarator[227,234]
            id: Identifier[227,228] name="p"
            init: CallExpression[231,234]
              callee: Identifier[231,232] name="q"
        body[1]: ExpressionStatement[236,244]
          expression: CallExpression[236,243]
            callee: Identifier[236,237] name="h"
            arguments[0]: Identifier[238,239] name="o"
            arguments[1]: Identifier[241,242] name="p"
  body[5]: FunctionDeclaration[249,318]
    id: Identifier[258,259] name="f"
    params: Identifier[260,261] name="p"
    body: BlockStatement[263,318]
      body[0]: VariableDeclaration[265,277] kind="var"
        declarations: VariableDeclarator[269,276]
          id: Identifier[269,270] name="o"
          init: ArrayExpression[273,276]
            elements: Identifier[274,275] name="p"
      body[1]: ExpressionStatement[278,282]
        expression: CallExpression[278,281]
          callee: Identifier[278,279] name="g"
      body[2]: TryStatement[283,316]
        block: BlockStatement[287,296]
          body: ExpressionStatement[289,294]
            expression: CallExpression[289,293]
              callee: Identifier[289,290] name="h"
              arguments: Identifier[291,292] name="o"
        handler: CatchClause[297,316]
          param: Identifier[304,305] name="p"
          body: BlockStatement[307,316]
            body: ExpressionStatement[309,314]
              expression: CallExpression[309,313]
                callee: Identifier[309,310] name="k"
                arguments: Identifier[311,312] name="p"
  body[6]: FunctionDeclaration[319,373]
    id: Identifier[328,330] name="g2"
    params: Identifier[331,332] name="p"
    body: BlockStatement[334,373]
      body[0]: VariableDeclaration[336,357] kind="var"
        declarations[0]: VariableDeclarator[340,347]
          id: Identifier[340,341] name="o"
          init: ArrayExpression[344,347]
            elements: Identifier[345,346] name="p"
        declarations[1]: VariableDeclarator[349,356]
          id: Identifier[349,350] name="n"
          init: CallExpression[353,356]
            callee: Identifier[353,354] name="k"
      body[1]: ExpressionStatement[358,362]
        expression: CallExpression[358,361]
          callee: Identifier[358,359] name="g"
      body[2]: ExpressionStatement[363,371]
        expression: CallExpression[363,370]
          callee: Identifier[363,364] name="h"
          arguments[0]: Identifier[365,366] name="o"
          arguments[1]: Identifier[368,369] name="n"
```

## prints {"mode":"beautify"}: code

```
function a(p) {
  var o = [p];
  g();
  h(o);
}
function b(p) {
  var o = { x: p };
  if (g()) h(o);
}
function c(p) {
  var o = [p];
  g();
  for (;;) h(o);
}
function d(p) {
  var o = [p];
  g(() => o);
}
function e(p) {
  var o = [p];
  g();
  {
    let p = q();
    h(o, p);
  }
}
function f(p) {
  var o = [p];
  g();
  try {
    h(o);
  } catch (p) {
    k(p);
  }
}
function g2(p) {
  var o = [p], n = k();
  g();
  h(o, n);
}
```

## prints {"mode":"minify"}: code

```
function a(p){var o=[p];g();h(o)}function b(p){var o={x:p};if(g())h(o)}function c(p){var o=[p];g();for(;;)h(o)}function d(p){var o=[p];g(()=>o)}function e(p){var o=[p];g();{let p=q();h(o,p)}}function f(p){var o=[p];g();try{h(o)}catch(p){k(p)}}function g2(p){var o=[p],n=k();g();h(o,n)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function a(p){g(),h([p])}function b(p){g()&&h({x:p})}function c(p){var o=[p];for(g();;)h(o)}function d(p){var o=[p];g(()=>o)}function e(p){var o=[p];g();{let p=q();h(o,p)}}function f(p){var o=[p];g();try{h(o)}catch(p){k(p)}}function g2(p){var n=k();g(),h([p],n)}
```

## prints {"mode":"copy"}: code

```
function a(p) { var o = [p]; g(); h(o); }
function b(p) { var o = { x: p }; if (g()) h(o); }
function c(p) { var o = [p]; g(); for (;;) h(o); }
function d(p) { var o = [p]; g(() => o); }
function e(p) { var o = [p]; g(); { let p = q(); h(o, p); } }
function f(p) { var o = [p]; g(); try { h(o); } catch (p) { k(p); } }
function g2(p) { var o = [p], n = k(); g(); h(o, n); }

```
