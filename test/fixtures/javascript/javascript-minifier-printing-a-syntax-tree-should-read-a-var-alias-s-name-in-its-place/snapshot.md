## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] var[16,19] name[20,21] =[22,23] name[24,25] ,[25,26] name[27,28] =[29,30] num[31,32] +/-[33,34] name[35,36] ;[36,37] while[38,43] ([44,45] name[45,46] )[46,47] return[48,54] name[55,56] ;[56,57] return[58,64] name[65,66] *[67,68] name[69,70] }[71,72] function[73,81] name[82,83] ([83,84] name[84,85] ,[85,86] name[87,88] )[88,89] {[90,91] var[92,95] name[96,97] =[98,99] name[100,101] ;[101,102] if[103,105] ([106,107] name[107,108] )[108,109] return[110,116] name[117,118] ;[118,119] name[120,123] ([123,124] name[124,125] )[125,126] }[127,128] function[129,137] name[138,139] ([139,140] name[140,141] )[141,142] {[143,144] name[145,148] ([148,149] name[149,150] )[150,151] ;[151,152] var[153,156] name[157,158] =[159,160] name[161,162] ;[162,163] return[164,170] name[171,172] }[173,174] function[175,183] name[184,185] ([185,186] name[186,187] ,[187,188] name[189,190] )[190,191] {[192,193] if[194,196] ([197,198] name[198,199] )[199,200] var[201,204] name[205,206] =[207,208] name[209,210] ;[210,211] return[212,218] name[219,220] }[221,222] function[223,231] name[232,233] ([233,234] name[234,235] )[235,236] {[237,238] var[239,242] name[243,244] =[245,246] name[247,248] ;[248,249] return[250,256] ([257,258] )[258,259] =>[260,262] name[263,264] }[265,266] function[267,275] name[276,277] ([277,278] name[278,279] )[279,280] {[281,282] var[283,286] name[287,288] =[289,290] name[291,292] ;[292,293] name[294,295] =[296,297] num[298,299] ;[299,300] return[301,307] name[308,309] }[310,311] function[312,320] name[321,322] ([322,323] name[323,324] )[324,325] {[326,327] var[328,331] name[332,333] =[334,335] name[336,337] ;[337,338] name[339,342] ([342,343] name[343,344] )[344,345] ;[345,346] return[347,353] name[354,355] }[356,357] function[358,366] name[367,368] ([368,369] name[369,375] )[375,376] {[377,378] var[379,382] name[383,384] =[385,386] name[387,393] ;[393,394] if[395,397] ([398,399] name[399,400] )[400,401] name[402,405] ([405,406] num[406,407] )[407,408] ;[408,409] return[410,416] name[417,418] }[419,420] name[421,424] ([424,425] ([425,426] name[426,427] )[427,428] =>[429,431] {[432,433] var[434,437] name[438,439] =[440,441] name[442,443] ;[443,444] if[445,447] ([448,449] name[449,450] )[450,451] return[452,458] num[459,460] ;[460,461] return[462,468] name[469,470] }[471,472] ,[472,473] function[474,482] ([483,484] name[484,485] )[485,486] {[487,488] var[489,492] name[493,494] =[495,496] name[497,498] ;[498,499] if[500,502] ([503,504] name[504,505] )[505,506] return[507,513] num[514,515] ;[515,516] return[517,523] name[524,525] }[526,527] )[527,528] end=529
```

## parses: tree

```
Program[0,529] sourceType="module"
  body[0]: FunctionDeclaration[0,72]
    id: Identifier[9,10] name="a"
    params: Identifier[11,12] name="y"
    body: BlockStatement[14,72]
      body[0]: VariableDeclaration[16,37] kind="var"
        declarations[0]: VariableDeclarator[20,25]
          id: Identifier[20,21] name="x"
          init: Identifier[24,25] name="y"
        declarations[1]: VariableDeclarator[27,36]
          id: Identifier[27,28] name="c"
          init: BinaryExpression[31,36] operator="-"
            left: Literal[31,32] value=3 raw="3"
            right: Identifier[35,36] name="y"
      body[1]: WhileStatement[38,57]
        test: Identifier[45,46] name="c"
        body: ReturnStatement[48,57]
          argument: Identifier[55,56] name="x"
      body[2]: ReturnStatement[58,70]
        argument: BinaryExpression[65,70] operator="*"
          left: Identifier[65,66] name="y"
          right: Identifier[69,70] name="y"
  body[1]: FunctionDeclaration[73,128]
    id: Identifier[82,83] name="b"
    params[0]: Identifier[84,85] name="b"
    params[1]: Identifier[87,88] name="c"
    body: BlockStatement[90,128]
      body[0]: VariableDeclaration[92,102] kind="var"
        declarations: VariableDeclarator[96,101]
          id: Identifier[96,97] name="a"
          init: Identifier[100,101] name="c"
      body[1]: IfStatement[103,119]
        test: Identifier[107,108] name="b"
        consequent: ReturnStatement[110,119]
          argument: Identifier[117,118] name="b"
      body[2]: ExpressionStatement[120,126]
        expression: CallExpression[120,126]
          callee: Identifier[120,123] name="log"
          arguments: Identifier[124,125] name="a"
  body[2]: FunctionDeclaration[129,174]
    id: Identifier[138,139] name="c"
    params: Identifier[140,141] name="c"
    body: BlockStatement[143,174]
      body[0]: ExpressionStatement[145,152]
        expression: CallExpression[145,151]
          callee: Identifier[145,148] name="log"
          arguments: Identifier[149,150] name="a"
      body[1]: VariableDeclaration[153,163] kind="var"
        declarations: VariableDeclarator[157,162]
          id: Identifier[157,158] name="a"
          init: Identifier[161,162] name="c"
      body[2]: ReturnStatement[164,172]
        argument: Identifier[171,172] name="a"
  body[3]: FunctionDeclaration[175,222]
    id: Identifier[184,185] name="d"
    params[0]: Identifier[186,187] name="c"
    params[1]: Identifier[189,190] name="d"
    body: BlockStatement[192,222]
      body[0]: IfStatement[194,211]
        test: Identifier[198,199] name="d"
        consequent: VariableDeclaration[201,211] kind="var"
          declarations: VariableDeclarator[205,210]
            id: Identifier[205,206] name="a"
            init: Identifier[209,210] name="c"
      body[1]: ReturnStatement[212,220]
        argument: Identifier[219,220] name="a"
  body[4]: FunctionDeclaration[223,266]
    id: Identifier[232,233] name="e"
    params: Identifier[234,235] name="c"
    body: BlockStatement[237,266]
      body[0]: VariableDeclaration[239,249] kind="var"
        declarations: VariableDeclarator[243,248]
          id: Identifier[243,244] name="a"
          init: Identifier[247,248] name="c"
      body[1]: ReturnStatement[250,264]
        argument: ArrowFunctionExpression[257,264] expression
          body: Identifier[263,264] name="a"
  body[5]: FunctionDeclaration[267,311]
    id: Identifier[276,277] name="f"
    params: Identifier[278,279] name="c"
    body: BlockStatement[281,311]
      body[0]: VariableDeclaration[283,293] kind="var"
        declarations: VariableDeclarator[287,292]
          id: Identifier[287,288] name="a"
          init: Identifier[291,292] name="c"
      body[1]: ExpressionStatement[294,300]
        expression: AssignmentExpression[294,299] operator="="
          left: Identifier[294,295] name="c"
          right: Literal[298,299] value=2 raw="2"
      body[2]: ReturnStatement[301,309]
        argument: Identifier[308,309] name="a"
  body[6]: FunctionDeclaration[312,357]
    id: Identifier[321,322] name="g"
    params: Identifier[323,324] name="c"
    body: BlockStatement[326,357]
      body[0]: VariableDeclaration[328,338] kind="var"
        declarations: VariableDeclarator[332,337]
          id: Identifier[332,333] name="a"
          init: Identifier[336,337] name="c"
      body[1]: ExpressionStatement[339,346]
        expression: CallExpression[339,345]
          callee: Identifier[339,342] name="log"
          arguments: Identifier[343,344] name="a"
      body[2]: ReturnStatement[347,355]
        argument: Identifier[354,355] name="a"
  body[7]: FunctionDeclaration[358,420]
    id: Identifier[367,368] name="h"
    params: Identifier[369,375] name="longer"
    body: BlockStatement[377,420]
      body[0]: VariableDeclaration[379,394] kind="var"
        declarations: VariableDeclarator[383,393]
          id: Identifier[383,384] name="a"
          init: Identifier[387,393] name="longer"
      body[1]: IfStatement[395,409]
        test: Identifier[399,400] name="b"
        consequent: ExpressionStatement[402,409]
          expression: CallExpression[402,408]
            callee: Identifier[402,405] name="log"
            arguments: Literal[406,407] value=1 raw="1"
      body[2]: ReturnStatement[410,418]
        argument: Identifier[417,418] name="a"
  body[8]: ExpressionStatement[421,528]
    expression: CallExpression[421,528]
      callee: Identifier[421,424] name="use"
      arguments[0]: ArrowFunctionExpression[425,472]
        params: Identifier[426,427] name="c"
        body: BlockStatement[432,472]
          body[0]: VariableDeclaration[434,444] kind="var"
            declarations: VariableDeclarator[438,443]
              id: Identifier[438,439] name="a"
              init: Identifier[442,443] name="c"
          body[1]: IfStatement[445,461]
            test: Identifier[449,450] name="b"
            consequent: ReturnStatement[452,461]
              argument: Literal[459,460] value=1 raw="1"
          body[2]: ReturnStatement[462,470]
            argument: Identifier[469,470] name="a"
      arguments[1]: FunctionExpression[474,527]
        params: Identifier[484,485] name="c"
        body: BlockStatement[487,527]
          body[0]: VariableDeclaration[489,499] kind="var"
            declarations: VariableDeclarator[493,498]
              id: Identifier[493,494] name="a"
              init: Identifier[497,498] name="c"
          body[1]: IfStatement[500,516]
            test: Identifier[504,505] name="b"
            consequent: ReturnStatement[507,516]
              argument: Literal[514,515] value=1 raw="1"
          body[2]: ReturnStatement[517,525]
            argument: Identifier[524,525] name="a"
