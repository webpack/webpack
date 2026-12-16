## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,20] .[20,21] name[21,24] ([24,25] string[25,28|26,27]="h" )[28,29] }[29,30] function[30,38] name[39,40] ([40,41] )[41,42] {[42,43] return[43,49] function[50,58] ([58,59] )[59,60] {[60,61] name[61,62] ([62,63] )[63,64] }[64,65] ([65,66] )[66,67] }[67,68] function[68,76] name[77,78] ([78,79] )[79,80] {[80,81] return[81,87] function[88,96] ([96,97] )[97,98] {[98,99] name[99,100] ([100,101] )[101,102] ;[102,103] return[103,109] }[109,110] ([110,111] )[111,112] }[112,113] function[113,121] name[122,123] ([123,124] )[124,125] {[125,126] return[126,132] function[133,141] ([141,142] )[142,143] {[143,144] return[144,150] num[151,152] }[152,153] ([153,154] )[154,155] }[155,156] function[156,164] name[165,166] ([166,167] )[167,168] {[168,169] return[169,175] ([175,176] ([176,177] )[177,178] =>[178,180] num[180,181] )[181,182] ([182,183] )[183,184] }[184,185] function[185,193] name[194,195] ([195,196] )[196,197] {[197,198] return[198,204] name[205,210] function[211,219] ([219,220] )[220,221] {[221,222] name[222,223] ([223,224] )[224,225] }[225,226] ([226,227] )[227,228] }[228,229] function[229,237] name[238,239] ([239,240] )[240,241] {[241,242] return[242,248] function[249,257] ([257,258] )[258,259] {[259,260] name[260,261] ([261,262] )[262,263] ;[263,264] ([264,265] function[265,273] ([273,274] )[274,275] {[275,276] return[276,282] num[283,284] }[284,285] )[285,286] ([286,287] )[287,288] }[288,289] ([289,290] )[290,291] }[291,292] name[292,299] .[299,300] name[300,303] ([303,304] name[304,305] ([305,306] )[306,307] ,[307,308] name[308,309] ([309,310] )[310,311] ,[311,312] name[312,313] ([313,314] )[314,315] ,[315,316] name[316,317] ([317,318] )[318,319] ,[319,320] typeof[320,326] name[327,328] ([328,329] )[329,330] ,[330,331] name[331,332] ([332,333] )[333,334] )[334,335] end=335
```

## parses: tree

```
Program[0,335] sourceType="module"
  body[0]: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="h"
    body: BlockStatement[12,30]
      body: ExpressionStatement[13,29]
        expression: CallExpression[13,29]
          callee: MemberExpression[13,24]
            object: Identifier[13,20] name="console"
            property: Identifier[21,24] name="log"
          arguments: Literal[25,28] value="h" raw="\"h\""
  body[1]: FunctionDeclaration[30,68]
    id: Identifier[39,40] name="f"
    body: BlockStatement[42,68]
      body: ReturnStatement[43,67]
        argument: CallExpression[50,67]
          callee: FunctionExpression[50,65]
            body: BlockStatement[60,65]
              body: ExpressionStatement[61,64]
                expression: CallExpression[61,64]
                  callee: Identifier[61,62] name="h"
  body[2]: FunctionDeclaration[68,113]
    id: Identifier[77,78] name="g"
    body: BlockStatement[80,113]
      body: ReturnStatement[81,112]
        argument: CallExpression[88,112]
          callee: FunctionExpression[88,110]
            body: BlockStatement[98,110]
              body[0]: ExpressionStatement[99,103]
                expression: CallExpression[99,102]
                  callee: Identifier[99,100] name="h"
              body[1]: ReturnStatement[103,109]
  body[3]: FunctionDeclaration[113,156]
    id: Identifier[122,123] name="k"
    body: BlockStatement[125,156]
      body: ReturnStatement[126,155]
        argument: CallExpression[133,155]
          callee: FunctionExpression[133,153]
            body: BlockStatement[143,153]
              body: ReturnStatement[144,152]
                argument: Literal[151,152] value=1 raw="1"
  body[4]: FunctionDeclaration[156,185]
    id: Identifier[165,166] name="m"
    body: BlockStatement[168,185]
      body: ReturnStatement[169,184]
        argument: CallExpression[175,184]
          callee: ArrowFunctionExpression[176,181] expression
            body: Literal[180,181] value=1 raw="1"
  body[5]: FunctionDeclaration[185,229]
    id: Identifier[194,195] name="n"
    body: BlockStatement[197,229]
      body: ReturnStatement[198,228]
        argument: CallExpression[205,228]
          callee: FunctionExpression[205,226] async
            body: BlockStatement[221,226]
              body: ExpressionStatement[222,225]
                expression: CallExpression[222,225]
                  callee: Identifier[222,223] name="h"
  body[6]: FunctionDeclaration[229,292]
    id: Identifier[238,239] name="p"
    body: BlockStatement[241,292]
      body: ReturnStatement[242,291]
        argument: CallExpression[249,291]
          callee: FunctionExpression[249,289]
            body: BlockStatement[259,289]
              body[0]: ExpressionStatement[260,264]
                expression: CallExpression[260,263]
                  callee: Identifier[260,261] name="h"
              body[1]: ExpressionStatement[264,288]
                expression: CallExpression[264,288]
                  callee: FunctionExpression[265,285]
                    body: BlockStatement[275,285]
                      body: ReturnStatement[276,284]
                        argument: Literal[283,284] value=2 raw="2"
  body[7]: ExpressionStatement[292,335]
    expression: CallExpression[292,335]
      callee: MemberExpression[292,303]
        object: Identifier[292,299] name="console"
        property: Identifier[300,303] name="log"
      arguments[0]: CallExpression[304,307]
        callee: Identifier[304,305] name="f"
      arguments[1]: CallExpression[308,311]
        callee: Identifier[308,309] name="g"
      arguments[2]: CallExpression[312,315]
        callee: Identifier[312,313] name="k"
      arguments[3]: CallExpression[316,319]
        callee: Identifier[316,317] name="m"
      arguments[4]: UnaryExpression[320,330] prefix operator="typeof"
        argument: CallExpression[327,330]
          callee: Identifier[327,328] name="n"
      arguments[5]: CallExpression[331,334]
        callee: Identifier[331,332] name="p"
