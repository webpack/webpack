## tokenizes: tokens

```
!/~[0,1] ([1,2] function[2,10] ([11,12] name[12,17] ,[17,18] ...[19,22] name[22,26] )[26,27] {[28,29] name[31,38] .[38,39] name[39,42] ([42,43] name[43,47] .[47,48] name[48,54] ,[54,55] name[56,61] .[61,62] name[62,69] ([69,70] name[70,74] )[74,75] )[75,76] ;[76,77] }[78,79] )[79,80] ([80,81] )[81,82] ;[82,83] !/~[85,86] ([86,87] function[87,95] ([96,97] ...[97,100] name[100,104] )[104,105] {[106,107] name[109,116] .[116,117] name[117,120] ([120,121] name[121,125] .[125,126] name[126,135] ([135,136] name[136,140] )[140,141] )[141,142] ;[142,143] }[144,145] )[145,146] ([146,147] )[147,148] ;[148,149] var[151,154] name[155,159] =[160,161] ([162,163] function[163,171] ([172,173] ...[173,176] name[176,180] )[180,181] {[182,183] var[185,188] name[189,193] =[194,195] function[196,204] ([205,206] )[206,207] {[208,209] return[212,218] name[219,223] ;[223,224] }[226,227] ;[227,228] return[230,236] name[237,241] ([241,242] )[242,243] ==/!=/===/!==[244,247] name[248,252] ([252,253] )[253,254] ;[254,255] }[256,257] )[257,258] ([258,259] )[259,260] ;[260,261] name[262,269] .[269,270] name[270,273] ([273,274] name[274,278] )[278,279] ;[279,280] !/~[282,283] ([283,284] function[284,292] ([293,294] ...[294,297] name[297,301] )[301,302] {[303,304] var[306,309] name[310,314] =[315,316] [[317,318] ][318,319] ;[319,320] for[322,325] ([326,327] var[327,330] name[331,336] =[337,338] num[339,340] ;[340,341] name[342,347] </>/<=/>=[348,349] num[350,351] ;[351,352] name[353,358] ++/--[358,360] )[360,361] name[362,366] .[366,367] name[367,371] ([371,372] name[372,376] )[376,377] ;[377,378] name[380,387] .[387,388] name[388,391] ([391,392] name[392,396] [[396,397] num[397,398] ][398,399] ==/!=/===/!==[400,403] name[404,408] [[408,409] num[409,410] ][410,411] )[411,412] ;[412,413] }[414,415] )[415,416] ([416,417] )[417,418] ;[418,419] !/~[421,422] ([422,423] function[423,431] ([432,433] ...[433,436] name[436,440] )[440,441] {[442,443] name[445,452] .[452,453] name[453,456] ([456,457] name[457,461] .[461,462] name[462,471] ([471,472] {[472,473] name[474,478] :[478,479] name[480,484] }[485,486] )[486,487] ,[487,488] name[489,493] )[493,494] ;[494,495] }[496,497] )[497,498] ([498,499] )[499,500] ;[500,501] !/~[503,504] ([504,505] function[505,513] ([514,515] ...[515,518] name[518,522] )[522,523] {[524,525] name[527,531] .[531,532] name[532,536] ([536,537] num[537,538] )[538,539] ;[539,540] name[542,549] .[549,550] name[550,553] ([553,554] name[554,558] .[558,559] name[559,563] ([563,564] )[564,565] )[565,566] ;[566,567] }[568,569] )[569,570] ([570,571] )[571,572] ;[572,573] end=574
```

## parses: tree

