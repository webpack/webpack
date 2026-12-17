## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] {[21,22] name[22,23] ([23,24] num[24,25] ,[25,26] string[26,29|27,28]="a" )[29,30] }[30,31] else[31,35] {[35,36] name[36,37] ([37,38] num[38,39] ,[39,40] string[40,43|41,42]="a" )[43,44] }[44,45] if[45,47] ([47,48] name[48,49] )[49,50] name[50,51] ([51,52] num[52,53] )[53,54] ;[54,55] else[55,59] name[60,61] ([61,62] num[62,63] )[63,64] ;[64,65] if[65,67] ([67,68] name[68,69] )[69,70] name[70,71] ([71,72] num[72,73] )[73,74] ;[74,75] else[75,79] name[80,81] ([81,82] num[82,83] )[83,84] ;[84,85] if[85,87] ([87,88] name[88,89] ([89,90] )[90,91] )[91,92] name[92,93] ([93,94] num[94,95] )[95,96] ;[96,97] else[97,101] name[102,103] ([103,104] num[104,105] )[105,106] ;[106,107] if[107,109] ([109,110] name[110,111] )[111,112] name[112,113] ([113,114] num[114,115] ,[115,116] num[116,117] )[117,118] ;[118,119] else[119,123] name[124,125] ([125,126] num[126,127] ,[127,128] num[128,129] )[129,130] }[130,131] function[131,139] name[140,141] ([141,142] name[142,143] )[143,144] {[144,145] name[145,152] .[152,153] name[153,156] ([156,157] string[157,160|158,159]="g" ,[160,161] name[161,162] )[162,163] }[163,164] function[164,172] name[173,174] ([174,175] )[175,176] {[176,177] return[177,183] num[184,185] }[185,186] name[186,187] ([187,188] function[188,196] ([196,197] name[197,198] ,[198,199] name[199,200] )[200,201] {[201,202] name[202,209] .[209,210] name[210,213] ([213,214] name[214,215] ,[215,216] name[216,217] )[217,218] }[218,219] ,[219,220] num[220,221] )[221,222] end=222
```

## parses: tree

```
Program[0,222] sourceType="module"
  body[0]: FunctionDeclaration[0,131]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="d"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,131]
      body[0]: IfStatement[16,45]
        test: Identifier[19,20] name="c"
        consequent: BlockStatement[21,31]
          body: ExpressionStatement[22,30]
            expression: CallExpression[22,30]
              callee: Identifier[22,23] name="d"
              arguments[0]: Literal[24,25] value=1 raw="1"
              arguments[1]: Literal[26,29] value="a" raw="\"a\""
        alternate: BlockStatement[35,45]
          body: ExpressionStatement[36,44]
            expression: CallExpression[36,44]
              callee: Identifier[36,37] name="d"
              arguments[0]: Literal[38,39] value=2 raw="2"
              arguments[1]: Literal[40,43] value="a" raw="\"a\""
      body[1]: IfStatement[45,65]
        test: Identifier[48,49] name="c"
        consequent: ExpressionStatement[50,55]
          expression: CallExpression[50,54]
            callee: Identifier[50,51] name="d"
            arguments: Literal[52,53] value=1 raw="1"
        alternate: ExpressionStatement[60,65]
          expression: CallExpression[60,64]
            callee: Identifier[60,61] name="d"
            arguments: Literal[62,63] value=2 raw="2"
      body[2]: IfStatement[65,85]
        test: Identifier[68,69] name="c"
        consequent: ExpressionStatement[70,75]
          expression: CallExpression[70,74]
            callee: Identifier[70,71] name="g"
            arguments: Literal[72,73] value=1 raw="1"
        alternate: ExpressionStatement[80,85]
          expression: CallExpression[80,84]
            callee: Identifier[80,81] name="g"
            arguments: Literal[82,83] value=2 raw="2"
      body[3]: IfStatement[85,107]
        test: CallExpression[88,91]
          callee: Identifier[88,89] name="h"
        consequent: ExpressionStatement[92,97]
          expression: CallExpression[92,96]
            callee: Identifier[92,93] name="d"
            arguments: Literal[94,95] value=1 raw="1"
        alternate: ExpressionStatement[102,107]
          expression: CallExpression[102,106]
            callee: Identifier[102,103] name="d"
            arguments: Literal[104,105] value=2 raw="2"
      body[4]: IfStatement[107,130]
        test: Identifier[110,111] name="c"
        consequent: ExpressionStatement[112,119]
          expression: CallExpression[112,118]
            callee: Identifier[112,113] name="d"
            arguments[0]: Literal[114,115] value=1 raw="1"
            arguments[1]: Literal[116,117] value=1 raw="1"
        alternate: ExpressionStatement[124,130]
          expression: CallExpression[124,130]
            callee: Identifier[124,125] name="d"
            arguments[0]: Literal[126,127] value=2 raw="2"
            arguments[1]: Literal[128,129] value=2 raw="2"
  body[1]: FunctionDeclaration[131,164]
    id: Identifier[140,141] name="g"
    params: Identifier[142,143] name="v"
    body: BlockStatement[144,164]
      body: ExpressionStatement[145,163]
        expression: CallExpression[145,163]
          callee: MemberExpression[145,156]
            object: Identifier[145,152] name="console"
            property: Identifier[153,156] name="log"
          arguments[0]: Literal[157,160] value="g" raw="\"g\""
          arguments[1]: Identifier[161,162] name="v"
  body[2]: FunctionDeclaration[164,186]
    id: Identifier[173,174] name="h"
    body: BlockStatement[176,186]
      body: ReturnStatement[177,185]
        argument: Literal[184,185] value=0 raw="0"
  body[3]: ExpressionStatement[186,222]
    expression: CallExpression[186,222]
      callee: Identifier[186,187] name="f"
      arguments[0]: FunctionExpression[188,219]
        params[0]: Identifier[197,198] name="v"
        params[1]: Identifier[199,200] name="w"
        body: BlockStatement[201,219]
          body: ExpressionStatement[202,218]
            expression: CallExpression[202,218]
              callee: MemberExpression[202,213]
                object: Identifier[202,209] name="console"
                property: Identifier[210,213] name="log"
              arguments[0]: Identifier[214,215] name="v"
              arguments[1]: Identifier[216,217] name="w"
      arguments[1]: Literal[220,221] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(d, c) {
  if (c) {
    d(1, "a");
  } else {
    d(2, "a");
  }
  if (c) d(1); else d(2);
  if (c) g(1); else g(2);
  if (h()) d(1); else d(2);
  if (c) d(1, 1); else d(2, 2);
}
function g(v) {
  console.log("g", v);
}
function h() {
  return 0;
}
f(
  function (v, w) {
    console.log(v, w);
  },
  1
);
```

## prints {"mode":"minify"}: code

```
function f(d,c){if(c){d(1,"a")}else{d(2,"a")}if(c)d(1);else d(2);if(c)g(1);else g(2);if(h())d(1);else d(2);if(c)d(1,1);else d(2,2)}function g(v){console.log("g",v)}function h(){return 0}f(function(v,w){console.log(v,w)},1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(d,c){d(c?1:2,"a"),d(c?1:2),g(c?1:2),h()?d(1):d(2),c?d(1,1):d(2,2)}function g(v){console.log("g",v)}function h(){return 0}f(function(v,w){console.log(v,w)},1);
```

## prints {"mode":"copy"}: code

```
function f(d,c){if(c){d(1,"a")}else{d(2,"a")}if(c)d(1);else d(2);if(c)g(1);else g(2);if(h())d(1);else d(2);if(c)d(1,1);else d(2,2)}function g(v){console.log("g",v)}function h(){return 0}f(function(v,w){console.log(v,w)},1)
```
