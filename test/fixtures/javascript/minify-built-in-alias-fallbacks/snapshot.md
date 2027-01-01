## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] string[16,28|17,27]="use strict" ;[28,29] var[31,34] name[35,38] =[39,40] [[41,42] ][42,43] ;[43,44] const[46,51] name[52,57] =[58,59] ([60,61] name[61,66] )[66,67] =>[68,70] ([71,72] name[72,76] .[76,77] name[77,80] ([80,81] )[81,82] </>/<=/>=[83,84] num[85,86] ?[87,88] name[89,94] :[95,96] string[97,99|98,98]="" )[99,100] ;[100,101] comment[104,173|106,173|104,106]// function[175,183] name[184,190] ([190,191] name[191,197] )[197,198] {[199,200] name[203,209] =[210,211] name[212,222] ;[222,223] return[226,232] typeof[233,239] name[240,246] .[246,247] name[247,251] ;[251,252] }[254,255] name[257,260] .[260,261] name[261,265] ([265,266] name[266,272] ([272,273] {[273,274] }[274,275] )[275,276] )[276,277] ;[277,278] comment[281,326|283,326|281,283]// const[328,333] name[334,338] =[339,340] name[341,351] ;[351,352] const[354,359] name[360,364] =[365,366] name[367,372] ([372,373] string[373,379|374,378]="Math" )[379,380] ;[380,381] name[383,386] .[386,387] name[387,391] ([391,392] typeof[392,398] name[399,403] [[403,404] name[404,408] ][408,409] )[409,410] ;[410,411] comment[414,462|416,462|414,416]// const[464,469] name[470,481] =[482,483] name[484,490] .[490,491] name[491,500] ;[500,501] const[503,508] name[509,512] =[513,514] name[515,520] ([520,521] string[521,537|522,536]="minifyFallback" )[537,538] ;[538,539] name[541,552] [[552,553] name[553,556] ][556,557] =[558,559] num[560,561] ;[561,562] for[564,567] ([568,569] name[569,572] name[573,574] =[575,576] num[577,578] ;[578,579] name[580,581] </>/<=/>=[582,583] num[584,585] ;[585,586] name[587,588] ++/--[588,590] )[590,591] name[592,603] [[603,604] `[604,605] template[605,620] ${[620,622] name[622,623] }[623,624] template[624,624] `[624,625] ][625,626] =[627,628] num[629,630] ;[630,631] name[633,636] .[636,637] name[637,641] ([641,642] {[642,643] }[643,644] .[644,645] name[645,659] ,[659,660] {[661,662] }[662,663] .[663,664] name[664,680] )[680,681] ;[681,682] delete[684,690] name[691,702] [[702,703] name[703,706] ][706,707] ;[707,708] delete[710,716] name[717,728] .[728,729] name[729,745] ;[745,746] comment[749,800|751,800|749,751]// const[802,807] name[808,814] =[815,816] name[817,823] ([823,824] string[824,841|825,840]="minify-fallback" )[841,842] ;[842,843] name[845,855] [[855,856] name[856,862] ][862,863] =[864,865] num[866,867] ;[867,868] name[870,873] .[873,874] name[874,878] ([878,879] name[879,889] [[889,890] name[890,896] ][896,897] )[897,898] ;[898,899] delete[901,907] name[908,918] [[918,919] name[919,925] ][925,926] ;[926,927] comment[930,1005|932,1005|930,932]// function[1007,1015] name[1016,1022] ([1022,1023] )[1023,1024] {[1025,1026] return[1029,1035] name[1036,1039] ;[1039,1040] }[1042,1043] name[1045,1051] .[1051,1052] name[1052,1063] =[1064,1065] string[1066,1074|1067,1073]="Unused" ;[1074,1075] name[1078,1085] .[1085,1086] name[1086,1089] ([1089,1090] name[1090,1093] .[1093,1094] name[1094,1098] ([1098,1099] string[1099,1102|1100,1101]=" " )[1102,1103] )[1103,1104] ;[1104,1105] }[1106,1107] )[1107,1108] ([1108,1109] )[1109,1110] ;[1110,1111] end=1112
```

## parses: tree

```
Program[0,1112] sourceType="module"
  body: ExpressionStatement[0,1111]
    expression: CallExpression[0,1110]
      callee: FunctionExpression[1,1107]
        body: BlockStatement[13,1107]
          body[0]: ExpressionStatement[16,29] directive="use strict"
            expression: Literal[16,28] value="use strict" raw="\"use strict\""
          body[1]: VariableDeclaration[31,44] kind="var"
            declarations: VariableDeclarator[35,43]
              id: Identifier[35,38] name="log"
              init: ArrayExpression[41,43]
          body[2]: VariableDeclaration[46,101] kind="const"
            declarations: VariableDeclarator[52,100]
              id: Identifier[52,57] name="keyOf"
              init: ArrowFunctionExpression[60,100] expression
                params: Identifier[61,66] name="value"
                body: ConditionalExpression[72,99]
                  test: BinaryExpression[72,86] operator=">"
                    left: CallExpression[72,82]
                      callee: MemberExpression[72,80]
                        object: Identifier[72,76] name="Date"
                        property: Identifier[77,80] name="now"
                    right: Literal[85,86] value=0 raw="0"
                  consequent: Identifier[89,94] name="value"
                  alternate: Literal[97,99] raw="\"\""
          body[3]: FunctionDeclaration[175,255]
            id: Identifier[184,190] name="rootOf"
            params: Identifier[191,197] name="target"
            body: BlockStatement[199,255]
              body[0]: ExpressionStatement[203,223]
                expression: AssignmentExpression[203,222] operator="="
                  left: Identifier[203,209] name="target"
                  right: Identifier[212,222] name="globalThis"
              body[1]: ReturnStatement[226,252]
                argument: UnaryExpression[233,251] prefix operator="typeof"
                  argument: MemberExpression[240,251]
                    object: Identifier[240,246] name="target"
                    property: Identifier[247,251] name="Math"
          body[4]: ExpressionStatement[257,278]
            expression: CallExpression[257,277]
              callee: MemberExpression[257,265]
                object: Identifier[257,260] name="log"
                property: Identifier[261,265] name="push"
              arguments: CallExpression[266,276]
                callee: Identifier[266,272] name="rootOf"
                arguments: ObjectExpression[273,275]
          body[5]: VariableDeclaration[328,352] kind="const"
            declarations: VariableDeclarator[334,351]
              id: Identifier[334,338] name="root"
              init: Identifier[341,351] name="globalThis"
          body[6]: VariableDeclaration[354,381] kind="const"
            declarations: VariableDeclarator[360,380]
              id: Identifier[360,364] name="name"
              init: CallExpression[367,380]
                callee: Identifier[367,372] name="keyOf"
                arguments: Literal[373,379] value="Math" raw="\"Math\""
          body[7]: ExpressionStatement[383,411]
            expression: CallExpression[383,410]
              callee: MemberExpression[383,391]
                object: Identifier[383,386] name="log"
                property: Identifier[387,391] name="push"
              arguments: UnaryExpression[392,409] prefix operator="typeof"
                argument: MemberExpression[399,409] computed
                  object: Identifier[399,403] name="root"
                  property: Identifier[404,408] name="name"
          body[8]: VariableDeclaration[464,501] kind="const"
            declarations: VariableDeclarator[470,500]
              id: Identifier[470,481] name="objectProto"
              init: MemberExpression[484,500]
                object: Identifier[484,490] name="Object"
                property: Identifier[491,500] name="prototype"
          body[9]: VariableDeclaration[503,539] kind="const"
            declarations: VariableDeclarator[509,538]
              id: Identifier[509,512] name="key"
              init: CallExpression[515,538]
                callee: Identifier[515,520] name="keyOf"
                arguments: Literal[521,537] value="minifyFallback" raw="\"minifyFallback\""
          body[10]: ExpressionStatement[541,562]
            expression: AssignmentExpression[541,561] operator="="
              left: MemberExpression[541,557] computed
                object: Identifier[541,552] name="objectProto"
                property: Identifier[553,556] name="key"
              right: Literal[560,561] value=1 raw="1"
          body[11]: ForStatement[564,631]
            init: VariableDeclaration[569,578] kind="let"
              declarations: VariableDeclarator[573,578]
                id: Identifier[573,574] name="i"
                init: Literal[577,578] value=0 raw="0"
            test: BinaryExpression[580,585] operator="<"
              left: Identifier[580,581] name="i"
              right: Literal[584,585] value=1 raw="1"
            update: UpdateExpression[587,590] operator="++"
              argument: Identifier[587,588] name="i"
            body: ExpressionStatement[592,631]
              expression: AssignmentExpression[592,630] operator="="
                left: MemberExpression[592,626] computed
                  object: Identifier[592,603] name="objectProto"
                  property: TemplateLiteral[604,625]
                    quasis[0]: TemplateElement[605,620] value={"raw":"$minifyFallback","cooked":"$minifyFallback"}
                    quasis[1]: TemplateElement[624,624] value={"raw":"","cooked":""} tail
                    expressions: Identifier[622,623] name="i"
                right: Literal[629,630] value=2 raw="2"
          body[12]: ExpressionStatement[633,682]
            expression: CallExpression[633,681]
              callee: MemberExpression[633,641]
                object: Identifier[633,636] name="log"
                property: Identifier[637,641] name="push"
              arguments[0]: MemberExpression[642,659]
                object: ObjectExpression[642,644]
                property: Identifier[645,659] name="minifyFallback"
              arguments[1]: MemberExpression[661,680]
                object: ObjectExpression[661,663]
                property: Identifier[664,680] name="$minifyFallback0"
          body[13]: ExpressionStatement[684,708]
            expression: UnaryExpression[684,707] prefix operator="delete"
              argument: MemberExpression[691,707] computed
                object: Identifier[691,702] name="objectProto"
                property: Identifier[703,706] name="key"
          body[14]: ExpressionStatement[710,746]
            expression: UnaryExpression[710,745] prefix operator="delete"
              argument: MemberExpression[717,745]
                object: Identifier[717,728] name="objectProto"
                property: Identifier[729,745] name="$minifyFallback0"
          body[15]: VariableDeclaration[802,843] kind="const"
            declarations: VariableDeclarator[808,842]
              id: Identifier[808,814] name="marker"
              init: CallExpression[817,842]
                callee: Identifier[817,823] name="Symbol"
                arguments: Literal[824,841] value="minify-fallback" raw="\"minify-fallback\""
          body[16]: ExpressionStatement[845,868]
            expression: AssignmentExpression[845,867] operator="="
              left: MemberExpression[845,863] computed
                object: Identifier[845,855] name="globalThis"
                property: Identifier[856,862] name="marker"
              right: Literal[866,867] value=3 raw="3"
          body[17]: ExpressionStatement[870,899]
            expression: CallExpression[870,898]
              callee: MemberExpression[870,878]
                object: Identifier[870,873] name="log"
                property: Identifier[874,878] name="push"
              arguments: MemberExpression[879,897] computed
                object: Identifier[879,889] name="globalThis"
                property: Identifier[890,896] name="marker"
          body[18]: ExpressionStatement[901,927]
            expression: UnaryExpression[901,926] prefix operator="delete"
              argument: MemberExpression[908,926] computed
                object: Identifier[908,918] name="globalThis"
                property: Identifier[919,925] name="marker"
          body[19]: FunctionDeclaration[1007,1043]
            id: Identifier[1016,1022] name="Unused"
            body: BlockStatement[1025,1043]
              body: ReturnStatement[1029,1040]
                argument: Identifier[1036,1039] name="log"
          body[20]: ExpressionStatement[1045,1075]
            expression: AssignmentExpression[1045,1074] operator="="
              left: MemberExpression[1045,1063]
                object: Identifier[1045,1051] name="Unused"
                property: Identifier[1052,1063] name="displayName"
              right: Literal[1066,1074] value="Unused" raw="\"Unused\""
          body[21]: ExpressionStatement[1078,1105]
            expression: CallExpression[1078,1104]
              callee: MemberExpression[1078,1089]
                object: Identifier[1078,1085] name="console"
                property: Identifier[1086,1089] name="log"
              arguments: CallExpression[1090,1103]
                callee: MemberExpression[1090,1098]
                  object: Identifier[1090,1093] name="log"
                  property: Identifier[1094,1098] name="join"
                arguments: Literal[1099,1102] value=" " raw="\" \""
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    "use strict";
    var log = [];
    const keyOf = (value) => Date.now() > 0 ? value : "";
    function rootOf(target) {
      target = globalThis;
      return typeof target.Math;
    }
    log.push(rootOf({}));
    const root = globalThis;
    const name = keyOf("Math");
    log.push(typeof root[name]);
    const objectProto = Object.prototype;
    const key = keyOf("minifyFallback");
    objectProto[key] = 1;
    for (let i = 0; i < 1; i++) objectProto[`$minifyFallback${i}`] = 2;
    log.push({}.minifyFallback, {}.$minifyFallback0);
    delete objectProto[key];
    delete objectProto.$minifyFallback0;
    const marker = Symbol("minify-fallback");
    globalThis[marker] = 3;
    log.push(globalThis[marker]);
    delete globalThis[marker];
    function Unused() {
      return log;
    }
    Unused.displayName = "Unused";

    console.log(log.join(" "));
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){"use strict";var log=[];const keyOf=value=>Date.now()>0?value:"";function rootOf(target){target=globalThis;return typeof target.Math}log.push(rootOf({}));const root=globalThis;const name=keyOf("Math");log.push(typeof root[name]);const objectProto=Object.prototype;const key=keyOf("minifyFallback");objectProto[key]=1;for(let i=0;i<1;i++)objectProto[`$minifyFallback${i}`]=2;log.push({}.minifyFallback,{}.$minifyFallback0);delete objectProto[key];delete objectProto.$minifyFallback0;const marker=Symbol("minify-fallback");globalThis[marker]=3;log.push(globalThis[marker]);delete globalThis[marker];function Unused(){return log}Unused.displayName="Unused";console.log(log.join(" "))})();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
!function(){"use strict";var log=[];log.push(typeof globalThis.Math);let root=globalThis,name=Date.now()>0?"Math":"";log.push(typeof root[name]);let objectProto=Object.prototype,key=Date.now()>0?"minifyFallback":"";objectProto[key]=1;for(let i=0;i<1;i++)objectProto[`$minifyFallback${i}`]=2;log.push({}.minifyFallback,{}.$minifyFallback0),delete objectProto[key],delete objectProto.$minifyFallback0;let marker=Symbol("minify-fallback");globalThis[marker]=3,log.push(globalThis[marker]),delete globalThis[marker],function(){return log}.displayName="Unused",console.log(log.join(" "))}();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
!function(){"use strict";var l=[];l.push(typeof globalThis.Math);let o=globalThis,t=Date.now()>0?"Math":"";l.push(typeof o[t]);let n=Object.prototype,a=Date.now()>0?"minifyFallback":"";n[a]=1;for(let l=0;l<1;l++)n[`$minifyFallback${l}`]=2;l.push({}.minifyFallback,{}.$minifyFallback0);delete n[a];delete n.$minifyFallback0;let i=Symbol("minify-fallback");globalThis[i]=3;l.push(globalThis[i]);delete globalThis[i];(function(){return l}).displayName="Unused";console.log(l.join(" "))}();
```

## prints {"mode":"copy"}: code

```
(function () {
	"use strict";
	var log = [];
	const keyOf = (value) => (Date.now() > 0 ? value : "");

	// A parameter set to the global object, which `arguments` may alias.
	function rootOf(target) {
		target = globalThis;
		return typeof target.Math;
	}
	log.push(rootOf({}));

	// The global object read at a key not known.
	const root = globalThis;
	const name = keyOf("Math");
	log.push(typeof root[name]);

	// `Object.prototype` written at keys not known.
	const objectProto = Object.prototype;
	const key = keyOf("minifyFallback");
	objectProto[key] = 1;
	for (let i = 0; i < 1; i++) objectProto[`$minifyFallback${i}`] = 2;
	log.push({}.minifyFallback, {}.$minifyFallback0);
	delete objectProto[key];
	delete objectProto.$minifyFallback0;

	// A symbol from `Symbol()` keys the global object.
	const marker = Symbol("minify-fallback");
	globalThis[marker] = 3;
	log.push(globalThis[marker]);
	delete globalThis[marker];

	// A component nothing renders, kept while a fallback notes every built-in.
	function Unused() {
		return log;
	}
	Unused.displayName = "Unused";

	console.log(log.join(" "));
})();

```
