## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] !/~[15,16] function[16,24] ([25,26] )[26,27] {[28,29] }[29,30] ([30,31] name[31,32] )[32,33] ;[33,34] }[35,36] function[37,45] name[46,47] ([47,48] )[48,49] {[50,51] +/-[52,53] function[53,61] ([62,63] )[63,64] {[65,66] }[66,67] ([67,68] name[68,69] ,[69,70] name[71,72] ([72,73] )[73,74] )[74,75] ;[75,76] }[77,78] function[79,87] name[88,89] ([89,90] )[90,91] {[92,93] +/-[94,95] function[95,103] ([104,105] )[105,106] {[107,108] }[108,109] ([109,110] [[110,111] name[111,112] ([112,113] )[113,114] ][114,115] )[115,116] ;[116,117] }[118,119] function[120,128] name[129,130] ([130,131] )[131,132] {[133,134] !/~[135,136] void[136,140] name[141,142] ([142,143] )[143,144] ;[144,145] }[146,147] function[148,156] name[157,158] ([158,159] )[159,160] {[161,162] !/~[163,164] function[164,172] ([173,174] )[174,175] {[176,177] }[177,178] ([178,179] name[179,180] )[180,181] ;[181,182] }[183,184] function[185,193] name[194,195] ([195,196] )[196,197] {[198,199] !/~[200,201] function[201,209] ([210,211] )[211,212] {[213,214] }[214,215] ([215,216] num[216,217] )[217,218] ;[218,219] }[220,221] function[222,230] name[231,232] ([232,233] )[233,234] {[235,236] !/~[237,238] function[238,246] ([247,248] )[248,249] {[250,251] }[251,252] ([252,253] name[253,254] )[254,255] ,[255,256] name[257,258] ([258,259] )[259,260] ;[260,261] }[262,263] function[264,272] name[273,274] ([274,275] )[275,276] {[277,278] !/~[279,280] function[280,288] ([289,290] )[290,291] {[292,293] name[294,295] ([295,296] )[296,297] ;[297,298] }[299,300] ([300,301] )[301,302] ;[302,303] }[304,305] function[306,314] name[315,316] ([316,317] )[317,318] {[319,320] !/~[321,322] function[322,330] ([331,332] )[332,333] {[334,335] }[335,336] ([336,337] ...[337,340] name[340,341] )[341,342] ;[342,343] }[344,345] function[346,354] name[355,356] ([356,357] )[357,358] {[359,360] !/~[361,362] name[362,363] ([363,364] )[364,365] ;[365,366] }[367,368] function[369,377] name[378,379] ([379,380] )[380,381] {[382,383] name[384,385] =[386,387] !/~[388,389] function[389,397] ([398,399] )[399,400] {[401,402] }[402,403] ([403,404] name[404,405] )[405,406] ;[406,407] }[408,409] end=410
```

## parses: tree

```
Program[0,410] sourceType="module"
  body[0]: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,36]
      body: ExpressionStatement[15,34]
        expression: UnaryExpression[15,33] prefix operator="~"
          argument: CallExpression[16,33]
            callee: FunctionExpression[16,30]
              body: BlockStatement[28,30]
            arguments: Identifier[31,32] name="b"
  body[1]: FunctionDeclaration[37,78]
    id: Identifier[46,47] name="c"
    body: BlockStatement[50,78]
      body: ExpressionStatement[52,76]
        expression: UnaryExpression[52,75] prefix operator="-"
          argument: CallExpression[53,75]
            callee: FunctionExpression[53,67]
              body: BlockStatement[65,67]
            arguments[0]: Identifier[68,69] name="b"
            arguments[1]: CallExpression[71,74]
              callee: Identifier[71,72] name="d"
  body[2]: FunctionDeclaration[79,119]
    id: Identifier[88,89] name="e"
    body: BlockStatement[92,119]
      body: ExpressionStatement[94,117]
        expression: UnaryExpression[94,116] prefix operator="+"
          argument: CallExpression[95,116]
            callee: FunctionExpression[95,109]
              body: BlockStatement[107,109]
            arguments: ArrayExpression[110,115]
              elements: CallExpression[111,114]
                callee: Identifier[111,112] name="g"
  body[3]: FunctionDeclaration[120,147]
    id: Identifier[129,130] name="h"
    body: BlockStatement[133,147]
      body: ExpressionStatement[135,145]
        expression: UnaryExpression[135,144] prefix operator="~"
          argument: UnaryExpression[136,144] prefix operator="void"
            argument: CallExpression[141,144]
              callee: Identifier[141,142] name="g"
  body[4]: FunctionDeclaration[148,184]
    id: Identifier[157,158] name="i"
    body: BlockStatement[161,184]
      body: ExpressionStatement[163,182]
        expression: UnaryExpression[163,181] prefix operator="!"
          argument: CallExpression[164,181]
            callee: FunctionExpression[164,178]
              body: BlockStatement[176,178]
            arguments: Identifier[179,180] name="b"
  body[5]: FunctionDeclaration[185,221]
    id: Identifier[194,195] name="j"
    body: BlockStatement[198,221]
      body: ExpressionStatement[200,219]
        expression: UnaryExpression[200,218] prefix operator="~"
          argument: CallExpression[201,218]
            callee: FunctionExpression[201,215]
              body: BlockStatement[213,215]
            arguments: Literal[216,217] value=1 raw="1"
  body[6]: FunctionDeclaration[222,263]
    id: Identifier[231,232] name="k"
    body: BlockStatement[235,263]
      body: ExpressionStatement[237,261]
        expression: SequenceExpression[237,260]
          expressions[0]: UnaryExpression[237,255] prefix operator="~"
            argument: CallExpression[238,255]
              callee: FunctionExpression[238,252]
                body: BlockStatement[250,252]
              arguments: Identifier[253,254] name="b"
          expressions[1]: CallExpression[257,260]
            callee: Identifier[257,258] name="d"
  body[7]: FunctionDeclaration[264,305]
    id: Identifier[273,274] name="l"
    body: BlockStatement[277,305]
      body: ExpressionStatement[279,303]
        expression: UnaryExpression[279,302] prefix operator="~"
          argument: CallExpression[280,302]
            callee: FunctionExpression[280,300]
              body: BlockStatement[292,300]
                body: ExpressionStatement[294,298]
                  expression: CallExpression[294,297]
                    callee: Identifier[294,295] name="g"
  body[8]: FunctionDeclaration[306,345]
    id: Identifier[315,316] name="m"
    body: BlockStatement[319,345]
      body: ExpressionStatement[321,343]
        expression: UnaryExpression[321,342] prefix operator="~"
          argument: CallExpression[322,342]
            callee: FunctionExpression[322,336]
              body: BlockStatement[334,336]
            arguments: SpreadElement[337,341]
              argument: Identifier[340,341] name="b"
  body[9]: FunctionDeclaration[346,368]
    id: Identifier[355,356] name="n"
    body: BlockStatement[359,368]
      body: ExpressionStatement[361,366]
        expression: UnaryExpression[361,365] prefix operator="~"
          argument: CallExpression[362,365]
            callee: Identifier[362,363] name="g"
  body[10]: FunctionDeclaration[369,409]
    id: Identifier[378,379] name="o"
    body: BlockStatement[382,409]
      body: ExpressionStatement[384,407]
        expression: AssignmentExpression[384,406] operator="="
          left: Identifier[384,385] name="x"
          right: UnaryExpression[388,406] prefix operator="~"
            argument: CallExpression[389,406]
              callee: FunctionExpression[389,403]
                body: BlockStatement[401,403]
              arguments: Identifier[404,405] name="b"
