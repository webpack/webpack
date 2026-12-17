## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,29] ([29,30] )[30,31] {[32,33] return[35,41] name[42,47] ++/--[47,49] </>/<=/>=[50,51] num[52,53] ;[53,54] }[55,56] function[57,65] name[66,74] ([74,75] name[75,78] )[78,79] {[80,81] for[83,86] ([87,88] var[91,94] name[95,96] =[97,98] ([99,100] function[100,108] ([109,110] )[110,111] {[112,113] if[117,119] ([120,121] string[121,124|122,123]="p" in[125,127] name[128,131] )[131,132] return[133,139] num[140,141] ;[141,142] return[146,152] num[153,154] ;[154,155] }[158,159] )[159,160] ([160,161] )[161,162] ;[162,163] name[166,171] ([171,172] )[172,173] ;[173,174] )[177,178] name[181,182] ++/--[182,184] ;[184,185] return[187,193] name[194,195] ;[195,196] }[197,198] function[199,207] name[208,216] ([216,217] name[217,220] )[220,221] {[222,223] var[225,228] name[229,230] ;[230,231] for[233,236] ([237,238] name[241,242] =[243,244] ([245,246] function[246,254] ([255,256] )[256,257] {[258,259] if[263,265] ([266,267] string[267,270|268,269]="p" in[271,273] name[274,277] )[277,278] return[279,285] num[286,287] ;[287,288] return[292,298] num[299,300] ;[300,301] }[304,305] )[305,306] ([306,307] )[307,308] ;[308,309] name[312,317] ([317,318] )[318,319] ;[319,320] )[323,324] name[327,328] ++/--[328,330] ;[330,331] return[333,339] name[340,341] ;[341,342] }[343,344] function[345,353] name[354,360] ([360,361] name[361,362] ,[362,363] name[364,365] )[365,366] {[367,368] if[370,372] ([373,374] name[374,375] )[375,376] return[377,383] name[384,385] ;[385,386] return[388,394] ([395,396] function[396,404] ([405,406] )[406,407] {[408,409] if[412,414] ([415,416] name[416,417] )[417,418] return[419,425] num[426,427] ;[427,428] return[431,437] num[438,439] ;[439,440] }[442,443] )[443,444] ([444,445] )[445,446] ;[446,447] }[448,449] var[450,453] name[454,458] =[459,460] num[461,462] ;[462,463] function[464,472] name[473,476] ([476,477] )[477,478] {[479,480] name[482,486] ++/--[486,488] ;[488,489] }[490,491] function[492,500] name[501,507] ([507,508] name[508,514] ,[514,515] name[516,524] )[524,525] {[526,527] var[529,532] name[533,539] =[540,541] ([542,543] function[543,551] ([552,553] )[553,554] {[555,556] if[559,561] ([562,563] name[563,569] .[569,570] name[570,573] )[573,574] return[575,581] name[582,588] .[588,589] name[589,594] ;[594,595] return[598,604] name[605,613] ;[613,614] }[616,617] )[617,618] ([618,619] )[619,620] ;[620,621] if[623,625] ([626,627] name[627,633] )[633,634] name[635,638] ([638,639] )[639,640] ;[640,641] return[643,649] name[650,654] ;[654,655] }[656,657] name[658,665] .[665,666] name[666,669] ([669,670] name[672,680] ([680,681] {[681,682] name[683,684] :[684,685] num[686,687] }[688,689] )[689,690] ,[690,691] name[693,701] ([701,702] {[702,703] }[703,704] )[704,705] ,[705,706] name[708,714] ([714,715] num[715,716] ,[716,717] num[718,719] )[719,720] ,[720,721] name[723,729] ([729,730] num[730,731] ,[731,732] num[733,734] )[734,735] ,[735,736] name[738,744] ([744,745] {[745,746] name[747,750] :[750,751] num[752,753] ,[753,754] name[755,760] :[760,761] num[762,763] }[764,765] ,[765,766] num[767,768] )[768,769] ,[769,770] name[772,778] ([778,779] {[779,780] }[780,781] ,[781,782] num[783,784] )[784,785] )[786,787] ;[787,788] end=789
```

## parses: tree

```
Program[0,789] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="steps"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,56]
    id: Identifier[24,29] name="again"
    body: BlockStatement[32,56]
      body: ReturnStatement[35,54]
        argument: BinaryExpression[42,53] operator="<"
          left: UpdateExpression[42,49] operator="++"
            argument: Identifier[42,47] name="steps"
          right: Literal[52,53] value=2 raw="2"
  body[2]: FunctionDeclaration[57,198]
    id: Identifier[66,74] name="declared"
    params: Identifier[75,78] name="obj"
    body: BlockStatement[80,198]
      body[0]: ForStatement[83,185]
        init: VariableDeclaration[91,162] kind="var"
          declarations: VariableDeclarator[95,162]
            id: Identifier[95,96] name="x"
            init: CallExpression[99,162]
              callee: FunctionExpression[100,159]
                body: BlockStatement[112,159]
                  body[0]: IfStatement[117,142]
                    test: BinaryExpression[121,131] operator="in"
                      left: Literal[121,124] value="p" raw="\"p\""
                      right: Identifier[128,131] name="obj"
                    consequent: ReturnStatement[133,142]
                      argument: Literal[140,141] value=1 raw="1"
                  body[1]: ReturnStatement[146,155]
                    argument: Literal[153,154] value=2 raw="2"
        test: CallExpression[166,173]
          callee: Identifier[166,171] name="again"
        body: ExpressionStatement[181,185]
          expression: UpdateExpression[181,184] operator="++"
            argument: Identifier[181,182] name="x"
      body[1]: ReturnStatement[187,196]
        argument: Identifier[194,195] name="x"
  body[3]: FunctionDeclaration[199,344]
    id: Identifier[208,216] name="assigned"
    params: Identifier[217,220] name="obj"
    body: BlockStatement[222,344]
      body[0]: VariableDeclaration[225,231] kind="var"
        declarations: VariableDeclarator[229,230]
          id: Identifier[229,230] name="x"
      body[1]: ForStatement[233,331]
        init: AssignmentExpression[241,308] operator="="
          left: Identifier[241,242] name="x"
          right: CallExpression[245,308]
            callee: FunctionExpression[246,305]
              body: BlockStatement[258,305]
                body[0]: IfStatement[263,288]
                  test: BinaryExpression[267,277] operator="in"
                    left: Literal[267,270] value="p" raw="\"p\""
                    right: Identifier[274,277] name="obj"
                  consequent: ReturnStatement[279,288]
                    argument: Literal[286,287] value=1 raw="1"
                body[1]: ReturnStatement[292,301]
                  argument: Literal[299,300] value=2 raw="2"
        test: CallExpression[312,319]
          callee: Identifier[312,317] name="again"
        body: ExpressionStatement[327,331]
          expression: UpdateExpression[327,330] operator="++"
            argument: Identifier[327,328] name="x"
      body[2]: ReturnStatement[333,342]
        argument: Identifier[340,341] name="x"
  body[4]: FunctionDeclaration[345,449]
    id: Identifier[354,360] name="joined"
    params[0]: Identifier[361,362] name="a"
    params[1]: Identifier[364,365] name="b"
    body: BlockStatement[367,449]
      body[0]: IfStatement[370,386]
        test: Identifier[374,375] name="a"
        consequent: ReturnStatement[377,386]
          argument: Identifier[384,385] name="a"
      body[1]: ReturnStatement[388,447]
        argument: CallExpression[395,446]
          callee: FunctionExpression[396,443]
            body: BlockStatement[408,443]
              body[0]: IfStatement[412,428]
                test: Identifier[416,417] name="b"
                consequent: ReturnStatement[419,428]
                  argument: Literal[426,427] value=2 raw="2"
              body[1]: ReturnStatement[431,440]
                argument: Literal[438,439] value=3 raw="3"
  body[5]: VariableDeclaration[450,463] kind="var"
    declarations: VariableDeclarator[454,462]
      id: Identifier[454,458] name="used"
      init: Literal[461,462] value=0 raw="0"
  body[6]: FunctionDeclaration[464,491]
    id: Identifier[473,476] name="use"
    body: BlockStatement[479,491]
      body: ExpressionStatement[482,489]
        expression: UpdateExpression[482,488] operator="++"
          argument: Identifier[482,486] name="used"
  body[7]: FunctionDeclaration[492,657]
    id: Identifier[501,507] name="tested"
    params[0]: Identifier[508,514] name="target"
    params[1]: Identifier[516,524] name="fallback"
    body: BlockStatement[526,657]
      body[0]: VariableDeclaration[529,621] kind="var"
        declarations: VariableDeclarator[533,620]
          id: Identifier[533,539] name="picked"
          init: CallExpression[542,620]
            callee: FunctionExpression[543,617]
              body: BlockStatement[555,617]
                body[0]: IfStatement[559,595]
                  test: MemberExpression[563,573]
                    object: Identifier[563,569] name="target"
                    property: Identifier[570,573] name="key"
                  consequent: ReturnStatement[575,595]
                    argument: MemberExpression[582,594]
                      object: Identifier[582,588] name="target"
                      property: Identifier[589,594] name="value"
                body[1]: ReturnStatement[598,614]
                  argument: Identifier[605,613] name="fallback"
      body[1]: IfStatement[623,641]
        test: Identifier[627,633] name="picked"
        consequent: ExpressionStatement[635,641]
          expression: CallExpression[635,640]
            callee: Identifier[635,638] name="use"
      body[2]: ReturnStatement[643,655]
        argument: Identifier[650,654] name="used"
  body[8]: ExpressionStatement[658,788]
    expression: CallExpression[658,787]
      callee: MemberExpression[658,669]
        object: Identifier[658,665] name="console"
        property: Identifier[666,669] name="log"
      arguments[0]: CallExpression[672,690]
        callee: Identifier[672,680] name="declared"
        arguments: ObjectExpression[681,689]
          properties: Property[683,687] kind="init"
            key: Identifier[683,684] name="p"
            value: Literal[686,687] value=1 raw="1"
      arguments[1]: CallExpression[693,705]
        callee: Identifier[693,701] name="assigned"
        arguments: ObjectExpression[702,704]
      arguments[2]: CallExpression[708,720]
        callee: Identifier[708,714] name="joined"
        arguments[0]: Literal[715,716] value=1 raw="1"
        arguments[1]: Literal[718,719] value=0 raw="0"
      arguments[3]: CallExpression[723,735]
        callee: Identifier[723,729] name="joined"
        arguments[0]: Literal[730,731] value=0 raw="0"
        arguments[1]: Literal[733,734] value=1 raw="1"
      arguments[4]: CallExpression[738,769]
        callee: Identifier[738,744] name="tested"
        arguments[0]: ObjectExpression[745,765]
          properties[0]: Property[747,753] kind="init"
            key: Identifier[747,750] name="key"
            value: Literal[752,753] value=1 raw="1"
          properties[1]: Property[755,763] kind="init"
            key: Identifier[755,760] name="value"
            value: Literal[762,763] value=1 raw="1"
        arguments[1]: Literal[767,768] value=0 raw="0"
      arguments[5]: CallExpression[772,785]
        callee: Identifier[772,778] name="tested"
        arguments[0]: ObjectExpression[779,781]
        arguments[1]: Literal[783,784] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var steps = 0;
