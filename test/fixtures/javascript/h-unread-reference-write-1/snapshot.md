## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[15,18] name[19,20] ;[20,21] return[22,28] ([29,30] name[30,31] =[32,33] name[34,35] .[35,36] name[36,37] )[37,38] ([38,39] )[39,40] ;[40,41] }[42,43] function[44,52] name[53,54] ([54,55] )[55,56] {[57,58] name[59,62] name[63,64] ;[64,65] return[66,72] ([73,74] name[74,75] =[76,77] name[78,79] ?.[79,81] name[81,82] )[82,83] `[83,84] template[84,84] `[84,85] ;[85,86] }[87,88] function[89,97] name[98,99] ([99,100] )[100,101] {[102,103] name[104,107] name[108,109] ;[109,110] return[111,117] ([118,119] name[119,120] =[121,122] name[123,127] )[127,128] ([128,129] name[129,130] )[130,131] ;[131,132] }[133,134] function[135,143] name[144,145] ([145,146] )[146,147] {[148,149] name[150,153] name[154,155] ;[155,156] return[157,163] name[164,165] ([165,166] name[166,167] =[168,169] name[170,171] .[171,172] name[172,173] )[173,174] +/-[175,176] ([177,178] name[178,179] =[180,181] name[182,183] .[183,184] name[184,185] )[185,186] ;[186,187] }[188,189] function[190,198] name[199,200] ([200,201] )[201,202] {[203,204] name[205,208] name[209,210] ;[210,211] return[212,218] ([219,220] name[220,221] =[222,223] name[224,225] )[225,226] ([226,227] )[227,228] ;[228,229] }[230,231] comment[232,299|234,299|232,234]// function[300,308] name[309,310] ([310,311] )[311,312] {[313,314] name[315,318] name[319,320] ;[320,321] return[322,328] ([329,330] name[330,331] =[332,333] name[334,335] .[335,336] name[336,337] )[337,338] .[338,339] name[339,340] ;[340,341] }[342,343] function[344,352] name[353,354] ([354,355] )[355,356] {[357,358] name[359,362] name[363,364] ;[364,365] return[366,372] typeof[373,379] ([380,381] name[381,382] =[383,384] name[385,386] )[386,387] ;[387,388] }[389,390] function[391,399] name[400,401] ([401,402] )[402,403] {[404,405] name[406,409] name[410,411] ;[411,412] return[413,419] delete[420,426] ([427,428] name[428,429] =[430,431] name[432,433] .[433,434] name[434,435] )[435,436] ;[436,437] }[438,439] function[440,448] name[449,450] ([450,451] )[451,452] {[453,454] var[455,458] name[459,460] ;[460,461] name[462,463] ([463,464] name[464,465] =[466,467] name[468,469] .[469,470] name[470,471] )[471,472] ;[472,473] return[474,480] function[481,489] ([490,491] )[491,492] {[493,494] return[495,501] name[502,503] ;[503,504] }[505,506] ;[506,507] }[508,509] end=510
```

## parses: tree

```
Program[0,510] sourceType="module"
  body[0]: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,43]
      body[0]: VariableDeclaration[15,21] kind="let"
        declarations: VariableDeclarator[19,20]
          id: Identifier[19,20] name="t"
      body[1]: ReturnStatement[22,41]
        argument: CallExpression[29,40]
          callee: AssignmentExpression[30,37] operator="="
            left: Identifier[30,31] name="t"
            right: MemberExpression[34,37]
              object: Identifier[34,35] name="o"
              property: Identifier[36,37] name="f"
  body[1]: FunctionDeclaration[44,88]
    id: Identifier[53,54] name="b"
    body: BlockStatement[57,88]
      body[0]: VariableDeclaration[59,65] kind="let"
        declarations: VariableDeclarator[63,64]
          id: Identifier[63,64] name="t"
      body[1]: ReturnStatement[66,86]
        argument: TaggedTemplateExpression[73,85]
          tag: AssignmentExpression[74,82] operator="="
            left: Identifier[74,75] name="t"
            right: ChainExpression[78,82]
              expression: MemberExpression[78,82] optional
                object: Identifier[78,79] name="o"
                property: Identifier[81,82] name="f"
          quasi: TemplateLiteral[83,85]
            quasis: TemplateElement[84,84] value={"raw":"","cooked":""} tail
  body[2]: FunctionDeclaration[89,134]
    id: Identifier[98,99] name="c"
    body: BlockStatement[102,134]
      body[0]: VariableDeclaration[104,110] kind="let"
        declarations: VariableDeclarator[108,109]
          id: Identifier[108,109] name="t"
      body[1]: ReturnStatement[111,132]
        argument: CallExpression[118,131]
          callee: AssignmentExpression[119,127] operator="="
            left: Identifier[119,120] name="t"
            right: Identifier[123,127] name="eval"
          arguments: Identifier[129,130] name="x"
  body[3]: FunctionDeclaration[135,189]
    id: Identifier[144,145] name="d"
    body: BlockStatement[148,189]
      body[0]: VariableDeclaration[150,156] kind="let"
        declarations: VariableDeclarator[154,155]
          id: Identifier[154,155] name="t"
      body[1]: ReturnStatement[157,187]
        argument: BinaryExpression[164,186] operator="+"
          left: CallExpression[164,174]
            callee: Identifier[164,165] name="g"
            arguments: AssignmentExpression[166,173] operator="="
              left: Identifier[166,167] name="t"
              right: MemberExpression[170,173]
                object: Identifier[170,171] name="o"
                property: Identifier[172,173] name="f"
          right: AssignmentExpression[178,185] operator="="
            left: Identifier[178,179] name="t"
            right: MemberExpression[182,185]
              object: Identifier[182,183] name="o"
              property: Identifier[184,185] name="h"
  body[4]: FunctionDeclaration[190,231]
    id: Identifier[199,200] name="e"
    body: BlockStatement[203,231]
      body[0]: VariableDeclaration[205,211] kind="let"
        declarations: VariableDeclarator[209,210]
          id: Identifier[209,210] name="t"
      body[1]: ReturnStatement[212,229]
        argument: CallExpression[219,228]
          callee: AssignmentExpression[220,225] operator="="
            left: Identifier[220,221] name="t"
            right: Identifier[224,225] name="f"
  body[5]: FunctionDeclaration[300,343]
    id: Identifier[309,310] name="h"
    body: BlockStatement[313,343]
      body[0]: VariableDeclaration[315,321] kind="let"
        declarations: VariableDeclarator[319,320]
          id: Identifier[319,320] name="t"
      body[1]: ReturnStatement[322,341]
        argument: MemberExpression[329,340]
          object: AssignmentExpression[330,337] operator="="
            left: Identifier[330,331] name="t"
            right: MemberExpression[334,337]
              object: Identifier[334,335] name="o"
              property: Identifier[336,337] name="f"
          property: Identifier[339,340] name="g"
  body[6]: FunctionDeclaration[344,390]
    id: Identifier[353,354] name="i"
    body: BlockStatement[357,390]
      body[0]: VariableDeclaration[359,365] kind="let"
        declarations: VariableDeclarator[363,364]
          id: Identifier[363,364] name="t"
      body[1]: ReturnStatement[366,388]
        argument: UnaryExpression[373,387] prefix operator="typeof"
          argument: AssignmentExpression[381,386] operator="="
            left: Identifier[381,382] name="t"
            right: Identifier[385,386] name="x"
  body[7]: FunctionDeclaration[391,439]
    id: Identifier[400,401] name="j"
    body: BlockStatement[404,439]
      body[0]: VariableDeclaration[406,412] kind="let"
        declarations: VariableDeclarator[410,411]
          id: Identifier[410,411] name="t"
      body[1]: ReturnStatement[413,437]
        argument: UnaryExpression[420,436] prefix operator="delete"
          argument: AssignmentExpression[428,435] operator="="
            left: Identifier[428,429] name="t"
            right: MemberExpression[432,435]
              object: Identifier[432,433] name="o"
              property: Identifier[434,435] name="f"
  body[8]: FunctionDeclaration[440,509]
    id: Identifier[449,450] name="k"
    body: BlockStatement[453,509]
      body[0]: VariableDeclaration[455,461] kind="var"
        declarations: VariableDeclarator[459,460]
          id: Identifier[459,460] name="t"
      body[1]: ExpressionStatement[462,473]
        expression: CallExpression[462,472]
          callee: Identifier[462,463] name="f"
          arguments: AssignmentExpression[464,471] operator="="
            left: Identifier[464,465] name="t"
            right: MemberExpression[468,471]
              object: Identifier[468,469] name="o"
              property: Identifier[470,471] name="f"
      body[2]: ReturnStatement[474,507]
        argument: FunctionExpression[481,506]
          body: BlockStatement[493,506]
            body: ReturnStatement[495,504]
              argument: Identifier[502,503] name="t"
