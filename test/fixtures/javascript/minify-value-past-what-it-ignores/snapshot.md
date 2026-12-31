## tokenizes: tokens

```
comment[0,73|2,73|0,2]// comment[74,122|76,122|74,76]// const[123,128] name[129,132] =[133,134] [[135,136] ][136,137] ;[137,138] const[139,144] name[145,149] =[150,151] ([152,153] name[153,158] )[158,159] =>[160,162] ([163,164] name[164,167] .[167,168] name[168,172] ([172,173] name[173,178] )[178,179] ,[179,180] name[181,186] )[186,187] ;[187,188] const[189,194] name[195,201] =[202,203] ([204,205] )[205,206] =>[207,209] {[210,211] const[213,218] name[219,224] =[225,226] name[227,231] ([231,232] num[232,233] )[233,234] ;[234,235] const[237,242] name[243,249] =[250,251] [[252,253] ][253,254] ;[254,255] return[257,263] name[264,269] ;[269,270] }[271,272] ;[272,273] name[274,277] .[277,278] name[278,282] ([282,283] name[283,289] ([289,290] )[290,291] )[291,292] ;[292,293] const[294,299] name[300,305] =[306,307] {[308,309] name[310,311] :[311,312] num[313,314] }[315,316] ;[316,317] name[318,321] .[321,322] name[322,326] ([326,327] ([327,328] ([328,329] )[329,330] =>[331,333] name[334,339] .[339,340] name[340,341] )[341,342] ([342,343] name[343,347] ([347,348] num[348,349] )[349,350] ,[350,351] name[352,356] ([356,357] num[357,358] )[358,359] )[359,360] )[360,361] ;[361,362] comment[363,378|365,376|363,365]/* ([379,380] ([380,381] )[381,382] =>[383,385] name[386,391] .[391,392] name[392,393] )[393,394] ([394,395] name[395,399] ([399,400] num[400,401] )[401,402] )[402,403] ;[403,404] const[405,410] name[411,415] =[416,417] ([418,419] name[419,422] )[422,423] =>[424,426] {[427,428] name[430,433] name[434,439] =[440,441] name[442,445] ([445,446] )[446,447] ;[447,448] name[450,453] .[453,454] name[454,458] ([458,459] name[459,464] )[464,465] ;[465,466] name[468,471] name[472,478] ;[478,479] if[481,483] ([484,485] name[485,490] )[490,491] name[492,498] =[499,500] num[501,502] ;[502,503] return[505,511] name[512,518] ;[518,519] }[520,521] ;[521,522] name[523,526] .[526,527] name[527,531] ([531,532] name[532,536] ([536,537] ([537,538] )[538,539] =>[540,542] num[543,544] )[544,545] ,[545,546] name[547,551] ([551,552] ([552,553] )[553,554] =>[555,557] num[558,559] )[559,560] )[560,561] ;[561,562] const[563,568] name[569,574] =[575,576] ([577,578] name[578,582] )[582,583] =>[584,586] {[587,588] const[590,595] name[596,599] =[600,601] ([602,603] name[603,608] ,[608,609] name[610,612] )[612,613] =>[614,616] {[617,618] name[621,624] name[625,629] =[630,631] name[632,637] %[638,639] name[640,642] ;[642,643] if[646,648] ([649,650] name[650,654] </>/<=/>=[655,656] num[657,658] )[658,659] name[660,664] _=[665,667] name[668,670] ;[670,671] return[674,680] name[681,685] ;[685,686] }[688,689] ;[689,690] const[692,697] name[698,702] =[703,704] [[705,706] ][706,707] ;[707,708] for[710,713] ([714,715] const[715,720] name[721,725] name[726,728] name[729,733] )[733,734] name[735,739] .[739,740] name[740,744] ([744,745] name[745,748] ([748,749] name[749,753] ,[753,754] num[755,756] )[756,757] )[757,758] ;[758,759] return[761,767] name[768,772] .[772,773] name[773,777] ([777,778] )[778,779] ;[779,780] }[781,782] ;[782,783] name[784,787] .[787,788] name[788,792] ([792,793] name[793,798] ([798,799] [[799,800] +/-[800,801] num[801,802] ,[802,803] num[804,805] ,[805,806] num[807,808] ][808,809] )[809,810] )[810,811] ;[811,812] function[813,821] name[822,828] ([828,829] )[829,830] {[831,832] string[834,846|835,845]="use strict" ;[846,847] const[849,854] name[855,858] =[859,860] function[861,869] ([870,871] )[871,872] {[873,874] return[877,883] name[884,893] .[893,894] name[894,900] ;[900,901] }[903,904] ;[904,905] return[907,913] name[914,917] ([917,918] num[918,919] ,[919,920] num[921,922] )[922,923] ;[923,924] }[925,926] name[927,930] .[930,931] name[931,935] ([935,936] name[936,942] ([942,943] )[943,944] )[944,945] ;[945,946] name[947,954] .[954,955] name[955,958] ([958,959] name[959,962] .[962,963] name[963,967] ([967,968] )[968,969] )[969,970] ;[970,971] end=972
```

