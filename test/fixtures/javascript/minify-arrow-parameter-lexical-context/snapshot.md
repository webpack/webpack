## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] name[16,23] .[23,24] name[24,27] ([27,28] ([28,29] ([29,30] name[30,35] =[36,37] name[38,47] [[47,48] num[48,49] ][49,50] )[50,51] =>[52,54] name[55,60] )[60,61] ([61,62] )[62,63] )[63,64] ;[64,65] name[67,74] .[74,75] name[75,78] ([78,79] ([79,80] ([80,81] {[81,82] name[83,88] =[89,90] name[91,100] .[100,101] name[101,107] }[108,109] =[110,111] {[112,113] }[113,114] )[114,115] =>[116,118] name[119,124] )[124,125] ([125,126] )[126,127] )[127,128] ;[128,129] name[131,138] .[138,139] name[139,142] ([142,143] ([143,144] ([144,145] name[145,150] =[151,152] ([153,154] )[154,155] =>[156,158] name[159,168] .[168,169] name[169,175] )[175,176] =>[177,179] name[180,185] ([185,186] )[186,187] )[187,188] ([188,189] )[189,190] )[190,191] ;[191,192] name[194,201] .[201,202] name[202,205] ([205,206] ([206,207] ([207,208] name[208,213] =[214,215] new[216,219] .[219,220] name[220,226] )[226,227] =>[228,230] name[231,236] )[236,237] ([237,238] )[238,239] )[239,240] ;[240,241] name[243,250] .[250,251] name[251,254] ([254,255] ([255,256] ([256,257] name[257,262] =[263,264] function[265,273] ([274,275] )[275,276] {[277,278] return[279,285] name[286,295] .[295,296] name[296,302] ;[302,303] }[304,305] )[305,306] =>[307,309] name[310,315] ([315,316] num[316,317] ,[317,318] num[319,320] )[320,321] )[321,322] ([322,323] )[323,324] )[324,325] ;[325,326] }[327,328] )[328,329] ([329,330] )[330,331] ;[331,332] var[334,337] name[338,344] =[345,346] num[347,348] ;[348,349] name[350,357] .[357,358] name[358,361] ([361,362] function[362,370] ([371,372] )[372,373] {[374,375] if[377,379] ([380,381] name[381,387] )[387,388] return[389,395] name[396,405] [[405,406] num[406,407] ][407,408] ;[408,409] return[411,417] name[418,427] .[427,428] name[428,434] ;[434,435] }[436,437] ([437,438] )[438,439] )[439,440] ;[440,441] function[443,451] name[452,462] ([462,463] )[463,464] {[465,466] function[468,476] name[477,481] ([481,482] )[482,483] {[484,485] return[488,494] this[495,499] &&[500,502] this[503,507] .[507,508] name[508,513] ||[514,516] string[517,523|518,522]="bare" ;[523,524] }[526,527] return[529,535] function[536,544] ([545,546] )[546,547] {[548,549] return[552,558] name[559,563] ([563,564] )[564,565] ;[565,566] }[568,569] ;[569,570] }[571,572] name[573,580] .[580,581] name[581,584] ([584,585] name[585,595] ([595,596] )[596,597] .[597,598] name[598,602] ([602,603] {[603,604] name[605,610] :[610,611] string[612,619|613,618]="bound" }[620,621] )[621,622] )[622,623] ;[623,624] ([626,627] function[627,635] ([636,637] )[637,638] {[639,640] string[642,654|643,653]="use strict" ;[654,655] name[657,664] .[664,665] name[665,668] ([668,669] ([669,670] ([670,671] name[671,676] =[677,678] this[679,683] )[683,684] =>[685,687] name[688,693] ==/!=/===/!==[694,697] name[698,707] )[707,708] ([708,709] )[709,710] )[710,711] ;[711,712] }[713,714] )[714,715] ([715,716] )[716,717] ;[717,718] var[720,723] name[724,729] =[730,731] num[732,733] ;[733,734] ([735,736] function[736,744] ([745,746] )[746,747] {[748,749] if[751,753] ([754,755] name[755,760] ++/--[760,762] </>/<=/>=[763,765] num[766,767] )[767,768] return[769,775] ;[775,776] name[778,785] .[785,786] name[786,789] ([789,790] ([790,791] ([791,792] name[792,797] =[798,799] name[800,809] [[809,810] new[810,813] function[814,822] ([823,824] )[824,825] {[826,827] name[830,837] .[837,838] name[838,841] ([841,842] string[842,847|843,846]="key" )[847,848] ;[848,849] }[851,852] ([852,853] )[853,854] ][854,855] )[855,856] =>[857,859] string[860,866|861,865]="done" )[866,867] ([867,868] )[868,869] )[869,870] ;[870,871] }[872,873] )[873,874] ([874,875] )[875,876] ;[876,877] end=878
```

## parses: tree

```
Program[0,878] sourceType="module"
  body[0]: ExpressionStatement[0,332]
    expression: CallExpression[0,331]
      callee: FunctionExpression[1,328]
        body: BlockStatement[13,328]
          body[0]: ExpressionStatement[16,65]
            expression: CallExpression[16,64]
              callee: MemberExpression[16,27]
                object: Identifier[16,23] name="console"
                property: Identifier[24,27] name="log"
              arguments: CallExpression[28,63]
                callee: ArrowFunctionExpression[29,60] expression
                  params: AssignmentPattern[30,50]
                    left: Identifier[30,35] name="value"
                    right: MemberExpression[38,50] computed
                      object: Identifier[38,47] name="arguments"
                      property: Literal[48,49] value=0 raw="0"
                  body: Identifier[55,60] name="value"
          body[1]: ExpressionStatement[67,129]
            expression: CallExpression[67,128]
              callee: MemberExpression[67,78]
                object: Identifier[67,74] name="console"
                property: Identifier[75,78] name="log"
              arguments: CallExpression[79,127]
                callee: ArrowFunctionExpression[80,124] expression
                  params: AssignmentPattern[81,114]
                    left: ObjectPattern[81,109]
                      properties: Property[83,107] shorthand kind="init"
                        key: Identifier[83,88] name="value"
                        value: AssignmentPattern[83,107]
                          left: Identifier[83,88] name="value"
                          right: MemberExpression[91,107]
                            object: Identifier[91,100] name="arguments"
                            property: Identifier[101,107] name="length"
                    right: ObjectExpression[112,114]
                  body: Identifier[119,124] name="value"
          body[2]: ExpressionStatement[131,192]
            expression: CallExpression[131,191]
              callee: MemberExpression[131,142]
                object: Identifier[131,138] name="console"
                property: Identifier[139,142] name="log"
              arguments: CallExpression[143,190]
                callee: ArrowFunctionExpression[144,187] expression
                  params: AssignmentPattern[145,175]
                    left: Identifier[145,150] name="value"
                    right: ArrowFunctionExpression[153,175] expression
                      body: MemberExpression[159,175]
                        object: Identifier[159,168] name="arguments"
                        property: Identifier[169,175] name="length"
                  body: CallExpression[180,187]
                    callee: Identifier[180,185] name="value"
          body[3]: ExpressionStatement[194,241]
            expression: CallExpression[194,240]
              callee: MemberExpression[194,205]
                object: Identifier[194,201] name="console"
                property: Identifier[202,205] name="log"
              arguments: CallExpression[206,239]
                callee: ArrowFunctionExpression[207,236] expression
                  params: AssignmentPattern[208,226]
                    left: Identifier[208,213] name="value"
                    right: MetaProperty[216,226]
                      meta: Identifier[216,219] name="new"
                      property: Identifier[220,226] name="target"
                  body: Identifier[231,236] name="value"
          body[4]: ExpressionStatement[243,326]
            expression: CallExpression[243,325]
              callee: MemberExpression[243,254]
                object: Identifier[243,250] name="console"
                property: Identifier[251,254] name="log"
              arguments: CallExpression[255,324]
                callee: ArrowFunctionExpression[256,321] expression
                  params: AssignmentPattern[257,305]
                    left: Identifier[257,262] name="value"
                    right: FunctionExpression[265,305]
                      body: BlockStatement[277,305]
                        body: ReturnStatement[279,303]
                          argument: MemberExpression[286,302]
                            object: Identifier[286,295] name="arguments"
                            property: Identifier[296,302] name="length"
                  body: CallExpression[310,321]
                    callee: Identifier[310,315] name="value"
                    arguments[0]: Literal[316,317] value=1 raw="1"
                    arguments[1]: Literal[319,320] value=2 raw="2"
  body[1]: VariableDeclaration[334,349] kind="var"
    declarations: VariableDeclarator[338,348]
      id: Identifier[338,344] name="choice"
      init: Literal[347,348] value=0 raw="0"
  body[2]: ExpressionStatement[350,441]
    expression: CallExpression[350,440]
      callee: MemberExpression[350,361]
        object: Identifier[350,357] name="console"
        property: Identifier[358,361] name="log"
      arguments: CallExpression[362,439]
        callee: FunctionExpression[362,437]
          body: BlockStatement[374,437]
            body[0]: IfStatement[377,409]
              test: Identifier[381,387] name="choice"
              consequent: ReturnStatement[389,409]
                argument: MemberExpression[396,408] computed
                  object: Identifier[396,405] name="arguments"
                  property: Literal[406,407] value=0 raw="0"
            body[1]: ReturnStatement[411,435]
              argument: MemberExpression[418,434]
                object: Identifier[418,427] name="arguments"
                property: Identifier[428,434] name="length"
  body[3]: FunctionDeclaration[443,572]
    id: Identifier[452,462] name="makeReader"
    body: BlockStatement[465,572]
      body[0]: FunctionDeclaration[468,527]
        id: Identifier[477,481] name="read"
        body: BlockStatement[484,527]
          body: ReturnStatement[488,524]
            argument: LogicalExpression[495,523] operator="||"
              left: LogicalExpression[495,513] operator="&&"
                left: ThisExpression[495,499]
                right: MemberExpression[503,513]
                  object: ThisExpression[503,507]
                  property: Identifier[508,513] name="value"
              right: Literal[517,523] value="bare" raw="\"bare\""
      body[1]: ReturnStatement[529,570]
        argument: FunctionExpression[536,569]
          body: BlockStatement[548,569]
            body: ReturnStatement[552,566]
              argument: CallExpression[559,565]
                callee: Identifier[559,563] name="read"
  body[4]: ExpressionStatement[573,624]
    expression: CallExpression[573,623]
      callee: MemberExpression[573,584]
        object: Identifier[573,580] name="console"
        property: Identifier[581,584] name="log"
      arguments: CallExpression[585,622]
        callee: MemberExpression[585,602]
          object: CallExpression[585,597]
            callee: Identifier[585,595] name="makeReader"
          property: Identifier[598,602] name="call"
        arguments: ObjectExpression[603,621]
          properties: Property[605,619] kind="init"
            key: Identifier[605,610] name="value"
            value: Literal[612,619] value="bound" raw="\"bound\""
  body[5]: ExpressionStatement[626,718]
    expression: CallExpression[626,717]
      callee: FunctionExpression[627,714]
        body: BlockStatement[639,714]
          body[0]: ExpressionStatement[642,655] directive="use strict"
            expression: Literal[642,654] value="use strict" raw="\"use strict\""
          body[1]: ExpressionStatement[657,712]
            expression: CallExpression[657,711]
              callee: MemberExpression[657,668]
                object: Identifier[657,664] name="console"
                property: Identifier[665,668] name="log"
              arguments: CallExpression[669,710]
                callee: ArrowFunctionExpression[670,707] expression
                  params: AssignmentPattern[671,683]
                    left: Identifier[671,676] name="value"
                    right: ThisExpression[679,683]
                  body: BinaryExpression[688,707] operator="==="
                    left: Identifier[688,693] name="value"
                    right: Identifier[698,707] name="undefined"
  body[6]: VariableDeclaration[720,734] kind="var"
    declarations: VariableDeclarator[724,733]
      id: Identifier[724,729] name="ticks"
      init: Literal[732,733] value=2 raw="2"
  body[7]: ExpressionStatement[735,877]
    expression: CallExpression[735,876]
      callee: FunctionExpression[736,873]
        body: BlockStatement[748,873]
          body[0]: IfStatement[751,776]
            test: BinaryExpression[755,767] operator="<="
              left: UpdateExpression[755,762] operator="--"
                argument: Identifier[755,760] name="ticks"
              right: Literal[766,767] value=0 raw="0"
            consequent: ReturnStatement[769,776]
          body[1]: ExpressionStatement[778,871]
            expression: CallExpression[778,870]
              callee: MemberExpression[778,789]
                object: Identifier[778,785] name="console"
                property: Identifier[786,789] name="log"
              arguments: CallExpression[790,869]
                callee: ArrowFunctionExpression[791,866] expression
                  params: AssignmentPattern[792,855]
                    left: Identifier[792,797] name="value"
                    right: MemberExpression[800,855] computed
                      object: Identifier[800,809] name="arguments"
                      property: NewExpression[810,854]
                        callee: FunctionExpression[814,852]
                          body: BlockStatement[826,852]
                            body: ExpressionStatement[830,849]
                              expression: CallExpression[830,848]
                                callee: MemberExpression[830,841]
                                  object: Identifier[830,837] name="console"
                                  property: Identifier[838,841] name="log"
                                arguments: Literal[842,847] value="key" raw="\"key\""
                  body: Literal[860,866] value="done" raw="\"done\""
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    console.log(((value = arguments[0]) => value)());
    console.log((({ value = arguments.length } = {}) => value)());
    console.log(((value = () => arguments.length) => value())());
    console.log(((value = new.target) => value)());
    console.log(
      (
        (
          value = function () {
            return arguments.length;
          }
        ) => value(1, 2)
      )()
    );
  }
)();

