## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,17] )[17,18] {[19,20] name[22,25] name[26,30] ;[30,31] return[33,39] ([40,41] name[41,45] =[46,47] name[48,49] .[49,50] name[50,51] )[51,52] ,[52,53] name[54,58] ;[58,59] }[60,61] name[62,69] .[69,70] name[70,73] ([73,74] name[74,80] ([80,81] {[81,82] name[83,84] :[84,85] num[86,87] }[88,89] )[89,90] ,[90,91] name[92,98] ([98,99] {[99,100] name[101,102] :[102,103] num[104,105] }[106,107] )[107,108] )[108,109] ;[109,110] var[111,114] name[115,123] =[124,125] {[126,127] name[129,132] name[133,134] ([134,135] )[135,136] {[137,138] name[141,148] .[148,149] name[149,152] ([152,153] string[153,158|154,157]="get" )[158,159] ;[159,160] return[163,169] num[170,171] ;[171,172] }[174,175] ,[175,176] name[178,179] :[179,180] function[181,189] ([190,191] )[191,192] {[193,194] }[194,195] }[196,197] ;[197,198] function[199,207] name[208,214] ([214,215] name[215,216] )[216,217] {[218,219] var[221,224] name[225,229] ;[229,230] return[232,238] ([239,240] name[240,244] =[245,246] name[247,248] .[248,249] name[249,250] )[250,251] ,[251,252] name[253,257] ;[257,258] }[259,260] name[261,268] .[268,269] name[269,272] ([272,273] name[273,279] ([279,280] name[280,288] )[288,289] ,[289,290] name[291,297] ([297,298] name[298,306] )[306,307] )[307,308] ;[308,309] function[310,318] name[319,325] ([325,326] name[326,327] )[327,328] {[329,330] var[332,335] name[336,340] ;[340,341] return[343,349] ([350,351] name[351,355] =[356,357] name[358,359] .[359,360] name[360,361] )[361,362] ,[362,363] name[364,368] ;[368,369] }[370,371] name[372,379] .[379,380] name[380,383] ([383,384] typeof[384,390] name[391,397] ([397,398] name[398,406] )[406,407] ,[407,408] typeof[409,415] name[416,422] ([422,423] name[423,431] )[431,432] )[432,433] ;[433,434] function[435,443] name[444,451] ([451,452] name[452,453] )[453,454] {[455,456] var[458,461] name[462,466] ;[466,467] function[469,477] name[478,482] ([482,483] )[483,484] {[485,486] return[489,495] name[496,500] ;[500,501] }[503,504] var[506,509] name[510,515] =[516,517] ([518,519] function[519,527] ([528,529] )[529,530] {[531,532] return[535,541] ([542,543] name[543,547] =[548,549] name[550,551] .[551,552] name[552,553] )[553,554] ,[554,555] name[556,560] ;[560,561] }[563,564] )[564,565] ([565,566] )[566,567] ;[567,568] return[570,576] [[577,578] name[578,583] ,[583,584] name[585,589] ([589,590] )[590,591] ][591,592] ;[592,593] }[594,595] name[596,603] .[603,604] name[604,607] ([607,608] name[608,615] ([615,616] {[616,617] name[618,619] :[619,620] num[621,622] }[623,624] )[624,625] ,[625,626] name[627,634] ([634,635] {[635,636] name[637,638] :[638,639] num[640,641] }[642,643] )[643,644] )[644,645] ;[645,646] function[647,655] name[656,664] ([664,665] name[665,666] )[666,667] {[668,669] var[671,674] name[675,679] ;[679,680] try[682,685] {[686,687] return[690,696] ([697,698] name[698,702] =[703,704] name[705,706] .[706,707] name[707,708] )[708,709] ,[709,710] name[711,715] ;[715,716] }[718,719] finally[720,727] {[728,729] name[732,739] .[739,740] name[740,743] ([743,744] string[744,753|745,752]="finally" ,[753,754] name[755,759] )[759,760] ;[760,761] }[763,764] }[765,766] name[767,774] .[774,775] name[775,778] ([778,779] name[779,787] ([787,788] {[788,789] name[790,791] :[791,792] num[793,794] }[795,796] )[796,797] ,[797,798] name[799,807] ([807,808] {[808,809] name[810,811] :[811,812] num[813,814] }[815,816] )[816,817] )[817,818] ;[818,819] end=820
```

## parses: tree

```
Program[0,820] sourceType="module"
  body[0]: FunctionDeclaration[0,61]
    id: Identifier[9,15] name="member"
    params: Identifier[16,17] name="x"
    body: BlockStatement[19,61]
      body[0]: VariableDeclaration[22,31] kind="let"
        declarations: VariableDeclarator[26,30]
          id: Identifier[26,30] name="seen"
      body[1]: ReturnStatement[33,59]
        argument: SequenceExpression[40,58]
          expressions[0]: AssignmentExpression[41,51] operator="="
            left: Identifier[41,45] name="seen"
            right: MemberExpression[48,51]
              object: Identifier[48,49] name="x"
              property: Identifier[50,51] name="y"
          expressions[1]: Identifier[54,58] name="seen"
  body[1]: ExpressionStatement[62,110]
    expression: CallExpression[62,109]
      callee: MemberExpression[62,73]
        object: Identifier[62,69] name="console"
        property: Identifier[70,73] name="log"
      arguments[0]: CallExpression[74,90]
        callee: Identifier[74,80] name="member"
        arguments: ObjectExpression[81,89]
          properties: Property[83,87] kind="init"
            key: Identifier[83,84] name="y"
            value: Literal[86,87] value=1 raw="1"
      arguments[1]: CallExpression[92,108]
        callee: Identifier[92,98] name="member"
        arguments: ObjectExpression[99,107]
          properties: Property[101,105] kind="init"
            key: Identifier[101,102] name="y"
            value: Literal[104,105] value=2 raw="2"
  body[2]: VariableDeclaration[111,198] kind="var"
    declarations: VariableDeclarator[115,197]
      id: Identifier[115,123] name="accessor"
      init: ObjectExpression[126,197]
        properties[0]: Property[129,175] kind="get"
          key: Identifier[133,134] name="p"
          value: FunctionExpression[134,175]
            body: BlockStatement[137,175]
              body[0]: ExpressionStatement[141,160]
                expression: CallExpression[141,159]
                  callee: MemberExpression[141,152]
                    object: Identifier[141,148] name="console"
                    property: Identifier[149,152] name="log"
                  arguments: Literal[153,158] value="get" raw="\"get\""
              body[1]: ReturnStatement[163,172]
                argument: Literal[170,171] value=3 raw="3"
        properties[1]: Property[178,195] kind="init"
          key: Identifier[178,179] name="m"
          value: FunctionExpression[181,195]
            body: BlockStatement[193,195]
  body[3]: FunctionDeclaration[199,260]
    id: Identifier[208,214] name="getter"
    params: Identifier[215,216] name="o"
    body: BlockStatement[218,260]
      body[0]: VariableDeclaration[221,230] kind="var"
        declarations: VariableDeclarator[225,229]
          id: Identifier[225,229] name="seen"
      body[1]: ReturnStatement[232,258]
        argument: SequenceExpression[239,257]
          expressions[0]: AssignmentExpression[240,250] operator="="
            left: Identifier[240,244] name="seen"
            right: MemberExpression[247,250]
              object: Identifier[247,248] name="o"
              property: Identifier[249,250] name="p"
          expressions[1]: Identifier[253,257] name="seen"
  body[4]: ExpressionStatement[261,309]
    expression: CallExpression[261,308]
      callee: MemberExpression[261,272]
        object: Identifier[261,268] name="console"
        property: Identifier[269,272] name="log"
      arguments[0]: CallExpression[273,289]
        callee: Identifier[273,279] name="getter"
        arguments: Identifier[280,288] name="accessor"
      arguments[1]: CallExpression[291,307]
        callee: Identifier[291,297] name="getter"
        arguments: Identifier[298,306] name="accessor"
  body[5]: FunctionDeclaration[310,371]
    id: Identifier[319,325] name="method"
    params: Identifier[326,327] name="o"
    body: BlockStatement[329,371]
      body[0]: VariableDeclaration[332,341] kind="var"
        declarations: VariableDeclarator[336,340]
          id: Identifier[336,340] name="seen"
      body[1]: ReturnStatement[343,369]
        argument: SequenceExpression[350,368]
          expressions[0]: AssignmentExpression[351,361] operator="="
            left: Identifier[351,355] name="seen"
            right: MemberExpression[358,361]
              object: Identifier[358,359] name="o"
              property: Identifier[360,361] name="m"
          expressions[1]: Identifier[364,368] name="seen"
  body[6]: ExpressionStatement[372,434]
    expression: CallExpression[372,433]
      callee: MemberExpression[372,383]
        object: Identifier[372,379] name="console"
        property: Identifier[380,383] name="log"
      arguments[0]: UnaryExpression[384,407] prefix operator="typeof"
        argument: CallExpression[391,407]
          callee: Identifier[391,397] name="method"
          arguments: Identifier[398,406] name="accessor"
      arguments[1]: UnaryExpression[409,432] prefix operator="typeof"
        argument: CallExpression[416,432]
          callee: Identifier[416,422] name="method"
          arguments: Identifier[423,431] name="accessor"
  body[7]: FunctionDeclaration[435,595]
    id: Identifier[444,451] name="closure"
    params: Identifier[452,453] name="x"
    body: BlockStatement[455,595]
      body[0]: VariableDeclaration[458,467] kind="var"
        declarations: VariableDeclarator[462,466]
          id: Identifier[462,466] name="seen"
      body[1]: FunctionDeclaration[469,504]
        id: Identifier[478,482] name="read"
        body: BlockStatement[485,504]
          body: ReturnStatement[489,501]
            argument: Identifier[496,500] name="seen"
      body[2]: VariableDeclaration[506,568] kind="var"
        declarations: VariableDeclarator[510,567]
          id: Identifier[510,515] name="value"
          init: CallExpression[518,567]
            callee: FunctionExpression[519,564]
              body: BlockStatement[531,564]
                body: ReturnStatement[535,561]
                  argument: SequenceExpression[542,560]
                    expressions[0]: AssignmentExpression[543,553] operator="="
                      left: Identifier[543,547] name="seen"
                      right: MemberExpression[550,553]
                        object: Identifier[550,551] name="x"
                        property: Identifier[552,553] name="y"
                    expressions[1]: Identifier[556,560] name="seen"
      body[3]: ReturnStatement[570,593]
        argument: ArrayExpression[577,592]
          elements[0]: Identifier[578,583] name="value"
          elements[1]: CallExpression[585,591]
            callee: Identifier[585,589] name="read"
  body[8]: ExpressionStatement[596,646]
    expression: CallExpression[596,645]
      callee: MemberExpression[596,607]
        object: Identifier[596,603] name="console"
        property: Identifier[604,607] name="log"
      arguments[0]: CallExpression[608,625]
        callee: Identifier[608,615] name="closure"
        arguments: ObjectExpression[616,624]
          properties: Property[618,622] kind="init"
            key: Identifier[618,619] name="y"
            value: Literal[621,622] value=4 raw="4"
      arguments[1]: CallExpression[627,644]
        callee: Identifier[627,634] name="closure"
        arguments: ObjectExpression[635,643]
          properties: Property[637,641] kind="init"
            key: Identifier[637,638] name="y"
            value: Literal[640,641] value=5 raw="5"
  body[9]: FunctionDeclaration[647,766]
    id: Identifier[656,664] name="finished"
    params: Identifier[665,666] name="x"
    body: BlockStatement[668,766]
      body[0]: VariableDeclaration[671,680] kind="var"
        declarations: VariableDeclarator[675,679]
          id: Identifier[675,679] name="seen"
      body[1]: TryStatement[682,764]
        block: BlockStatement[686,719]
          body: ReturnStatement[690,716]
            argument: SequenceExpression[697,715]
              expressions[0]: AssignmentExpression[698,708] operator="="
                left: Identifier[698,702] name="seen"
                right: MemberExpression[705,708]
                  object: Identifier[705,706] name="x"
                  property: Identifier[707,708] name="y"
              expressions[1]: Identifier[711,715] name="seen"
        finalizer: BlockStatement[728,764]
          body: ExpressionStatement[732,761]
            expression: CallExpression[732,760]
              callee: MemberExpression[732,743]
                object: Identifier[732,739] name="console"
                property: Identifier[740,743] name="log"
              arguments[0]: Literal[744,753] value="finally" raw="\"finally\""
              arguments[1]: Identifier[755,759] name="seen"
  body[10]: ExpressionStatement[767,819]
    expression: CallExpression[767,818]
      callee: MemberExpression[767,778]
        object: Identifier[767,774] name="console"
        property: Identifier[775,778] name="log"
      arguments[0]: CallExpression[779,797]
        callee: Identifier[779,787] name="finished"
        arguments: ObjectExpression[788,796]
          properties: Property[790,794] kind="init"
            key: Identifier[790,791] name="y"
            value: Literal[793,794] value=6 raw="6"
      arguments[1]: CallExpression[799,817]
        callee: Identifier[799,807] name="finished"
        arguments: ObjectExpression[808,816]
          properties: Property[810,814] kind="init"
            key: Identifier[810,811] name="y"
            value: Literal[813,814] value=7 raw="7"
