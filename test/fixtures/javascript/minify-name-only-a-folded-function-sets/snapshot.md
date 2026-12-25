## tokenizes: tokens

```
comment[0,80|2,80|0,2]// comment[81,144|83,144|81,83]// const[145,150] name[151,154] =[155,156] [[157,158] ][158,159] ;[159,160] const[161,166] name[167,171] =[172,173] ([174,175] name[175,180] )[180,181] =>[182,184] name[185,188] .[188,189] name[189,193] ([193,194] name[194,200] ([200,201] name[201,206] )[206,207] )[207,208] ;[208,209] const[210,215] name[216,219] =[220,221] ([222,223] name[223,231] )[231,232] =>[233,235] name[236,244] ([244,245] )[245,246] ;[246,247] function[248,256] name[257,262] ([262,263] )[263,264] {[265,266] const[268,273] name[274,279] =[280,281] ([282,283] name[283,288] )[288,289] =>[290,292] {[293,294] const[297,302] name[303,306] =[307,308] ([309,310] )[310,311] =>[312,314] name[315,320] ++/--[320,322] ;[322,323] name[326,329] ([329,330] name[330,333] )[333,334] ;[334,335] return[338,344] name[345,350] &&[351,353] num[354,355] ;[355,356] }[358,359] ;[359,360] name[362,366] ([366,367] name[367,372] ([372,373] )[373,374] )[374,375] ;[375,376] const[378,383] name[384,388] =[389,390] ([391,392] name[392,396] )[396,397] =>[398,400] {[401,402] const[405,410] name[411,414] =[415,416] ([417,418] )[418,419] =>[420,422] {[423,424] name[428,432] =[433,434] num[435,436] ;[436,437] }[440,441] ;[441,442] name[445,448] ([448,449] name[449,452] )[452,453] ;[453,454] return[457,463] name[464,468] ?[469,470] string[471,476|472,475]="set" :[477,478] string[479,486|480,485]="unset" ;[486,487] }[489,490] ;[490,491] name[493,497] ([497,498] name[498,502] ([502,503] )[503,504] )[504,505] ;[505,506] const[508,513] name[514,519] =[520,521] function[522,530] ([531,532] )[532,533] {[534,535] name[538,541] name[542,547] ;[547,548] const[551,556] name[557,560] =[561,562] function[563,571] ([572,573] )[573,574] {[575,576] name[580,585] =[586,587] num[588,589] ;[589,590] }[593,594] ;[594,595] name[598,601] ([601,602] name[602,605] )[605,606] ;[606,607] return[610,616] [[617,618] name[618,623] ,[623,624] !/~[625,626] name[626,631] ][631,632] ;[632,633] }[635,636] ;[636,637] name[639,643] ([643,644] name[644,649] ([649,650] )[650,651] )[651,652] ;[652,653] comment[655,688|657,688|655,657]// var[690,693] name[694,695] =[696,697] function[698,706] ([707,708] )[708,709] {[710,711] var[714,717] name[718,719] ,[719,720] name[724,725] =[726,727] function[728,736] ([737,738] )[738,739] {[740,741] name[746,747] =[748,749] num[750,751] ;[751,752] }[756,757] ;[757,758] name[761,762] ([762,763] )[763,764] ;[764,765] return[768,774] name[775,776] ;[776,777] }[779,780] ;[780,781] name[783,787] ([787,788] name[788,789] ([789,790] )[790,791] )[791,792] ;[792,793] const[795,800] name[801,806] =[807,808] ([809,810] name[810,815] )[815,816] =>[817,819] {[820,821] const[824,829] name[830,833] =[834,835] ([836,837] )[837,838] =>[839,841] {[842,843] name[847,852] =[853,854] num[855,856] ;[856,857] }[860,861] ;[861,862] return[865,871] name[872,877] ?[878,879] string[880,885|881,884]="set" :[886,887] string[888,895|889,894]="unset" ;[895,896] }[898,899] ;[899,900] name[902,906] ([906,907] name[907,912] ([912,913] )[913,914] )[914,915] ;[915,916] }[917,918] name[919,924] ([924,925] )[925,926] ;[926,927] name[928,933] ([933,934] )[934,935] ;[935,936] name[937,944] .[944,945] name[945,948] ([948,949] name[949,952] .[952,953] name[953,957] ([957,958] )[958,959] )[959,960] ;[960,961] end=962
```

