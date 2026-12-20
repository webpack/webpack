## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] name[16,17] .[17,18] name[18,25] =[26,27] name[28,29] ;[29,30] function[31,39] name[40,41] ([41,42] )[42,43] {[44,45] return[46,52] name[53,54] ([54,55] )[55,56] }[57,58] return[59,65] name[66,67] }[68,69] function[70,78] name[79,80] ([80,81] name[81,82] )[82,83] {[84,85] for[86,89] ([90,91] var[91,94] name[95,96] =[97,98] num[99,100] ;[100,101] name[102,103] </>/<=/>=[104,105] num[106,107] ;[107,108] name[109,110] ++/--[110,112] )[112,113] name[114,115] .[115,116] name[116,120] ([120,121] name[121,122] )[122,123] ;[123,124] function[125,133] name[134,135] ([135,136] )[136,137] {[138,139] }[139,140] return[141,147] name[148,149] }[150,151] function[152,160] name[161,162] ([162,163] name[163,164] )[164,165] {[166,167] name[168,169] .[169,170] name[170,171] =[172,173] name[174,175] ;[175,176] var[177,180] name[181,182] =[183,184] name[185,186] ([186,187] )[187,188] ;[188,189] function[190,198] name[199,200] ([200,201] name[201,202] )[202,203] {[204,205] return[206,212] name[213,214] ([214,215] name[215,216] )[216,217] }[218,219] return[220,226] name[227,228] }[229,230] end=230
```

## parses: tree

```
Program[0,230] sourceType="module"
  body[0]: FunctionDeclaration[0,69]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="t"
    body: BlockStatement[14,69]
      body[0]: ExpressionStatement[16,30]
        expression: AssignmentExpression[16,29] operator="="
          left: MemberExpression[16,25]
            object: Identifier[16,17] name="t"
            property: Identifier[18,25] name="exports"
          right: Identifier[28,29] name="u"
      body[1]: FunctionDeclaration[31,58]
        id: Identifier[40,41] name="u"
        body: BlockStatement[44,58]
          body: ReturnStatement[46,56]
            argument: CallExpression[53,56]
              callee: Identifier[53,54] name="g"
      body[2]: ReturnStatement[59,67]
        argument: Identifier[66,67] name="t"
  body[1]: FunctionDeclaration[70,151]
    id: Identifier[79,80] name="k"
    params: Identifier[81,82] name="t"
    body: BlockStatement[84,151]
      body[0]: ForStatement[86,124]
        init: VariableDeclaration[91,100] kind="var"
          declarations: VariableDeclarator[95,100]
            id: Identifier[95,96] name="i"
            init: Literal[99,100] value=0 raw="0"
        test: BinaryExpression[102,107] operator="<"
          left: Identifier[102,103] name="i"
          right: Literal[106,107] value=2 raw="2"
        update: UpdateExpression[109,112] operator="++"
          argument: Identifier[109,110] name="i"
        body: ExpressionStatement[114,124]
          expression: CallExpression[114,123]
            callee: MemberExpression[114,120]
              object: Identifier[114,115] name="t"
              property: Identifier[116,120] name="push"
            arguments: Identifier[121,122] name="v"
      body[1]: FunctionDeclaration[125,140]
        id: Identifier[134,135] name="v"
        body: BlockStatement[138,140]
      body[2]: ReturnStatement[141,149]
        argument: Identifier[148,149] name="t"
  body[2]: FunctionDeclaration[152,230]
    id: Identifier[161,162] name="m"
    params: Identifier[163,164] name="t"
    body: BlockStatement[166,230]
      body[0]: ExpressionStatement[168,176]
        expression: AssignmentExpression[168,175] operator="="
          left: MemberExpression[168,171]
            object: Identifier[168,169] name="t"
            property: Identifier[170,171] name="a"
          right: Identifier[174,175] name="w"
      body[1]: VariableDeclaration[177,189] kind="var"
        declarations: VariableDeclarator[181,188]
          id: Identifier[181,182] name="r"
          init: CallExpression[185,188]
            callee: Identifier[185,186] name="h"
      body[2]: FunctionDeclaration[190,219]
        id: Identifier[199,200] name="w"
        params: Identifier[201,202] name="e"
        body: BlockStatement[204,219]
          body: ReturnStatement[206,217]
            argument: CallExpression[213,217]
              callee: Identifier[213,214] name="r"
              arguments: Identifier[215,216] name="e"
      body[3]: ReturnStatement[220,228]
        argument: Identifier[227,228] name="t"
```

## prints {"mode":"beautify"}: code

```
function f(t) {
  t.exports = u;
  function u() {
    return g();
  }
  return t;
}
function k(t) {
  for (var i = 0; i < 2; i++) t.push(v);
  function v() {}
  return t;
}
function m(t) {
  t.a = w;
  var r = h();
  function w(e) {
    return r(e);
  }
  return t;
}
```

## prints {"mode":"minify"}: code

```
function f(t){t.exports=u;function u(){return g()}return t}function k(t){for(var i=0;i<2;i++)t.push(v);function v(){}return t}function m(t){t.a=w;var r=h();function w(e){return r(e)}return t}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(t){return t.exports=function(){return g()},t}function k(t){for(var n=0;n<2;n++)t.push(r);function r(){}return t}function m(t){t.a=function(t){return n(t)};var n=h();return t}
```

## prints {"mode":"copy"}: code

```
function f(t) { t.exports = u; function u() { return g() } return t } function k(t) { for (var i = 0; i < 2; i++) t.push(v); function v() {} return t } function m(t) { t.a = w; var r = h(); function w(e) { return r(e) } return t }
```
