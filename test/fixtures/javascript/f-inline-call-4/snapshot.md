## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[15,21] function[22,30] ([31,32] )[32,33] {[34,35] var[36,39] name[40,46] ;[46,47] }[48,49] ([49,50] )[50,51] ;[51,52] }[53,54] function[55,63] name[64,65] ([65,66] )[66,67] {[68,69] name[70,71] ([71,72] function[72,80] ([81,82] )[82,83] {[84,85] var[86,89] name[90,96] ;[96,97] }[98,99] ([99,100] )[100,101] )[101,102] ;[102,103] }[104,105] function[106,114] name[115,116] ([116,117] )[117,118] {[119,120] var[121,124] name[125,126] =[127,128] function[129,137] ([138,139] )[139,140] {[141,142] var[143,146] name[147,153] ;[153,154] }[155,156] ([156,157] )[157,158] ;[158,159] name[160,161] ([161,162] )[162,163] ;[163,164] }[165,166] function[167,175] name[176,177] ([177,178] )[178,179] {[180,181] function[182,190] name[191,192] ([192,193] name[193,194] )[194,195] {[196,197] }[197,198] return[199,205] name[206,207] ([207,208] num[208,209] )[209,210] ;[210,211] }[212,213] function[214,222] name[223,224] ([224,225] )[225,226] {[227,228] function[229,237] name[238,239] ([239,240] name[240,241] )[241,242] {[243,244] }[244,245] return[246,252] name[253,254] ([254,255] name[255,256] )[256,257] ;[257,258] }[259,260] function[261,269] name[270,271] ([271,272] )[272,273] {[274,275] name[276,277] ([277,278] name[278,283] function[284,292] ([293,294] )[294,295] {[296,297] var[298,301] name[302,308] ;[308,309] }[310,311] ([311,312] )[312,313] )[313,314] ;[314,315] }[316,317] function[318,326] name[327,328] ([328,329] )[329,330] {[331,332] if[333,335] ([336,337] name[337,338] )[338,339] return[340,346] function[347,355] ([356,357] )[357,358] {[359,360] var[361,364] name[365,371] ;[371,372] }[373,374] ([374,375] )[375,376] ;[376,377] name[378,379] ([379,380] )[380,381] ;[381,382] }[383,384] end=385
```

## parses: tree

```
Program[0,385] sourceType="module"
  body[0]: FunctionDeclaration[0,54]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,54]
      body: ReturnStatement[15,52]
        argument: CallExpression[22,51]
          callee: FunctionExpression[22,49]
            body: BlockStatement[34,49]
              body: VariableDeclaration[36,47] kind="var"
                declarations: VariableDeclarator[40,46]
                  id: Identifier[40,46] name="unused"
  body[1]: FunctionDeclaration[55,105]
    id: Identifier[64,65] name="b"
    body: BlockStatement[68,105]
      body: ExpressionStatement[70,103]
        expression: CallExpression[70,102]
          callee: Identifier[70,71] name="x"
          arguments: CallExpression[72,101]
            callee: FunctionExpression[72,99]
              body: BlockStatement[84,99]
                body: VariableDeclaration[86,97] kind="var"
                  declarations: VariableDeclarator[90,96]
                    id: Identifier[90,96] name="unused"
  body[2]: FunctionDeclaration[106,166]
    id: Identifier[115,116] name="c"
    body: BlockStatement[119,166]
      body[0]: VariableDeclaration[121,159] kind="var"
        declarations: VariableDeclarator[125,158]
          id: Identifier[125,126] name="v"
          init: CallExpression[129,158]
            callee: FunctionExpression[129,156]
              body: BlockStatement[141,156]
                body: VariableDeclaration[143,154] kind="var"
                  declarations: VariableDeclarator[147,153]
                    id: Identifier[147,153] name="unused"
      body[1]: ExpressionStatement[160,164]
        expression: CallExpression[160,163]
          callee: Identifier[160,161] name="g"
  body[3]: FunctionDeclaration[167,213]
    id: Identifier[176,177] name="d"
    body: BlockStatement[180,213]
      body[0]: FunctionDeclaration[182,198]
        id: Identifier[191,192] name="h"
        params: Identifier[193,194] name="n"
        body: BlockStatement[196,198]
      body[1]: ReturnStatement[199,211]
        argument: CallExpression[206,210]
          callee: Identifier[206,207] name="h"
          arguments: Literal[208,209] value=1 raw="1"
  body[4]: FunctionDeclaration[214,260]
    id: Identifier[223,224] name="e"
    body: BlockStatement[227,260]
      body[0]: FunctionDeclaration[229,245]
        id: Identifier[238,239] name="h"
        params: Identifier[240,241] name="n"
        body: BlockStatement[243,245]
      body[1]: ReturnStatement[246,258]
        argument: CallExpression[253,257]
          callee: Identifier[253,254] name="h"
          arguments: Identifier[255,256] name="y"
  body[5]: FunctionDeclaration[261,317]
    id: Identifier[270,271] name="f"
    body: BlockStatement[274,317]
      body: ExpressionStatement[276,315]
        expression: CallExpression[276,314]
          callee: Identifier[276,277] name="x"
          arguments: CallExpression[278,313]
            callee: FunctionExpression[278,311] async
              body: BlockStatement[296,311]
                body: VariableDeclaration[298,309] kind="var"
                  declarations: VariableDeclarator[302,308]
                    id: Identifier[302,308] name="unused"
  body[6]: FunctionDeclaration[318,384]
    id: Identifier[327,328] name="g"
    body: BlockStatement[331,384]
      body[0]: IfStatement[333,377]
        test: Identifier[337,338] name="y"
        consequent: ReturnStatement[340,377]
          argument: CallExpression[347,376]
            callee: FunctionExpression[347,374]
              body: BlockStatement[359,374]
                body: VariableDeclaration[361,372] kind="var"
                  declarations: VariableDeclarator[365,371]
                    id: Identifier[365,371] name="unused"
      body[1]: ExpressionStatement[378,382]
        expression: CallExpression[378,381]
          callee: Identifier[378,379] name="z"
```

## prints {"mode":"beautify"}: code

```
function a() {
  return function () {
    var unused;
  }();
}
function b() {
  x(
    function () {
      var unused;
    }()
  );
}
function c() {
  var v =
    function () {
      var unused;
    }();
  g();
}
function d() {
  function h(n) {}
  return h(1);
}
function e() {
  function h(n) {}
  return h(y);
}
function f() {
  x(
    async function () {
      var unused;
    }()
  );
}
function g() {
  if (y) return function () {
    var unused;
  }();
  z();
}
```

## prints {"mode":"minify"}: code

```
function a(){return function(){var unused}()}function b(){x(function(){var unused}())}function c(){var v=function(){var unused}();g()}function d(){function h(n){}return h(1)}function e(){function h(n){}return h(y)}function f(){x(async function(){var unused}())}function g(){if(y)return function(){var unused}();z()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function a(){}function b(){x(void 0)}function c(){g()}function d(){}function e(){return function(){}(y)}function f(){x(async function(){}())}function g(){y||z()}
```

## prints {"mode":"copy"}: code

```
function a() { return function () { var unused; }(); }
function b() { x(function () { var unused; }()); }
function c() { var v = function () { var unused; }(); g(); }
function d() { function h(n) {} return h(1); }
function e() { function h(n) {} return h(y); }
function f() { x(async function () { var unused; }()); }
function g() { if (y) return function () { var unused; }(); z(); }

```
