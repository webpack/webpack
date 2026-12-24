## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] var[15,18] name[19,20] =[21,22] function[23,31] ([32,33] )[33,34] {[35,36] if[37,39] ([40,41] name[41,42] )[42,43] name[44,45] ([45,46] )[46,47] ;[47,48] name[49,50] ([50,51] )[51,52] ;[52,53] }[54,55] ([55,56] )[56,57] ;[57,58] name[59,60] ([60,61] )[61,62] ;[62,63] }[64,65] function[66,74] name[75,76] ([76,77] )[77,78] {[79,80] name[81,84] name[85,86] =[87,88] function[89,97] ([98,99] )[99,100] {[101,102] name[103,106] name[107,108] =[109,110] name[111,112] ([112,113] )[113,114] ;[114,115] if[116,118] ([119,120] name[120,121] )[121,122] name[123,124] ([124,125] name[125,126] )[126,127] ;[127,128] }[129,130] ([130,131] )[131,132] ;[132,133] name[134,135] ([135,136] )[136,137] ;[137,138] }[139,140] function[141,149] name[150,151] ([151,152] )[152,153] {[154,155] var[156,159] name[160,161] =[162,163] function[164,172] ([173,174] )[174,175] {[176,177] if[178,180] ([181,182] name[182,183] )[183,184] name[185,186] ([186,187] )[187,188] ;[188,189] name[190,191] ([191,192] )[192,193] ;[193,194] }[195,196] ([196,197] )[197,198] ;[198,199] name[200,201] ([201,202] name[202,203] )[203,204] ;[204,205] }[206,207] function[208,216] name[217,218] ([218,219] )[219,220] {[221,222] var[223,226] name[227,228] =[229,230] num[231,232] ,[232,233] name[234,235] =[236,237] function[238,246] ([247,248] )[248,249] {[250,251] if[252,254] ([255,256] name[256,257] )[257,258] name[259,260] ([260,261] )[261,262] ;[262,263] name[264,265] ([265,266] )[266,267] ;[267,268] }[269,270] ([270,271] )[271,272] ;[272,273] name[274,275] ([275,276] name[276,277] )[277,278] ;[278,279] }[280,281] end=282
```

## parses: tree

```
Program[0,282] sourceType="module"
  body[0]: FunctionDeclaration[0,65]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,65]
      body[0]: VariableDeclaration[15,58] kind="var"
        declarations: VariableDeclarator[19,57]
          id: Identifier[19,20] name="k"
          init: CallExpression[23,57]
            callee: FunctionExpression[23,55]
              body: BlockStatement[35,55]
                body[0]: IfStatement[37,48]
                  test: Identifier[41,42] name="p"
                  consequent: ExpressionStatement[44,48]
                    expression: CallExpression[44,47]
                      callee: Identifier[44,45] name="q"
                body[1]: ExpressionStatement[49,53]
                  expression: CallExpression[49,52]
                    callee: Identifier[49,50] name="r"
      body[1]: ExpressionStatement[59,63]
        expression: CallExpression[59,62]
          callee: Identifier[59,60] name="x"
  body[1]: FunctionDeclaration[66,140]
    id: Identifier[75,76] name="b"
    body: BlockStatement[79,140]
      body[0]: VariableDeclaration[81,133] kind="let"
        declarations: VariableDeclarator[85,132]
          id: Identifier[85,86] name="k"
          init: CallExpression[89,132]
            callee: FunctionExpression[89,130]
              body: BlockStatement[101,130]
                body[0]: VariableDeclaration[103,115] kind="let"
                  declarations: VariableDeclarator[107,114]
                    id: Identifier[107,108] name="v"
                    init: CallExpression[111,114]
                      callee: Identifier[111,112] name="p"
                body[1]: IfStatement[116,128]
                  test: Identifier[120,121] name="v"
                  consequent: ExpressionStatement[123,128]
                    expression: CallExpression[123,127]
                      callee: Identifier[123,124] name="r"
                      arguments: Identifier[125,126] name="v"
      body[1]: ExpressionStatement[134,138]
        expression: CallExpression[134,137]
          callee: Identifier[134,135] name="x"
  body[2]: FunctionDeclaration[141,207]
    id: Identifier[150,151] name="c"
    body: BlockStatement[154,207]
      body[0]: VariableDeclaration[156,199] kind="var"
        declarations: VariableDeclarator[160,198]
          id: Identifier[160,161] name="k"
          init: CallExpression[164,198]
            callee: FunctionExpression[164,196]
              body: BlockStatement[176,196]
                body[0]: IfStatement[178,189]
                  test: Identifier[182,183] name="p"
                  consequent: ExpressionStatement[185,189]
                    expression: CallExpression[185,188]
                      callee: Identifier[185,186] name="q"
                body[1]: ExpressionStatement[190,194]
                  expression: CallExpression[190,193]
                    callee: Identifier[190,191] name="r"
      body[1]: ExpressionStatement[200,205]
        expression: CallExpression[200,204]
          callee: Identifier[200,201] name="x"
          arguments: Identifier[202,203] name="k"
  body[3]: FunctionDeclaration[208,281]
    id: Identifier[217,218] name="d"
    body: BlockStatement[221,281]
      body[0]: VariableDeclaration[223,273] kind="var"
        declarations[0]: VariableDeclarator[227,232]
          id: Identifier[227,228] name="j"
          init: Literal[231,232] value=1 raw="1"
        declarations[1]: VariableDeclarator[234,272]
          id: Identifier[234,235] name="k"
          init: CallExpression[238,272]
            callee: FunctionExpression[238,270]
              body: BlockStatement[250,270]
                body[0]: IfStatement[252,263]
                  test: Identifier[256,257] name="p"
                  consequent: ExpressionStatement[259,263]
                    expression: CallExpression[259,262]
                      callee: Identifier[259,260] name="q"
                body[1]: ExpressionStatement[264,268]
                  expression: CallExpression[264,267]
                    callee: Identifier[264,265] name="r"
      body[1]: ExpressionStatement[274,279]
        expression: CallExpression[274,278]
          callee: Identifier[274,275] name="x"
          arguments: Identifier[276,277] name="j"
```

## prints {"mode":"beautify"}: code

```
function a() {
  var k =
    function () {
      if (p) q();
      r();
    }();
  x();
}
function b() {
  let k =
    function () {
      let v = p();
      if (v) r(v);
    }();
  x();
}
function c() {
  var k =
    function () {
      if (p) q();
      r();
    }();
  x(k);
}
function d() {
  var j = 1,
  k =
    function () {
      if (p) q();
      r();
    }();
  x(j);
}
```

## prints {"mode":"minify"}: code

```
function a(){var k=function(){if(p)q();r()}();x()}function b(){let k=function(){let v=p();if(v)r(v)}();x()}function c(){var k=function(){if(p)q();r()}();x(k)}function d(){var j=1,k=function(){if(p)q();r()}();x(j)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function a(){p&&q(),r(),x()}function b(){{let v=p();v&&r(v)}x()}function c(){(function(){p&&q(),r()})();x(void 0)}function d(){(function(){p&&q(),r()})();x(1)}
```

## prints {"mode":"copy"}: code

```
function a() { var k = function () { if (p) q(); r(); }(); x(); }
function b() { let k = function () { let v = p(); if (v) r(v); }(); x(); }
function c() { var k = function () { if (p) q(); r(); }(); x(k); }
function d() { var j = 1, k = function () { if (p) q(); r(); }(); x(j); }

```