function again() {
  return steps++ < 2;
}
function declared(obj) {
  for (
    var x =
      function () {
        if ("p" in obj) return 1;
        return 2;
      }(); again();
  ) x++;
  return x;
}
function assigned(obj) {
  var x;
  for (
    x =
      function () {
        if ("p" in obj) return 1;
        return 2;
      }(); again();
  ) x++;
  return x;
}
function joined(a, b) {
  if (a) return a;
  return function () {
    if (b) return 2;
    return 3;
  }();
}
var used = 0;
function use() {
  used++;
}
function tested(target, fallback) {
  var picked =
    function () {
      if (target.key) return target.value;
      return fallback;
    }();
  if (picked) use();
  return used;
}
console.log(
  declared({ p: 1 }),
  assigned({}),
  joined(1, 0),
  joined(0, 1),
  tested({ key: 1, value: 1 }, 0),
  tested({}, 0)
);
```

## prints {"mode":"minify"}: code

```
var steps=0;function again(){return steps++<2}function declared(obj){for(var x=function(){if("p"in obj)return 1;return 2}();again();)x++;return x}function assigned(obj){var x;for(x=function(){if("p"in obj)return 1;return 2}();again();)x++;return x}function joined(a,b){if(a)return a;return function(){if(b)return 2;return 3}()}var used=0;function use(){used++}function tested(target,fallback){var picked=function(){if(target.key)return target.value;return fallback}();if(picked)use();return used}console.log(declared({p:1}),assigned({}),joined(1,0),joined(0,1),tested({key:1,value:1},0),tested({},0));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var steps=0;function again(){return steps++<2}function declared(obj){for(var x=("p"in obj?1:2);again();)x++;return x}function assigned(obj){for(var x=("p"in obj?1:2);again();)x++;return x}function joined(a,b){return a?a:b?2:3}var used=0;function use(){used++}function tested(target,fallback){if(target.key?target.value:fallback)use();return used}console.log(declared({p:1}),assigned({}),joined(1,0),joined(0,1),tested({key:1,value:1},0),tested({},0));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var steps=0;function again(){return steps++<2}function declared(obj){for(var x=(`p`in obj?1:2);again();)x++;return x}function assigned(obj){for(var x=(`p`in obj?1:2);again();)x++;return x}function joined(a,b){return a?a:b?2:3}var used=0;function use(){used++}function tested(target,fallback){if(target.key?target.value:fallback)use();return used}console.log(declared({p:1}),assigned({}),joined(1,0),joined(0,1),tested({key:1,value:1},0),tested({},0));
```

## prints {"mode":"copy"}: code

```
var steps = 0;
function again() {
	return steps++ < 2;
}
function declared(obj) {
	for (
		var x = (function () {
			if ("p" in obj) return 1;
			return 2;
		})();
		again();

	)
		x++;
	return x;
}
function assigned(obj) {
	var x;
	for (
		x = (function () {
			if ("p" in obj) return 1;
			return 2;
		})();
		again();

	)
		x++;
	return x;
}
function joined(a, b) {
	if (a) return a;
	return (function () {
		if (b) return 2;
		return 3;
	})();
}
var used = 0;
function use() {
	used++;
}
function tested(target, fallback) {
	var picked = (function () {
		if (target.key) return target.value;
		return fallback;
	})();
	if (picked) use();
	return used;
}
console.log(
	declared({ p: 1 }),
	assigned({}),
	joined(1, 0),
	joined(0, 1),
	tested({ key: 1, value: 1 }, 0),
	tested({}, 0)
);

```
