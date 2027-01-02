## tokenizes: tokens

```
comment[0,64|2,64|0,2]// var[65,68] name[69,72] =[73,74] [[75,76] ][76,77] ;[77,78] function[79,87] name[88,92] ([92,93] name[93,98] )[98,99] {[100,101] name[103,106] .[106,107] name[107,111] ([111,112] string[112,118|113,117]="make" +/-[119,120] name[121,127] ([127,128] name[128,133] )[133,134] )[134,135] ;[135,136] return[138,144] name[145,150] ?[151,152] num[153,154] :[155,156] string[157,163|158,162]="made" ;[163,164] }[165,166] function[167,175] name[176,179] ([179,180] name[180,185] )[185,186] {[187,188] name[190,193] .[193,194] name[194,198] ([198,199] string[199,204|200,203]="hit" +/-[205,206] name[207,213] ([213,214] name[214,219] )[219,220] )[220,221] ;[221,222] return[224,230] name[231,236] ;[236,237] }[238,239] function[240,248] name[249,254] ([254,255] name[255,260] )[260,261] {[262,263] name[265,270] =[271,272] name[273,277] ([277,278] name[278,283] )[283,284] ;[284,285] name[287,290] ([290,291] num[291,292] )[292,293] ;[293,294] return[296,302] name[303,308] ;[308,309] if[311,313] ([314,315] false[315,320] )[320,321] {[322,323] name[326,331] =[332,333] num[334,335] ;[335,336] name[339,342] ([342,343] name[343,348] )[348,349] ;[349,350] }[352,353] }[354,355] function[356,364] name[365,371] ([371,372] name[372,377] )[377,378] {[379,380] name[382,387] =[388,389] name[390,394] ([394,395] name[395,400] )[400,401] ;[401,402] if[404,406] ([407,408] false[408,413] )[413,414] {[415,416] name[419,424] =[425,426] num[427,428] ;[428,429] name[432,435] ([435,436] name[436,441] )[441,442] ;[442,443] }[445,446] name[448,451] ([451,452] num[452,453] )[453,454] ;[454,455] return[457,463] name[464,469] ;[469,470] }[471,472] function[473,481] name[482,490] ([490,491] name[491,496] )[496,497] {[498,499] name[501,504] name[505,511] =[512,513] name[514,518] ([518,519] name[519,524] )[524,525] ;[525,526] name[528,534] =[535,536] name[537,541] ([541,542] name[542,548] )[548,549] ;[549,550] if[552,554] ([555,556] false[556,561] )[561,562] {[563,564] name[567,573] =[574,575] num[576,577] ;[577,578] name[581,584] ([584,585] name[585,591] )[591,592] ;[592,593] }[595,596] name[598,601] ([601,602] num[602,603] )[603,604] ;[604,605] return[607,613] name[614,620] ;[620,621] }[622,623] function[624,632] name[633,639] ([639,640] name[640,645] )[645,646] {[647,648] name[650,655] =[656,657] name[658,662] ([662,663] name[663,668] )[668,669] ;[669,670] for[672,675] ([676,677] ;[677,678] false[679,684] ;[684,685] )[686,687] {[688,689] name[692,697] =[698,699] num[700,701] ;[701,702] name[705,708] ([708,709] name[709,714] )[714,715] ;[715,716] }[718,719] name[721,724] ([724,725] num[725,726] )[726,727] ;[727,728] return[730,736] name[737,742] ;[742,743] }[744,745] [[746,747] null[747,751] ,[751,752] num[753,754] ,[754,755] num[756,757] ,[757,758] string[759,765|760,764]="text" ][765,766] .[766,767] name[767,774] ([774,775] function[775,783] ([784,785] name[785,790] )[790,791] {[792,793] name[795,798] .[798,799] name[799,803] ([803,804] name[804,810] ([810,811] name[811,816] ([816,817] name[817,822] )[822,823] )[823,824] )[824,825] ;[825,826] name[828,831] .[831,832] name[832,836] ([836,837] name[837,843] ([843,844] name[844,850] ([850,851] name[851,856] )[856,857] )[857,858] )[858,859] ;[859,860] name[862,865] .[865,866] name[866,870] ([870,871] name[871,877] ([877,878] name[878,886] ([886,887] name[887,892] )[892,893] )[893,894] )[894,895] ;[895,896] name[898,901] .[901,902] name[902,906] ([906,907] name[907,913] ([913,914] name[914,920] ([920,921] name[921,926] )[926,927] )[927,928] )[928,929] ;[929,930] }[931,932] )[932,933] ;[933,934] name[935,942] .[942,943] name[943,946] ([946,947] name[947,950] .[950,951] name[951,955] ([955,956] )[956,957] )[957,958] ;[958,959] end=960
```

