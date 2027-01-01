## tokenizes: tokens

```
comment[0,74|2,74|0,2]// comment[75,148|77,148|75,77]// function[149,157] name[158,164] ([164,165] name[165,168] ,[168,169] name[170,177] ,[177,178] name[179,184] ,[184,185] name[186,191] )[191,192] {[193,194] var[196,199] name[200,204] =[205,206] name[207,212] ;[212,213] name[215,216] :[216,217] switch[218,224] ([225,226] name[226,229] )[229,230] {[231,232] case[235,239] num[240,241] :[241,242] name[246,251] .[251,252] name[252,257] =[258,259] ([260,261] name[261,266] .[266,267] name[267,272] &[273,274] +/-[275,276] num[276,281] )[281,282] |[283,284] num[285,288] ;[288,289] case[292,296] num[297,298] :[298,299] name[303,308] =[309,310] name[311,318] ;[318,319] name[323,327] =[328,329] string[330,340|331,339]="function" ==/!=/===/!==[341,344] typeof[345,351] name[352,357] ?[358,359] name[360,365] .[365,366] name[366,370] ([370,371] null[371,375] ,[375,376] name[377,382] ,[382,383] name[384,388] )[388,389] :[390,391] name[392,397] ;[397,398] if[402,404] ([405,406] null[406,410] ==/!=/===/!==[411,414] name[415,419] ||[420,422] void[423,427] num[428,429] ==/!=/===/!==[430,433] name[434,438] )[438,439] break[440,445] name[446,447] ;[447,448] name[452,457] =[458,459] name[460,466] .[466,467] name[467,473] ([473,474] {[474,475] }[475,476] ,[476,477] name[478,483] ,[483,484] name[485,489] )[489,490] ;[490,491] break[495,500] name[501,502] ;[502,503] case[506,510] num[511,512] :[512,513] name[517,522] =[523,524] null[525,529] ;[529,530] }[532,533] return[535,541] name[542,547] ;[547,548] }[549,550] name[551,558] .[558,559] name[559,562] ([562,563] name[563,567] .[567,568] name[568,577] ([577,578] name[578,584] ([584,585] num[585,586] ,[586,587] {[588,589] name[590,591] :[591,592] num[593,594] }[595,596] ,[596,597] {[598,599] name[600,601] :[601,602] num[603,604] }[605,606] ,[606,607] {[608,609] }[609,610] )[610,611] )[611,612] )[612,613] ;[613,614] name[615,622] .[622,623] name[623,626] ([626,627] name[627,631] .[631,632] name[632,641] ([641,642] name[642,648] ([648,649] num[649,650] ,[650,651] {[652,653] name[654,655] :[655,656] num[657,658] }[659,660] ,[660,661] {[662,663] name[664,665] :[665,666] num[667,668] }[669,670] ,[670,671] {[672,673] name[674,679] :[679,680] num[681,682] }[683,684] )[684,685] )[685,686] )[686,687] ;[687,688] name[689,696] .[696,697] name[697,700] ([700,701] name[701,705] .[705,706] name[706,715] ([715,716] name[716,722] ([722,723] num[723,724] ,[724,725] function[726,734] ([735,736] name[736,737] )[737,738] {[739,740] return[741,747] {[748,749] name[750,751] :[751,752] name[753,754] .[754,755] name[755,756] }[757,758] ;[758,759] }[760,761] ,[761,762] {[763,764] name[765,766] :[766,767] num[768,769] }[770,771] ,[771,772] {[773,774] }[774,775] )[775,776] )[776,777] )[777,778] ;[778,779] name[780,787] .[787,788] name[788,791] ([791,792] name[792,796] .[796,797] name[797,806] ([806,807] name[807,813] ([813,814] num[814,815] ,[815,816] null[817,821] ,[821,822] {[823,824] name[825,826] :[826,827] num[828,829] }[830,831] ,[831,832] {[833,834] }[834,835] )[835,836] )[836,837] )[837,838] ;[838,839] name[840,847] .[847,848] name[848,851] ([851,852] name[852,856] .[856,857] name[857,866] ([866,867] name[867,873] ([873,874] num[874,875] ,[875,876] {[877,878] name[879,880] :[880,881] num[882,883] }[884,885] ,[885,886] {[887,888] name[889,890] :[890,891] num[892,893] }[894,895] ,[895,896] {[897,898] }[898,899] )[899,900] )[900,901] )[901,902] ;[902,903] end=904
```