var choice = 0;
console.log(
  function () {
    if (choice) return arguments[0];
    return arguments.length;
  }()
);

function makeReader() {
  function read() {
    return this && this.value || "bare";
  }
  return function () {
    return read();
  };
}
console.log(makeReader().call({ value: "bound" }));

(
  function () {
    "use strict";
    console.log(((value = this) => value === undefined)());
  }
)();

var ticks = 2;
(
  function () {
    if (ticks-- <= 0) return;
    console.log(
      (
        (
          value =
            arguments[
              (
                new function () {
                  console.log("key");
                }()
              )
            ]
        ) => "done"
      )()
    );
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){console.log(((value=arguments[0])=>value)());console.log((({value=arguments.length}={})=>value)());console.log(((value=()=>arguments.length)=>value())());console.log(((value=new.target)=>value)());console.log(((value=function(){return arguments.length})=>value(1,2))())})();var choice=0;console.log(function(){if(choice)return arguments[0];return arguments.length}());function makeReader(){function read(){return this&&this.value||"bare"}return function(){return read()}}console.log(makeReader().call({value:"bound"}));(function(){"use strict";console.log(((value=this)=>value===undefined)())})();var ticks=2;(function(){if(ticks--<=0)return;console.log(((value=arguments[(new function(){console.log("key")})])=>"done")())})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){console.log(((value=arguments[0])=>value)()),console.log((({value=arguments.length}={})=>value)()),console.log(((value=()=>arguments.length)=>value())()),console.log(((value=new.target)=>value)()),console.log(((value=function(){return arguments.length})=>value(1,2))())}();var choice=0;console.log(function(){return choice?arguments[0]:arguments.length}());function makeReader(){return function(){return function(){return this&&this.value||"bare"}()}}console.log(makeReader().call({value:"bound"})),function(){"use strict";console.log(((value=this)=>value===void 0)())}();var ticks=2;!function(){ticks--<=0||console.log(((value=arguments[(new function(){console.log("key")})])=>"done")())}();
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":true,"toplevel":true}: code

