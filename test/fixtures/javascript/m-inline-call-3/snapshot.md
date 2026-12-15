## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] ([15,16] function[16,24] ([25,26] )[26,27] {[28,29] name[30,31] ([31,32] )[32,33] ;[33,34] }[35,36] )[36,37] ([37,38] function[38,46] ([47,48] )[48,49] {[50,51] }[51,52] )[52,53] ;[53,54] }[55,56] function[57,65] name[66,67] ([67,68] )[68,69] {[70,71] ([72,73] function[73,81] ([82,83] )[83,84] {[85,86] name[87,88] ([88,89] )[89,90] ;[90,91] }[92,93] )[93,94] ([94,95] num[95,96] ,[96,97] string[98,101|99,100]="s" ,[101,102] ([103,104] )[104,105] =>[106,108] {[109,110] }[110,111] )[111,112] ;[112,113] }[114,115] function[116,124] name[125,126] ([126,127] )[127,128] {[129,130] return[131,137] ([138,139] function[139,147] ([148,149] )[149,150] {[151,152] return[153,159] name[160,161] ;[161,162] }[163,164] )[164,165] ([165,166] num[166,167] )[167,168] ;[168,169] }[170,171] function[172,180] name[181,182] ([182,183] )[183,184] {[185,186] ([187,188] function[188,196] ([197,198] )[198,199] {[200,201] name[202,203] ([203,204] )[204,205] ;[205,206] }[207,208] )[208,209] ([209,210] name[210,211] )[211,212] ;[212,213] }[214,215] function[216,224] name[225,226] ([226,227] )[227,228] {[229,230] ([231,232] function[232,240] ([241,242] )[242,243] {[244,245] name[246,247] ([247,248] )[248,249] ;[249,250] }[251,252] )[252,253] ([253,254] function[254,262] ([263,264] )[264,265] {[266,267] name[268,269] ([269,270] )[270,271] ;[271,272] }[273,274] )[274,275] ;[275,276] }[277,278] function[279,287] name[288,289] ([289,290] )[290,291] {[292,293] ([294,295] function[295,303] ([304,305] )[305,306] {[307,308] name[309,310] ([310,311] name[311,320] )[320,321] ;[321,322] }[323,324] )[324,325] ([325,326] num[326,327] )[327,328] ;[328,329] }[330,331] end=332
```

## parses: tree

```
Program[0,332] sourceType="module"
  body[0]: FunctionDeclaration[0,56]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,56]
      body: ExpressionStatement[15,54]
        expression: CallExpression[15,53]
          callee: FunctionExpression[16,36]
            body: BlockStatement[28,36]
              body: ExpressionStatement[30,34]
                expression: CallExpression[30,33]
                  callee: Identifier[30,31] name="x"
          arguments: FunctionExpression[38,52]
            body: BlockStatement[50,52]
  body[1]: FunctionDeclaration[57,115]
    id: Identifier[66,67] name="b"
    body: BlockStatement[70,115]
      body: ExpressionStatement[72,113]
        expression: CallExpression[72,112]
          callee: FunctionExpression[73,93]
            body: BlockStatement[85,93]
              body: ExpressionStatement[87,91]
                expression: CallExpression[87,90]
                  callee: Identifier[87,88] name="x"
          arguments[0]: Literal[95,96] value=1 raw="1"
          arguments[1]: Literal[98,101] value="s" raw="\"s\""
          arguments[2]: ArrowFunctionExpression[103,111]
            body: BlockStatement[109,111]
  body[2]: FunctionDeclaration[116,171]
    id: Identifier[125,126] name="c"
    body: BlockStatement[129,171]
      body: ReturnStatement[131,169]
        argument: CallExpression[138,168]
          callee: FunctionExpression[139,164]
            body: BlockStatement[151,164]
              body: ReturnStatement[153,162]
                argument: Identifier[160,161] name="x"
          arguments: Literal[166,167] value=2 raw="2"
  body[3]: FunctionDeclaration[172,215]
    id: Identifier[181,182] name="d"
    body: BlockStatement[185,215]
      body: ExpressionStatement[187,213]
        expression: CallExpression[187,212]
          callee: FunctionExpression[188,208]
            body: BlockStatement[200,208]
              body: ExpressionStatement[202,206]
                expression: CallExpression[202,205]
                  callee: Identifier[202,203] name="x"
          arguments: Identifier[210,211] name="y"
  body[4]: FunctionDeclaration[216,278]
    id: Identifier[225,226] name="e"
    body: BlockStatement[229,278]
      body: ExpressionStatement[231,276]
        expression: CallExpression[231,275]
          callee: FunctionExpression[232,252]
            body: BlockStatement[244,252]
              body: ExpressionStatement[246,250]
                expression: CallExpression[246,249]
                  callee: Identifier[246,247] name="x"
          arguments: FunctionExpression[254,274]
            body: BlockStatement[266,274]
              body: ExpressionStatement[268,272]
                expression: CallExpression[268,271]
                  callee: Identifier[268,269] name="y"
  body[5]: FunctionDeclaration[279,331]
    id: Identifier[288,289] name="f"
    body: BlockStatement[292,331]
      body: ExpressionStatement[294,329]
        expression: CallExpression[294,328]
          callee: FunctionExpression[295,324]
            body: BlockStatement[307,324]
              body: ExpressionStatement[309,322]
                expression: CallExpression[309,321]
                  callee: Identifier[309,310] name="x"
                  arguments: Identifier[311,320] name="arguments"
          arguments: Literal[326,327] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function a() {
  (
    function() {
      x();
    }
  )(function() {});
}
function b() {
  (
    function() {
      x();
    }
  )(1, "s", () => {});
}
function c() {
  return function() {
    return x;
  }(2);
}
function d() {
  (
    function() {
      x();
    }
  )(y);
}
function e() {
  (
    function() {
      x();
    }
  )(
    function() {
      y();
    }
  );
}
function f() {
  (
    function() {
      x(arguments);
    }
  )(1);
}
```

## prints {"mode":"minify"}: code

```
function a(){(function(){x()})(function(){})}function b(){(function(){x()})(1,"s",()=>{})}function c(){return function(){return x}(2)}function d(){(function(){x()})(y)}function e(){(function(){x()})(function(){y()})}function f(){(function(){x(arguments)})(1)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function a(){x()}function b(){x()}function c(){return x}function d(){y,x()}function e(){x()}function f(){(function(){x(arguments)})(1)}
```

## prints {"mode":"copy"}: code

```
function a() { (function () { x(); })(function () {}); }
function b() { (function () { x(); })(1, "s", () => {}); }
function c() { return (function () { return x; })(2); }
function d() { (function () { x(); })(y); }
function e() { (function () { x(); })(function () { y(); }); }
function f() { (function () { x(arguments); })(1); }

```