```

## prints {"mode":"beautify"}: code

```
function member(x) {
  let seen;
  return seen = x.y, seen;
}
console.log(member({ y: 1 }), member({ y: 2 }));
var accessor =
  {
    get p() {
      console.log("get");
      return 3;
    },
    m: function() {}
  };
function getter(o) {
  var seen;
  return seen = o.p, seen;
}
console.log(getter(accessor), getter(accessor));
function method(o) {
  var seen;
  return seen = o.m, seen;
}
console.log(typeof method(accessor), typeof method(accessor));
function closure(x) {
  var seen;
  function read() {
    return seen;
  }
  var value =
    function() {
      return seen = x.y, seen;
    }();
  return [value, read()];
}
console.log(closure({ y: 4 }), closure({ y: 5 }));
function finished(x) {
  var seen;
  try {
    return seen = x.y, seen;
  } finally {
    console.log("finally", seen);
  }
}
console.log(finished({ y: 6 }), finished({ y: 7 }));
```

## prints {"mode":"minify"}: code

```
function member(x){let seen;return seen=x.y,seen}console.log(member({y:1}),member({y:2}));var accessor={get p(){console.log("get");return 3},m:function(){}};function getter(o){var seen;return seen=o.p,seen}console.log(getter(accessor),getter(accessor));function method(o){var seen;return seen=o.m,seen}console.log(typeof method(accessor),typeof method(accessor));function closure(x){var seen;function read(){return seen}var value=function(){return seen=x.y,seen}();return[value,read()]}console.log(closure({y:4}),closure({y:5}));function finished(x){var seen;try{return seen=x.y,seen}finally{console.log("finally",seen)}}console.log(finished({y:6}),finished({y:7}));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function member(x){return x.y}console.log(member({y:1}),member({y:2}));var accessor={get p(){return console.log("get"),3},m:function(){}};function getter(o){return o.p}console.log(getter(accessor),getter(accessor));function method(o){return o.m}console.log(typeof method(accessor),typeof method(accessor));function closure(x){var seen;return[seen=x.y,seen]}console.log(closure({y:4}),closure({y:5}));function finished(x){var seen;try{return seen=x.y}finally{console.log("finally",seen)}}console.log(finished({y:6}),finished({y:7}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function member(x){return x.y}console.log(member({y:1}),member({y:2}));var accessor={get p(){return console.log("get"),3},m:function(){}};function getter(o){return o.p}console.log(getter(accessor),getter(accessor));function method(o){return o.m}console.log(typeof method(accessor),typeof method(accessor));function closure(x){var seen;return[seen=x.y,seen]}console.log(closure({y:4}),closure({y:5}));function finished(x){var seen;try{return seen=x.y}finally{console.log("finally",seen)}}console.log(finished({y:6}),finished({y:7}));
```

## prints {"mode":"copy"}: code

```
function member(x) {
	let seen;
	return (seen = x.y), seen;
}
console.log(member({ y: 1 }), member({ y: 2 }));
var accessor = {
	get p() {
		console.log("get");
		return 3;
	},
	m: function () {}
};
function getter(o) {
	var seen;
	return (seen = o.p), seen;
}
console.log(getter(accessor), getter(accessor));
function method(o) {
	var seen;
	return (seen = o.m), seen;
}
console.log(typeof method(accessor), typeof method(accessor));
function closure(x) {
	var seen;
	function read() {
		return seen;
	}
	var value = (function () {
		return (seen = x.y), seen;
	})();
	return [value, read()];
}
console.log(closure({ y: 4 }), closure({ y: 5 }));
function finished(x) {
	var seen;
	try {
		return (seen = x.y), seen;
	} finally {
		console.log("finally", seen);
	}
}
console.log(finished({ y: 6 }), finished({ y: 7 }));

```