## parses: tree

```
Program[0,960] sourceType="module"
  body[0]: VariableDeclaration[65,78] kind="var"
    declarations: VariableDeclarator[69,77]
      id: Identifier[69,72] name="log"
      init: ArrayExpression[75,77]
  body[1]: FunctionDeclaration[79,166]
    id: Identifier[88,92] name="make"
    params: Identifier[93,98] name="value"
    body: BlockStatement[100,166]
      body[0]: ExpressionStatement[103,136]
        expression: CallExpression[103,135]
          callee: MemberExpression[103,111]
            object: Identifier[103,106] name="log"
            property: Identifier[107,111] name="push"
          arguments: BinaryExpression[112,134] operator="+"
            left: Literal[112,118] value="make" raw="\"make\""
            right: CallExpression[121,134]
              callee: Identifier[121,127] name="String"
              arguments: Identifier[128,133] name="value"
      body[1]: ReturnStatement[138,164]
        argument: ConditionalExpression[145,163]
          test: Identifier[145,150] name="value"
          consequent: Literal[153,154] value=0 raw="0"
          alternate: Literal[157,163] value="made" raw="\"made\""
  body[2]: FunctionDeclaration[167,239]
    id: Identifier[176,179] name="hit"
    params: Identifier[180,185] name="value"
    body: BlockStatement[187,239]
      body[0]: ExpressionStatement[190,222]
        expression: CallExpression[190,221]
          callee: MemberExpression[190,198]
            object: Identifier[190,193] name="log"
            property: Identifier[194,198] name="push"
          arguments: BinaryExpression[199,220] operator="+"
            left: Literal[199,204] value="hit" raw="\"hit\""
            right: CallExpression[207,220]
              callee: Identifier[207,213] name="String"
              arguments: Identifier[214,219] name="value"
      body[1]: ReturnStatement[224,237]
        argument: Identifier[231,236] name="value"
  body[3]: FunctionDeclaration[240,355]
    id: Identifier[249,254] name="after"
    params: Identifier[255,260] name="value"
    body: BlockStatement[262,355]
      body[0]: ExpressionStatement[265,285]
        expression: AssignmentExpression[265,284] operator="="
          left: Identifier[265,270] name="value"
          right: CallExpression[273,284]
            callee: Identifier[273,277] name="make"
            arguments: Identifier[278,283] name="value"
      body[1]: ExpressionStatement[287,294]
        expression: CallExpression[287,293]
          callee: Identifier[287,290] name="hit"
          arguments: Literal[291,292] value=1 raw="1"
      body[2]: ReturnStatement[296,309]
        argument: Identifier[303,308] name="value"
      body[3]: IfStatement[311,353]
        test: Literal[315,320] value=false raw="false"
        consequent: BlockStatement[322,353]
          body[0]: ExpressionStatement[326,336]
            expression: AssignmentExpression[326,335] operator="="
              left: Identifier[326,331] name="value"
              right: Literal[334,335] value=0 raw="0"
          body[1]: ExpressionStatement[339,350]
            expression: CallExpression[339,349]
              callee: Identifier[339,342] name="hit"
              arguments: Identifier[343,348] name="value"
  body[4]: FunctionDeclaration[356,472]
    id: Identifier[365,371] name="before"
    params: Identifier[372,377] name="value"
    body: BlockStatement[379,472]
      body[0]: ExpressionStatement[382,402]
        expression: AssignmentExpression[382,401] operator="="
          left: Identifier[382,387] name="value"
          right: CallExpression[390,401]
            callee: Identifier[390,394] name="make"
            arguments: Identifier[395,400] name="value"
      body[1]: IfStatement[404,446]
        test: Literal[408,413] value=false raw="false"
        consequent: BlockStatement[415,446]
          body[0]: ExpressionStatement[419,429]
            expression: AssignmentExpression[419,428] operator="="
              left: Identifier[419,424] name="value"
              right: Literal[427,428] value=0 raw="0"
          body[1]: ExpressionStatement[432,443]
            expression: CallExpression[432,442]
              callee: Identifier[432,435] name="hit"
              arguments: Identifier[436,441] name="value"
      body[2]: ExpressionStatement[448,455]
        expression: CallExpression[448,454]
          callee: Identifier[448,451] name="hit"
          arguments: Literal[452,453] value=1 raw="1"
      body[3]: ReturnStatement[457,470]
        argument: Identifier[464,469] name="value"
  body[5]: FunctionDeclaration[473,623]
    id: Identifier[482,490] name="declared"
    params: Identifier[491,496] name="value"
    body: BlockStatement[498,623]
      body[0]: VariableDeclaration[501,526] kind="let"
        declarations: VariableDeclarator[505,525]
          id: Identifier[505,511] name="result"
          init: CallExpression[514,525]
            callee: Identifier[514,518] name="make"
            arguments: Identifier[519,524] name="value"
      body[1]: ExpressionStatement[528,550]
        expression: AssignmentExpression[528,549] operator="="
          left: Identifier[528,534] name="result"
          right: CallExpression[537,549]
            callee: Identifier[537,541] name="make"
            arguments: Identifier[542,548] name="result"
      body[2]: IfStatement[552,596]
        test: Literal[556,561] value=false raw="false"
        consequent: BlockStatement[563,596]
          body[0]: ExpressionStatement[567,578]
            expression: AssignmentExpression[567,577] operator="="
              left: Identifier[567,573] name="result"
              right: Literal[576,577] value=0 raw="0"
          body[1]: ExpressionStatement[581,593]
            expression: CallExpression[581,592]
              callee: Identifier[581,584] name="hit"
              arguments: Identifier[585,591] name="result"
      body[3]: ExpressionStatement[598,605]
        expression: CallExpression[598,604]
          callee: Identifier[598,601] name="hit"
          arguments: Literal[602,603] value=1 raw="1"
      body[4]: ReturnStatement[607,621]
        argument: Identifier[614,620] name="result"
  body[6]: FunctionDeclaration[624,745]
    id: Identifier[633,639] name="looped"
    params: Identifier[640,645] name="value"
    body: BlockStatement[647,745]
      body[0]: ExpressionStatement[650,670]
        expression: AssignmentExpression[650,669] operator="="
          left: Identifier[650,655] name="value"
          right: CallExpression[658,669]
            callee: Identifier[658,662] name="make"
            arguments: Identifier[663,668] name="value"
      body[1]: ForStatement[672,719]
        test: Literal[679,684] value=false raw="false"
        body: BlockStatement[688,719]
          body[0]: ExpressionStatement[692,702]
            expression: AssignmentExpression[692,701] operator="="
              left: Identifier[692,697] name="value"
              right: Literal[700,701] value=0 raw="0"
          body[1]: ExpressionStatement[705,716]
            expression: CallExpression[705,715]
              callee: Identifier[705,708] name="hit"
              arguments: Identifier[709,714] name="value"
      body[2]: ExpressionStatement[721,728]
        expression: CallExpression[721,727]
          callee: Identifier[721,724] name="hit"
          arguments: Literal[725,726] value=1 raw="1"
      body[3]: ReturnStatement[730,743]
        argument: Identifier[737,742] name="value"
  body[7]: ExpressionStatement[746,934]
    expression: CallExpression[746,933]
      callee: MemberExpression[746,774]
        object: ArrayExpression[746,766]
          elements[0]: Literal[747,751] raw="null"
          elements[1]: Literal[753,754] value=0 raw="0"
          elements[2]: Literal[756,757] value=1 raw="1"
          elements[3]: Literal[759,765] value="text" raw="\"text\""
        property: Identifier[767,774] name="forEach"
      arguments: FunctionExpression[775,932]
        params: Identifier[785,790] name="value"
        body: BlockStatement[792,932]
          body[0]: ExpressionStatement[795,826]
            expression: CallExpression[795,825]
              callee: MemberExpression[795,803]
                object: Identifier[795,798] name="log"
                property: Identifier[799,803] name="push"
              arguments: CallExpression[804,824]
                callee: Identifier[804,810] name="String"
                arguments: CallExpression[811,823]
                  callee: Identifier[811,816] name="after"
                  arguments: Identifier[817,822] name="value"
          body[1]: ExpressionStatement[828,860]
            expression: CallExpression[828,859]
              callee: MemberExpression[828,836]
                object: Identifier[828,831] name="log"
                property: Identifier[832,836] name="push"
              arguments: CallExpression[837,858]
                callee: Identifier[837,843] name="String"
                arguments: CallExpression[844,857]
                  callee: Identifier[844,850] name="before"
                  arguments: Identifier[851,856] name="value"
          body[2]: ExpressionStatement[862,896]
            expression: CallExpression[862,895]
              callee: MemberExpression[862,870]
                object: Identifier[862,865] name="log"
                property: Identifier[866,870] name="push"
              arguments: CallExpression[871,894]
                callee: Identifier[871,877] name="String"
                arguments: CallExpression[878,893]
                  callee: Identifier[878,886] name="declared"
                  arguments: Identifier[887,892] name="value"
          body[3]: ExpressionStatement[898,930]
            expression: CallExpression[898,929]
              callee: MemberExpression[898,906]
                object: Identifier[898,901] name="log"
                property: Identifier[902,906] name="push"
              arguments: CallExpression[907,928]
                callee: Identifier[907,913] name="String"
                arguments: CallExpression[914,927]
                  callee: Identifier[914,920] name="looped"
                  arguments: Identifier[921,926] name="value"
  body[8]: ExpressionStatement[935,959]
    expression: CallExpression[935,958]
      callee: MemberExpression[935,946]
        object: Identifier[935,942] name="console"
        property: Identifier[943,946] name="log"
      arguments: CallExpression[947,957]
        callee: MemberExpression[947,955]
          object: Identifier[947,950] name="log"
          property: Identifier[951,955] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function make(value) {
  log.push("make" + String(value));
  return value ? 0 : "made";
}
function hit(value) {
  log.push("hit" + String(value));
  return value;
}
function after(value) {
  value = make(value);
  hit(1);
  return value;
  if (false) {
    value = 0;
    hit(value);
  }
}
function before(value) {
  value = make(value);
  if (false) {
    value = 0;
    hit(value);
  }
  hit(1);
  return value;
}
function declared(value) {
  let result = make(value);
  result = make(result);
  if (false) {
    result = 0;
    hit(result);
  }
  hit(1);
  return result;
}
function looped(value) {
  value = make(value);
  for (;false;) {
    value = 0;
    hit(value);
  }
  hit(1);
  return value;
}
[null, 0, 1, "text"].forEach(function (value) {
  log.push(String(after(value)));
  log.push(String(before(value)));
  log.push(String(declared(value)));
  log.push(String(looped(value)));
});
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function make(value){log.push("make"+String(value));return value?0:"made"}function hit(value){log.push("hit"+String(value));return value}function after(value){value=make(value);hit(1);return value;if(false){value=0;hit(value)}}function before(value){value=make(value);if(false){value=0;hit(value)}hit(1);return value}function declared(value){let result=make(value);result=make(result);if(false){result=0;hit(result)}hit(1);return result}function looped(value){value=make(value);for(;false;){value=0;hit(value)}hit(1);return value}[null,0,1,"text"].forEach(function(value){log.push(String(after(value)));log.push(String(before(value)));log.push(String(declared(value)));log.push(String(looped(value)))});console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var log=[];function make(e){return log.push("make"+String(e)),e?0:"made"}function hit(e){return log.push("hit"+String(e)),e}function after(e){return e=make(e),hit(1),e}function before(e){return e=make(e),hit(1),e}function declared(e){let l=make(e);return l=make(l),hit(1),l}function looped(e){return e=make(e),hit(1),e}[null,0,1,"text"].forEach(function(e){log.push(String(after(e))),log.push(String(before(e))),log.push(String(declared(e))),log.push(String(looped(e)))}),console.log(log.join());
```

