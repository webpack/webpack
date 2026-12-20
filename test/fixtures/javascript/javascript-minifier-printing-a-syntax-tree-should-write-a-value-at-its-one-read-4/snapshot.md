## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] name[17,18] )[18,19] {[20,21] var[22,25] name[26,27] =[28,29] name[30,31] ([31,32] )[32,33] ;[33,34] name[35,38] name[39,40] =[41,42] name[43,48] name[49,50] ([50,51] )[51,52] ;[52,53] name[54,55] ([55,56] name[56,57] ,[57,58] name[59,60] )[60,61] }[62,63] function[64,72] name[73,74] ([74,75] name[75,76] )[76,77] {[78,79] var[80,83] name[84,85] =[86,87] name[88,89] ([89,90] )[90,91] ;[91,92] name[93,96] name[97,98] =[99,100] name[101,102] ([102,103] )[103,104] ;[104,105] name[106,109] name[110,111] =[112,113] name[114,115] ([115,116] )[116,117] ;[117,118] name[119,120] ([120,121] name[121,122] ,[122,123] name[124,125] ,[125,126] name[127,128] )[128,129] }[130,131] function[132,140] name[141,142] ([142,143] name[143,144] )[144,145] {[146,147] var[148,151] name[152,153] =[154,155] name[156,157] ([157,158] )[158,159] ;[159,160] name[161,164] name[165,166] =[167,168] name[169,170] ([170,171] )[171,172] ;[172,173] name[174,175] ([175,176] name[176,177] ,[177,178] name[179,180] )[180,181] }[182,183] function[184,192] name[193,194] ([194,195] name[195,196] )[196,197] {[198,199] name[200,203] name[204,205] =[206,207] name[208,209] ([209,210] )[210,211] ;[211,212] name[213,216] name[217,218] =[219,220] name[221,222] ([222,223] )[223,224] ;[224,225] name[226,227] ([227,228] name[228,229] ,[229,230] name[231,232] ,[232,233] name[234,235] )[235,236] }[237,238] function[239,247] name[248,249] ([249,250] name[250,251] )[251,252] {[253,254] var[255,258] name[259,260] =[261,262] name[263,264] ([264,265] )[265,266] ;[266,267] name[268,271] name[272,273] =[274,275] name[276,277] ([277,278] )[278,279] ,[279,280] name[281,282] ;[282,283] name[284,285] ([285,286] name[286,287] ,[287,288] name[289,290] ,[290,291] name[292,293] )[293,294] }[295,296] end=297
```

## parses: tree

```
Program[0,297] sourceType="module"
  body[0]: FunctionDeclaration[0,63] async
    id: Identifier[15,16] name="a"
    params: Identifier[17,18] name="f"
    body: BlockStatement[20,63]
      body[0]: VariableDeclaration[22,34] kind="var"
        declarations: VariableDeclarator[26,33]
          id: Identifier[26,27] name="v"
          init: CallExpression[30,33]
            callee: Identifier[30,31] name="g"
      body[1]: VariableDeclaration[35,53] kind="let"
        declarations: VariableDeclarator[39,52]
          id: Identifier[39,40] name="n"
          init: AwaitExpression[43,52]
            argument: CallExpression[49,52]
              callee: Identifier[49,50] name="h"
      body[2]: ExpressionStatement[54,61]
        expression: CallExpression[54,61]
          callee: Identifier[54,55] name="f"
          arguments[0]: Identifier[56,57] name="v"
          arguments[1]: Identifier[59,60] name="n"
  body[1]: FunctionDeclaration[64,131]
    id: Identifier[73,74] name="b"
    params: Identifier[75,76] name="f"
    body: BlockStatement[78,131]
      body[0]: VariableDeclaration[80,92] kind="var"
        declarations: VariableDeclarator[84,91]
          id: Identifier[84,85] name="v"
          init: CallExpression[88,91]
            callee: Identifier[88,89] name="g"
      body[1]: VariableDeclaration[93,105] kind="let"
        declarations: VariableDeclarator[97,104]
          id: Identifier[97,98] name="n"
          init: CallExpression[101,104]
            callee: Identifier[101,102] name="h"
      body[2]: VariableDeclaration[106,118] kind="let"
        declarations: VariableDeclarator[110,117]
          id: Identifier[110,111] name="z"
          init: CallExpression[114,117]
            callee: Identifier[114,115] name="k"
      body[3]: ExpressionStatement[119,129]
        expression: CallExpression[119,129]
          callee: Identifier[119,120] name="f"
          arguments[0]: Identifier[121,122] name="v"
          arguments[1]: Identifier[124,125] name="n"
          arguments[2]: Identifier[127,128] name="z"
  body[2]: FunctionDeclaration[132,183]
    id: Identifier[141,142] name="c"
    params: Identifier[143,144] name="f"
    body: BlockStatement[146,183]
      body[0]: VariableDeclaration[148,160] kind="var"
        declarations: VariableDeclarator[152,159]
          id: Identifier[152,153] name="v"
          init: CallExpression[156,159]
            callee: Identifier[156,157] name="g"
      body[1]: VariableDeclaration[161,173] kind="let"
        declarations: VariableDeclarator[165,172]
          id: Identifier[165,166] name="n"
          init: CallExpression[169,172]
            callee: Identifier[169,170] name="h"
      body[2]: ExpressionStatement[174,181]
        expression: CallExpression[174,181]
          callee: Identifier[174,175] name="f"
          arguments[0]: Identifier[176,177] name="n"
          arguments[1]: Identifier[179,180] name="v"
  body[3]: FunctionDeclaration[184,238]
    id: Identifier[193,194] name="d"
    params: Identifier[195,196] name="f"
    body: BlockStatement[198,238]
      body[0]: VariableDeclaration[200,212] kind="let"
        declarations: VariableDeclarator[204,211]
          id: Identifier[204,205] name="v"
          init: CallExpression[208,211]
            callee: Identifier[208,209] name="g"
      body[1]: VariableDeclaration[213,225] kind="let"
        declarations: VariableDeclarator[217,224]
          id: Identifier[217,218] name="n"
          init: CallExpression[221,224]
            callee: Identifier[221,222] name="h"
      body[2]: ExpressionStatement[226,236]
        expression: CallExpression[226,236]
          callee: Identifier[226,227] name="f"
          arguments[0]: Identifier[228,229] name="v"
          arguments[1]: Identifier[231,232] name="n"
          arguments[2]: Identifier[234,235] name="v"
  body[4]: FunctionDeclaration[239,296]
    id: Identifier[248,249] name="e"
    params: Identifier[250,251] name="f"
    body: BlockStatement[253,296]
      body[0]: VariableDeclaration[255,267] kind="var"
        declarations: VariableDeclarator[259,266]
          id: Identifier[259,260] name="v"
          init: CallExpression[263,266]
            callee: Identifier[263,264] name="g"
      body[1]: VariableDeclaration[268,283] kind="let"
        declarations[0]: VariableDeclarator[272,279]
          id: Identifier[272,273] name="n"
          init: CallExpression[276,279]
            callee: Identifier[276,277] name="h"
        declarations[1]: VariableDeclarator[281,282]
          id: Identifier[281,282] name="m"
      body[2]: ExpressionStatement[284,294]
        expression: CallExpression[284,294]
          callee: Identifier[284,285] name="f"
          arguments[0]: Identifier[286,287] name="v"
          arguments[1]: Identifier[289,290] name="n"
          arguments[2]: Identifier[292,293] name="m"
