## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] var[15,18] name[19,20] =[21,22] num[23,24] ,[24,25] name[26,27] =[28,29] num[30,31] ;[31,32] if[33,35] ([36,37] num[37,38] )[38,39] var[40,43] name[44,45] =[46,47] num[48,49] ,[49,50] [[51,52] name[52,53] ,[53,54] name[55,56] ,[56,57] name[58,59] ][59,60] =[61,62] [[63,64] num[64,65] ,[65,66] num[67,68] ,[68,69] num[70,71] ][71,72] ,[72,73] name[74,75] =[76,77] num[78,79] ;[79,80] return[81,87] [[88,89] name[89,90] ,[90,91] name[92,93] ,[93,94] name[95,96] ,[96,97] name[98,99] ,[99,100] name[101,102] ][102,103] ;[103,104] }[105,106] function[107,115] name[116,117] ([117,118] )[118,119] {[120,121] if[122,124] ([125,126] num[126,127] )[127,128] var[129,132] name[133,134] =[135,136] num[137,138] ;[138,139] name[140,141] =[142,143] num[144,145] ;[145,146] return[147,153] name[154,155] ;[155,156] }[157,158] function[159,167] name[168,169] ([169,170] name[170,171] )[171,172] {[173,174] if[175,177] ([178,179] num[179,180] )[180,181] var[182,185] name[186,187] =[188,189] num[190,191] ,[191,192] name[193,194] ;[194,195] return[196,202] [[203,204] name[204,205] ,[205,206] name[207,208] ][208,209] ;[209,210] }[211,212] function[213,221] name[222,223] ([223,224] )[224,225] {[226,227] for[228,231] ([232,233] var[233,236] name[237,238] in[239,241] name[242,243] )[243,244] ;[244,245] if[246,248] ([249,250] num[250,251] )[251,252] var[253,256] name[257,258] ,[258,259] name[260,261] ;[261,262] return[263,269] [[270,271] name[271,272] ,[272,273] name[274,275] ][275,276] ;[276,277] }[278,279] function[280,288] name[289,290] ([290,291] )[291,292] {[293,294] if[295,297] ([298,299] num[299,300] )[300,301] var[302,305] name[306,307] ;[307,308] function[309,317] name[318,319] ([319,320] )[320,321] {[322,323] }[323,324] return[325,331] name[332,333] ;[333,334] }[335,336] function[337,345] name[346,347] ([347,348] name[348,349] )[349,350] {[351,352] if[353,355] ([356,357] num[357,358] )[358,359] var[360,363] name[364,365] ;[365,366] var[367,370] {[371,372] name[373,374] :[374,375] [[376,377] name[377,378] =[379,380] num[381,382] ][382,383] }[384,385] =[386,387] name[388,389] ;[389,390] return[391,397] [[398,399] name[399,400] ,[400,401] name[402,403] ][403,404] ;[404,405] }[406,407] function[408,416] name[417,418] ([418,419] )[419,420] {[421,422] if[423,425] ([426,427] num[427,428] )[428,429] var[430,433] name[434,435] ;[435,436] ([437,438] function[438,446] ([447,448] )[448,449] {[450,451] var[452,455] name[456,457] ;[457,458] }[459,460] )[460,461] ([461,462] )[462,463] ;[463,464] class[465,470] name[471,472] {[473,474] name[475,476] ([476,477] )[477,478] {[479,480] var[481,484] name[485,486] ;[486,487] }[488,489] }[490,491] name[492,493] =[494,495] num[496,497] ;[497,498] return[499,505] name[506,507] ;[507,508] }[509,510] if[511,513] ([514,515] num[515,516] )[516,517] var[518,521] name[522,523] ;[523,524] name[525,526] ([526,527] )[527,528] ;[528,529] var[530,533] name[534,535] =[536,537] name[538,539] ([539,540] )[540,541] ;[541,542] name[543,544] ([544,545] name[545,546] )[546,547] ;[547,548] end=549
```

## parses: tree

```
Program[0,549] sourceType="module"
  body[0]: FunctionDeclaration[0,106]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,106]
      body[0]: VariableDeclaration[15,32] kind="var"
        declarations[0]: VariableDeclarator[19,24]
          id: Identifier[19,20] name="b"
          init: Literal[23,24] value=7 raw="7"
        declarations[1]: VariableDeclarator[26,31]
          id: Identifier[26,27] name="y"
          init: Literal[30,31] value=8 raw="8"
      body[1]: IfStatement[33,80]
        test: Literal[37,38] value=0 raw="0"
        consequent: VariableDeclaration[40,80] kind="var"
          declarations[0]: VariableDeclarator[44,49]
            id: Identifier[44,45] name="c"
            init: Literal[48,49] value=1 raw="1"
          declarations[1]: VariableDeclarator[51,72]
            id: ArrayPattern[51,60]
              elements[0]: Identifier[52,53] name="x"
              elements[1]: Identifier[55,56] name="y"
              elements[2]: Identifier[58,59] name="z"
            init: ArrayExpression[63,72]
              elements[0]: Literal[64,65] value=2 raw="2"
              elements[1]: Literal[67,68] value=3 raw="3"
              elements[2]: Literal[70,71] value=4 raw="4"
          declarations[2]: VariableDeclarator[74,79]
            id: Identifier[74,75] name="b"
            init: Literal[78,79] value=5 raw="5"
      body[2]: ReturnStatement[81,104]
        argument: ArrayExpression[88,103]
          elements[0]: Identifier[89,90] name="b"
          elements[1]: Identifier[92,93] name="c"
          elements[2]: Identifier[95,96] name="x"
          elements[3]: Identifier[98,99] name="y"
          elements[4]: Identifier[101,102] name="z"
  body[1]: FunctionDeclaration[107,158]
    id: Identifier[116,117] name="d"
    body: BlockStatement[120,158]
      body[0]: IfStatement[122,139]
        test: Literal[126,127] value=0 raw="0"
        consequent: VariableDeclaration[129,139] kind="var"
          declarations: VariableDeclarator[133,138]
            id: Identifier[133,134] name="e"
            init: Literal[137,138] value=1 raw="1"
      body[1]: ExpressionStatement[140,146]
        expression: AssignmentExpression[140,145] operator="="
          left: Identifier[140,141] name="e"
          right: Literal[144,145] value=2 raw="2"
      body[2]: ReturnStatement[147,156]
        argument: Identifier[154,155] name="e"
  body[2]: FunctionDeclaration[159,212]
    id: Identifier[168,169] name="f"
    params: Identifier[170,171] name="p"
    body: BlockStatement[173,212]
      body[0]: IfStatement[175,195]
        test: Literal[179,180] value=0 raw="0"
        consequent: VariableDeclaration[182,195] kind="var"
          declarations[0]: VariableDeclarator[186,191]
            id: Identifier[186,187] name="p"
            init: Literal[190,191] value=1 raw="1"
          declarations[1]: VariableDeclarator[193,194]
            id: Identifier[193,194] name="q"
      body[1]: ReturnStatement[196,210]
        argument: ArrayExpression[203,209]
          elements[0]: Identifier[204,205] name="p"
          elements[1]: Identifier[207,208] name="q"
  body[3]: FunctionDeclaration[213,279]
    id: Identifier[222,223] name="h"
    body: BlockStatement[226,279]
      body[0]: ForInStatement[228,245]
        left: VariableDeclaration[233,238] kind="var"
          declarations: VariableDeclarator[237,238]
            id: Identifier[237,238] name="k"
        right: Identifier[242,243] name="o"
        body: EmptyStatement[244,245]
      body[1]: IfStatement[246,262]
        test: Literal[250,251] value=0 raw="0"
        consequent: VariableDeclaration[253,262] kind="var"
          declarations[0]: VariableDeclarator[257,258]
            id: Identifier[257,258] name="k"
          declarations[1]: VariableDeclarator[260,261]
            id: Identifier[260,261] name="m"
      body[2]: ReturnStatement[263,277]
        argument: ArrayExpression[270,276]
          elements[0]: Identifier[271,272] name="k"
          elements[1]: Identifier[274,275] name="m"
  body[4]: FunctionDeclaration[280,336]
    id: Identifier[289,290] name="k"
    body: BlockStatement[293,336]
      body[0]: IfStatement[295,308]
        test: Literal[299,300] value=0 raw="0"
        consequent: VariableDeclaration[302,308] kind="var"
          declarations: VariableDeclarator[306,307]
            id: Identifier[306,307] name="q"
      body[1]: FunctionDeclaration[309,324]
        id: Identifier[318,319] name="q"
        body: BlockStatement[322,324]
      body[2]: ReturnStatement[325,334]
        argument: Identifier[332,333] name="q"
  body[5]: FunctionDeclaration[337,407]
    id: Identifier[346,347] name="m"
    params: Identifier[348,349] name="z"
    body: BlockStatement[351,407]
      body[0]: IfStatement[353,366]
        test: Literal[357,358] value=0 raw="0"
        consequent: VariableDeclaration[360,366] kind="var"
          declarations: VariableDeclarator[364,365]
            id: Identifier[364,365] name="u"
      body[1]: VariableDeclaration[367,390] kind="var"
        declarations: VariableDeclarator[371,389]
          id: ObjectPattern[371,385]
            properties: Property[373,383] kind="init"
              key: Identifier[373,374] name="v"
              value: ArrayPattern[376,383]
                elements: AssignmentPattern[377,382]
                  left: Identifier[377,378] name="u"
                  right: Literal[381,382] value=1 raw="1"
          init: Identifier[388,389] name="z"
      body[2]: ReturnStatement[391,405]
        argument: ArrayExpression[398,404]
          elements[0]: Identifier[399,400] name="z"
          elements[1]: Identifier[402,403] name="u"
  body[6]: FunctionDeclaration[408,510]
    id: Identifier[417,418] name="n"
    body: BlockStatement[421,510]
      body[0]: IfStatement[423,436]
        test: Literal[427,428] value=0 raw="0"
        consequent: VariableDeclaration[430,436] kind="var"
          declarations: VariableDeclarator[434,435]
            id: Identifier[434,435] name="w"
      body[1]: ExpressionStatement[437,464]
        expression: CallExpression[437,463]
          callee: FunctionExpression[438,460]
            body: BlockStatement[450,460]
              body: VariableDeclaration[452,458] kind="var"
                declarations: VariableDeclarator[456,457]
                  id: Identifier[456,457] name="w"
      body[2]: ClassDeclaration[465,491]
        id: Identifier[471,472] name="C"
        body: ClassBody[473,491]
          body: MethodDefinition[475,489] kind="method"
            key: Identifier[475,476] name="m"
            value: FunctionExpression[476,489]
              body: BlockStatement[479,489]
                body: VariableDeclaration[481,487] kind="var"
                  declarations: VariableDeclarator[485,486]
                    id: Identifier[485,486] name="w"
      body[3]: ExpressionStatement[492,498]
        expression: AssignmentExpression[492,497] operator="="
          left: Identifier[492,493] name="w"
          right: Literal[496,497] value=1 raw="1"
      body[4]: ReturnStatement[499,508]
        argument: Identifier[506,507] name="w"
  body[7]: IfStatement[511,524]
    test: Literal[515,516] value=0 raw="0"
    consequent: VariableDeclaration[518,524] kind="var"
      declarations: VariableDeclarator[522,523]
        id: Identifier[522,523] name="t"
  body[8]: ExpressionStatement[525,529]
    expression: CallExpression[525,528]
      callee: Identifier[525,526] name="g"
  body[9]: VariableDeclaration[530,542] kind="var"
    declarations: VariableDeclarator[534,541]
      id: Identifier[534,535] name="t"
      init: CallExpression[538,541]
        callee: Identifier[538,539] name="h"
  body[10]: ExpressionStatement[543,548]
    expression: CallExpression[543,547]
      callee: Identifier[543,544] name="g"
      arguments: Identifier[545,546] name="t"
