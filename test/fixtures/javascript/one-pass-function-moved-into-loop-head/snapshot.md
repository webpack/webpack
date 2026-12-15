## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] ][12,13] ;[13,14] ([15,16] function[16,24] ([25,26] )[26,27] {[28,29] for[31,34] ([35,36] var[36,39] name[40,43] in[44,46] name[47,51] ([51,52] {[52,53] name[54,55] :[55,56] num[57,58] ,[58,59] name[60,61] :[61,62] num[63,64] }[65,66] )[66,67] )[67,68] name[69,73] .[73,74] name[74,78] ([78,79] name[79,82] )[82,83] ;[83,84] function[86,94] name[95,99] ([99,100] name[100,106] )[106,107] {[108,109] name[112,116] .[116,117] name[117,121] ([121,122] string[122,128|123,127]="made" )[128,129] ;[129,130] return[133,139] name[140,146] ;[146,147] }[149,150] }[151,152] )[152,153] ([153,154] )[154,155] ;[155,156] ([157,158] function[158,166] ([167,168] )[168,169] {[170,171] var[173,176] name[177,182] =[183,184] function[185,193] ([194,195] name[195,199] )[199,200] {[201,202] return[205,211] name[212,216] .[216,217] name[217,223] ([223,224] name[224,228] )[228,229] ;[229,230] }[232,233] ;[233,234] for[236,239] ([240,241] var[241,244] name[245,246] =[247,248] num[249,250] ,[250,251] name[252,256] =[257,258] name[259,264] ([264,265] [[265,266] num[266,267] ][267,268] )[268,269] ;[269,270] name[271,272] </>/<=/>=[273,274] name[275,279] .[279,280] name[280,286] ;[286,287] name[288,289] ++/--[289,291] )[291,292] name[293,297] .[297,298] name[298,302] ([302,303] name[303,307] [[307,308] name[308,309] ][309,310] )[310,311] ;[311,312] }[313,314] )[314,315] ([315,316] )[316,317] ;[317,318] ([319,320] function[320,328] ([329,330] )[330,331] {[332,333] function[335,343] name[344,345] ([345,346] )[346,347] {[348,349] }[349,350] for[352,355] ([356,357] var[357,360] name[361,362] =[363,364] num[365,366] ;[366,367] name[368,369] </>/<=/>=[370,371] num[372,373] ;[373,374] name[375,376] ++/--[376,378] )[378,379] {[380,381] for[384,387] ([388,389] var[389,392] name[393,397] name[398,400] [[401,402] name[402,403] ][403,404] )[404,405] name[406,410] .[410,411] name[411,415] ([415,416] name[416,420] )[420,421] ;[421,422] }[424,425] name[427,434] .[434,435] name[435,438] ([438,439] name[439,443] .[443,444] name[444,449] ([449,450] num[450,451] ,[451,452] num[453,454] )[454,455] .[455,456] name[456,460] ([460,461] )[461,462] ,[462,463] name[464,468] [[468,469] num[469,470] ][470,471] ==/!=/===/!==[472,475] name[476,480] [[480,481] num[481,482] ][482,483] )[483,484] ;[484,485] }[486,487] )[487,488] ([488,489] )[489,490] ;[490,491] end=492
```

## parses: tree

```
Program[0,492] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[11,13]
  body[1]: ExpressionStatement[15,156]
    expression: CallExpression[15,155]
      callee: FunctionExpression[16,152]
        body: BlockStatement[28,152]
          body[0]: ForInStatement[31,84]
            left: VariableDeclaration[36,43] kind="var"
              declarations: VariableDeclarator[40,43]
                id: Identifier[40,43] name="key"
            right: CallExpression[47,67]
              callee: Identifier[47,51] name="make"
              arguments: ObjectExpression[52,66]
                properties[0]: Property[54,58] kind="init"
                  key: Identifier[54,55] name="a"
                  value: Literal[57,58] value=1 raw="1"
                properties[1]: Property[60,64] kind="init"
                  key: Identifier[60,61] name="b"
                  value: Literal[63,64] value=2 raw="2"
            body: ExpressionStatement[69,84]
              expression: CallExpression[69,83]
                callee: MemberExpression[69,78]
                  object: Identifier[69,73] name="seen"
                  property: Identifier[74,78] name="push"
                arguments: Identifier[79,82] name="key"
          body[1]: FunctionDeclaration[86,150]
            id: Identifier[95,99] name="make"
            params: Identifier[100,106] name="object"
            body: BlockStatement[108,150]
              body[0]: ExpressionStatement[112,130]
                expression: CallExpression[112,129]
                  callee: MemberExpression[112,121]
                    object: Identifier[112,116] name="seen"
                    property: Identifier[117,121] name="push"
                  arguments: Literal[122,128] value="made" raw="\"made\""
              body[1]: ReturnStatement[133,147]
                argument: Identifier[140,146] name="object"
  body[2]: ExpressionStatement[157,318]
    expression: CallExpression[157,317]
      callee: FunctionExpression[158,314]
        body: BlockStatement[170,314]
          body[0]: VariableDeclaration[173,234] kind="var"
            declarations: VariableDeclarator[177,233]
              id: Identifier[177,182] name="twice"
              init: FunctionExpression[185,233]
                params: Identifier[195,199] name="list"
                body: BlockStatement[201,233]
                  body: ReturnStatement[205,230]
                    argument: CallExpression[212,229]
                      callee: MemberExpression[212,223]
                        object: Identifier[212,216] name="list"
                        property: Identifier[217,223] name="concat"
                      arguments: Identifier[224,228] name="list"
          body[1]: ForStatement[236,312]
            init: VariableDeclaration[241,269] kind="var"
              declarations[0]: VariableDeclarator[245,250]
                id: Identifier[245,246] name="i"
                init: Literal[249,250] value=0 raw="0"
              declarations[1]: VariableDeclarator[252,269]
                id: Identifier[252,256] name="list"
                init: CallExpression[259,269]
                  callee: Identifier[259,264] name="twice"
                  arguments: ArrayExpression[265,268]
                    elements: Literal[266,267] value=1 raw="1"
            test: BinaryExpression[271,286] operator="<"
              left: Identifier[271,272] name="i"
              right: MemberExpression[275,286]
                object: Identifier[275,279] name="list"
                property: Identifier[280,286] name="length"
            update: UpdateExpression[288,291] operator="++"
              argument: Identifier[288,289] name="i"
            body: ExpressionStatement[293,312]
              expression: CallExpression[293,311]
                callee: MemberExpression[293,302]
                  object: Identifier[293,297] name="seen"
                  property: Identifier[298,302] name="push"
                arguments: MemberExpression[303,310] computed
                  object: Identifier[303,307] name="list"
                  property: Identifier[308,309] name="i"
  body[3]: ExpressionStatement[319,491]
    expression: CallExpression[319,490]
      callee: FunctionExpression[320,487]
        body: BlockStatement[332,487]
          body[0]: FunctionDeclaration[335,350]
            id: Identifier[344,345] name="f"
            body: BlockStatement[348,350]
          body[1]: ForStatement[352,425]
            init: VariableDeclaration[357,366] kind="var"
              declarations: VariableDeclarator[361,366]
                id: Identifier[361,362] name="j"
                init: Literal[365,366] value=0 raw="0"
            test: BinaryExpression[368,373] operator="<"
              left: Identifier[368,369] name="j"
              right: Literal[372,373] value=2 raw="2"
            update: UpdateExpression[375,378] operator="++"
              argument: Identifier[375,376] name="j"
            body: BlockStatement[380,425]
              body: ForOfStatement[384,422]
                left: VariableDeclaration[389,397] kind="var"
                  declarations: VariableDeclarator[393,397]
                    id: Identifier[393,397] name="item"
                right: ArrayExpression[401,404]
                  elements: Identifier[402,403] name="f"
                body: ExpressionStatement[406,422]
                  expression: CallExpression[406,421]
                    callee: MemberExpression[406,415]
                      object: Identifier[406,410] name="seen"
                      property: Identifier[411,415] name="push"
                    arguments: Identifier[416,420] name="item"
          body[2]: ExpressionStatement[427,485]
            expression: CallExpression[427,484]
              callee: MemberExpression[427,438]
                object: Identifier[427,434] name="console"
                property: Identifier[435,438] name="log"
              arguments[0]: CallExpression[439,462]
                callee: MemberExpression[439,460]
                  object: CallExpression[439,455]
                    callee: MemberExpression[439,449]
                      object: Identifier[439,443] name="seen"
                      property: Identifier[444,449] name="slice"
                    arguments[0]: Literal[450,451] value=0 raw="0"
                    arguments[1]: Literal[453,454] value=5 raw="5"
                  property: Identifier[456,460] name="join"
              arguments[1]: BinaryExpression[464,483] operator="==="
                left: MemberExpression[464,471] computed
                  object: Identifier[464,468] name="seen"
                  property: Literal[469,470] value=5 raw="5"
                right: MemberExpression[476,483] computed
                  object: Identifier[476,480] name="seen"
                  property: Literal[481,482] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