## parses: tree

```
Program[0,904] sourceType="module"
  body[0]: FunctionDeclaration[149,550]
    id: Identifier[158,164] name="update"
    params[0]: Identifier[165,168] name="tag"
    params[1]: Identifier[170,177] name="payload"
    params[2]: Identifier[179,184] name="state"
    params[3]: Identifier[186,191] name="flags"
    body: BlockStatement[193,550]
      body[0]: VariableDeclaration[196,213] kind="var"
        declarations: VariableDeclarator[200,212]
          id: Identifier[200,204] name="next"
          init: Identifier[207,212] name="state"
      body[1]: LabeledStatement[215,533]
        label: Identifier[215,216] name="a"
        body: SwitchStatement[218,533]
          discriminant: Identifier[226,229] name="tag"
          cases[0]: SwitchCase[235,289]
            test: Literal[240,241] value=3 raw="3"
            consequent: ExpressionStatement[246,289]
              expression: AssignmentExpression[246,288] operator="="
                left: MemberExpression[246,257]
                  object: Identifier[246,251] name="flags"
                  property: Identifier[252,257] name="value"
                right: BinaryExpression[260,288] operator="|"
                  left: BinaryExpression[261,281] operator="&"
                    left: MemberExpression[261,272]
                      object: Identifier[261,266] name="flags"
                      property: Identifier[267,272] name="value"
                    right: UnaryExpression[275,281] prefix operator="-"
                      argument: Literal[276,281] value=65537 raw="65537"
                  right: Literal[285,288] value=128 raw="128"
          cases[1]: SwitchCase[292,503]
            test: Literal[297,298] value=0 raw="0"
            consequent[0]: ExpressionStatement[303,319]
              expression: AssignmentExpression[303,318] operator="="
                left: Identifier[303,308] name="flags"
                right: Identifier[311,318] name="payload"
            consequent[1]: ExpressionStatement[323,398]
              expression: AssignmentExpression[323,397] operator="="
                left: Identifier[323,327] name="next"
                right: ConditionalExpression[330,397]
                  test: BinaryExpression[330,357] operator="==="
                    left: Literal[330,340] value="function" raw="\"function\""
                    right: UnaryExpression[345,357] prefix operator="typeof"
                      argument: Identifier[352,357] name="flags"
                  consequent: CallExpression[360,389]
                    callee: MemberExpression[360,370]
                      object: Identifier[360,365] name="flags"
                      property: Identifier[366,370] name="call"
                    arguments[0]: Literal[371,375] raw="null"
                    arguments[1]: Identifier[377,382] name="state"
                    arguments[2]: Identifier[384,388] name="next"
                  alternate: Identifier[392,397] name="flags"
            consequent[2]: IfStatement[402,448]
              test: LogicalExpression[406,438] operator="||"
                left: BinaryExpression[406,419] operator="==="
                  left: Literal[406,410] raw="null"
                  right: Identifier[415,419] name="next"
                right: BinaryExpression[423,438] operator="==="
                  left: UnaryExpression[423,429] prefix operator="void"
                    argument: Literal[428,429] value=0 raw="0"
                  right: Identifier[434,438] name="next"
              consequent: BreakStatement[440,448]
                label: Identifier[446,447] name="a"
            consequent[3]: ExpressionStatement[452,491]
              expression: AssignmentExpression[452,490] operator="="
                left: Identifier[452,457] name="state"
                right: CallExpression[460,490]
                  callee: MemberExpression[460,473]
                    object: Identifier[460,466] name="Object"
                    property: Identifier[467,473] name="assign"
                  arguments[0]: ObjectExpression[474,476]
                  arguments[1]: Identifier[478,483] name="state"
                  arguments[2]: Identifier[485,489] name="next"
            consequent[4]: BreakStatement[495,503]
              label: Identifier[501,502] name="a"
          cases[2]: SwitchCase[506,530]
            test: Literal[511,512] value=2 raw="2"
            consequent: ExpressionStatement[517,530]
              expression: AssignmentExpression[517,529] operator="="
                left: Identifier[517,522] name="state"
                right: Literal[525,529] raw="null"
      body[2]: ReturnStatement[535,548]
        argument: Identifier[542,547] name="state"
  body[1]: ExpressionStatement[551,614]
    expression: CallExpression[551,613]
      callee: MemberExpression[551,562]
        object: Identifier[551,558] name="console"
        property: Identifier[559,562] name="log"
      arguments: CallExpression[563,612]
        callee: MemberExpression[563,577]
          object: Identifier[563,567] name="JSON"
          property: Identifier[568,577] name="stringify"
        arguments: CallExpression[578,611]
          callee: Identifier[578,584] name="update"
          arguments[0]: Literal[585,586] value=0 raw="0"
          arguments[1]: ObjectExpression[588,596]
            properties: Property[590,594] kind="init"
              key: Identifier[590,591] name="a"
              value: Literal[593,594] value=1 raw="1"
          arguments[2]: ObjectExpression[598,606]
            properties: Property[600,604] kind="init"
              key: Identifier[600,601] name="b"
              value: Literal[603,604] value=2 raw="2"
          arguments[3]: ObjectExpression[608,610]
  body[2]: ExpressionStatement[615,688]
    expression: CallExpression[615,687]
      callee: MemberExpression[615,626]
        object: Identifier[615,622] name="console"
        property: Identifier[623,626] name="log"
      arguments: CallExpression[627,686]
        callee: MemberExpression[627,641]
          object: Identifier[627,631] name="JSON"
          property: Identifier[632,641] name="stringify"
        arguments: CallExpression[642,685]
          callee: Identifier[642,648] name="update"
          arguments[0]: Literal[649,650] value=3 raw="3"
          arguments[1]: ObjectExpression[652,660]
            properties: Property[654,658] kind="init"
              key: Identifier[654,655] name="a"
              value: Literal[657,658] value=1 raw="1"
          arguments[2]: ObjectExpression[662,670]
            properties: Property[664,668] kind="init"
              key: Identifier[664,665] name="b"
              value: Literal[667,668] value=2 raw="2"
          arguments[3]: ObjectExpression[672,684]
            properties: Property[674,682] kind="init"
              key: Identifier[674,679] name="value"
              value: Literal[681,682] value=0 raw="0"
  body[3]: ExpressionStatement[689,779]
    expression: CallExpression[689,778]
      callee: MemberExpression[689,700]
        object: Identifier[689,696] name="console"
        property: Identifier[697,700] name="log"
      arguments: CallExpression[701,777]
        callee: MemberExpression[701,715]
          object: Identifier[701,705] name="JSON"
          property: Identifier[706,715] name="stringify"
        arguments: CallExpression[716,776]
          callee: Identifier[716,722] name="update"
          arguments[0]: Literal[723,724] value=0 raw="0"
          arguments[1]: FunctionExpression[726,761]
            params: Identifier[736,737] name="s"
            body: BlockStatement[739,761]
              body: ReturnStatement[741,759]
                argument: ObjectExpression[748,758]
                  properties: Property[750,756] kind="init"
                    key: Identifier[750,751] name="c"
                    value: MemberExpression[753,756]
                      object: Identifier[753,754] name="s"
                      property: Identifier[755,756] name="b"
          arguments[2]: ObjectExpression[763,771]
            properties: Property[765,769] kind="init"
              key: Identifier[765,766] name="b"
              value: Literal[768,769] value=2 raw="2"
          arguments[3]: ObjectExpression[773,775]
  body[4]: ExpressionStatement[780,839]
    expression: CallExpression[780,838]
      callee: MemberExpression[780,791]
        object: Identifier[780,787] name="console"
        property: Identifier[788,791] name="log"
      arguments: CallExpression[792,837]
        callee: MemberExpression[792,806]
          object: Identifier[792,796] name="JSON"
          property: Identifier[797,806] name="stringify"
        arguments: CallExpression[807,836]
          callee: Identifier[807,813] name="update"
          arguments[0]: Literal[814,815] value=0 raw="0"
          arguments[1]: Literal[817,821] raw="null"
          arguments[2]: ObjectExpression[823,831]
            properties: Property[825,829] kind="init"
              key: Identifier[825,826] name="b"
              value: Literal[828,829] value=2 raw="2"
          arguments[3]: ObjectExpression[833,835]
  body[5]: ExpressionStatement[840,903]
    expression: CallExpression[840,902]
      callee: MemberExpression[840,851]
        object: Identifier[840,847] name="console"
        property: Identifier[848,851] name="log"
      arguments: CallExpression[852,901]
        callee: MemberExpression[852,866]
          object: Identifier[852,856] name="JSON"
          property: Identifier[857,866] name="stringify"
        arguments: CallExpression[867,900]
          callee: Identifier[867,873] name="update"
          arguments[0]: Literal[874,875] value=2 raw="2"
          arguments[1]: ObjectExpression[877,885]
            properties: Property[879,883] kind="init"
              key: Identifier[879,880] name="a"
              value: Literal[882,883] value=1 raw="1"
          arguments[2]: ObjectExpression[887,895]
            properties: Property[889,893] kind="init"
              key: Identifier[889,890] name="b"
              value: Literal[892,893] value=2 raw="2"
          arguments[3]: ObjectExpression[897,899]
```