```
Program[0,574] sourceType="module"
  body[0]: ExpressionStatement[0,83]
    expression: UnaryExpression[0,82] prefix operator="!"
      argument: CallExpression[1,82]
        callee: FunctionExpression[2,79]
          params[0]: Identifier[12,17] name="first"
          params[1]: RestElement[19,26]
            argument: Identifier[22,26] name="rest"
          body: BlockStatement[28,79]
            body: ExpressionStatement[31,77]
              expression: CallExpression[31,76]
                callee: MemberExpression[31,42]
                  object: Identifier[31,38] name="console"
                  property: Identifier[39,42] name="log"
                arguments[0]: MemberExpression[43,54]
                  object: Identifier[43,47] name="rest"
                  property: Identifier[48,54] name="length"
                arguments[1]: CallExpression[56,75]
                  callee: MemberExpression[56,69]
                    object: Identifier[56,61] name="Array"
                    property: Identifier[62,69] name="isArray"
                  arguments: Identifier[70,74] name="rest"
  body[1]: ExpressionStatement[85,149]
    expression: UnaryExpression[85,148] prefix operator="!"
      argument: CallExpression[86,148]
        callee: FunctionExpression[87,145]
          params: RestElement[97,104]
            argument: Identifier[100,104] name="rest"
          body: BlockStatement[106,145]
            body: ExpressionStatement[109,143]
              expression: CallExpression[109,142]
                callee: MemberExpression[109,120]
                  object: Identifier[109,116] name="console"
                  property: Identifier[117,120] name="log"
                arguments: CallExpression[121,141]
                  callee: MemberExpression[121,135]
                    object: Identifier[121,125] name="JSON"
                    property: Identifier[126,135] name="stringify"
                  arguments: Identifier[136,140] name="rest"
  body[2]: VariableDeclaration[151,261] kind="var"
    declarations: VariableDeclarator[155,260]
      id: Identifier[155,159] name="same"
      init: CallExpression[162,260]
        callee: FunctionExpression[163,257]
          params: RestElement[173,180]
            argument: Identifier[176,180] name="rest"
          body: BlockStatement[182,257]
            body[0]: VariableDeclaration[185,228] kind="var"
              declarations: VariableDeclarator[189,227]
                id: Identifier[189,193] name="read"
                init: FunctionExpression[196,227]
                  body: BlockStatement[208,227]
                    body: ReturnStatement[212,224]
                      argument: Identifier[219,223] name="rest"
            body[1]: ReturnStatement[230,255]
              argument: BinaryExpression[237,254] operator="==="
                left: CallExpression[237,243]
                  callee: Identifier[237,241] name="read"
                right: CallExpression[248,254]
                  callee: Identifier[248,252] name="read"
  body[3]: ExpressionStatement[262,280]
    expression: CallExpression[262,279]
      callee: MemberExpression[262,273]
        object: Identifier[262,269] name="console"
        property: Identifier[270,273] name="log"
      arguments: Identifier[274,278] name="same"
  body[4]: ExpressionStatement[282,419]
    expression: UnaryExpression[282,418] prefix operator="!"
      argument: CallExpression[283,418]
        callee: FunctionExpression[284,415]
          params: RestElement[294,301]
            argument: Identifier[297,301] name="rest"
          body: BlockStatement[303,415]
            body[0]: VariableDeclaration[306,320] kind="var"
              declarations: VariableDeclarator[310,319]
                id: Identifier[310,314] name="seen"
                init: ArrayExpression[317,319]
            body[1]: ForStatement[322,378]
              init: VariableDeclaration[327,340] kind="var"
                declarations: VariableDeclarator[331,340]
                  id: Identifier[331,336] name="index"
                  init: Literal[339,340] value=0 raw="0"
              test: BinaryExpression[342,351] operator="<"
                left: Identifier[342,347] name="index"
                right: Literal[350,351] value=2 raw="2"
              update: UpdateExpression[353,360] operator="++"
                argument: Identifier[353,358] name="index"
              body: ExpressionStatement[362,378]
                expression: CallExpression[362,377]
                  callee: MemberExpression[362,371]
                    object: Identifier[362,366] name="seen"
                    property: Identifier[367,371] name="push"
                  arguments: Identifier[372,376] name="rest"
            body[2]: ExpressionStatement[380,413]
              expression: CallExpression[380,412]
                callee: MemberExpression[380,391]
                  object: Identifier[380,387] name="console"
                  property: Identifier[388,391] name="log"
                arguments: BinaryExpression[392,411] operator="==="
                  left: MemberExpression[392,399] computed
                    object: Identifier[392,396] name="seen"
                    property: Literal[397,398] value=0 raw="0"
                  right: MemberExpression[404,411] computed
                    object: Identifier[404,408] name="seen"
                    property: Literal[409,410] value=1 raw="1"
  body[5]: ExpressionStatement[421,501]
    expression: UnaryExpression[421,500] prefix operator="!"
      argument: CallExpression[422,500]
        callee: FunctionExpression[423,497]
          params: RestElement[433,440]
            argument: Identifier[436,440] name="rest"
          body: BlockStatement[442,497]
            body: ExpressionStatement[445,495]
              expression: CallExpression[445,494]
                callee: MemberExpression[445,456]
                  object: Identifier[445,452] name="console"
                  property: Identifier[453,456] name="log"
                arguments[0]: CallExpression[457,487]
                  callee: MemberExpression[457,471]
                    object: Identifier[457,461] name="JSON"
                    property: Identifier[462,471] name="stringify"
                  arguments: ObjectExpression[472,486]
                    properties: Property[474,484] kind="init"
                      key: Identifier[474,478] name="rest"
                      value: Identifier[480,484] name="rest"
                arguments[1]: Identifier[489,493] name="rest"
  body[6]: ExpressionStatement[503,573]
    expression: UnaryExpression[503,572] prefix operator="!"
      argument: CallExpression[504,572]
        callee: FunctionExpression[505,569]
          params: RestElement[515,522]
            argument: Identifier[518,522] name="rest"
          body: BlockStatement[524,569]
            body[0]: ExpressionStatement[527,540]
              expression: CallExpression[527,539]
                callee: MemberExpression[527,536]
                  object: Identifier[527,531] name="rest"
                  property: Identifier[532,536] name="push"
                arguments: Literal[537,538] value=1 raw="1"
            body[1]: ExpressionStatement[542,567]
              expression: CallExpression[542,566]
                callee: MemberExpression[542,553]
                  object: Identifier[542,549] name="console"
                  property: Identifier[550,553] name="log"
                arguments: CallExpression[554,565]
                  callee: MemberExpression[554,563]
                    object: Identifier[554,558] name="rest"
                    property: Identifier[559,563] name="join"
```