```

## prints {"mode":"beautify"}: code

```
async function a(f) {
  var v = g();
  let n = await h();
  f(v, n);
}
function b(f) {
  var v = g();
  let n = h();
  let z = k();
  f(v, n, z);
}
function c(f) {
  var v = g();
  let n = h();
  f(n, v);
}
function d(f) {
  let v = g();
  let n = h();
  f(v, n, v);
}
function e(f) {
  var v = g();
  let n = h(), m;
  f(v, n, m);
}
```

## prints {"mode":"minify"}: code

```
async function a(f){var v=g();let n=await h();f(v,n)}function b(f){var v=g();let n=h();let z=k();f(v,n,z)}function c(f){var v=g();let n=h();f(n,v)}function d(f){let v=g();let n=h();f(v,n,v)}function e(f){var v=g();let n=h(),m;f(v,n,m)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
async function a(n){n(g(),await h())}function b(n){n(g(),h(),k())}function c(n){var f=g();n(h(),f)}function d(n){let f=g();n(f,h(),f)}function e(n){var f=g();n(f,h(),void 0)}
```

## prints {"mode":"copy"}: code

```
async function a(f) { var v = g(); let n = await h(); f(v, n) }
function b(f) { var v = g(); let n = h(); let z = k(); f(v, n, z) }
function c(f) { var v = g(); let n = h(); f(n, v) }
function d(f) { let v = g(); let n = h(); f(v, n, v) }
function e(f) { var v = g(); let n = h(), m; f(v, n, m) }

```
