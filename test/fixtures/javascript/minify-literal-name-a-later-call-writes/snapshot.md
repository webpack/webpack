## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,35] )[35,36] {[37,38] name[40,43] .[43,44] name[44,48] ([48,49] string[49,54|50,53]="run" )[54,55] ;[55,56] return[58,64] name[65,73] ([73,74] )[74,75] ;[75,76] }[77,78] var[79,82] name[83,87] =[88,89] {[90,91] name[92,97] :[97,98] num[99,100] ,[100,101] name[102,108] :[108,109] num[110,111] }[112,113] ;[113,114] name[115,122] .[122,123] name[123,126] ([126,127] ([129,130] function[130,138] ([139,140] name[140,145] )[145,146] {[147,148] name[151,155] =[156,157] {[158,159] name[160,165] :[165,166] num[167,168] ,[168,169] name[170,176] :[176,177] num[178,179] }[180,181] ;[181,182] return[185,191] name[192,197] .[197,198] name[198,203] +/-[204,205] name[206,211] .[211,212] name[212,218] ;[218,219] }[221,222] )[222,223] ([223,224] name[224,228] )[228,229] )[230,231] ;[231,232] function[233,241] name[242,249] ([249,250] )[250,251] {[252,253] var[255,258] name[259,263] =[264,265] [[266,267] num[267,268] ][268,269] ;[269,270] name[272,278] ([278,279] )[279,280] ,[280,281] name[282,285] .[285,286] name[286,290] ([290,291] name[291,295] .[295,296] name[296,302] )[302,303] ;[303,304] function[306,314] name[315,321] ([321,322] )[322,323] {[324,325] name[328,331] ([331,332] ([332,333] )[333,334] =>[335,337] {[338,339] name[343,347] =[348,349] [[350,351] num[351,352] ,[352,353] num[354,355] ][355,356] ;[356,357] }[360,361] )[361,362] ;[362,363] }[365,366] }[367,368] function[369,377] name[378,384] ([384,385] )[385,386] {[387,388] var[390,393] name[394,398] =[399,400] [[401,402] num[402,403] ][403,404] ;[404,405] return[407,413] ([414,415] name[418,421] ([421,422] ([422,423] )[423,424] =>[425,427] {[428,429] name[433,437] =[438,439] [[440,441] num[441,442] ,[442,443] num[444,445] ,[445,446] num[447,448] ][448,449] ;[449,450] }[453,454] )[454,455] ,[455,456] ([459,460] function[460,468] ([469,470] name[470,475] )[475,476] {[477,478] name[482,486] =[487,488] [[489,490] ][490,491] ;[491,492] return[496,502] name[503,508] .[508,509] name[509,515] ;[515,516] }[519,520] )[520,521] ([521,522] name[522,526] )[526,527] )[529,530] ;[530,531] }[532,533] function[534,542] name[543,548] ([548,549] )[549,550] {[551,552] var[554,557] name[558,562] =[563,564] [[565,566] num[566,567] ][567,568] ;[568,569] name[571,574] ([574,575] ([575,576] )[576,577] =>[578,580] {[581,582] }[582,583] )[583,584] ,[584,585] name[588,591] .[591,592] name[592,596] ([596,597] name[597,601] .[601,602] name[602,608] )[608,609] ,[609,610] name[613,616] ([616,617] ([617,618] )[618,619] =>[620,622] {[623,624] name[628,632] =[633,634] [[635,636] num[636,637] ,[637,638] num[639,640] ][640,641] ;[641,642] }[645,646] )[646,647] ;[647,648] }[649,650] name[651,658] ([658,659] )[659,660] ;[660,661] name[662,667] ([667,668] )[668,669] ;[669,670] name[671,678] .[678,679] name[679,682] ([682,683] name[683,689] ([689,690] )[690,691] ,[691,692] name[693,696] .[696,697] name[697,701] ([701,702] )[702,703] )[703,704] ;[704,705] end=706
```

## parses: tree

```
Program[0,706] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,78]
    id: Identifier[23,26] name="run"
    params: Identifier[27,35] name="callback"
    body: BlockStatement[37,78]
      body[0]: ExpressionStatement[40,56]
        expression: CallExpression[40,55]
          callee: MemberExpression[40,48]
            object: Identifier[40,43] name="log"
            property: Identifier[44,48] name="push"
          arguments: Literal[49,54] value="run" raw="\"run\""
      body[1]: ReturnStatement[58,76]
        argument: CallExpression[65,75]
          callee: Identifier[65,73] name="callback"
  body[2]: VariableDeclaration[79,114] kind="var"
    declarations: VariableDeclarator[83,113]
      id: Identifier[83,87] name="held"
      init: ObjectExpression[90,113]
        properties[0]: Property[92,100] kind="init"
          key: Identifier[92,97] name="first"
          value: Literal[99,100] value=1 raw="1"
        properties[1]: Property[102,111] kind="init"
          key: Identifier[102,108] name="second"
          value: Literal[110,111] value=2 raw="2"
  body[3]: ExpressionStatement[115,232]
    expression: CallExpression[115,231]
      callee: MemberExpression[115,126]
        object: Identifier[115,122] name="console"
        property: Identifier[123,126] name="log"
      arguments: CallExpression[129,229]
        callee: FunctionExpression[130,222]
          params: Identifier[140,145] name="taken"
          body: BlockStatement[147,222]
            body[0]: ExpressionStatement[151,182]
              expression: AssignmentExpression[151,181] operator="="
                left: Identifier[151,155] name="held"
                right: ObjectExpression[158,181]
                  properties[0]: Property[160,168] kind="init"
                    key: Identifier[160,165] name="first"
                    value: Literal[167,168] value=3 raw="3"
                  properties[1]: Property[170,179] kind="init"
                    key: Identifier[170,176] name="second"
                    value: Literal[178,179] value=4 raw="4"
            body[1]: ReturnStatement[185,219]
              argument: BinaryExpression[192,218] operator="+"
                left: MemberExpression[192,203]
                  object: Identifier[192,197] name="taken"
                  property: Identifier[198,203] name="first"
                right: MemberExpression[206,218]
                  object: Identifier[206,211] name="taken"
                  property: Identifier[212,218] name="second"
        arguments: Identifier[224,228] name="held"
  body[4]: FunctionDeclaration[233,368]
    id: Identifier[242,249] name="hoisted"
    body: BlockStatement[252,368]
      body[0]: VariableDeclaration[255,270] kind="var"
        declarations: VariableDeclarator[259,269]
          id: Identifier[259,263] name="list"
          init: ArrayExpression[266,269]
            elements: Literal[267,268] value=1 raw="1"
      body[1]: ExpressionStatement[272,304]
        expression: SequenceExpression[272,303]
          expressions[0]: CallExpression[272,280]
            callee: Identifier[272,278] name="change"
          expressions[1]: CallExpression[282,303]
            callee: MemberExpression[282,290]
              object: Identifier[282,285] name="log"
              property: Identifier[286,290] name="push"
            arguments: MemberExpression[291,302]
              object: Identifier[291,295] name="list"
              property: Identifier[296,302] name="length"
      body[2]: FunctionDeclaration[306,366]
        id: Identifier[315,321] name="change"
        body: BlockStatement[324,366]
          body: ExpressionStatement[328,363]
            expression: CallExpression[328,362]
              callee: Identifier[328,331] name="run"
              arguments: ArrowFunctionExpression[332,361]
                body: BlockStatement[338,361]
                  body: ExpressionStatement[343,357]
                    expression: AssignmentExpression[343,356] operator="="
                      left: Identifier[343,347] name="list"
                      right: ArrayExpression[350,356]
                        elements[0]: Literal[351,352] value=1 raw="1"
                        elements[1]: Literal[354,355] value=2 raw="2"
  body[5]: FunctionDeclaration[369,533]
    id: Identifier[378,384] name="passed"
    body: BlockStatement[387,533]
      body[0]: VariableDeclaration[390,405] kind="var"
        declarations: VariableDeclarator[394,404]
          id: Identifier[394,398] name="list"
          init: ArrayExpression[401,404]
            elements: Literal[402,403] value=1 raw="1"
      body[1]: ReturnStatement[407,531]
        argument: SequenceExpression[418,527]
          expressions[0]: CallExpression[418,455]
            callee: Identifier[418,421] name="run"
            arguments: ArrowFunctionExpression[422,454]
              body: BlockStatement[428,454]
                body: ExpressionStatement[433,450]
                  expression: AssignmentExpression[433,449] operator="="
                    left: Identifier[433,437] name="list"
                    right: ArrayExpression[440,449]
                      elements[0]: Literal[441,442] value=1 raw="1"
                      elements[1]: Literal[444,445] value=2 raw="2"
                      elements[2]: Literal[447,448] value=3 raw="3"
          expressions[1]: CallExpression[459,527]
            callee: FunctionExpression[460,520]
              params: Identifier[470,475] name="taken"
              body: BlockStatement[477,520]
                body[0]: ExpressionStatement[482,492]
                  expression: AssignmentExpression[482,491] operator="="
                    left: Identifier[482,486] name="list"
                    right: ArrayExpression[489,491]
                body[1]: ReturnStatement[496,516]
                  argument: MemberExpression[503,515]
                    object: Identifier[503,508] name="taken"
                    property: Identifier[509,515] name="length"
            arguments: Identifier[522,526] name="list"
  body[6]: FunctionDeclaration[534,650]
    id: Identifier[543,548] name="after"
    body: BlockStatement[551,650]
      body[0]: VariableDeclaration[554,569] kind="var"
        declarations: VariableDeclarator[558,568]
          id: Identifier[558,562] name="list"
          init: ArrayExpression[565,568]
            elements: Literal[566,567] value=1 raw="1"
      body[1]: ExpressionStatement[571,648]
        expression: SequenceExpression[571,647]
          expressions[0]: CallExpression[571,584]
            callee: Identifier[571,574] name="run"
            arguments: ArrowFunctionExpression[575,583]
              body: BlockStatement[581,583]
          expressions[1]: CallExpression[588,609]
            callee: MemberExpression[588,596]
              object: Identifier[588,591] name="log"
              property: Identifier[592,596] name="push"
            arguments: MemberExpression[597,608]
              object: Identifier[597,601] name="list"
              property: Identifier[602,608] name="length"
          expressions[2]: CallExpression[613,647]
            callee: Identifier[613,616] name="run"
            arguments: ArrowFunctionExpression[617,646]
              body: BlockStatement[623,646]
                body: ExpressionStatement[628,642]
                  expression: AssignmentExpression[628,641] operator="="
                    left: Identifier[628,632] name="list"
                    right: ArrayExpression[635,641]
                      elements[0]: Literal[636,637] value=1 raw="1"
                      elements[1]: Literal[639,640] value=2 raw="2"
  body[7]: ExpressionStatement[651,661]
    expression: CallExpression[651,660]
      callee: Identifier[651,658] name="hoisted"
  body[8]: ExpressionStatement[662,670]
    expression: CallExpression[662,669]
      callee: Identifier[662,667] name="after"
  body[9]: ExpressionStatement[671,705]
    expression: CallExpression[671,704]
      callee: MemberExpression[671,682]
        object: Identifier[671,678] name="console"
        property: Identifier[679,682] name="log"
      arguments[0]: CallExpression[683,691]
        callee: Identifier[683,689] name="passed"
      arguments[1]: CallExpression[693,703]
        callee: MemberExpression[693,701]
          object: Identifier[693,696] name="log"
          property: Identifier[697,701] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function run(callback) {
  log.push("run");
  return callback();
}
var held = { first: 1, second: 2 };
console.log(
  function (taken) {
    held = { first: 3, second: 4 };
    return taken.first + taken.second;
  }(held)
);
function hoisted() {
  var list = [1];
  change(), log.push(list.length);
  function change() {
    run(() => {
      list = [1, 2];
    });
  }
}
function passed() {
  var list = [1];
  return run(() => {
    list = [1, 2, 3];
  }),
  function (taken) {
    list = [];
    return taken.length;
  }(list);
}
function after() {
  var list = [1];
  run(() => {}),
  log.push(list.length),
  run(() => {
    list = [1, 2];
  });
}
hoisted();
after();
console.log(passed(), log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function run(callback){log.push("run");return callback()}var held={first:1,second:2};console.log(function(taken){held={first:3,second:4};return taken.first+taken.second}(held));function hoisted(){var list=[1];change(),log.push(list.length);function change(){run(()=>{list=[1,2]})}}function passed(){var list=[1];return run(()=>{list=[1,2,3]}),function(taken){list=[];return taken.length}(list)}function after(){var list=[1];run(()=>{}),log.push(list.length),run(()=>{list=[1,2]})}hoisted();after();console.log(passed(),log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function run(callback){return log.push("run"),callback()}console.log(function(taken){return taken.first+taken.second}({first:1,second:2})),function(){var list=[1];run(()=>{list=[1,2]}),log.push(list.length)}(),function(){var list=[1];run(()=>{}),log.push(list.length),run(()=>{list=[1,2]})}(),console.log(function(){var list=[1];return run(()=>{list=[1,2,3]}),function(taken){return list=[],taken.length}(list)}(),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function run(n){return log.push("run"),n()}var held={first:1,second:2};console.log(function(n){return held={first:3,second:4},n.first+n.second}(held));function hoisted(){var n=[1];run(()=>{n=[1,2]}),log.push(n.length)}function passed(){var n=[1];return run(()=>{n=[1,2,3]}),function(t){return n=[],t.length}(n)}function after(){var n=[1];run(()=>{}),log.push(n.length),run(()=>{n=[1,2]})}hoisted(),after(),console.log(passed(),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function run(callback) {
	log.push("run");
	return callback();
}
var held = { first: 1, second: 2 };
console.log(
	(function (taken) {
		held = { first: 3, second: 4 };
		return taken.first + taken.second;
	})(held)
);
function hoisted() {
	var list = [1];
	change(), log.push(list.length);
	function change() {
		run(() => {
			list = [1, 2];
		});
	}
}
function passed() {
	var list = [1];
	return (
		run(() => {
			list = [1, 2, 3];
		}),
		(function (taken) {
			list = [];
			return taken.length;
		})(list)
	);
}
function after() {
	var list = [1];
	run(() => {}),
		log.push(list.length),
		run(() => {
			list = [1, 2];
		});
}
hoisted();
after();
console.log(passed(), log.join());

```