## prints {"mode":"beautify"}: code

```
!function(first, ...rest) {
  console.log(rest.length, Array.isArray(rest));
}();
!function(...rest) {
  console.log(JSON.stringify(rest));
}();
var same =
  function(...rest) {
    var read =
      function() {
        return rest;
      };
    return read() === read();
  }();
console.log(same);
!function(...rest) {
  var seen = [];
  for (var index = 0; index < 2; index++) seen.push(rest);
  console.log(seen[0] === seen[1]);
}();
!function(...rest) {
  console.log(JSON.stringify({ rest: rest }), rest);
}();
!function(...rest) {
  rest.push(1);
  console.log(rest.join());
}();
```

## prints {"mode":"minify"}: code

```
!function(first,...rest){console.log(rest.length,Array.isArray(rest))}();!function(...rest){console.log(JSON.stringify(rest))}();var same=function(...rest){var read=function(){return rest};return read()===read()}();console.log(same);!function(...rest){var seen=[];for(var index=0;index<2;index++)seen.push(rest);console.log(seen[0]===seen[1])}();!function(...rest){console.log(JSON.stringify({rest:rest}),rest)}();!function(...rest){rest.push(1);console.log(rest.join())}();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(0,Array.isArray([])),console.log(JSON.stringify([]));var same=function(...rest){var read=function(){return rest};return read()===read()}();console.log(same),!function(...rest){var seen=[];for(var index=0;index<2;index++)seen.push(rest);console.log(seen[0]===seen[1])}(),!function(...rest){console.log(JSON.stringify({rest:rest}),rest)}(),!function(...rest){rest.push(1),console.log(rest.join())}();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(0,Array.isArray([])),console.log(JSON.stringify([]));var same=function(...rest){var read=function(){return rest};return read()===read()}();console.log(same),!function(...rest){var seen=[];for(var index=0;index<2;index++)seen.push(rest);console.log(seen[0]===seen[1])}(),!function(...rest){console.log(JSON.stringify({rest:rest}),rest)}(),!function(...rest){rest.push(1),console.log(rest.join())}();
```

## prints {"mode":"copy"}: code

```
!(function (first, ...rest) {
	console.log(rest.length, Array.isArray(rest));
})();

!(function (...rest) {
	console.log(JSON.stringify(rest));
})();

var same = (function (...rest) {
	var read = function () {
		return rest;
	};
	return read() === read();
})();
console.log(same);

!(function (...rest) {
	var seen = [];
	for (var index = 0; index < 2; index++) seen.push(rest);
	console.log(seen[0] === seen[1]);
})();

!(function (...rest) {
	console.log(JSON.stringify({ rest: rest }), rest);
})();

!(function (...rest) {
	rest.push(1);
	console.log(rest.join());
})();

```