## prints {"mode":"minify","sourceType":"module","compress":{"passes":2},"mangle":{}}: code

```
var e=[];function l(l){return e.push("make"+String(l)),l?0:"made"}function u(l){return e.push("hit"+String(l)),l}[null,0,1,"text"].forEach(function(a){e.push(String(function(e){return e=l(e),u(1),e}(a))),e.push(String(function(e){return e=l(e),u(1),e}(a))),e.push(String(function(e){let a=l(e);return a=l(a),u(1),a}(a))),e.push(String(function(e){return e=l(e),u(1),e}(a)))}),console.log(e.join());
```

## prints {"mode":"copy"}: code

```
// A write stays where code that never runs sets the name again.
var log = [];
function make(value) {
	log.push("make" + String(value));
	return value ? 0 : "made";
}
function hit(value) {
	log.push("hit" + String(value));
	return value;
}
function after(value) {
	value = make(value);
	hit(1);
	return value;
	if (false) {
		value = 0;
		hit(value);
	}
}
function before(value) {
	value = make(value);
	if (false) {
		value = 0;
		hit(value);
	}
	hit(1);
	return value;
}
function declared(value) {
	let result = make(value);
	result = make(result);
	if (false) {
		result = 0;
		hit(result);
	}
	hit(1);
	return result;
}
function looped(value) {
	value = make(value);
	for (; false; ) {
		value = 0;
		hit(value);
	}
	hit(1);
	return value;
}
[null, 0, 1, "text"].forEach(function (value) {
	log.push(String(after(value)));
	log.push(String(before(value)));
	log.push(String(declared(value)));
	log.push(String(looped(value)));
});
console.log(log.join());

```
