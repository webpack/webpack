## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] var[15,18] name[19,20] =[21,22] function[23,31] ([32,33] )[33,34] {[35,36] return[37,43] name[44,45] ([45,46] )[46,47] ;[47,48] }[49,50] ;[50,51] for[52,55] ([56,57] ;[57,58] ;[58,59] )[59,60] name[61,62] ([62,63] )[63,64] ;[64,65] }[66,67] function[68,76] name[77,78] ([78,79] )[79,80] {[81,82] function[83,91] name[92,93] ([93,94] )[94,95] {[96,97] return[98,104] name[105,106] ([106,107] )[107,108] ;[108,109] }[110,111] while[112,117] ([118,119] name[119,120] )[120,121] name[122,123] ([123,124] name[124,125] ([125,126] )[126,127] )[127,128] ;[128,129] }[130,131] function[132,140] name[141,142] ([142,143] )[143,144] {[145,146] var[147,150] name[151,152] =[153,154] ([155,156] )[156,157] =>[158,160] name[161,162] ;[162,163] for[164,167] ([168,169] ;[169,170] ;[170,171] )[171,172] name[173,174] ([174,175] name[175,176] ([176,177] )[177,178] )[178,179] ;[179,180] }[181,182] function[183,191] name[192,193] ([193,194] )[194,195] {[196,197] var[198,201] name[202,203] =[204,205] function[206,214] ([215,216] )[216,217] {[218,219] return[220,226] name[227,228] ([228,229] )[229,230] ;[230,231] }[232,233] ;[233,234] for[235,238] ([239,240] ;[240,241] ;[241,242] )[242,243] name[244,245] ([245,246] name[246,247] )[247,248] ;[248,249] }[250,251] function[252,260] name[261,262] ([262,263] )[263,264] {[265,266] var[267,270] name[271,272] =[273,274] function[275,283] ([284,285] name[285,286] )[286,287] {[288,289] return[290,296] name[297,298] ([298,299] name[299,300] )[300,301] ;[301,302] }[303,304] ;[304,305] for[306,309] ([310,311] ;[311,312] ;[312,313] )[313,314] name[315,316] ([316,317] )[317,318] ;[318,319] }[320,321] function[322,330] name[331,332] ([332,333] )[333,334] {[335,336] var[337,340] name[341,342] =[343,344] function[345,353] ([354,355] )[355,356] {[357,358] return[359,365] this[366,370] .[370,371] name[371,372] ;[372,373] }[374,375] ;[375,376] for[377,380] ([381,382] ;[382,383] ;[383,384] )[384,385] name[386,387] ([387,388] name[388,389] ([389,390] )[390,391] )[391,392] ;[392,393] }[394,395] function[396,404] name[405,406] ([406,407] )[407,408] {[409,410] var[411,414] name[415,416] =[417,418] function[419,427] ([428,429] )[429,430] {[431,432] return[433,439] name[440,449] ;[449,450] }[451,452] ;[452,453] for[454,457] ([458,459] ;[459,460] ;[460,461] )[461,462] name[463,464] ([464,465] name[465,466] ([466,467] )[467,468] )[468,469] ;[469,470] }[471,472] function[473,481] name[482,483] ([483,484] )[484,485] {[486,487] var[488,491] name[492,493] =[494,495] function[496,504] ([505,506] )[506,507] {[508,509] name[510,511] ([511,512] )[512,513] ;[513,514] }[515,516] ;[516,517] for[518,521] ([522,523] ;[523,524] ;[524,525] )[525,526] name[527,528] ([528,529] )[529,530] ;[530,531] }[532,533] end=534
```

## parses: tree

```
Program[0,534] sourceType="module"
  body[0]: FunctionDeclaration[0,67]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,67]
      body[0]: VariableDeclaration[15,51] kind="var"
        declarations: VariableDeclarator[19,50]
          id: Identifier[19,20] name="f"
          init: FunctionExpression[23,50]
            body: BlockStatement[35,50]
              body: ReturnStatement[37,48]
                argument: CallExpression[44,47]
                  callee: Identifier[44,45] name="x"
      body[1]: ForStatement[52,65]
        body: ExpressionStatement[61,65]
          expression: CallExpression[61,64]
            callee: Identifier[61,62] name="f"
  body[1]: FunctionDeclaration[68,131]
    id: Identifier[77,78] name="b"
    body: BlockStatement[81,131]
      body[0]: FunctionDeclaration[83,111]
        id: Identifier[92,93] name="f"
        body: BlockStatement[96,111]
          body: ReturnStatement[98,109]
            argument: CallExpression[105,108]
              callee: Identifier[105,106] name="x"
      body[1]: WhileStatement[112,129]
        test: Identifier[119,120] name="y"
        body: ExpressionStatement[122,129]
          expression: CallExpression[122,128]
            callee: Identifier[122,123] name="h"
            arguments: CallExpression[124,127]
              callee: Identifier[124,125] name="f"
  body[2]: FunctionDeclaration[132,182]
    id: Identifier[141,142] name="c"
    body: BlockStatement[145,182]
      body[0]: VariableDeclaration[147,163] kind="var"
        declarations: VariableDeclarator[151,162]
          id: Identifier[151,152] name="f"
          init: ArrowFunctionExpression[155,162] expression
            body: Identifier[161,162] name="q"
      body[1]: ForStatement[164,180]
        body: ExpressionStatement[173,180]
          expression: CallExpression[173,179]
            callee: Identifier[173,174] name="h"
            arguments: CallExpression[175,178]
              callee: Identifier[175,176] name="f"
  body[3]: FunctionDeclaration[183,251]
    id: Identifier[192,193] name="d"
    body: BlockStatement[196,251]
      body[0]: VariableDeclaration[198,234] kind="var"
        declarations: VariableDeclarator[202,233]
          id: Identifier[202,203] name="f"
          init: FunctionExpression[206,233]
            body: BlockStatement[218,233]
              body: ReturnStatement[220,231]
                argument: CallExpression[227,230]
                  callee: Identifier[227,228] name="x"
      body[1]: ForStatement[235,249]
        body: ExpressionStatement[244,249]
          expression: CallExpression[244,248]
            callee: Identifier[244,245] name="f"
            arguments: Identifier[246,247] name="y"
  body[4]: FunctionDeclaration[252,321]
    id: Identifier[261,262] name="e"
    body: BlockStatement[265,321]
      body[0]: VariableDeclaration[267,305] kind="var"
        declarations: VariableDeclarator[271,304]
          id: Identifier[271,272] name="f"
          init: FunctionExpression[275,304]
            params: Identifier[285,286] name="n"
            body: BlockStatement[288,304]
              body: ReturnStatement[290,302]
                argument: CallExpression[297,301]
                  callee: Identifier[297,298] name="x"
                  arguments: Identifier[299,300] name="n"
      body[1]: ForStatement[306,319]
        body: ExpressionStatement[315,319]
          expression: CallExpression[315,318]
            callee: Identifier[315,316] name="f"
  body[5]: FunctionDeclaration[322,395]
    id: Identifier[331,332] name="g"
    body: BlockStatement[335,395]
      body[0]: VariableDeclaration[337,376] kind="var"
        declarations: VariableDeclarator[341,375]
          id: Identifier[341,342] name="f"
          init: FunctionExpression[345,375]
            body: BlockStatement[357,375]
              body: ReturnStatement[359,373]
                argument: MemberExpression[366,372]
                  object: ThisExpression[366,370]
                  property: Identifier[371,372] name="x"
      body[1]: ForStatement[377,393]
        body: ExpressionStatement[386,393]
          expression: CallExpression[386,392]
            callee: Identifier[386,387] name="h"
            arguments: CallExpression[388,391]
              callee: Identifier[388,389] name="f"
  body[6]: FunctionDeclaration[396,472]
    id: Identifier[405,406] name="i"
    body: BlockStatement[409,472]
      body[0]: VariableDeclaration[411,453] kind="var"
        declarations: VariableDeclarator[415,452]
          id: Identifier[415,416] name="f"
          init: FunctionExpression[419,452]
            body: BlockStatement[431,452]
              body: ReturnStatement[433,450]
                argument: Identifier[440,449] name="arguments"
      body[1]: ForStatement[454,470]
        body: ExpressionStatement[463,470]
          expression: CallExpression[463,469]
            callee: Identifier[463,464] name="h"
            arguments: CallExpression[465,468]
              callee: Identifier[465,466] name="f"
  body[7]: FunctionDeclaration[473,533]
    id: Identifier[482,483] name="j"
    body: BlockStatement[486,533]
      body[0]: VariableDeclaration[488,517] kind="var"
        declarations: VariableDeclarator[492,516]
          id: Identifier[492,493] name="f"
          init: FunctionExpression[496,516]
            body: BlockStatement[508,516]
              body: ExpressionStatement[510,514]
                expression: CallExpression[510,513]
                  callee: Identifier[510,511] name="x"
      body[1]: ForStatement[518,531]
        body: ExpressionStatement[527,531]
          expression: CallExpression[527,530]
            callee: Identifier[527,528] name="f"
