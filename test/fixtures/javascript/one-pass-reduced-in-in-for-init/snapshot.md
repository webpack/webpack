## tokenizes: tokens

```
comment[0,80|2,80|0,2]// function[81,89] name[90,95] ([95,96] name[96,99] ,[99,100] name[101,104] )[104,105] {[106,107] var[109,112] name[113,114] =[115,116] {[117,118] name[119,120] :[120,121] function[122,130] ([131,132] )[132,133] {[134,135] return[136,142] name[143,146] in[147,149] name[150,153] ;[153,154] }[155,156] }[157,158] ;[158,159] for[161,164] ([165,166] var[166,169] name[170,175] =[176,177] name[178,179] .[179,180] name[180,181] ([181,182] )[182,183] ;[183,184] name[185,190] ;[190,191] )[192,193] return[194,200] num[201,202] ;[202,203] return[205,211] num[212,213] ;[213,214] }[215,216] name[217,224] .[224,225] name[225,228] ([228,229] name[229,234] ([234,235] string[235,238|236,237]="a" ,[238,239] {[240,241] name[242,243] :[243,244] num[245,246] }[247,248] )[248,249] )[249,250] ;[250,251] function[252,260] name[261,268] ([268,269] name[269,272] ,[272,273] name[274,277] )[277,278] {[279,280] for[282,285] ([286,287] var[287,290] name[291,296] =[297,298] ([299,300] function[300,308] ([309,310] )[310,311] {[312,313] return[314,320] name[321,324] in[325,327] name[328,331] ;[331,332] }[333,334] )[334,335] ([335,336] )[336,337] ;[337,338] name[339,344] ;[344,345] )[346,347] return[348,354] num[355,356] ;[356,357] return[359,365] num[366,367] ;[367,368] }[369,370] name[371,378] .[378,379] name[379,382] ([382,383] name[383,390] ([390,391] string[391,394|392,393]="b" ,[394,395] {[396,397] name[398,399] :[399,400] num[401,402] }[403,404] )[404,405] )[405,406] ;[406,407] var[408,411] name[412,416] ;[416,417] function[418,426] name[427,435] ([435,436] name[436,439] ,[439,440] name[441,444] )[444,445] {[446,447] for[449,452] ([453,454] var[454,457] name[458,463] =[464,465] ([466,467] function[467,475] ([476,477] )[477,478] {[479,480] name[481,485] =[486,487] name[488,491] in[492,494] name[495,498] ;[498,499] return[500,506] num[507,508] ;[508,509] }[510,511] )[511,512] ([512,513] )[513,514] ;[514,515] name[516,521] ;[521,522] )[523,524] return[525,531] name[532,536] ;[536,537] return[539,545] num[546,547] ;[547,548] }[549,550] name[551,558] .[558,559] name[559,562] ([562,563] name[563,571] ([571,572] string[572,575|573,574]="a" ,[575,576] {[577,578] name[579,580] :[580,581] num[582,583] }[584,585] )[585,586] )[586,587] ;[587,588] end=589
```

## parses: tree

