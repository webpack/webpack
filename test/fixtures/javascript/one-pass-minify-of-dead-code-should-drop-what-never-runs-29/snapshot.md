## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] if[15,17] ([18,19] name[19,20] )[20,21] return[22,28] ;[28,29] if[30,32] ([33,34] name[34,35] )[35,36] return[37,43] }[44,45] function[46,54] name[55,56] ([56,57] )[57,58] {[59,60] name[61,62] ([62,63] )[63,64] ;[64,65] if[66,68] ([69,70] name[70,71] )[71,72] return[73,79] ;[79,80] if[81,83] ([84,85] name[85,86] )[86,87] return[88,94] ;[94,95] if[96,98] ([99,100] name[100,101] =[102,103] num[104,105] )[105,106] return[107,113] }[114,115] function[116,124] name[125,126] ([126,127] )[127,128] {[129,130] if[131,133] ([134,135] function[135,143] ([144,145] )[145,146] {[147,148] }[148,149] ([149,150] )[150,151] )[151,152] return[153,159] ;[159,160] if[161,163] ([164,165] name[165,166] )[166,167] return[168,174] }[175,176] for[177,180] ([181,182] ;[182,183] ;[183,184] )[184,185] {[186,187] name[188,189] ([189,190] )[190,191] ;[191,192] if[193,195] ([196,197] name[197,198] )[198,199] continue[200,208] ;[208,209] if[210,212] ([213,214] name[214,215] )[215,216] continue[217,225] }[226,227] end=228
```

## parses: tree

```
Program[0,228] sourceType="module"
  body[0]: FunctionDeclaration[0,45]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,45]
      body[0]: IfStatement[15,29]
        test: Identifier[19,20] name="a"
        consequent: ReturnStatement[22,29]
      body[1]: IfStatement[30,43]
        test: Identifier[34,35] name="b"
        consequent: ReturnStatement[37,43]
  body[1]: FunctionDeclaration[46,115]
    id: Identifier[55,56] name="g"
    body: BlockStatement[59,115]
      body[0]: ExpressionStatement[61,65]
        expression: CallExpression[61,64]
          callee: Identifier[61,62] name="x"
      body[1]: IfStatement[66,80]
        test: Identifier[70,71] name="a"
        consequent: ReturnStatement[73,80]
      body[2]: IfStatement[81,95]
        test: Identifier[85,86] name="b"
        consequent: ReturnStatement[88,95]
      body[3]: IfStatement[96,113]
        test: AssignmentExpression[100,105] operator="="
          left: Identifier[100,101] name="c"
          right: Literal[104,105] value=1 raw="1"
        consequent: ReturnStatement[107,113]
  body[2]: FunctionDeclaration[116,176]
    id: Identifier[125,126] name="h"
    body: BlockStatement[129,176]
      body[0]: IfStatement[131,160]
        test: CallExpression[135,151]
          callee: FunctionExpression[135,149]
            body: BlockStatement[147,149]
        consequent: ReturnStatement[153,160]
      body[1]: IfStatement[161,174]
        test: Identifier[165,166] name="b"
        consequent: ReturnStatement[168,174]
  body[3]: ForStatement[177,227]
    body: BlockStatement[186,227]
      body[0]: ExpressionStatement[188,192]
        expression: CallExpression[188,191]
          callee: Identifier[188,189] name="x"
      body[1]: IfStatement[193,209]
        test: Identifier[197,198] name="a"
        consequent: ContinueStatement[200,209]
      body[2]: IfStatement[210,225]
        test: Identifier[214,215] name="b"
        consequent: ContinueStatement[217,225]
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (a) return;
  if (b) return;
}
function g() {
  x();
  if (a) return;
  if (b) return;
  if (c = 1) return;
}
function h() {
  if (function () {}()) return;
  if (b) return;
}
for (;;) {
  x();
  if (a) continue;
  if (b) continue;
}
```

## prints {"mode":"minify"}: code

```
function f(){if(a)return;if(b)return}function g(){x();if(a)return;if(b)return;if(c=1)return}function h(){if(function(){}())return;if(b)return}for(;;){x();if(a)continue;if(b)continue}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){a||b}function g(){x();a||b||(c=1)}function h(){b}for(;;){x();a||b}
```

## prints {"mode":"copy"}: code

```
function f() { if (a) return; if (b) return } function g() { x(); if (a) return; if (b) return; if (c = 1) return } function h() { if (function () {}()) return; if (b) return } for (;;) { x(); if (a) continue; if (b) continue }

```