```

## prints {"mode":"beautify"}: code

```
function a() {
  var b = 7, y = 8;
  if (0) var c = 1, [x, y, z] = [2, 3, 4], b = 5;
  return [b, c, x, y, z];
}
function d() {
  if (0) var e = 1;
  e = 2;
  return e;
}
function f(p) {
  if (0) var p = 1, q;
  return [p, q];
}
function h() {
  for (var k in o) ;
  if (0) var k, m;
  return [k, m];
}
function k() {
  if (0) var q;
  function q() {}
  return q;
}
function m(z) {
  if (0) var u;
  var { v: [u = 1] } = z;
  return [z, u];
}
function n() {
  if (0) var w;
  (
    function () {
      var w;
    }
  )();
  class C {
    m() {
      var w;
    }
  }
  w = 1;
  return w;
}
if (0) var t;
g();
var t = h();
g(t);
```

## prints {"mode":"minify"}: code

```
function a(){var b=7,y=8;if(0)var c=1,[x,y,z]=[2,3,4],b=5;return[b,c,x,y,z]}function d(){if(0)var e=1;e=2;return e}function f(p){if(0)var p=1,q;return[p,q]}function h(){for(var k in o);if(0)var k,m;return[k,m]}function k(){if(0)var q;function q(){}return q}function m(z){if(0)var u;var{v:[u=1]}=z;return[z,u]}function n(){if(0)var w;(function(){var w})();class C{m(){var w}}w=1;return w}if(0)var t;g();var t=h();g(t);
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
function a(){return[7,void 0,void 0,8,void 0]}function d(){return 2}function f(r){return[r,void 0]}function h(){for(var r in o);return[r,void 0]}function k(){function r(){}return r}function m(r){var{v:[n=1]}=r;return[r,n]}function n(){return 1}g();var t=h();g(t);
```

## prints {"mode":"copy"}: code

```
function a() { var b = 7, y = 8; if (0) var c = 1, [x, y, z] = [2, 3, 4], b = 5; return [b, c, x, y, z]; }
function d() { if (0) var e = 1; e = 2; return e; }
function f(p) { if (0) var p = 1, q; return [p, q]; }
function h() { for (var k in o); if (0) var k, m; return [k, m]; }
function k() { if (0) var q; function q() {} return q; }
function m(z) { if (0) var u; var { v: [u = 1] } = z; return [z, u]; }
function n() { if (0) var w; (function () { var w; })(); class C { m() { var w; } } w = 1; return w; }
if (0) var t; g(); var t = h(); g(t);

```
