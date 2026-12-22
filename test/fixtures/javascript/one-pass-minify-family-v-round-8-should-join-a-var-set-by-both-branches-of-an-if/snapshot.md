## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] ;[19,20] if[20,22] ([22,23] name[23,24] )[24,25] name[25,26] =[26,27] function[27,35] ([35,36] )[36,37] {[37,38] }[38,39] ;[39,40] else[40,44] name[45,46] =[46,47] num[47,48] ;[48,49] return[49,55] [[55,56] name[56,57] ][57,58] }[58,59] function[59,67] name[68,69] ([69,70] name[70,71] )[71,72] {[72,73] var[73,76] name[77,78] ;[78,79] if[79,81] ([81,82] name[82,83] )[83,84] name[84,85] =[85,86] class[86,91] name[92,93] {[93,94] }[94,95] ;[95,96] else[96,100] name[101,102] =[102,103] ([103,104] )[104,105] =>[105,107] {[107,108] }[108,109] ;[109,110] return[110,116] [[116,117] name[117,118] ][118,119] }[119,120] function[120,128] name[129,130] ([130,131] name[131,132] )[132,133] {[133,134] var[134,137] name[138,139] ;[139,140] if[140,142] ([142,143] name[143,144] )[144,145] name[145,146] =[146,147] string[147,150|148,149]="a" ;[150,151] else[151,155] name[156,157] =[157,158] typeof[158,164] name[165,166] ;[166,167] return[167,173] [[173,174] name[174,175] ][175,176] }[176,177] function[177,185] name[186,187] ([187,188] name[188,189] )[189,190] {[190,191] var[191,194] name[195,196] ;[196,197] if[197,199] ([199,200] name[200,201] ==/!=/===/!==[201,204] name[204,205] )[205,206] name[206,207] =[207,208] string[208,211|209,210]="a" ;[211,212] else[212,216] name[217,218] =[218,219] string[219,222|220,221]="b" ;[222,223] return[223,229] [[229,230] name[230,231] ][231,232] }[232,233] function[233,241] name[242,243] ([243,244] name[244,245] )[245,246] {[246,247] var[247,250] name[251,252] ;[252,253] if[253,255] ([255,256] name[256,257] )[257,258] name[258,259] =[259,260] ([260,261] function[261,269] ([269,270] )[270,271] {[271,272] }[272,273] )[273,274] ;[274,275] else[275,279] name[280,281] =[281,282] num[282,283] ;[283,284] return[284,290] [[290,291] name[291,292] ][292,293] }[293,294] end=294
```

## parses: tree

```
Program[0,294] sourceType="module"
  body[0]: FunctionDeclaration[0,59]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="t"
    body: BlockStatement[13,59]
      body[0]: VariableDeclaration[14,20] kind="var"
        declarations: VariableDeclarator[18,19]
          id: Identifier[18,19] name="v"
      body[1]: IfStatement[20,49]
        test: Identifier[23,24] name="t"
        consequent: ExpressionStatement[25,40]
          expression: AssignmentExpression[25,39] operator="="
            left: Identifier[25,26] name="v"
            right: FunctionExpression[27,39]
              body: BlockStatement[37,39]
        alternate: ExpressionStatement[45,49]
          expression: AssignmentExpression[45,48] operator="="
            left: Identifier[45,46] name="v"
            right: Literal[47,48] value=2 raw="2"
      body[2]: ReturnStatement[49,58]
        argument: ArrayExpression[55,58]
          elements: Identifier[56,57] name="v"
  body[1]: FunctionDeclaration[59,120]
    id: Identifier[68,69] name="g"
    params: Identifier[70,71] name="t"
    body: BlockStatement[72,120]
      body[0]: VariableDeclaration[73,79] kind="var"
        declarations: VariableDeclarator[77,78]
          id: Identifier[77,78] name="v"
      body[1]: IfStatement[79,110]
        test: Identifier[82,83] name="t"
        consequent: ExpressionStatement[84,96]
          expression: AssignmentExpression[84,95] operator="="
            left: Identifier[84,85] name="v"
            right: ClassExpression[86,95]
              id: Identifier[92,93] name="N"
              body: ClassBody[93,95]
        alternate: ExpressionStatement[101,110]
          expression: AssignmentExpression[101,109] operator="="
            left: Identifier[101,102] name="v"
            right: ArrowFunctionExpression[103,109]
              body: BlockStatement[107,109]
      body[2]: ReturnStatement[110,119]
        argument: ArrayExpression[116,119]
          elements: Identifier[117,118] name="v"
  body[2]: FunctionDeclaration[120,177]
    id: Identifier[129,130] name="h"
    params: Identifier[131,132] name="t"
    body: BlockStatement[133,177]
      body[0]: VariableDeclaration[134,140] kind="var"
        declarations: VariableDeclarator[138,139]
          id: Identifier[138,139] name="v"
      body[1]: IfStatement[140,167]
        test: Identifier[143,144] name="t"
        consequent: ExpressionStatement[145,151]
          expression: AssignmentExpression[145,150] operator="="
            left: Identifier[145,146] name="v"
            right: Literal[147,150] value="a" raw="\"a\""
        alternate: ExpressionStatement[156,167]
          expression: AssignmentExpression[156,166] operator="="
            left: Identifier[156,157] name="v"
            right: UnaryExpression[158,166] prefix operator="typeof"
              argument: Identifier[165,166] name="v"
      body[2]: ReturnStatement[167,176]
        argument: ArrayExpression[173,176]
          elements: Identifier[174,175] name="v"
  body[3]: FunctionDeclaration[177,233]
    id: Identifier[186,187] name="k"
    params: Identifier[188,189] name="t"
    body: BlockStatement[190,233]
      body[0]: VariableDeclaration[191,197] kind="var"
        declarations: VariableDeclarator[195,196]
          id: Identifier[195,196] name="v"
      body[1]: IfStatement[197,223]
        test: BinaryExpression[200,205] operator="==="
          left: Identifier[200,201] name="v"
          right: Identifier[204,205] name="t"
        consequent: ExpressionStatement[206,212]
          expression: AssignmentExpression[206,211] operator="="
            left: Identifier[206,207] name="v"
            right: Literal[208,211] value="a" raw="\"a\""
        alternate: ExpressionStatement[217,223]
          expression: AssignmentExpression[217,222] operator="="
            left: Identifier[217,218] name="v"
            right: Literal[219,222] value="b" raw="\"b\""
      body[2]: ReturnStatement[223,232]
        argument: ArrayExpression[229,232]
          elements: Identifier[230,231] name="v"
  body[4]: FunctionDeclaration[233,294]
    id: Identifier[242,243] name="m"
    params: Identifier[244,245] name="t"
    body: BlockStatement[246,294]
      body[0]: VariableDeclaration[247,253] kind="var"
        declarations: VariableDeclarator[251,252]
          id: Identifier[251,252] name="v"
      body[1]: IfStatement[253,284]
        test: Identifier[256,257] name="t"
        consequent: ExpressionStatement[258,275]
          expression: AssignmentExpression[258,274] operator="="
            left: Identifier[258,259] name="v"
            right: FunctionExpression[261,273]
              body: BlockStatement[271,273]
        alternate: ExpressionStatement[280,284]
          expression: AssignmentExpression[280,283] operator="="
            left: Identifier[280,281] name="v"
            right: Literal[282,283] value=2 raw="2"
      body[2]: ReturnStatement[284,293]
        argument: ArrayExpression[290,293]
          elements: Identifier[291,292] name="v"
