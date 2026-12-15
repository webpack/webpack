## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] ...[11,14] name[14,15] )[15,16] {[17,18] return[19,25] num[26,27] ;[27,28] }[29,30] function[31,39] name[40,41] ([41,42] name[42,43] ,[43,44] ...[45,48] name[48,49] )[49,50] {[51,52] return[53,59] name[60,61] ;[61,62] }[63,64] function[65,73] name[74,75] ([75,76] ...[76,79] [[79,80] name[80,81] ][81,82] )[82,83] {[84,85] return[86,92] num[93,94] ;[94,95] }[96,97] function[98,106] name[107,108] ([108,109] ...[109,112] name[112,113] )[113,114] {[115,116] return[117,123] name[124,125] ;[125,126] }[127,128] function[129,137] name[138,139] ([139,140] name[140,141] ,[141,142] ...[143,146] name[146,147] )[147,148] {[149,150] return[151,157] name[158,167] ;[167,168] }[169,170] ([171,172] function[172,180] ([181,182] ...[182,185] name[185,186] )[186,187] {[188,189] name[190,191] ([191,192] )[192,193] ;[193,194] }[195,196] )[196,197] ([197,198] num[198,199] ,[199,200] num[201,202] )[202,203] ;[203,204] function[205,213] name[214,215] ([215,216] comment[216,224|218,222|216,218]/* ...[225,228] name[228,229] )[229,230] {[231,232] return[233,239] num[240,241] ;[241,242] }[243,244] end=245
```

## parses: tree

```
Program[0,245] sourceType="module"
  body[0]: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="a"
    params: RestElement[11,15]
      argument: Identifier[14,15] name="r"
    body: BlockStatement[17,30]
      body: ReturnStatement[19,28]
        argument: Literal[26,27] value=1 raw="1"
  body[1]: FunctionDeclaration[31,64]
    id: Identifier[40,41] name="b"
    params[0]: Identifier[42,43] name="x"
    params[1]: RestElement[45,49]
      argument: Identifier[48,49] name="r"
    body: BlockStatement[51,64]
      body: ReturnStatement[53,62]
        argument: Identifier[60,61] name="x"
  body[2]: FunctionDeclaration[65,97]
    id: Identifier[74,75] name="c"
    params: RestElement[76,82]
      argument: ArrayPattern[79,82]
        elements: Identifier[80,81] name="x"
    body: BlockStatement[84,97]
      body: ReturnStatement[86,95]
        argument: Literal[93,94] value=1 raw="1"
  body[3]: FunctionDeclaration[98,128]
    id: Identifier[107,108] name="d"
    params: RestElement[109,113]
      argument: Identifier[112,113] name="r"
    body: BlockStatement[115,128]
      body: ReturnStatement[117,126]
        argument: Identifier[124,125] name="r"
  body[4]: FunctionDeclaration[129,170]
    id: Identifier[138,139] name="e"
    params[0]: Identifier[140,141] name="x"
    params[1]: RestElement[143,147]
      argument: Identifier[146,147] name="r"
    body: BlockStatement[149,170]
      body: ReturnStatement[151,168]
        argument: Identifier[158,167] name="arguments"
  body[5]: ExpressionStatement[171,204]
    expression: CallExpression[171,203]
      callee: FunctionExpression[172,196]
        params: RestElement[182,186]
          argument: Identifier[185,186] name="r"
        body: BlockStatement[188,196]
          body: ExpressionStatement[190,194]
            expression: CallExpression[190,193]
              callee: Identifier[190,191] name="g"
      arguments[0]: Literal[198,199] value=1 raw="1"
      arguments[1]: Literal[201,202] value=2 raw="2"
  body[6]: FunctionDeclaration[205,244]
    id: Identifier[214,215] name="f"
    params: RestElement[225,229]
      argument: Identifier[228,229] name="r"
    body: BlockStatement[231,244]
      body: ReturnStatement[233,242]
        argument: Literal[240,241] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function a(...r) {
  return 1;
}
function b(x, ...r) {
  return x;
}
function c(...[x]) {
  return 1;
}
function d(...r) {
  return r;
}
function e(x, ...r) {
  return arguments;
}
(
  function(...r) {
    g();
  }
)(1, 2);
function f(...r) {
  return 1;
}
```

## prints {"mode":"minify"}: code

```
function a(...r){return 1}function b(x,...r){return x}function c(...[x]){return 1}function d(...r){return r}function e(x,...r){return arguments}(function(...r){g()})(1,2);function f(...r){return 1}
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
function a(){return 1}function b(n){return n}function c(...[n]){return 1}function d(...n){return n}function e(n,...r){return arguments}(function(){g()})();function f(/*! c */...n){return 1}
```

## prints {"mode":"copy"}: code

```
function a(...r) { return 1; }
function b(x, ...r) { return x; }
function c(...[x]) { return 1; }
function d(...r) { return r; }
function e(x, ...r) { return arguments; }
(function (...r) { g(); })(1, 2);
function f(/*! c */ ...r) { return 1; }

```