```

## prints {"mode":"beautify"}: code

```
function a() {
  ~function () {}(b);
}
function c() {
  -function () {}(b, d());
}
function e() {
  +function () {}([g()]);
}
function h() {
  ~void g();
}
function i() {
  !function () {}(b);
}
function j() {
  ~function () {}(1);
}
function k() {
  ~function () {}(b), d();
}
function l() {
  ~function () {
    g();
  }();
}
function m() {
  ~function () {}(...b);
}
function n() {
  ~g();
}
function o() {
  x = ~function () {}(b);
}
```

## prints {"mode":"minify"}: code

```
function a(){~function(){}(b)}function c(){-function(){}(b,d())}function e(){+function(){}([g()])}function h(){~void g()}function i(){!function(){}(b)}function j(){~function(){}(1)}function k(){~function(){}(b),d()}function l(){~function(){g()}()}function m(){~function(){}(...b)}function n(){~g()}function o(){x=~function(){}(b)}
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
function a(){b}function c(){b,d()}function e(){g()}function h(){g()}function i(){b}function j(){~function(){}()}function k(){~function(){}(b),d()}function l(){~function(){g()}()}function m(){[...b]}function n(){~g()}function o(){x=~function(){}(b)}
```

## prints {"mode":"copy"}: code

```
function a() { ~function () {}(b); }
function c() { -function () {}(b, d()); }
function e() { +function () {}([g()]); }
function h() { ~void g(); }
function i() { !function () {}(b); }
function j() { ~function () {}(1); }
function k() { ~function () {}(b), d(); }
function l() { ~function () { g(); }(); }
function m() { ~function () {}(...b); }
function n() { ~g(); }
function o() { x = ~function () {}(b); }

```