```

## prints {"mode":"beautify"}: code

```
function a() {
  var f =
    function() {
      return x();
    };
  for (;;) f();
}
function b() {
  function f() {
    return x();
  }
  while (y) h(f());
}
function c() {
  var f = () => q;
  for (;;) h(f());
}
function d() {
  var f =
    function() {
      return x();
    };
  for (;;) f(y);
}
function e() {
  var f =
    function(n) {
      return x(n);
    };
  for (;;) f();
}
function g() {
  var f =
    function() {
      return this.x;
    };
  for (;;) h(f());
}
function i() {
  var f =
    function() {
      return arguments;
    };
  for (;;) h(f());
}
function j() {
  var f =
    function() {
      x();
    };
  for (;;) f();
}
```

## prints {"mode":"minify"}: code

```
function a(){var f=function(){return x()};for(;;)f()}function b(){function f(){return x()}while(y)h(f())}function c(){var f=()=>q;for(;;)h(f())}function d(){var f=function(){return x()};for(;;)f(y)}function e(){var f=function(n){return x(n)};for(;;)f()}function g(){var f=function(){return this.x};for(;;)h(f())}function i(){var f=function(){return arguments};for(;;)h(f())}function j(){var f=function(){x()};for(;;)f()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function a(){for(;;)x()}function b(){while(y)h(x())}function c(){for(;;)h(q)}function d(){for(var f=function(){return x()};;)f(y)}function e(){for(var f=function(n){return x(n)};;)f()}function g(){for(var f=function(){return this.x};;)h(f())}function i(){for(var f=function(){return arguments};;)h(f())}function j(){for(;;)x()}
```

## prints {"mode":"copy"}: code

```
function a() { var f = function () { return x(); }; for (;;) f(); }
function b() { function f() { return x(); } while (y) h(f()); }
function c() { var f = () => q; for (;;) h(f()); }
function d() { var f = function () { return x(); }; for (;;) f(y); }
function e() { var f = function (n) { return x(n); }; for (;;) f(); }
function g() { var f = function () { return this.x; }; for (;;) h(f()); }
function i() { var f = function () { return arguments; }; for (;;) h(f()); }
function j() { var f = function () { x(); }; for (;;) f(); }

```