```

## prints {"mode":"beautify"}: code

```
function a(y) {
  var x = y, c = 3 - y;
  while (c) return x;
  return y * y;
}
function b(b, c) {
  var a = c;
  if (b) return b;
  log(a);
}
function c(c) {
  log(a);
  var a = c;
  return a;
}
function d(c, d) {
  if (d) var a = c;
  return a;
}
function e(c) {
  var a = c;
  return () => a;
}
function f(c) {
  var a = c;
  c = 2;
  return a;
}
function g(c) {
  var a = c;
  log(a);
  return a;
}
function h(longer) {
  var a = longer;
  if (b) log(1);
  return a;
}
use(
  (c) => {
    var a = c;
    if (b) return 1;
    return a;
  },
  function (c) {
    var a = c;
    if (b) return 1;
    return a;
  }
);
```

## prints {"mode":"minify"}: code

```
function a(y){var x=y,c=3-y;while(c)return x;return y*y}function b(b,c){var a=c;if(b)return b;log(a)}function c(c){log(a);var a=c;return a}function d(c,d){if(d)var a=c;return a}function e(c){var a=c;return()=>a}function f(c){var a=c;c=2;return a}function g(c){var a=c;log(a);return a}function h(longer){var a=longer;if(b)log(1);return a}use(c=>{var a=c;if(b)return 1;return a},function(c){var a=c;if(b)return 1;return a});
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function a(y){for(var c=3-y;c;)return y;return y*y}function b(b,c){if(b)return b;log(c)}function c(c){log(a);var a=c;return a}function d(c,d){if(d)var a=c;return a}function e(c){return()=>c}function f(c){var a=c;return a}function g(c){return log(c),c}function h(longer){return b&&log(1),longer}use(c=>b?1:c,function(c){return b?1:c});
```

## prints {"mode":"copy"}: code

```
function a(y) { var x = y, c = 3 - y; while (c) return x; return y * y }
function b(b, c) { var a = c; if (b) return b; log(a) }
function c(c) { log(a); var a = c; return a }
function d(c, d) { if (d) var a = c; return a }
function e(c) { var a = c; return () => a }
function f(c) { var a = c; c = 2; return a }
function g(c) { var a = c; log(a); return a }
function h(longer) { var a = longer; if (b) log(1); return a }
use((c) => { var a = c; if (b) return 1; return a }, function (c) { var a = c; if (b) return 1; return a })

```
