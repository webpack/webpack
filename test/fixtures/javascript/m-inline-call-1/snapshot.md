## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] var[16,19] name[20,21] =[22,23] function[24,32] ([33,34] name[34,35] )[35,36] {[37,38] return[39,45] name[46,47] ([47,48] name[48,49] .[49,50] name[50,51] =[52,53] name[54,55] )[55,56] ;[56,57] }[58,59] ;[59,60] name[61,62] .[62,63] name[63,64] ([64,65] num[65,66] ,[66,67] [[68,69] num[69,70] ][70,71] ,[71,72] function[73,81] ([82,83] )[83,84] {[85,86] return[87,93] name[94,95] ([95,96] num[96,100] )[100,101] ;[101,102] }[103,104] )[104,105] ;[105,106] }[107,108] function[109,117] name[118,119] ([119,120] name[120,121] )[121,122] {[123,124] var[125,128] name[129,130] =[131,132] function[133,141] ([142,143] name[143,144] )[144,145] {[146,147] return[148,154] name[155,156] ([156,157] name[157,158] )[158,159] ;[159,160] }[161,162] ;[162,163] function[164,172] name[173,174] ([174,175] )[175,176] {[177,178] return[179,185] name[186,187] ([187,188] num[188,189] )[189,190] ;[190,191] }[192,193] return[194,200] name[201,202] ;[202,203] }[204,205] function[206,214] name[215,216] ([216,217] name[217,218] )[218,219] {[220,221] if[222,224] ([225,226] name[226,227] )[227,228] var[229,232] name[233,234] =[235,236] function[237,245] ([246,247] name[247,248] )[248,249] {[250,251] return[252,258] name[259,260] ([260,261] name[261,262] )[262,263] ;[263,264] }[265,266] ;[266,267] return[268,274] function[275,283] ([284,285] )[285,286] {[287,288] return[289,295] name[296,297] ([297,298] num[298,299] )[299,300] ;[300,301] }[302,303] ;[303,304] }[305,306] function[307,315] name[316,317] ([317,318] name[318,319] )[319,320] {[321,322] var[323,326] name[327,328] =[329,330] function[331,339] ([340,341] name[341,342] )[342,343] {[344,345] name[346,347] ([347,348] )[348,349] ;[349,350] return[351,357] name[358,359] ([359,360] name[360,361] )[361,362] ;[362,363] }[364,365] ;[365,366] return[367,373] function[374,382] ([383,384] )[384,385] {[386,387] return[388,394] name[395,396] ([396,397] num[397,398] )[398,399] ;[399,400] }[401,402] ;[402,403] }[404,405] function[406,414] name[415,416] ([416,417] name[417,418] )[418,419] {[420,421] var[422,425] name[426,427] =[428,429] function[430,438] ([439,440] name[440,441] )[441,442] {[443,444] return[445,451] name[452,453] ([453,454] name[454,455] )[455,456] ;[456,457] }[458,459] ;[459,460] for[461,464] ([465,466] ;[466,467] ;[467,468] )[468,469] name[470,471] ([471,472] function[472,480] ([481,482] )[482,483] {[484,485] return[486,492] name[493,494] ([494,495] num[495,496] )[496,497] ;[497,498] }[499,500] )[500,501] ;[501,502] }[503,504] function[505,513] name[514,515] ([515,516] name[516,517] )[517,518] {[519,520] name[521,522] ([522,523] function[523,531] ([532,533] )[533,534] {[535,536] return[537,543] name[544,545] ([545,546] num[546,547] )[547,548] ;[548,549] }[550,551] )[551,552] ;[552,553] var[554,557] name[558,559] =[560,561] function[562,570] ([571,572] name[572,573] )[573,574] {[575,576] return[577,583] name[584,585] ([585,586] name[586,587] )[587,588] ;[588,589] }[590,591] ;[591,592] }[593,594] end=595
```

## parses: tree

```
Program[0,595] sourceType="module"
  body[0]: FunctionDeclaration[0,108]
    id: Identifier[9,10] name="a"
    params: Identifier[11,12] name="r"
    body: BlockStatement[14,108]
      body[0]: VariableDeclaration[16,60] kind="var"
        declarations: VariableDeclarator[20,59]
          id: Identifier[20,21] name="e"
          init: FunctionExpression[24,59]
            params: Identifier[34,35] name="m"
            body: BlockStatement[37,59]
              body: ReturnStatement[39,57]
                argument: CallExpression[46,56]
                  callee: Identifier[46,47] name="r"
                  arguments: AssignmentExpression[48,55] operator="="
                    left: MemberExpression[48,51]
                      object: Identifier[48,49] name="r"
                      property: Identifier[50,51] name="s"
                    right: Identifier[54,55] name="m"
      body[1]: ExpressionStatement[61,106]
        expression: CallExpression[61,105]
          callee: MemberExpression[61,64]
            object: Identifier[61,62] name="r"
            property: Identifier[63,64] name="O"
          arguments[0]: Literal[65,66] value=0 raw="0"
          arguments[1]: ArrayExpression[68,71]
            elements: Literal[69,70] value=2 raw="2"
          arguments[2]: FunctionExpression[73,104]
            body: BlockStatement[85,104]
              body: ReturnStatement[87,102]
                argument: CallExpression[94,101]
                  callee: Identifier[94,95] name="e"
                  arguments: Literal[96,100] value=8484 raw="8484"
  body[1]: FunctionDeclaration[109,205]
    id: Identifier[118,119] name="b"
    params: Identifier[120,121] name="r"
    body: BlockStatement[123,205]
      body[0]: VariableDeclaration[125,163] kind="var"
        declarations: VariableDeclarator[129,162]
          id: Identifier[129,130] name="e"
          init: FunctionExpression[133,162]
            params: Identifier[143,144] name="m"
            body: BlockStatement[146,162]
              body: ReturnStatement[148,160]
                argument: CallExpression[155,159]
                  callee: Identifier[155,156] name="r"
                  arguments: Identifier[157,158] name="m"
      body[1]: FunctionDeclaration[164,193]
        id: Identifier[173,174] name="h"
        body: BlockStatement[177,193]
          body: ReturnStatement[179,191]
            argument: CallExpression[186,190]
              callee: Identifier[186,187] name="e"
              arguments: Literal[188,189] value=1 raw="1"
      body[2]: ReturnStatement[194,203]
        argument: Identifier[201,202] name="h"
  body[2]: FunctionDeclaration[206,306]
    id: Identifier[215,216] name="c"
    params: Identifier[217,218] name="r"
    body: BlockStatement[220,306]
      body[0]: IfStatement[222,267]
        test: Identifier[226,227] name="r"
        consequent: VariableDeclaration[229,267] kind="var"
          declarations: VariableDeclarator[233,266]
            id: Identifier[233,234] name="e"
            init: FunctionExpression[237,266]
              params: Identifier[247,248] name="m"
              body: BlockStatement[250,266]
                body: ReturnStatement[252,264]
                  argument: CallExpression[259,263]
                    callee: Identifier[259,260] name="r"
                    arguments: Identifier[261,262] name="m"
      body[1]: ReturnStatement[268,304]
        argument: FunctionExpression[275,303]
          body: BlockStatement[287,303]
            body: ReturnStatement[289,301]
              argument: CallExpression[296,300]
                callee: Identifier[296,297] name="e"
                arguments: Literal[298,299] value=1 raw="1"
  body[3]: FunctionDeclaration[307,405]
    id: Identifier[316,317] name="d"
    params: Identifier[318,319] name="r"
    body: BlockStatement[321,405]
      body[0]: VariableDeclaration[323,366] kind="var"
        declarations: VariableDeclarator[327,365]
          id: Identifier[327,328] name="e"
          init: FunctionExpression[331,365]
            params: Identifier[341,342] name="m"
            body: BlockStatement[344,365]
              body[0]: ExpressionStatement[346,350]
                expression: CallExpression[346,349]
                  callee: Identifier[346,347] name="g"
              body[1]: ReturnStatement[351,363]
                argument: CallExpression[358,362]
                  callee: Identifier[358,359] name="r"
                  arguments: Identifier[360,361] name="m"
      body[1]: ReturnStatement[367,403]
        argument: FunctionExpression[374,402]
          body: BlockStatement[386,402]
            body: ReturnStatement[388,400]
              argument: CallExpression[395,399]
                callee: Identifier[395,396] name="e"
                arguments: Literal[397,398] value=1 raw="1"
  body[4]: FunctionDeclaration[406,504]
    id: Identifier[415,416] name="f"
    params: Identifier[417,418] name="r"
    body: BlockStatement[420,504]
      body[0]: VariableDeclaration[422,460] kind="var"
        declarations: VariableDeclarator[426,459]
          id: Identifier[426,427] name="e"
          init: FunctionExpression[430,459]
            params: Identifier[440,441] name="m"
            body: BlockStatement[443,459]
              body: ReturnStatement[445,457]
                argument: CallExpression[452,456]
                  callee: Identifier[452,453] name="r"
                  arguments: Identifier[454,455] name="m"
      body[1]: ForStatement[461,502]
        body: ExpressionStatement[470,502]
          expression: CallExpression[470,501]
            callee: Identifier[470,471] name="g"
            arguments: FunctionExpression[472,500]
              body: BlockStatement[484,500]
                body: ReturnStatement[486,498]
                  argument: CallExpression[493,497]
                    callee: Identifier[493,494] name="e"
                    arguments: Literal[495,496] value=1 raw="1"
  body[5]: FunctionDeclaration[505,594]
    id: Identifier[514,515] name="k"
    params: Identifier[516,517] name="r"
    body: BlockStatement[519,594]
      body[0]: ExpressionStatement[521,553]
        expression: CallExpression[521,552]
          callee: Identifier[521,522] name="g"
          arguments: FunctionExpression[523,551]
            body: BlockStatement[535,551]
              body: ReturnStatement[537,549]
                argument: CallExpression[544,548]
                  callee: Identifier[544,545] name="e"
                  arguments: Literal[546,547] value=1 raw="1"
      body[1]: VariableDeclaration[554,592] kind="var"
        declarations: VariableDeclarator[558,591]
          id: Identifier[558,559] name="e"
          init: FunctionExpression[562,591]
            params: Identifier[572,573] name="m"
            body: BlockStatement[575,591]
              body: ReturnStatement[577,589]
                argument: CallExpression[584,588]
                  callee: Identifier[584,585] name="r"
                  arguments: Identifier[586,587] name="m"
