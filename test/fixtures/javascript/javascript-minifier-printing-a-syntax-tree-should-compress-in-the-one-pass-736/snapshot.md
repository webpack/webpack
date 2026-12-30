## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] if[15,17] ([18,19] false[19,24] )[24,25] {[26,27] var[28,31] name[32,33] =[34,35] num[36,37] ;[37,38] }[39,40] if[41,43] ([44,45] false[45,50] )[50,51] {[52,53] var[54,57] name[58,59] =[60,61] num[62,63] ;[63,64] }[65,66] return[67,73] name[74,75] ;[75,76] }[77,78] function[79,87] name[88,89] ([89,90] )[90,91] {[92,93] var[94,97] name[98,99] =[100,101] num[102,103] ;[103,104] if[105,107] ([108,109] false[109,114] )[114,115] {[116,117] var[118,121] name[122,123] =[124,125] num[126,127] ;[127,128] }[129,130] return[131,137] name[138,139] ;[139,140] }[141,142] function[143,151] name[152,153] ([153,154] )[154,155] {[156,157] if[158,160] ([161,162] false[162,167] )[167,168] {[169,170] var[171,174] name[175,176] =[177,178] num[179,180] ;[180,181] }[182,183] return[184,190] name[191,192] ;[192,193] var[194,197] name[198,199] ;[199,200] }[201,202] function[203,211] name[212,213] ([213,214] name[214,215] )[215,216] {[217,218] if[219,221] ([222,223] false[223,228] )[228,229] {[230,231] var[232,235] name[236,237] =[238,239] num[240,241] ;[241,242] }[243,244] if[245,247] ([248,249] false[249,254] )[254,255] {[256,257] var[258,261] name[262,263] ;[263,264] }[265,266] return[267,273] name[274,275] ;[275,276] }[277,278] function[279,287] name[288,289] ([289,290] name[290,291] )[291,292] {[293,294] name[295,296] ([296,297] ([297,298] )[298,299] =>[300,302] num[303,304] )[304,305] ;[305,306] if[307,309] ([310,311] name[311,312] )[312,313] {[314,315] var[316,319] name[320,321] =[322,323] num[324,325] ;[325,326] function[327,335] name[336,337] ([337,338] )[338,339] {[340,341] }[341,342] }[343,344] if[345,347] ([348,349] false[349,354] )[354,355] {[356,357] var[358,361] name[362,363] =[364,365] num[366,367] ;[367,368] }[369,370] name[371,372] =[373,374] num[375,376] ;[376,377] return[378,384] [[385,386] name[386,387] ,[387,388] name[389,390] ,[390,391] name[392,393] ][393,394] ;[394,395] }[396,397] end=398
```

## parses: tree

```
Program[0,398] sourceType="module"
  body[0]: FunctionDeclaration[0,78]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,78]
      body[0]: IfStatement[15,40]
        test: Literal[19,24] value=false raw="false"
        consequent: BlockStatement[26,40]
          body: VariableDeclaration[28,38] kind="var"
            declarations: VariableDeclarator[32,37]
              id: Identifier[32,33] name="x"
              init: Literal[36,37] value=1 raw="1"
      body[1]: IfStatement[41,66]
        test: Literal[45,50] value=false raw="false"
        consequent: BlockStatement[52,66]
          body: VariableDeclaration[54,64] kind="var"
            declarations: VariableDeclarator[58,63]
              id: Identifier[58,59] name="x"
              init: Literal[62,63] value=2 raw="2"
      body[2]: ReturnStatement[67,76]
        argument: Identifier[74,75] name="x"
  body[1]: FunctionDeclaration[79,142]
    id: Identifier[88,89] name="b"
    body: BlockStatement[92,142]
      body[0]: VariableDeclaration[94,104] kind="var"
        declarations: VariableDeclarator[98,103]
          id: Identifier[98,99] name="x"
          init: Literal[102,103] value=2 raw="2"
      body[1]: IfStatement[105,130]
        test: Literal[109,114] value=false raw="false"
        consequent: BlockStatement[116,130]
          body: VariableDeclaration[118,128] kind="var"
            declarations: VariableDeclarator[122,127]
              id: Identifier[122,123] name="x"
              init: Literal[126,127] value=1 raw="1"
      body[2]: ReturnStatement[131,140]
        argument: Identifier[138,139] name="x"
  body[2]: FunctionDeclaration[143,202]
    id: Identifier[152,153] name="c"
    body: BlockStatement[156,202]
      body[0]: IfStatement[158,183]
        test: Literal[162,167] value=false raw="false"
        consequent: BlockStatement[169,183]
          body: VariableDeclaration[171,181] kind="var"
            declarations: VariableDeclarator[175,180]
              id: Identifier[175,176] name="x"
              init: Literal[179,180] value=1 raw="1"
      body[1]: ReturnStatement[184,193]
        argument: Identifier[191,192] name="x"
      body[2]: VariableDeclaration[194,200] kind="var"
        declarations: VariableDeclarator[198,199]
          id: Identifier[198,199] name="x"
  body[3]: FunctionDeclaration[203,278]
    id: Identifier[212,213] name="d"
    params: Identifier[214,215] name="x"
    body: BlockStatement[217,278]
      body[0]: IfStatement[219,244]
        test: Literal[223,228] value=false raw="false"
        consequent: BlockStatement[230,244]
          body: VariableDeclaration[232,242] kind="var"
            declarations: VariableDeclarator[236,241]
              id: Identifier[236,237] name="x"
              init: Literal[240,241] value=1 raw="1"
      body[1]: IfStatement[245,266]
        test: Literal[249,254] value=false raw="false"
        consequent: BlockStatement[256,266]
          body: VariableDeclaration[258,264] kind="var"
            declarations: VariableDeclarator[262,263]
              id: Identifier[262,263] name="x"
      body[2]: ReturnStatement[267,276]
        argument: Identifier[274,275] name="x"
  body[4]: FunctionDeclaration[279,397]
    id: Identifier[288,289] name="e"
    params: Identifier[290,291] name="y"
    body: BlockStatement[293,397]
      body[0]: ExpressionStatement[295,306]
        expression: CallExpression[295,305]
          callee: Identifier[295,296] name="g"
          arguments: ArrowFunctionExpression[297,304] expression
            body: Literal[303,304] value=1 raw="1"
      body[1]: IfStatement[307,344]
        test: Identifier[311,312] name="y"
        consequent: BlockStatement[314,344]
          body[0]: VariableDeclaration[316,326] kind="var"
            declarations: VariableDeclarator[320,325]
              id: Identifier[320,321] name="z"
              init: Literal[324,325] value=1 raw="1"
          body[1]: FunctionDeclaration[327,342]
            id: Identifier[336,337] name="k"
            body: BlockStatement[340,342]
      body[2]: IfStatement[345,370]
        test: Literal[349,354] value=false raw="false"
        consequent: BlockStatement[356,370]
          body: VariableDeclaration[358,368] kind="var"
            declarations: VariableDeclarator[362,367]
              id: Identifier[362,363] name="x"
              init: Literal[366,367] value=1 raw="1"
      body[3]: ExpressionStatement[371,377]
        expression: AssignmentExpression[371,376] operator="="
          left: Identifier[371,372] name="x"
          right: Literal[375,376] value=2 raw="2"
      body[4]: ReturnStatement[378,395]
        argument: ArrayExpression[385,394]
          elements[0]: Identifier[386,387] name="x"
          elements[1]: Identifier[389,390] name="z"
          elements[2]: Identifier[392,393] name="k"