```

## prints {"mode":"beautify"}: code

```
function a() {
  let t;
  return (t = o.f)();
}
function b() {
  let t;
  return (t = o?.f)``;
}
function c() {
  let t;
  return (t = eval)(x);
}
function d() {
  let t;
  return g(t = o.f) + (t = o.h);
}
function e() {
  let t;
  return (t = f)();
}
function h() {
  let t;
  return (t = o.f).g;
}
function i() {
  let t;
  return typeof (t = x);
}
function j() {
  let t;
  return delete (t = o.f);
}
function k() {
  var t;
  f(t = o.f);
  return function () {
    return t;
  };
}
```

## prints {"mode":"minify"}: code

```
function a(){let t;return(t=o.f)()}function b(){let t;return(t=o?.f)``}function c(){let t;return(t=eval)(x)}function d(){let t;return g(t=o.f)+(t=o.h)}function e(){let t;return(t=f)()}function h(){let t;return(t=o.f).g}function i(){let t;return typeof(t=x)}function j(){let t;return delete(t=o.f)}function k(){var t;f(t=o.f);return function(){return t}}
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function a(){return(0,o.f)()}function b(){return(0,o?.f)``}function c(){return(0,eval)(x)}function d(){return g(o.f)+o.h}function e(){return f()}function h(){let t;return(t=o.f).g}function i(){let t;return typeof(t=x)}function j(){return o.f,!0}function k(){var t;return f(t=o.f),function(){return t}}
```

## prints {"mode":"copy"}: code

```
function a() { let t; return (t = o.f)(); }
function b() { let t; return (t = o?.f)``; }
function c() { let t; return (t = eval)(x); }
function d() { let t; return g(t = o.f) + (t = o.h); }
function e() { let t; return (t = f)(); }
// Its object, a `typeof` or a `delete` reads the reference itself.
function h() { let t; return (t = o.f).g; }
function i() { let t; return typeof (t = x); }
function j() { let t; return delete (t = o.f); }
function k() { var t; f(t = o.f); return function () { return t; }; }

```