## prints {"mode":"beautify"}: code

```
function update(tag, payload, state, flags) {
  var next = state;
  a: switch (tag) {
    case 3:
      flags.value = flags.value & -65537 | 128;
    case 0:
      flags = payload;
      next =
        "function" === typeof flags ? flags.call(null, state, next) : flags;
      if (null === next || void 0 === next) break a;
      state = Object.assign({}, state, next);
      break a;
    case 2:
      state = null;
  }
  return state;
}
console.log(JSON.stringify(update(0, { a: 1 }, { b: 2 }, {})));
console.log(JSON.stringify(update(3, { a: 1 }, { b: 2 }, { value: 0 })));
console.log(
  JSON.stringify(
    update(
      0,
      function (s) {
        return { c: s.b };
      },
      { b: 2 },
      {}
    )
  )
);
console.log(JSON.stringify(update(0, null, { b: 2 }, {})));
console.log(JSON.stringify(update(2, { a: 1 }, { b: 2 }, {})));
```

## prints {"mode":"minify"}: code

```
function update(tag,payload,state,flags){var next=state;a:switch(tag){case 3:flags.value=flags.value&-65537|128;case 0:flags=payload;next="function"===typeof flags?flags.call(null,state,next):flags;if(null===next||void 0===next)break a;state=Object.assign({},state,next);break a;case 2:state=null}return state}console.log(JSON.stringify(update(0,{a:1},{b:2},{})));console.log(JSON.stringify(update(3,{a:1},{b:2},{value:0})));console.log(JSON.stringify(update(0,function(s){return{c:s.b}},{b:2},{})));console.log(JSON.stringify(update(0,null,{b:2},{})));console.log(JSON.stringify(update(2,{a:1},{b:2},{})));
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
function update(tag,payload,state,flags){var next=state;a:switch(tag){case 3:flags.value=flags.value&-65537|128;case 0:flags=payload;next="function"===typeof flags?flags.call(null,state,next):flags;if(null===next||void 0===next)break a;state=Object.assign({},state,next);break a;case 2:state=null}return state}console.log(JSON.stringify(update(0,{a:1},{b:2},{})));console.log(JSON.stringify(update(3,{a:1},{b:2},{value:0})));console.log(JSON.stringify(update(0,function(s){return{c:s.b}},{b:2},{})));console.log(JSON.stringify(update(0,null,{b:2},{})));console.log(JSON.stringify(update(2,{a:1},{b:2},{})));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
function update(tag,payload,state,flags){var next=state;a:switch(tag){case 3:flags.value=flags.value&-65537|128;case 0:if((next="function"==typeof(flags=payload)?flags.call(null,state,next):flags)==null)break a;state=Object.assign({},state,next);break a;case 2:state=null}return state}console.log(JSON.stringify(update(0,{a:1},{b:2},{})));console.log(JSON.stringify(update(3,{a:1},{b:2},{value:0})));console.log(JSON.stringify(update(0,function(s){return{c:s.b}},{b:2},{})));console.log(JSON.stringify(update(0,null,{b:2},{})));console.log(JSON.stringify(update(2,{a:1},{b:2},{})));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
function a(a,t,e,l){var s=e;a:switch(a){case 3:l.value=l.value&-65537|128;case 0:if((s="function"==typeof(l=t)?l.call(null,e,s):l)==null)break a;e=Object.assign({},e,s);break a;case 2:e=null}return e}console.log(JSON.stringify(a(0,{a:1},{b:2},{})));console.log(JSON.stringify(a(3,{a:1},{b:2},{value:0})));console.log(JSON.stringify(a(0,function(a){return{c:a.b}},{b:2},{})));console.log(JSON.stringify(a(0,null,{b:2},{})));console.log(JSON.stringify(a(2,{a:1},{b:2},{})));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
function update(tag,payload,state,flags){var next=state;a:switch(tag){case 3:flags.value=flags.value&-65537|128;case 0:if((next="function"==typeof(flags=payload)?flags.call(null,state,next):flags)==null)break a;state=Object.assign({},state,next);break a;case 2:state=null}return state}console.log(JSON.stringify(update(0,{a:1},{b:2},{})));console.log(JSON.stringify(update(3,{a:1},{b:2},{value:0})));console.log(JSON.stringify(update(0,function(s){return{c:s.b}},{b:2},{})));console.log(JSON.stringify(update(0,null,{b:2},{})));console.log(JSON.stringify(update(2,{a:1},{b:2},{})));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
function update(a,e,l,n){var o=l
a:switch(a){case 3:n.value=n.value&-65537|128
case 0:if((o="function"==typeof(n=e)?n.call(null,l,o):n)==null)break a
l=Object.assign({},l,o)
break a
case 2:l=null}return l}console.log(JSON.stringify(update(0,{a:1},{b:2},{})))
console.log(JSON.stringify(update(3,{a:1},{b:2},{value:0})))
console.log(JSON.stringify(update(0,function(a){return{c:a.b}},{b:2},{})))
console.log(JSON.stringify(update(0,null,{b:2},{})))
console.log(JSON.stringify(update(2,{a:1},{b:2},{})))

```

## prints {"mode":"copy"}: code

```
// ReactDOM 18's update queue: `case 3` falls through into `case 0`, whose
// conditional assignment must survive folding into the null-first check.
function update(tag, payload, state, flags) {
	var next = state;
	a: switch (tag) {
		case 3:
			flags.value = (flags.value & -65537) | 128;
		case 0:
			flags = payload;
			next = "function" === typeof flags ? flags.call(null, state, next) : flags;
			if (null === next || void 0 === next) break a;
			state = Object.assign({}, state, next);
			break a;
		case 2:
			state = null;
	}
	return state;
}
console.log(JSON.stringify(update(0, { a: 1 }, { b: 2 }, {})));
console.log(JSON.stringify(update(3, { a: 1 }, { b: 2 }, { value: 0 })));
console.log(JSON.stringify(update(0, function (s) { return { c: s.b }; }, { b: 2 }, {})));
console.log(JSON.stringify(update(0, null, { b: 2 }, {})));
console.log(JSON.stringify(update(2, { a: 1 }, { b: 2 }, {})));

```