(
  function() {
    for (var key in make({ a: 1, b: 2 })) seen.push(key);
    function make(object) {
      seen.push("made");
      return object;
    }
  }
)();
(
  function() {
    var twice =
      function(list) {
        return list.concat(list);
      };
    for (var i = 0, list = twice([1]); i < list.length; i++) seen.push(list[i]);
  }
)();
(
  function() {
    function f() {}
    for (var j = 0; j < 2; j++) {
      for (var item of [f]) seen.push(item);
    }
    console.log(seen.slice(0, 5).join(), seen[5] === seen[6]);
  }
)();
```

## prints {"mode":"minify"}: code

```
var seen=[];(function(){for(var key in make({a:1,b:2}))seen.push(key);function make(object){seen.push("made");return object}})();(function(){var twice=function(list){return list.concat(list)};for(var i=0,list=twice([1]);i<list.length;i++)seen.push(list[i])})();(function(){function f(){}for(var j=0;j<2;j++){for(var item of[f])seen.push(item)}console.log(seen.slice(0,5).join(),seen[5]===seen[6])})();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var seen=[];for(var key in seen.push("made"),{a:1,b:2})seen.push(key);for(var i=0,list=function(list){return list.concat(list)}([1]);i<list.length;i++)seen.push(list[i]);(function(){function f(){}for(var j=0;j<2;j++)for(var item of[f])seen.push(item);console.log(seen.slice(0,5).join(),seen[5]===seen[6])})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[];(function(){for(var key in seen.push("made"),{a:1,b:2})seen.push(key)})();(function(){for(var i=0,list=function(list){return list.concat(list)}([1]);i<list.length;i++)seen.push(list[i])})();(function(){function f(){}for(var j=0;j<2;j++)for(var item of[f])seen.push(item);console.log(seen.slice(0,5).join(),seen[5]===seen[6])})();
```

## prints {"mode":"copy"}: code

```
var seen = [];
(function () {
	for (var key in make({ a: 1, b: 2 })) seen.push(key);
	function make(object) {
		seen.push("made");
		return object;
	}
})();
(function () {
	var twice = function (list) {
		return list.concat(list);
	};
	for (var i = 0, list = twice([1]); i < list.length; i++) seen.push(list[i]);
})();
(function () {
	function f() {}
	for (var j = 0; j < 2; j++) {
		for (var item of [f]) seen.push(item);
	}
	console.log(seen.slice(0, 5).join(), seen[5] === seen[6]);
})();

```