```
Program[0,589] sourceType="module"
  body[0]: FunctionDeclaration[81,216]
    id: Identifier[90,95] name="moved"
    params[0]: Identifier[96,99] name="key"
    params[1]: Identifier[101,104] name="obj"
    body: BlockStatement[106,216]
      body[0]: VariableDeclaration[109,159] kind="var"
        declarations: VariableDeclarator[113,158]
          id: Identifier[113,114] name="o"
          init: ObjectExpression[117,158]
            properties: Property[119,156] kind="init"
              key: Identifier[119,120] name="p"
              value: FunctionExpression[122,156]
                body: BlockStatement[134,156]
                  body: ReturnStatement[136,154]
                    argument: BinaryExpression[143,153] operator="in"
                      left: Identifier[143,146] name="key"
                      right: Identifier[150,153] name="obj"
      body[1]: ForStatement[161,203]
        init: VariableDeclaration[166,183] kind="var"
          declarations: VariableDeclarator[170,183]
            id: Identifier[170,175] name="found"
            init: CallExpression[178,183]
              callee: MemberExpression[178,181]
                object: Identifier[178,179] name="o"
                property: Identifier[180,181] name="p"
        test: Identifier[185,190] name="found"
        body: ReturnStatement[194,203]
          argument: Literal[201,202] value=1 raw="1"
      body[2]: ReturnStatement[205,214]
        argument: Literal[212,213] value=0 raw="0"
  body[1]: ExpressionStatement[217,251]
    expression: CallExpression[217,250]
      callee: MemberExpression[217,228]
        object: Identifier[217,224] name="console"
        property: Identifier[225,228] name="log"
      arguments: CallExpression[229,249]
        callee: Identifier[229,234] name="moved"
        arguments[0]: Literal[235,238] value="a" raw="\"a\""
        arguments[1]: ObjectExpression[240,248]
          properties: Property[242,246] kind="init"
            key: Identifier[242,243] name="a"
            value: Literal[245,246] value=1 raw="1"
  body[2]: FunctionDeclaration[252,370]
    id: Identifier[261,268] name="invoked"
    params[0]: Identifier[269,272] name="key"
    params[1]: Identifier[274,277] name="obj"
    body: BlockStatement[279,370]
      body[0]: ForStatement[282,357]
        init: VariableDeclaration[287,337] kind="var"
          declarations: VariableDeclarator[291,337]
            id: Identifier[291,296] name="found"
            init: CallExpression[299,337]
              callee: FunctionExpression[300,334]
                body: BlockStatement[312,334]
                  body: ReturnStatement[314,332]
                    argument: BinaryExpression[321,331] operator="in"
                      left: Identifier[321,324] name="key"
                      right: Identifier[328,331] name="obj"
        test: Identifier[339,344] name="found"
        body: ReturnStatement[348,357]
          argument: Literal[355,356] value=1 raw="1"
      body[1]: ReturnStatement[359,368]
        argument: Literal[366,367] value=0 raw="0"
  body[3]: ExpressionStatement[371,407]
    expression: CallExpression[371,406]
      callee: MemberExpression[371,382]
        object: Identifier[371,378] name="console"
        property: Identifier[379,382] name="log"
      arguments: CallExpression[383,405]
        callee: Identifier[383,390] name="invoked"
        arguments[0]: Literal[391,394] value="b" raw="\"b\""
        arguments[1]: ObjectExpression[396,404]
          properties: Property[398,402] kind="init"
            key: Identifier[398,399] name="a"
            value: Literal[401,402] value=1 raw="1"
  body[4]: VariableDeclaration[408,417] kind="var"
    declarations: VariableDeclarator[412,416]
      id: Identifier[412,416] name="seen"
  body[5]: FunctionDeclaration[418,550]
    id: Identifier[427,435] name="prefixed"
    params[0]: Identifier[436,439] name="key"
    params[1]: Identifier[441,444] name="obj"
    body: BlockStatement[446,550]
      body[0]: ForStatement[449,537]
        init: VariableDeclaration[454,514] kind="var"
          declarations: VariableDeclarator[458,514]
            id: Identifier[458,463] name="found"
            init: CallExpression[466,514]
              callee: FunctionExpression[467,511]
                body: BlockStatement[479,511]
                  body[0]: ExpressionStatement[481,499]
                    expression: AssignmentExpression[481,498] operator="="
                      left: Identifier[481,485] name="seen"
                      right: BinaryExpression[488,498] operator="in"
                        left: Identifier[488,491] name="key"
                        right: Identifier[495,498] name="obj"
                  body[1]: ReturnStatement[500,509]
                    argument: Literal[507,508] value=1 raw="1"
        test: Identifier[516,521] name="found"
        body: ReturnStatement[525,537]
          argument: Identifier[532,536] name="seen"
      body[1]: ReturnStatement[539,548]
        argument: Literal[546,547] value=0 raw="0"
  body[6]: ExpressionStatement[551,588]
    expression: CallExpression[551,587]
      callee: MemberExpression[551,562]
        object: Identifier[551,558] name="console"
        property: Identifier[559,562] name="log"
      arguments: CallExpression[563,586]
        callee: Identifier[563,571] name="prefixed"
        arguments[0]: Literal[572,575] value="a" raw="\"a\""
        arguments[1]: ObjectExpression[577,585]
          properties: Property[579,583] kind="init"
            key: Identifier[579,580] name="a"
            value: Literal[582,583] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function moved(key, obj) {
  var o =
    {
      p: function() {
        return key in obj;
      }
    };
  for (var found = o.p(); found;) return 1;
  return 0;
}
console.log(moved("a", { a: 1 }));
function invoked(key, obj) {
  for (
    var found =
      function() {
        return key in obj;
      }(); found;
  ) return 1;
  return 0;
}
console.log(invoked("b", { a: 1 }));
var seen;
function prefixed(key, obj) {
  for (
    var found =
      function() {
        seen = key in obj;
        return 1;
      }(); found;
  ) return seen;
  return 0;
}
console.log(prefixed("a", { a: 1 }));
```

## prints {"mode":"minify"}: code

```
function moved(key,obj){var o={p:function(){return key in obj}};for(var found=o.p();found;)return 1;return 0}console.log(moved("a",{a:1}));function invoked(key,obj){for(var found=function(){return key in obj}();found;)return 1;return 0}console.log(invoked("b",{a:1}));var seen;function prefixed(key,obj){for(var found=function(){seen=key in obj;return 1}();found;)return seen;return 0}console.log(prefixed("a",{a:1}));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(function(obj){for(var found=("a"in obj);found;)return 1;return 0}({a:1})),console.log(function(obj){for(var found=("b"in obj);found;)return 1;return 0}({a:1}));var seen;console.log(function(obj){for(var found=(seen="a"in obj,1);found;)return seen;return 0}({a:1}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function moved(key,obj){for(var found=(key in obj);found;)return 1;return 0}console.log(moved("a",{a:1}));function invoked(key,obj){for(var found=(key in obj);found;)return 1;return 0}console.log(invoked("b",{a:1}));var seen;function prefixed(key,obj){for(var found=(seen=key in obj,1);found;)return seen;return 0}console.log(prefixed("a",{a:1}));
```

## prints {"mode":"copy"}: code

```
// An `in` a reduced call returns keeps its parentheses in a `for` head's start.
function moved(key, obj) {
	var o = { p: function () { return key in obj; } };
	for (var found = o.p(); found; ) return 1;
	return 0;
}
console.log(moved("a", { a: 1 }));
function invoked(key, obj) {
	for (var found = (function () { return key in obj; })(); found; ) return 1;
	return 0;
}
console.log(invoked("b", { a: 1 }));
var seen;
function prefixed(key, obj) {
	for (var found = (function () { seen = key in obj; return 1; })(); found; ) return seen;
	return 0;
}
console.log(prefixed("a", { a: 1 }));

```