```

## prints {"mode":"beautify"}: code

```
function a() {
  if (false) {
    var x = 1;
  }
  if (false) {
    var x = 2;
  }
  return x;
}
function b() {
  var x = 2;
  if (false) {
    var x = 1;
  }
  return x;
}
function c() {
  if (false) {
    var x = 1;
  }
  return x;
  var x;
}
function d(x) {
  if (false) {
    var x = 1;
  }
  if (false) {
    var x;
  }
  return x;
}
function e(y) {
  g(() => 1);
  if (y) {
    var z = 1;
    function k() {}
  }
  if (false) {
    var x = 1;
  }
  x = 2;
  return [x, z, k];
}
```

## prints {"mode":"minify"}: code

```
function a(){if(false){var x=1}if(false){var x=2}return x}function b(){var x=2;if(false){var x=1}return x}function c(){if(false){var x=1}return x;var x}function d(x){if(false){var x=1}if(false){var x}return x}function e(y){g(()=>1);if(y){var z=1;function k(){}}if(false){var x=1}x=2;return[x,z,k]}
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
function a(){if(0)var f;return f}function b(){return 2}function c(){if(0)var f;return f;var f}function d(f){return f}function e(f){g(()=>1);if(f){var r=1;function a(){}}return[2,r,a]}
```

## prints {"mode":"copy"}: code

```
function a() { if (false) { var x = 1; } if (false) { var x = 2; } return x; }
function b() { var x = 2; if (false) { var x = 1; } return x; }
function c() { if (false) { var x = 1; } return x; var x; }
function d(x) { if (false) { var x = 1; } if (false) { var x; } return x; }
function e(y) { g(() => 1); if (y) { var z = 1; function k() {} } if (false) { var x = 1; } x = 2; return [x, z, k]; }

```
