## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] {[19,20] name[20,21] ([21,22] )[22,23] ;[23,24] throw[24,29] name[30,31] }[31,32] name[32,33] ([33,34] )[34,35] }[35,36] for[36,39] ([39,40] ;[40,41] ;[41,42] )[42,43] {[43,44] if[44,46] ([46,47] name[47,48] )[48,49] {[49,50] name[50,51] ([51,52] )[52,53] ;[53,54] break[54,59] }[59,60] name[60,61] ([61,62] )[62,63] }[63,64] function[64,72] name[73,74] ([74,75] name[75,76] )[76,77] {[77,78] if[78,80] ([80,81] name[81,82] )[82,83] {[83,84] num[84,85] ;[85,86] return[86,92] }[92,93] name[93,94] ([94,95] )[95,96] }[96,97] function[97,105] name[106,107] ([107,108] name[108,109] )[109,110] {[110,111] if[111,113] ([113,114] name[114,115] )[115,116] {[116,117] name[117,118] ([118,119] )[119,120] ;[120,121] return[121,127] }[127,128] num[128,129] }[129,130] for[130,133] ([133,134] ;[134,135] ;[135,136] )[136,137] {[137,138] if[138,140] ([140,141] name[141,142] )[142,143] {[143,144] name[144,145] ([145,146] )[146,147] ;[147,148] continue[148,156] }[156,157] name[157,160] name[161,162] =[162,163] name[163,164] ([164,165] )[165,166] }[166,167] end=167
```

## parses: tree

```
Program[0,167] sourceType="module"
  body[0]: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,36]
      body[0]: IfStatement[14,32]
        test: Identifier[17,18] name="a"
        consequent: BlockStatement[19,32]
          body[0]: ExpressionStatement[20,24]
            expression: CallExpression[20,23]
              callee: Identifier[20,21] name="x"
          body[1]: ThrowStatement[24,31]
            argument: Identifier[30,31] name="e"
      body[1]: ExpressionStatement[32,35]
        expression: CallExpression[32,35]
          callee: Identifier[32,33] name="y"
  body[1]: ForStatement[36,64]
    body: BlockStatement[43,64]
      body[0]: IfStatement[44,60]
        test: Identifier[47,48] name="b"
        consequent: BlockStatement[49,60]
          body[0]: ExpressionStatement[50,54]
            expression: CallExpression[50,53]
              callee: Identifier[50,51] name="x"
          body[1]: BreakStatement[54,59]
      body[1]: ExpressionStatement[60,63]
        expression: CallExpression[60,63]
          callee: Identifier[60,61] name="y"
  body[2]: FunctionDeclaration[64,97]
    id: Identifier[73,74] name="g"
    params: Identifier[75,76] name="a"
    body: BlockStatement[77,97]
      body[0]: IfStatement[78,93]
        test: Identifier[81,82] name="a"
        consequent: BlockStatement[83,93]
          body[0]: ExpressionStatement[84,86]
            expression: Literal[84,85] value=0 raw="0"
          body[1]: ReturnStatement[86,92]
      body[1]: ExpressionStatement[93,96]
        expression: CallExpression[93,96]
          callee: Identifier[93,94] name="y"
  body[3]: FunctionDeclaration[97,130]
    id: Identifier[106,107] name="h"
    params: Identifier[108,109] name="a"
    body: BlockStatement[110,130]
      body[0]: IfStatement[111,128]
        test: Identifier[114,115] name="a"
        consequent: BlockStatement[116,128]
          body[0]: ExpressionStatement[117,121]
            expression: CallExpression[117,120]
              callee: Identifier[117,118] name="x"
          body[1]: ReturnStatement[121,127]
      body[1]: ExpressionStatement[128,129]
        expression: Literal[128,129] value=0 raw="0"
  body[4]: ForStatement[130,167]
    body: BlockStatement[137,167]
      body[0]: IfStatement[138,157]
        test: Identifier[141,142] name="b"
        consequent: BlockStatement[143,157]
          body[0]: ExpressionStatement[144,148]
            expression: CallExpression[144,147]
              callee: Identifier[144,145] name="x"
          body[1]: ContinueStatement[148,156]
      body[1]: VariableDeclaration[157,166] kind="let"
        declarations: VariableDeclarator[161,166]
          id: Identifier[161,162] name="q"
          init: CallExpression[163,166]
            callee: Identifier[163,164] name="y"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a) {
    x();
    throw e;
  }
  y();
}
for (;;) {
  if (b) {
    x();
    break;
  }
  y();
}
function g(a) {
  if (a) {
    0;
    return;
  }
  y();
}
function h(a) {
  if (a) {
    x();
    return;
  }
  0;
}
for (;;) {
  if (b) {
    x();
    continue;
  }
  let q = y();
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a){x();throw e}y()}for(;;){if(b){x();break}y()}function g(a){if(a){0;return}y()}function h(a){if(a){x();return}0}for(;;){if(b){x();continue}let q=y()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f){if(f){x();throw e}y()}for(;;){if(b){x();break}y()}function g(f){f||y()}function h(f){f&&x()}for(;;){if(b){x();continue}y()}
```

## prints {"mode":"copy"}: code

```
function f(a){if(a){x();throw e}y()}for(;;){if(b){x();break}y()}function g(a){if(a){0;return}y()}function h(a){if(a){x();return}0}for(;;){if(b){x();continue}let q=y()}
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"loopExits"}}: code

```
for(;;){if(b){x();break}y()}for(;;)b?x():y();
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"loopExits"}}: check

```
{"profiles":46,"actualScript":22,"actualModule":24,"recovered":true}
```