```
!function(){console.log(((value=arguments[0])=>value)()),console.log((({value=arguments.length}={})=>value)()),console.log(((value=()=>arguments.length)=>value())()),console.log(((value=new.target)=>value)()),console.log(((value=function(){return arguments.length})=>value(1,2))())}(),console.log(function(){return arguments.length}()),console.log(function(){return function(){return this&&this.value||"bare"}()}.call({value:"bound"})),function(){"use strict";console.log(((value=this)=>value===void 0)())}();var e=2;!function(){e--<=0||console.log(((value=arguments[(new function(){console.log("key")})])=>"done")())}();
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
!function(){console.log(((value=arguments[0])=>value)()),console.log((({value=arguments.length}={})=>value)()),console.log(((value=()=>arguments.length)=>value())()),console.log(((value=new.target)=>value)()),console.log(((value=function(){return arguments.length})=>value(1,2))())}();var choice=0;console.log(function(){return choice?arguments[0]:arguments.length}());function makeReader(){return function(){return function(){return this&&this.value||"bare"}()}}console.log(makeReader().call({value:"bound"})),function(){"use strict";console.log(((value=this)=>value===void 0)())}();var ticks=2;!function(){ticks--<=0||console.log(((value=arguments[(new function(){console.log("key")})])=>"done")())}();
```

## prints {"mode":"copy"}: code

```
(function () {
	console.log(((value = arguments[0]) => value)());
	console.log((({ value = arguments.length } = {}) => value)());
	console.log(((value = () => arguments.length) => value())());
	console.log(((value = new.target) => value)());
	console.log(((value = function () { return arguments.length; }) => value(1, 2))());
})();

var choice = 0;
console.log(function () {
	if (choice) return arguments[0];
	return arguments.length;
}());

function makeReader() {
	function read() {
		return this && this.value || "bare";
	}
	return function () {
		return read();
	};
}
console.log(makeReader().call({ value: "bound" }));

(function () {
	"use strict";
	console.log(((value = this) => value === undefined)());
})();

var ticks = 2;
(function () {
	if (ticks-- <= 0) return;
	console.log(((value = arguments[new function () {
		console.log("key");
	}()]) => "done")());
})();

```