## parses: tree

```
Program[0,972] sourceType="module"
  body[0]: VariableDeclaration[123,138] kind="const"
    declarations: VariableDeclarator[129,137]
      id: Identifier[129,132] name="log"
      init: ArrayExpression[135,137]
  body[1]: VariableDeclaration[139,188] kind="const"
    declarations: VariableDeclarator[145,187]
      id: Identifier[145,149] name="note"
      init: ArrowFunctionExpression[152,187] expression
        params: Identifier[153,158] name="value"
        body: SequenceExpression[164,186]
          expressions[0]: CallExpression[164,179]
            callee: MemberExpression[164,172]
              object: Identifier[164,167] name="log"
              property: Identifier[168,172] name="push"
            arguments: Identifier[173,178] name="value"
          expressions[1]: Identifier[181,186] name="value"
  body[2]: VariableDeclaration[189,273] kind="const"
    declarations: VariableDeclarator[195,272]
      id: Identifier[195,201] name="folded"
      init: ArrowFunctionExpression[204,272]
        body: BlockStatement[210,272]
          body[0]: VariableDeclaration[213,235] kind="const"
            declarations: VariableDeclarator[219,234]
              id: Identifier[219,224] name="value"
              init: CallExpression[227,234]
                callee: Identifier[227,231] name="note"
                arguments: Literal[232,233] value=1 raw="1"
          body[1]: VariableDeclaration[237,255] kind="const"
            declarations: VariableDeclarator[243,254]
              id: Identifier[243,249] name="unread"
              init: ArrayExpression[252,254]
          body[2]: ReturnStatement[257,270]
            argument: Identifier[264,269] name="value"
  body[3]: ExpressionStatement[274,293]
    expression: CallExpression[274,292]
      callee: MemberExpression[274,282]
        object: Identifier[274,277] name="log"
        property: Identifier[278,282] name="push"
      arguments: CallExpression[283,291]
        callee: Identifier[283,289] name="folded"
  body[4]: VariableDeclaration[294,317] kind="const"
    declarations: VariableDeclarator[300,316]
      id: Identifier[300,305] name="given"
      init: ObjectExpression[308,316]
        properties: Property[310,314] kind="init"
          key: Identifier[310,311] name="x"
          value: Literal[313,314] value=3 raw="3"
  body[5]: ExpressionStatement[318,362]
    expression: CallExpression[318,361]
      callee: MemberExpression[318,326]
        object: Identifier[318,321] name="log"
        property: Identifier[322,326] name="push"
      arguments: CallExpression[327,360]
        callee: ArrowFunctionExpression[328,341] expression
          body: MemberExpression[334,341]
            object: Identifier[334,339] name="given"
            property: Identifier[340,341] name="x"
        arguments[0]: CallExpression[343,350]
          callee: Identifier[343,347] name="note"
          arguments: Literal[348,349] value=4 raw="4"
        arguments[1]: CallExpression[352,359]
          callee: Identifier[352,356] name="note"
          arguments: Literal[357,358] value=5 raw="5"
  body[6]: ExpressionStatement[379,404]
    expression: CallExpression[379,403]
      callee: ArrowFunctionExpression[380,393] expression
        body: MemberExpression[386,393]
          object: Identifier[386,391] name="given"
          property: Identifier[392,393] name="x"
      arguments: CallExpression[395,402]
        callee: Identifier[395,399] name="note"
        arguments: Literal[400,401] value=6 raw="6"
  body[7]: VariableDeclaration[405,522] kind="const"
    declarations: VariableDeclarator[411,521]
      id: Identifier[411,415] name="late"
      init: ArrowFunctionExpression[418,521]
        params: Identifier[419,422] name="ask"
        body: BlockStatement[427,521]
          body[0]: VariableDeclaration[430,448] kind="let"
            declarations: VariableDeclarator[434,447]
              id: Identifier[434,439] name="first"
              init: CallExpression[442,447]
                callee: Identifier[442,445] name="ask"
          body[1]: ExpressionStatement[450,466]
            expression: CallExpression[450,465]
              callee: MemberExpression[450,458]
                object: Identifier[450,453] name="log"
                property: Identifier[454,458] name="push"
              arguments: Identifier[459,464] name="first"
          body[2]: VariableDeclaration[468,479] kind="let"
            declarations: VariableDeclarator[472,478]
              id: Identifier[472,478] name="second"
          body[3]: IfStatement[481,503]
            test: Identifier[485,490] name="first"
            consequent: ExpressionStatement[492,503]
              expression: AssignmentExpression[492,502] operator="="
                left: Identifier[492,498] name="second"
                right: Literal[501,502] value=7 raw="7"
          body[4]: ReturnStatement[505,519]
            argument: Identifier[512,518] name="second"
  body[8]: ExpressionStatement[523,562]
    expression: CallExpression[523,561]
      callee: MemberExpression[523,531]
        object: Identifier[523,526] name="log"
        property: Identifier[527,531] name="push"
      arguments[0]: CallExpression[532,545]
        callee: Identifier[532,536] name="late"
        arguments: ArrowFunctionExpression[537,544] expression
          body: Literal[543,544] value=1 raw="1"
      arguments[1]: CallExpression[547,560]
        callee: Identifier[547,551] name="late"
        arguments: ArrowFunctionExpression[552,559] expression
          body: Literal[558,559] value=0 raw="0"
  body[9]: VariableDeclaration[563,783] kind="const"
    declarations: VariableDeclarator[569,782]
      id: Identifier[569,574] name="turns"
      init: ArrowFunctionExpression[577,782]
        params: Identifier[578,582] name="list"
        body: BlockStatement[587,782]
          body[0]: VariableDeclaration[590,690] kind="const"
            declarations: VariableDeclarator[596,689]
              id: Identifier[596,599] name="mod"
              init: ArrowFunctionExpression[602,689]
                params[0]: Identifier[603,608] name="value"
                params[1]: Identifier[610,612] name="by"
                body: BlockStatement[617,689]
                  body[0]: VariableDeclaration[621,643] kind="let"
                    declarations: VariableDeclarator[625,642]
                      id: Identifier[625,629] name="rest"
                      init: BinaryExpression[632,642] operator="%"
                        left: Identifier[632,637] name="value"
                        right: Identifier[640,642] name="by"
                  body[1]: IfStatement[646,671]
                    test: BinaryExpression[650,658] operator="<"
                      left: Identifier[650,654] name="rest"
                      right: Literal[657,658] value=0 raw="0"
                    consequent: ExpressionStatement[660,671]
                      expression: AssignmentExpression[660,670] operator="+="
                        left: Identifier[660,664] name="rest"
                        right: Identifier[668,670] name="by"
                  body[2]: ReturnStatement[674,686]
                    argument: Identifier[681,685] name="rest"
          body[1]: VariableDeclaration[692,708] kind="const"
            declarations: VariableDeclarator[698,707]
              id: Identifier[698,702] name="kept"
              init: ArrayExpression[705,707]
          body[2]: ForOfStatement[710,759]
            left: VariableDeclaration[715,725] kind="const"
              declarations: VariableDeclarator[721,725]
                id: Identifier[721,725] name="item"
            right: Identifier[729,733] name="list"
            body: ExpressionStatement[735,759]
              expression: CallExpression[735,758]
                callee: MemberExpression[735,744]
                  object: Identifier[735,739] name="kept"
                  property: Identifier[740,744] name="push"
                arguments: CallExpression[745,757]
                  callee: Identifier[745,748] name="mod"
                  arguments[0]: Identifier[749,753] name="item"
                  arguments[1]: Literal[755,756] value=3 raw="3"
          body[3]: ReturnStatement[761,780]
            argument: CallExpression[768,779]
              callee: MemberExpression[768,777]
                object: Identifier[768,772] name="kept"
                property: Identifier[773,777] name="join"
  body[10]: ExpressionStatement[784,812]
    expression: CallExpression[784,811]
      callee: MemberExpression[784,792]
        object: Identifier[784,787] name="log"
        property: Identifier[788,792] name="push"
      arguments: CallExpression[793,810]
        callee: Identifier[793,798] name="turns"
        arguments: ArrayExpression[799,809]
          elements[0]: UnaryExpression[800,802] prefix operator="-"
            argument: Literal[801,802] value=1 raw="1"
          elements[1]: Literal[804,805] value=4 raw="4"
          elements[2]: Literal[807,808] value=5 raw="5"
  body[11]: FunctionDeclaration[813,926]
    id: Identifier[822,828] name="strict"
    body: BlockStatement[831,926]
      body[0]: ExpressionStatement[834,847] directive="use strict"
        expression: Literal[834,846] value="use strict" raw="\"use strict\""
      body[1]: VariableDeclaration[849,905] kind="const"
        declarations: VariableDeclarator[855,904]
          id: Identifier[855,858] name="own"
          init: FunctionExpression[861,904]
            body: BlockStatement[873,904]
              body: ReturnStatement[877,901]
                argument: MemberExpression[884,900]
                  object: Identifier[884,893] name="arguments"
                  property: Identifier[894,900] name="length"
      body[2]: ReturnStatement[907,924]
        argument: CallExpression[914,923]
          callee: Identifier[914,917] name="own"
          arguments[0]: Literal[918,919] value=1 raw="1"
          arguments[1]: Literal[921,922] value=2 raw="2"
  body[12]: ExpressionStatement[927,946]
    expression: CallExpression[927,945]
      callee: MemberExpression[927,935]
        object: Identifier[927,930] name="log"
        property: Identifier[931,935] name="push"
      arguments: CallExpression[936,944]
        callee: Identifier[936,942] name="strict"
  body[13]: ExpressionStatement[947,971]
    expression: CallExpression[947,970]
      callee: MemberExpression[947,958]
        object: Identifier[947,954] name="console"
        property: Identifier[955,958] name="log"
      arguments: CallExpression[959,969]
        callee: MemberExpression[959,967]
          object: Identifier[959,962] name="log"
          property: Identifier[963,967] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const note = (value) => (log.push(value), value);
const folded = () => {
  const value = note(1);
  const unread = [];
  return value;
};
log.push(folded());
const given = { x: 3 };
log.push((() => given.x)(note(4), note(5)));
(() => given.x)(note(6));
const late = (ask) => {
  let first = ask();
  log.push(first);
  let second;
  if (first) second = 7;
  return second;
};
log.push(late(() => 1), late(() => 0));
const turns = (list) => {
  const mod = (value, by) => {
    let rest = value % by;
    if (rest < 0) rest += by;
    return rest;
  };
  const kept = [];
  for (const item of list) kept.push(mod(item, 3));
  return kept.join();
};
log.push(turns([-1, 4, 5]));
function strict() {
  "use strict";
  const own = function () {
    return arguments.length;
  };
  return own(1, 2);
}
log.push(strict());
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const note=value=>(log.push(value),value);const folded=()=>{const value=note(1);const unread=[];return value};log.push(folded());const given={x:3};log.push((()=>given.x)(note(4),note(5)));(()=>given.x)(note(6));const late=ask=>{let first=ask();log.push(first);let second;if(first)second=7;return second};log.push(late(()=>1),late(()=>0));const turns=list=>{const mod=(value,by)=>{let rest=value%by;if(rest<0)rest+=by;return rest};const kept=[];for(const item of list)kept.push(mod(item,3));return kept.join()};log.push(turns([-1,4,5]));function strict(){"use strict";const own=function(){return arguments.length};return own(1,2)}log.push(strict());console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[],note=value=>(log.push(value),value),folded=()=>note(1);log.push(folded());const given={x:3};log.push((note(4),note(5),given.x)),note(6);const late=ask=>{let first=ask(),second;log.push(first);if(first)second=7;return second};log.push(late(()=>1),late(()=>0));const turns=list=>{let kept=[];for(let item of list)kept.push((value=>{let rest=value%3;if(rest<0)rest+=3;return rest})(item));return kept.join()};function strict(){"use strict";return function(){return arguments.length}(1,2)}log.push(turns([-1,4,5])),log.push(strict()),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{"passes":2},"mangle":true}: code

```
const log=[],note=t=>(log.push(t),t),folded=()=>note(1);log.push(folded());const given={x:3};log.push((note(4),note(5),given.x)),note(6);const late=t=>{let n=t(),o;log.push(n);if(n)o=7;return o};log.push(late(()=>1),late(()=>0));const turns=t=>{let n=[];for(let o of t)n.push((t=>{let o=t%3;if(o<0)o+=3;return o})(o));return n.join()};function strict(){"use strict";return function(){return arguments.length}(1,2)}log.push(turns([-1,4,5])),log.push(strict()),console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true},"toplevel":true}: code