```

## prints {"mode":"beautify"}: code

```
function a(r) {
  var e =
    function(m) {
      return r(r.s = m);
    };
  r.O(
    0,
    [2],
    function() {
      return e(8484);
    }
  );
}
function b(r) {
  var e =
    function(m) {
      return r(m);
    };
  function h() {
    return e(1);
  }
  return h;
}
function c(r) {
  if (r) var e =
    function(m) {
      return r(m);
    };
  return function() {
    return e(1);
  };
}
function d(r) {
  var e =
    function(m) {
      g();
      return r(m);
    };
  return function() {
    return e(1);
  };
}
function f(r) {
  var e =
    function(m) {
      return r(m);
    };
  for (;;) g(
    function() {
      return e(1);
    }
  );
}
function k(r) {
  g(
    function() {
      return e(1);
    }
  );
  var e =
    function(m) {
      return r(m);
    };
}
```

## prints {"mode":"minify"}: code

```
function a(r){var e=function(m){return r(r.s=m)};r.O(0,[2],function(){return e(8484)})}function b(r){var e=function(m){return r(m)};function h(){return e(1)}return h}function c(r){if(r)var e=function(m){return r(m)};return function(){return e(1)}}function d(r){var e=function(m){g();return r(m)};return function(){return e(1)}}function f(r){var e=function(m){return r(m)};for(;;)g(function(){return e(1)})}function k(r){g(function(){return e(1)});var e=function(m){return r(m)}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function a(r){r.O(0,[2],function(){return r(r.s=8484)})}function b(r){var e=function(m){return r(m)};return function(){return e(1)}}function c(r){if(r)var e=function(m){return r(m)};return function(){return e(1)}}function d(r){var e=function(m){return g(),r(m)};return function(){return e(1)}}function f(r){for(var e=function(m){return r(m)};;)g(function(){return e(1)})}function k(r){g(function(){return e(1)});var e=function(m){return r(m)}}
```

## prints {"mode":"copy"}: code

```
function a(r) { var e = function (m) { return r(r.s = m); }; r.O(0, [2], function () { return e(8484); }); }
function b(r) { var e = function (m) { return r(m); }; function h() { return e(1); } return h; }
function c(r) { if (r) var e = function (m) { return r(m); }; return function () { return e(1); }; }
function d(r) { var e = function (m) { g(); return r(m); }; return function () { return e(1); }; }
function f(r) { var e = function (m) { return r(m); }; for (;;) g(function () { return e(1); }); }
function k(r) { g(function () { return e(1); }); var e = function (m) { return r(m); }; }

```