## parses: tree

```
Program[0,962] sourceType="module"
  body[0]: VariableDeclaration[145,160] kind="const"
    declarations: VariableDeclarator[151,159]
      id: Identifier[151,154] name="log"
      init: ArrayExpression[157,159]
  body[1]: VariableDeclaration[161,209] kind="const"
    declarations: VariableDeclarator[167,208]
      id: Identifier[167,171] name="note"
      init: ArrowFunctionExpression[174,208] expression
        params: Identifier[175,180] name="value"
        body: CallExpression[185,208]
          callee: MemberExpression[185,193]
            object: Identifier[185,188] name="log"
            property: Identifier[189,193] name="push"
          arguments: CallExpression[194,207]
            callee: Identifier[194,200] name="String"
            arguments: Identifier[201,206] name="value"
  body[2]: VariableDeclaration[210,247] kind="const"
    declarations: VariableDeclarator[216,246]
      id: Identifier[216,219] name="run"
      init: ArrowFunctionExpression[222,246] expression
        params: Identifier[223,231] name="callback"
        body: CallExpression[236,246]
          callee: Identifier[236,244] name="callback"
  body[3]: FunctionDeclaration[248,918]
    id: Identifier[257,262] name="outer"
    body: BlockStatement[265,918]
      body[0]: VariableDeclaration[268,360] kind="const"
        declarations: VariableDeclarator[274,359]
          id: Identifier[274,279] name="value"
          init: ArrowFunctionExpression[282,359]
            params: Identifier[283,288] name="value"
            body: BlockStatement[293,359]
              body[0]: VariableDeclaration[297,323] kind="const"
                declarations: VariableDeclarator[303,322]
                  id: Identifier[303,306] name="set"
                  init: ArrowFunctionExpression[309,322] expression
                    body: UpdateExpression[315,322] operator="++"
                      argument: Identifier[315,320] name="value"
              body[1]: ExpressionStatement[326,335]
                expression: CallExpression[326,334]
                  callee: Identifier[326,329] name="run"
                  arguments: Identifier[330,333] name="set"
              body[2]: ReturnStatement[338,356]
                argument: LogicalExpression[345,355] operator="&&"
                  left: Identifier[345,350] name="value"
                  right: Literal[354,355] value=2 raw="2"
      body[1]: ExpressionStatement[362,376]
        expression: CallExpression[362,375]
          callee: Identifier[362,366] name="note"
          arguments: CallExpression[367,374]
            callee: Identifier[367,372] name="value"
      body[2]: VariableDeclaration[378,491] kind="const"
        declarations: VariableDeclarator[384,490]
          id: Identifier[384,388] name="kept"
          init: ArrowFunctionExpression[391,490]
            params: Identifier[392,396] name="kept"
            body: BlockStatement[401,490]
              body[0]: VariableDeclaration[405,442] kind="const"
                declarations: VariableDeclarator[411,441]
                  id: Identifier[411,414] name="set"
                  init: ArrowFunctionExpression[417,441]
                    body: BlockStatement[423,441]
                      body: ExpressionStatement[428,437]
                        expression: AssignmentExpression[428,436] operator="="
                          left: Identifier[428,432] name="kept"
                          right: Literal[435,436] value=1 raw="1"
              body[1]: ExpressionStatement[445,454]
                expression: CallExpression[445,453]
                  callee: Identifier[445,448] name="run"
                  arguments: Identifier[449,452] name="set"
              body[2]: ReturnStatement[457,487]
                argument: ConditionalExpression[464,486]
                  test: Identifier[464,468] name="kept"
                  consequent: Literal[471,476] value="set" raw="\"set\""
                  alternate: Literal[479,486] value="unset" raw="\"unset\""
      body[3]: ExpressionStatement[493,506]
        expression: CallExpression[493,505]
          callee: Identifier[493,497] name="note"
          arguments: CallExpression[498,504]
            callee: Identifier[498,502] name="kept"
      body[4]: VariableDeclaration[508,637] kind="const"
        declarations: VariableDeclarator[514,636]
          id: Identifier[514,519] name="local"
          init: FunctionExpression[522,636]
            body: BlockStatement[534,636]
              body[0]: VariableDeclaration[538,548] kind="let"
                declarations: VariableDeclarator[542,547]
                  id: Identifier[542,547] name="local"
              body[1]: VariableDeclaration[551,595] kind="const"
                declarations: VariableDeclarator[557,594]
                  id: Identifier[557,560] name="set"
                  init: FunctionExpression[563,594]
                    body: BlockStatement[575,594]
                      body: ExpressionStatement[580,590]
                        expression: AssignmentExpression[580,589] operator="="
                          left: Identifier[580,585] name="local"
                          right: Literal[588,589] value=3 raw="3"
              body[2]: ExpressionStatement[598,607]
                expression: CallExpression[598,606]
                  callee: Identifier[598,601] name="run"
                  arguments: Identifier[602,605] name="set"
              body[3]: ReturnStatement[610,633]
                argument: ArrayExpression[617,632]
                  elements[0]: Identifier[618,623] name="local"
                  elements[1]: UnaryExpression[625,631] prefix operator="!"
                    argument: Identifier[626,631] name="local"
      body[5]: ExpressionStatement[639,653]
        expression: CallExpression[639,652]
          callee: Identifier[639,643] name="note"
          arguments: CallExpression[644,651]
            callee: Identifier[644,649] name="local"
      body[6]: VariableDeclaration[690,781] kind="var"
        declarations: VariableDeclarator[694,780]
          id: Identifier[694,695] name="a"
          init: FunctionExpression[698,780]
            body: BlockStatement[710,780]
              body[0]: VariableDeclaration[714,758] kind="var"
                declarations[0]: VariableDeclarator[718,719]
                  id: Identifier[718,719] name="a"
                declarations[1]: VariableDeclarator[724,757]
                  id: Identifier[724,725] name="b"
                  init: FunctionExpression[728,757]
                    body: BlockStatement[740,757]
                      body: ExpressionStatement[746,752]
                        expression: AssignmentExpression[746,751] operator="="
                          left: Identifier[746,747] name="a"
                          right: Literal[750,751] value=3 raw="3"
              body[1]: ExpressionStatement[761,765]
                expression: CallExpression[761,764]
                  callee: Identifier[761,762] name="b"
              body[2]: ReturnStatement[768,777]
                argument: Identifier[775,776] name="a"
      body[7]: ExpressionStatement[783,793]
        expression: CallExpression[783,792]
          callee: Identifier[783,787] name="note"
          arguments: CallExpression[788,791]
            callee: Identifier[788,789] name="a"
      body[8]: VariableDeclaration[795,900] kind="const"
        declarations: VariableDeclarator[801,899]
          id: Identifier[801,806] name="never"
          init: ArrowFunctionExpression[809,899]
            params: Identifier[810,815] name="never"
            body: BlockStatement[820,899]
              body[0]: VariableDeclaration[824,862] kind="const"
                declarations: VariableDeclarator[830,861]
                  id: Identifier[830,833] name="set"
                  init: ArrowFunctionExpression[836,861]
                    body: BlockStatement[842,861]
                      body: ExpressionStatement[847,857]
                        expression: AssignmentExpression[847,856] operator="="
                          left: Identifier[847,852] name="never"
                          right: Literal[855,856] value=1 raw="1"
              body[1]: ReturnStatement[865,896]
                argument: ConditionalExpression[872,895]
                  test: Identifier[872,877] name="never"
                  consequent: Literal[880,885] value="set" raw="\"set\""
                  alternate: Literal[888,895] value="unset" raw="\"unset\""
      body[9]: ExpressionStatement[902,916]
        expression: CallExpression[902,915]
          callee: Identifier[902,906] name="note"
          arguments: CallExpression[907,914]
            callee: Identifier[907,912] name="never"
  body[4]: ExpressionStatement[919,927]
    expression: CallExpression[919,926]
      callee: Identifier[919,924] name="outer"
  body[5]: ExpressionStatement[928,936]
    expression: CallExpression[928,935]
      callee: Identifier[928,933] name="outer"
  body[6]: ExpressionStatement[937,961]
    expression: CallExpression[937,960]
      callee: MemberExpression[937,948]
        object: Identifier[937,944] name="console"
        property: Identifier[945,948] name="log"
      arguments: CallExpression[949,959]
        callee: MemberExpression[949,957]
          object: Identifier[949,952] name="log"
          property: Identifier[953,957] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const note = (value) => log.push(String(value));
const run = (callback) => callback();
function outer() {
  const value = (value) => {
    const set = () => value++;
    run(set);
    return value && 2;
  };
  note(value());
  const kept = (kept) => {
    const set = () => {
      kept = 1;
    };
    run(set);
    return kept ? "set" : "unset";
  };
  note(kept());
  const local = function () {
    let local;
    const set = function () {
      local = 3;
    };
    run(set);
    return [local, !local];
  };
  note(local());
  var a = function () {
    var a,
    b = function () {
      a = 3;
    };
    b();
    return a;
  };
  note(a());
  const never = (never) => {
    const set = () => {
      never = 1;
    };
    return never ? "set" : "unset";
  };
  note(never());
}
outer();
outer();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const note=value=>log.push(String(value));const run=callback=>callback();function outer(){const value=value=>{const set=()=>value++;run(set);return value&&2};note(value());const kept=kept=>{const set=()=>{kept=1};run(set);return kept?"set":"unset"};note(kept());const local=function(){let local;const set=function(){local=3};run(set);return[local,!local]};note(local());var a=function(){var a,b=function(){a=3};b();return a};note(a());const never=never=>{const set=()=>{never=1};return never?"set":"unset"};note(never())}outer();outer();console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{}}: code

```
const log=[],note=e=>log.push(String(e)),run=e=>e();function outer(){note((e=>(run(()=>e++),e&&2))()),note((e=>(run(()=>{e=1}),e?"set":"unset"))()),note(function(){let e;run(function(){e=3});return[e,!e]}()),note(function(){var e;(function(){e=3})();return e}()),note("unset")}outer();outer();console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
const log=[],note=value=>log.push(String(value)),run=callback=>callback();function outer(){note((value=>(run(()=>value++),value&&2))()),note((kept=>(run(()=>{kept=1}),kept?"set":"unset"))()),note(function(){let local;run(function(){local=3});return[local,!local]}()),note(function(){var a;(function(){a=3})();return a}()),note("unset")}outer();outer();console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
let e=[],t=t=>e.push(String(t)),n=e=>e();function o(){t((e=>(n(()=>e++),e&&2))()),t((e=>(n(()=>{e=1}),e?"set":"unset"))()),t(function(){let e;n(function(){e=3});return[e,!e]}()),t(function(){var e;(function(){e=3})();return e}()),t("unset")}o();o();console.log(e.join());
```

## prints {"mode":"copy"}: code

```
// A name only an inner function sets is not `undefined` once that function ran,
// also where the function folds into the one read of its name.
const log = [];
const note = (value) => log.push(String(value));
const run = (callback) => callback();
function outer() {
	const value = (value) => {
		const set = () => value++;
		run(set);
		return value && 2;
	};
	note(value());
	const kept = (kept) => {
		const set = () => {
			kept = 1;
		};
		run(set);
		return kept ? "set" : "unset";
	};
	note(kept());
	const local = function () {
		let local;
		const set = function () {
			local = 3;
		};
		run(set);
		return [local, !local];
	};
	note(local());
	// As minified packages write it.
	var a = function () {
		var a,
			b = function () {
				a = 3;
			};
		b();
		return a;
	};
	note(a());
	const never = (never) => {
		const set = () => {
			never = 1;
		};
		return never ? "set" : "unset";
	};
	note(never());
}
outer();
outer();
console.log(log.join());

```