```
let t=[];t.push((t.push(1),1)),t.push((t.push(4),t.push(5),3)),t.push(6);let e=e=>{let o=e(),n;t.push(o);if(o)n=7;return n};t.push(e(()=>1),e(()=>0)),t.push((t=>{let e=[];for(let o of t)e.push((t=>{let o=t%3;if(o<0)o+=3;return o})(o));return e.join()})([-1,4,5])),t.push(function(){"use strict";return function(){return arguments.length}(1,2)}()),console.log(t.join());
```

## prints {"mode":"copy"}: code

```
// What nothing reads hides no value from the name it sets, and arguments
// nothing takes run before what the call gives.
const log = [];
const note = (value) => (log.push(value), value);
const folded = () => {
	const value = note(1);
	const unread = [];
	return value;
};
log.push(folded());
const given = { x: 3 };
log.push((() => given.x)(note(4), note(5)));
/* @__PURE__ */ (() => given.x)(note(6));
const late = (ask) => {
	let first = ask();
	log.push(first);
	let second;
	if (first) second = 7;
	return second;
};
log.push(late(() => 1), late(() => 0));
const turns = (list) => {
	const mod = (value, by) => {
		let rest = value % by;
		if (rest < 0) rest += by;
		return rest;
	};
	const kept = [];
	for (const item of list) kept.push(mod(item, 3));
	return kept.join();
};
log.push(turns([-1, 4, 5]));
function strict() {
	"use strict";
	const own = function () {
		return arguments.length;
	};
	return own(1, 2);
}
log.push(strict());
console.log(log.join());

```
