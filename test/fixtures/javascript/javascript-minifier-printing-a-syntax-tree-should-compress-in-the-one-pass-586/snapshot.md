## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] ;[18,19] return[19,25] name[26,27] =[27,28] num[28,29] }[29,30] function[30,38] name[39,40] ([40,41] name[41,42] )[42,43] {[43,44] name[44,47] name[48,49] ;[49,50] return[50,56] name[57,58] =[58,59] name[59,60] ([60,61] )[61,62] ,[62,63] name[63,64] }[64,65] function[65,73] name[74,75] ([75,76] )[76,77] {[77,78] var[78,81] name[82,83] ;[83,84] name[84,85] ([85,86] name[86,87] =[87,88] num[88,89] )[89,90] ;[90,91] if[91,93] ([93,94] name[94,95] =[95,96] name[96,97] ([97,98] )[98,99] )[99,100] name[100,101] ([101,102] )[102,103] }[103,104] function[104,112] name[113,114] ([114,115] )[115,116] {[116,117] var[117,120] name[121,122] ,[122,123] name[123,124] ;[124,125] name[125,126] ([126,127] name[127,128] =[128,129] name[129,130] =[130,131] name[131,132] ([132,133] )[133,134] )[134,135] }[135,136] function[136,144] name[145,146] ([146,147] )[147,148] {[148,149] var[149,152] name[153,154] ;[154,155] name[155,156] ([156,157] name[157,158] =[158,159] name[159,160] ([160,161] )[161,162] )[162,163] ;[163,164] return[164,170] name[171,172] }[172,173] function[173,181] name[182,183] ([183,184] )[184,185] {[185,186] name[186,187] ([187,188] name[188,189] =[189,190] name[190,191] ([191,192] )[192,193] )[193,194] ;[194,195] name[195,198] name[199,200] }[200,201] function[201,209] name[210,211] ([211,212] name[212,213] )[213,214] {[214,215] name[215,216] ([216,217] name[217,218] =[218,219] name[219,220] ([220,221] )[221,222] )[222,223] ;[223,224] return[224,230] name[231,240] }[240,241] function[241,249] name[250,251] ([251,252] name[252,253] )[253,254] {[254,255] var[255,258] name[259,260] ;[260,261] for[261,264] ([264,265] name[265,266] =[266,267] num[267,268] ;[268,269] name[269,270] ;[270,271] )[271,272] name[272,273] ([273,274] )[274,275] }[275,276] function[276,284] name[285,286] ([286,287] name[287,288] )[288,289] {[289,290] var[290,293] name[294,295] =[295,296] num[296,297] ;[297,298] if[298,300] ([300,301] !/~[301,302] num[302,303] )[303,304] name[304,305] ([305,306] name[306,307] =[307,308] name[308,309] )[309,310] ;[310,311] return[311,317] name[318,319] }[319,320] function[320,328] name[329,330] ([330,331] )[331,332] {[332,333] var[333,336] name[337,338] ;[338,339] name[339,340] =[340,341] num[341,342] ,[342,343] name[343,344] ([344,345] )[345,346] ,[346,347] name[347,348] ([348,349] )[349,350] }[350,351] end=351
```

## parses: tree

```
Program[0,351] sourceType="module"
  body[0]: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,30]
      body[0]: VariableDeclaration[13,19] kind="var"
        declarations: VariableDeclarator[17,18]
          id: Identifier[17,18] name="a"
      body[1]: ReturnStatement[19,29]
        argument: AssignmentExpression[26,29] operator="="
          left: Identifier[26,27] name="a"
          right: Literal[28,29] value=1 raw="1"
  body[1]: FunctionDeclaration[30,65]
    id: Identifier[39,40] name="g"
    params: Identifier[41,42] name="b"
    body: BlockStatement[43,65]
      body[0]: VariableDeclaration[44,50] kind="let"
        declarations: VariableDeclarator[48,49]
          id: Identifier[48,49] name="a"
      body[1]: ReturnStatement[50,64]
        argument: SequenceExpression[57,64]
          expressions[0]: AssignmentExpression[57,62] operator="="
            left: Identifier[57,58] name="a"
            right: CallExpression[59,62]
              callee: Identifier[59,60] name="c"
          expressions[1]: Identifier[63,64] name="b"
  body[2]: FunctionDeclaration[65,104]
    id: Identifier[74,75] name="h"
    body: BlockStatement[77,104]
      body[0]: VariableDeclaration[78,84] kind="var"
        declarations: VariableDeclarator[82,83]
          id: Identifier[82,83] name="a"
      body[1]: ExpressionStatement[84,91]
        expression: CallExpression[84,90]
          callee: Identifier[84,85] name="x"
          arguments: AssignmentExpression[86,89] operator="="
            left: Identifier[86,87] name="a"
            right: Literal[88,89] value=1 raw="1"
      body[2]: IfStatement[91,103]
        test: AssignmentExpression[94,99] operator="="
          left: Identifier[94,95] name="a"
          right: CallExpression[96,99]
            callee: Identifier[96,97] name="k"
        consequent: ExpressionStatement[100,103]
          expression: CallExpression[100,103]
            callee: Identifier[100,101] name="l"
  body[3]: FunctionDeclaration[104,136]
    id: Identifier[113,114] name="i"
    body: BlockStatement[116,136]
      body[0]: VariableDeclaration[117,125] kind="var"
        declarations[0]: VariableDeclarator[121,122]
          id: Identifier[121,122] name="a"
        declarations[1]: VariableDeclarator[123,124]
          id: Identifier[123,124] name="b"
      body[1]: ExpressionStatement[125,135]
        expression: CallExpression[125,135]
          callee: Identifier[125,126] name="x"
          arguments: AssignmentExpression[127,134] operator="="
            left: Identifier[127,128] name="a"
            right: AssignmentExpression[129,134] operator="="
              left: Identifier[129,130] name="b"
              right: CallExpression[131,134]
                callee: Identifier[131,132] name="k"
  body[4]: FunctionDeclaration[136,173]
    id: Identifier[145,146] name="j"
    body: BlockStatement[148,173]
      body[0]: VariableDeclaration[149,155] kind="var"
        declarations: VariableDeclarator[153,154]
          id: Identifier[153,154] name="a"
      body[1]: ExpressionStatement[155,164]
        expression: CallExpression[155,163]
          callee: Identifier[155,156] name="x"
          arguments: AssignmentExpression[157,162] operator="="
            left: Identifier[157,158] name="a"
            right: CallExpression[159,162]
              callee: Identifier[159,160] name="k"
      body[2]: ReturnStatement[164,172]
        argument: Identifier[171,172] name="a"
  body[5]: FunctionDeclaration[173,201]
    id: Identifier[182,183] name="k"
    body: BlockStatement[185,201]
      body[0]: ExpressionStatement[186,195]
        expression: CallExpression[186,194]
          callee: Identifier[186,187] name="x"
          arguments: AssignmentExpression[188,193] operator="="
            left: Identifier[188,189] name="a"
            right: CallExpression[190,193]
              callee: Identifier[190,191] name="g"
      body[1]: VariableDeclaration[195,200] kind="let"
        declarations: VariableDeclarator[199,200]
          id: Identifier[199,200] name="a"
  body[6]: FunctionDeclaration[201,241]
    id: Identifier[210,211] name="l"
    params: Identifier[212,213] name="a"
    body: BlockStatement[214,241]
      body[0]: ExpressionStatement[215,224]
        expression: CallExpression[215,223]
          callee: Identifier[215,216] name="x"
          arguments: AssignmentExpression[217,222] operator="="
            left: Identifier[217,218] name="a"
            right: CallExpression[219,222]
              callee: Identifier[219,220] name="g"
      body[1]: ReturnStatement[224,240]
        argument: Identifier[231,240] name="arguments"
  body[7]: FunctionDeclaration[241,276]
    id: Identifier[250,251] name="m"
    params: Identifier[252,253] name="c"
    body: BlockStatement[254,276]
      body[0]: VariableDeclaration[255,261] kind="var"
        declarations: VariableDeclarator[259,260]
          id: Identifier[259,260] name="a"
      body[1]: ForStatement[261,275]
        init: AssignmentExpression[265,268] operator="="
          left: Identifier[265,266] name="a"
          right: Literal[267,268] value=1 raw="1"
        test: Identifier[269,270] name="c"
        body: ExpressionStatement[272,275]
          expression: CallExpression[272,275]
            callee: Identifier[272,273] name="c"
  body[8]: FunctionDeclaration[276,320]
    id: Identifier[285,286] name="n"
    params: Identifier[287,288] name="a"
    body: BlockStatement[289,320]
      body[0]: VariableDeclaration[290,298] kind="var"
        declarations: VariableDeclarator[294,297]
          id: Identifier[294,295] name="m"
          init: Literal[296,297] value=1 raw="1"
      body[1]: IfStatement[298,311]
        test: UnaryExpression[301,303] prefix operator="!"
          argument: Literal[302,303] value=1 raw="1"
        consequent: ExpressionStatement[304,311]
          expression: CallExpression[304,310]
            callee: Identifier[304,305] name="x"
            arguments: AssignmentExpression[306,309] operator="="
              left: Identifier[306,307] name="m"
              right: Identifier[308,309] name="a"
      body[2]: ReturnStatement[311,319]
        argument: Identifier[318,319] name="m"
  body[9]: FunctionDeclaration[320,351]
    id: Identifier[329,330] name="o"
    body: BlockStatement[332,351]
      body[0]: VariableDeclaration[333,339] kind="var"
        declarations: VariableDeclarator[337,338]
          id: Identifier[337,338] name="a"
      body[1]: ExpressionStatement[339,350]
        expression: SequenceExpression[339,350]
          expressions[0]: AssignmentExpression[339,342] operator="="
            left: Identifier[339,340] name="a"
            right: Literal[341,342] value=0 raw="0"
          expressions[1]: CallExpression[343,346]
            callee: Identifier[343,344] name="p"
          expressions[2]: CallExpression[347,350]
            callee: Identifier[347,348] name="q"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a;
  return a = 1;
}
function g(b) {
  let a;
  return a = c(), b;
}
function h() {
  var a;
  x(a = 1);
  if (a = k()) l();
}
function i() {
  var a, b;
  x(a = b = k());
}
function j() {
  var a;
  x(a = k());
  return a;
}
function k() {
  x(a = g());
  let a;
}
function l(a) {
  x(a = g());
  return arguments;
}
function m(c) {
  var a;
  for (a = 1; c;) c();
}
function n(a) {
  var m = 1;
  if (!1) x(m = a);
  return m;
}
function o() {
  var a;
  a = 0, p(), q();
}
```

## prints {"mode":"minify"}: code

```
function f(){var a;return a=1}function g(b){let a;return a=c(),b}function h(){var a;x(a=1);if(a=k())l()}function i(){var a,b;x(a=b=k())}function j(){var a;x(a=k());return a}function k(){x(a=g());let a}function l(a){x(a=g());return arguments}function m(c){var a;for(a=1;c;)c()}function n(a){var m=1;if(!1)x(m=a);return m}function o(){var a;a=0,p(),q()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(){return 1}function g(b){return c(),b}function h(){x(1),k()&&l()}function i(){x(k())}function j(){var a;return x(a=k()),a}function k(){x(a=g());let a}function l(a){return x(a=g()),arguments}function m(c){for(;c;)c()}function n(a){return 1}function o(){p(),q()}
```

## prints {"mode":"copy"}: code

```
function f(){var a;return a=1}function g(b){let a;return a=c(),b}function h(){var a;x(a=1);if(a=k())l()}function i(){var a,b;x(a=b=k())}function j(){var a;x(a=k());return a}function k(){x(a=g());let a}function l(a){x(a=g());return arguments}function m(c){var a;for(a=1;c;)c()}function n(a){var m=1;if(!1)x(m=a);return m}function o(){var a;a=0,p(),q()}
```