```

## prints {"mode":"beautify"}: code

```
function f(t) {
  var v;
  if (t) v = function () {}; else v = 2;
  return [v];
}
function g(t) {
  var v;
  if (t) v = class N {}; else v = () => {};
  return [v];
}
function h(t) {
  var v;
  if (t) v = "a"; else v = typeof v;
  return [v];
}
function k(t) {
  var v;
  if (v === t) v = "a"; else v = "b";
  return [v];
}
function m(t) {
  var v;
  if (t) v = function () {}; else v = 2;
  return [v];
}
```

## prints {"mode":"minify"}: code

```
function f(t){var v;if(t)v=function(){};else v=2;return[v]}function g(t){var v;if(t)v=class N{};else v=()=>{};return[v]}function h(t){var v;if(t)v="a";else v=typeof v;return[v]}function k(t){var v;if(v===t)v="a";else v="b";return[v]}function m(t){var v;if(t)v=function(){};else v=2;return[v]}
```

## prints {"mode":"copy"}: code

```
function f(t){var v;if(t)v=function(){};else v=2;return[v]}function g(t){var v;if(t)v=class N{};else v=()=>{};return[v]}function h(t){var v;if(t)v="a";else v=typeof v;return[v]}function k(t){var v;if(v===t)v="a";else v="b";return[v]}function m(t){var v;if(t)v=(function(){});else v=2;return[v]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(t){var v;v=t?function(){}:2;return[v]}function g(t){var v;v=t?class{}:()=>{};return[v]}function h(t){var v;v=t?"a":typeof v;return[v]}function k(t){var v;v=v===t?"a":"b";return[v]}function m(t){var v;v=t?function(){}:2;return[v]}
```
