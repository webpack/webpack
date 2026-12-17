## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] if[16,18] ([19,20] name[20,21] )[21,22] return[23,29] num[30,32] ;[32,33] return[34,40] name[41,42] ;[42,43] }[44,45] function[46,54] name[55,56] ([56,57] name[57,58] )[58,59] {[60,61] if[62,64] ([65,66] name[66,67] )[67,68] return[69,75] num[76,77] ;[77,78] else[79,83] return[84,90] name[91,92] ;[92,93] }[94,95] function[96,104] name[105,106] ([106,107] name[107,108] )[108,109] {[110,111] if[112,114] ([115,116] name[116,117] )[117,118] return[119,125] ([126,127] name[127,128] ([128,129] )[129,130] ,[130,131] name[132,133] )[133,134] ;[134,135] return[136,142] name[143,144] ;[144,145] }[146,147] function[148,156] name[157,158] ([158,159] name[159,160] )[160,161] {[162,163] if[164,166] ([167,168] name[168,169] )[169,170] return[171,177] name[178,179] ||[180,182] name[183,184] ;[184,185] return[186,192] name[193,194] ;[194,195] }[196,197] function[198,206] name[207,208] ([208,209] name[209,210] )[210,211] {[212,213] if[214,216] ([217,218] name[218,219] )[219,220] return[221,227] num[228,230] ;[230,231] return[232,238] name[239,240] ;[240,241] }[242,243] function[244,252] name[253,254] ([254,255] name[255,256] )[256,257] {[258,259] if[260,262] ([263,264] name[264,265] )[265,266] return[267,273] ([274,275] num[275,276] ,[276,277] name[278,279] )[279,280] ;[280,281] return[282,288] name[289,290] ;[290,291] }[292,293] function[294,302] name[303,304] ([304,305] name[305,306] )[306,307] {[308,309] if[310,312] ([313,314] name[314,315] )[315,316] return[317,323] function[324,332] ([333,334] )[334,335] {[336,337] }[337,338] ([338,339] )[339,340] ;[340,341] return[342,348] name[349,350] ;[350,351] }[352,353] function[354,362] name[363,364] ([364,365] name[365,366] )[366,367] {[368,369] if[370,372] ([373,374] name[374,375] )[375,376] return[377,383] function[384,392] ([393,394] )[394,395] {[396,397] name[398,399] ([399,400] )[400,401] ;[401,402] }[403,404] ([404,405] )[405,406] ;[406,407] return[408,414] name[415,416] ;[416,417] }[418,419] end=420
```

## parses: tree

```
Program[0,420] sourceType="module"
  body[0]: FunctionDeclaration[0,45]
    id: Identifier[9,10] name="a"
    params: Identifier[11,12] name="x"
    body: BlockStatement[14,45]
      body[0]: IfStatement[16,33]
        test: Identifier[20,21] name="x"
        consequent: ReturnStatement[23,33]
          argument: Literal[30,32] value=42 raw="42"
      body[1]: ReturnStatement[34,43]
        argument: Identifier[41,42] name="x"
  body[1]: FunctionDeclaration[46,95]
    id: Identifier[55,56] name="b"
    params: Identifier[57,58] name="x"
    body: BlockStatement[60,95]
      body: IfStatement[62,93]
        test: Identifier[66,67] name="x"
        consequent: ReturnStatement[69,78]
          argument: Literal[76,77] value=1 raw="1"
        alternate: ReturnStatement[84,93]
          argument: Identifier[91,92] name="x"
  body[2]: FunctionDeclaration[96,147]
    id: Identifier[105,106] name="c"
    params: Identifier[107,108] name="x"
    body: BlockStatement[110,147]
      body[0]: IfStatement[112,135]
        test: Identifier[116,117] name="x"
        consequent: ReturnStatement[119,135]
          argument: SequenceExpression[127,133]
            expressions[0]: CallExpression[127,130]
              callee: Identifier[127,128] name="g"
            expressions[1]: Identifier[132,133] name="y"
      body[1]: ReturnStatement[136,145]
        argument: Identifier[143,144] name="x"
  body[3]: FunctionDeclaration[148,197]
    id: Identifier[157,158] name="d"
    params: Identifier[159,160] name="x"
    body: BlockStatement[162,197]
      body[0]: IfStatement[164,185]
        test: Identifier[168,169] name="x"
        consequent: ReturnStatement[171,185]
          argument: LogicalExpression[178,184] operator="||"
            left: Identifier[178,179] name="p"
            right: Identifier[183,184] name="q"
      body[1]: ReturnStatement[186,195]
        argument: Identifier[193,194] name="x"
  body[4]: FunctionDeclaration[198,243]
    id: Identifier[207,208] name="e"
    params: Identifier[209,210] name="x"
    body: BlockStatement[212,243]
      body[0]: IfStatement[214,231]
        test: Identifier[218,219] name="x"
        consequent: ReturnStatement[221,231]
          argument: Literal[228,230] value=42 raw="42"
      body[1]: ReturnStatement[232,241]
        argument: Identifier[239,240] name="y"
  body[5]: FunctionDeclaration[244,293]
    id: Identifier[253,254] name="k"
    params: Identifier[255,256] name="x"
    body: BlockStatement[258,293]
      body[0]: IfStatement[260,281]
        test: Identifier[264,265] name="x"
        consequent: ReturnStatement[267,281]
          argument: SequenceExpression[275,279]
            expressions[0]: Literal[275,276] value=1 raw="1"
            expressions[1]: Identifier[278,279] name="h"
      body[1]: ReturnStatement[282,291]
        argument: Identifier[289,290] name="x"
  body[6]: FunctionDeclaration[294,353]
    id: Identifier[303,304] name="m"
    params: Identifier[305,306] name="x"
    body: BlockStatement[308,353]
      body[0]: IfStatement[310,341]
        test: Identifier[314,315] name="x"
        consequent: ReturnStatement[317,341]
          argument: CallExpression[324,340]
            callee: FunctionExpression[324,338]
              body: BlockStatement[336,338]
      body[1]: ReturnStatement[342,351]
        argument: Identifier[349,350] name="x"
  body[7]: FunctionDeclaration[354,419]
    id: Identifier[363,364] name="n"
    params: Identifier[365,366] name="x"
    body: BlockStatement[368,419]
      body[0]: IfStatement[370,407]
        test: Identifier[374,375] name="x"
        consequent: ReturnStatement[377,407]
          argument: CallExpression[384,406]
            callee: FunctionExpression[384,404]
              body: BlockStatement[396,404]
                body: ExpressionStatement[398,402]
                  expression: CallExpression[398,401]
                    callee: Identifier[398,399] name="g"
      body[1]: ReturnStatement[408,417]
        argument: Identifier[415,416] name="x"