```

## prints {"mode":"beautify"}: code

```
function h() {
  console.log("h");
}
function f() {
  return function () {
    h();
  }();
}
function g() {
  return function () {
    h();
    return;
  }();
}
function k() {
  return function () {
    return 1;
  }();
}
function m() {
  return (() => 1)();
}
function n() {
  return async function () {
    h();
  }();
}
function p() {
  return function () {
    h();
    (
      function () {
        return 2;
      }
    )();
  }();
}
console.log(f(), g(), k(), m(), typeof n(), p());
```

## prints {"mode":"minify"}: code

```
function h(){console.log("h")}function f(){return function(){h()}()}function g(){return function(){h();return}()}function k(){return function(){return 1}()}function m(){return(()=>1)()}function n(){return async function(){h()}()}function p(){return function(){h();(function(){return 2})()}()}console.log(f(),g(),k(),m(),typeof n(),p());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function h(){console.log("h")}function f(){h()}function g(){h()}function k(){return 1}function m(){return 1}function n(){return async function(){h()}()}function p(){h()}console.log(f(),g(),k(),m(),typeof n(),p());
```

## prints {"mode":"copy"}: code

```
function h(){console.log("h")}function f(){return function(){h()}()}function g(){return function(){h();return}()}function k(){return function(){return 1}()}function m(){return(()=>1)()}function n(){return async function(){h()}()}function p(){return function(){h();(function(){return 2})()}()}console.log(f(),g(),k(),m(),typeof n(),p())
```