```

## prints {"mode":"beautify"}: code

```
function a(x) {
  if (x) return 42;
  return x;
}
function b(x) {
  if (x) return 1; else return x;
}
function c(x) {
  if (x) return g(), y;
  return x;
}
function d(x) {
  if (x) return p || q;
  return x;
}
function e(x) {
  if (x) return 42;
  return y;
}
function k(x) {
  if (x) return 1, h;
  return x;
}
function m(x) {
  if (x) return function () {}();
  return x;
}
function n(x) {
  if (x) return function () {
    g();
  }();
  return x;
}
```

## prints {"mode":"minify"}: code

```
function a(x){if(x)return 42;return x}function b(x){if(x)return 1;else return x}function c(x){if(x)return g(),y;return x}function d(x){if(x)return p||q;return x}function e(x){if(x)return 42;return y}function k(x){if(x)return 1,h;return x}function m(x){if(x)return function(){}();return x}function n(x){if(x)return function(){g()}();return x}
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function a(x){return x&&42}function b(x){return x&&1}function c(x){return x&&(g(),y)}function d(x){return x?p||q:x}function e(x){return x?42:y}function k(x){return x&&h}function m(x){return x?function(){}():x}function n(x){return x?function(){g()}():x}
```

## prints {"mode":"copy"}: code

```
function a(x) { if (x) return 42; return x; }
function b(x) { if (x) return 1; else return x; }
function c(x) { if (x) return (g(), y); return x; }
function d(x) { if (x) return p || q; return x; }
function e(x) { if (x) return 42; return y; }
function k(x) { if (x) return (1, h); return x; }
function m(x) { if (x) return function () {}(); return x; }
function n(x) { if (x) return function () { g(); }(); return x; }

```
