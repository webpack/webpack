## tokenizes: tokens

```
comment[0,78|2,78|0,2]// comment[79,157|81,157|79,81]// var[158,161] name[162,165] =[166,167] [[168,169] ][169,170] ;[170,171] function[172,180] name[181,185] ([185,186] name[186,191] )[191,192] {[193,194] name[196,199] .[199,200] name[200,204] ([204,205] name[205,210] )[210,211] ;[211,212] return[214,220] name[221,226] ;[226,227] }[228,229] function[230,238] name[239,243] ([243,244] name[244,249] )[249,250] {[251,252] name[254,258] ([258,259] string[259,265|260,264]="held" )[265,266] ;[266,267] return[269,275] {[276,277] name[278,283] :[283,284] name[285,290] }[291,292] ;[292,293] }[294,295] function[296,304] name[305,310] ([310,311] name[311,316] )[316,317] {[318,319] name[321,327] ([327,328] name[328,333] )[333,334] ;[334,335] name[337,341] ([341,342] string[342,349|343,348]="after" )[349,350] ;[350,351] }[352,353] function[354,362] name[363,368] ([368,369] name[369,374] )[374,375] {[376,377] const[379,384] name[385,389] =[390,391] name[392,397] ;[397,398] var[400,403] name[404,410] =[411,412] name[413,418] ==/!=/===/!==[419,422] name[423,427] ?[428,429] name[430,434] ([434,435] name[435,440] )[440,441] .[441,442] name[442,447] :[448,449] num[450,451] ;[451,452] return[454,460] name[461,465] ([465,466] num[466,467] )[467,468] ;[468,469] }[470,471] function[472,480] name[481,487] ([487,488] name[488,493] )[493,494] {[495,496] name[498,502] ([502,503] name[503,508] )[508,509] ;[509,510] return[512,518] name[519,524] ([524,525] num[525,526] )[526,527] ;[527,528] }[529,530] name[531,536] ([536,537] num[537,538] )[538,539] ;[539,540] function[541,549] name[550,556] ([556,557] name[557,562] )[562,563] {[564,565] name[567,574] ([574,575] name[575,580] )[580,581] ;[581,582] name[584,588] ([588,589] string[589,595|590,594]="last" )[595,596] ;[596,597] }[598,599] function[600,608] name[609,616] ([616,617] name[617,622] )[622,623] {[624,625] const[627,632] name[633,637] =[638,639] name[640,645] ;[645,646] var[648,651] name[652,658] =[659,660] name[661,666] ==/!=/===/!==[667,670] {[671,672] name[673,674] :[674,675] name[676,680] ,[680,681] name[682,683] :[683,684] name[685,690] }[691,692] ?[693,694] name[695,699] ([699,700] name[700,705] )[705,706] .[706,707] name[707,712] :[713,714] name[715,719] ;[719,720] return[722,728] name[729,733] ([733,734] num[734,735] )[735,736] ;[736,737] }[738,739] function[740,748] name[749,756] ([756,757] name[757,762] )[762,763] {[764,765] if[767,769] ([770,771] name[771,775] ([775,776] name[776,781] )[781,782] .[782,783] name[783,788] )[788,789] {[790,791] name[794,798] ([798,799] string[799,808|800,807]="guarded" )[808,809] ;[809,810] for[813,816] ([817,818] name[818,821] name[822,823] =[824,825] num[826,827] ;[827,828] name[829,830] </>/<=/>=[831,832] num[833,834] ;[834,835] name[836,837] ++/--[837,839] )[839,840] name[841,845] ([845,846] name[846,847] )[847,848] ;[848,849] }[851,852] else[853,857] name[858,862] ([862,863] string[863,870|864,869]="empty" )[870,871] ;[871,872] return[874,880] name[881,888] ([888,889] num[889,890] )[890,891] ;[891,892] }[893,894] name[895,901] ([901,902] num[902,903] )[903,904] ;[904,905] name[906,913] .[913,914] name[914,917] ([917,918] name[918,921] .[921,922] name[922,926] ([926,927] )[927,928] )[928,929] ;[929,930] end=931
```

## parses: tree

```
Program[0,931] sourceType="module"
  body[0]: VariableDeclaration[158,171] kind="var"
    declarations: VariableDeclarator[162,170]
      id: Identifier[162,165] name="log"
      init: ArrayExpression[168,170]
  body[1]: FunctionDeclaration[172,229]
    id: Identifier[181,185] name="note"
    params: Identifier[186,191] name="value"
    body: BlockStatement[193,229]
      body[0]: ExpressionStatement[196,212]
        expression: CallExpression[196,211]
          callee: MemberExpression[196,204]
            object: Identifier[196,199] name="log"
            property: Identifier[200,204] name="push"
          arguments: Identifier[205,210] name="value"
      body[1]: ReturnStatement[214,227]
        argument: Identifier[221,226] name="value"
  body[2]: FunctionDeclaration[230,295]
    id: Identifier[239,243] name="held"
    params: Identifier[244,249] name="value"
    body: BlockStatement[251,295]
      body[0]: ExpressionStatement[254,267]
        expression: CallExpression[254,266]
          callee: Identifier[254,258] name="note"
          arguments: Literal[259,265] value="held" raw="\"held\""
      body[1]: ReturnStatement[269,293]
        argument: ObjectExpression[276,292]
          properties: Property[278,290] kind="init"
            key: Identifier[278,283] name="value"
            value: Identifier[285,290] name="value"
  body[3]: FunctionDeclaration[296,353]
    id: Identifier[305,310] name="outer"
    params: Identifier[311,316] name="value"
    body: BlockStatement[318,353]
      body[0]: ExpressionStatement[321,335]
        expression: CallExpression[321,334]
          callee: Identifier[321,327] name="middle"
          arguments: Identifier[328,333] name="value"
      body[1]: ExpressionStatement[337,351]
        expression: CallExpression[337,350]
          callee: Identifier[337,341] name="note"
          arguments: Literal[342,349] value="after" raw="\"after\""
  body[4]: FunctionDeclaration[354,471]
    id: Identifier[363,368] name="inner"
    params: Identifier[369,374] name="value"
    body: BlockStatement[376,471]
      body[0]: VariableDeclaration[379,398] kind="const"
        declarations: VariableDeclarator[385,397]
          id: Identifier[385,389] name="same"
          init: Identifier[392,397] name="value"
      body[1]: VariableDeclaration[400,452] kind="var"
        declarations: VariableDeclarator[404,451]
          id: Identifier[404,410] name="unread"
          init: ConditionalExpression[413,451]
            test: BinaryExpression[413,427] operator="==="
              left: Identifier[413,418] name="value"
              right: Identifier[423,427] name="same"
            consequent: MemberExpression[430,447]
              object: CallExpression[430,441]
                callee: Identifier[430,434] name="held"
                arguments: Identifier[435,440] name="value"
              property: Identifier[442,447] name="value"
            alternate: Literal[450,451] value=1 raw="1"
      body[2]: ReturnStatement[454,469]
        argument: CallExpression[461,468]
          callee: Identifier[461,465] name="note"
          arguments: Literal[466,467] value=5 raw="5"
  body[5]: FunctionDeclaration[472,530]
    id: Identifier[481,487] name="middle"
    params: Identifier[488,493] name="value"
    body: BlockStatement[495,530]
      body[0]: ExpressionStatement[498,510]
        expression: CallExpression[498,509]
          callee: Identifier[498,502] name="note"
          arguments: Identifier[503,508] name="value"
      body[1]: ReturnStatement[512,528]
        argument: CallExpression[519,527]
          callee: Identifier[519,524] name="inner"
          arguments: Literal[525,526] value=2 raw="2"
  body[6]: ExpressionStatement[531,540]
    expression: CallExpression[531,539]
      callee: Identifier[531,536] name="outer"
      arguments: Literal[537,538] value=1 raw="1"
  body[7]: FunctionDeclaration[541,599]
    id: Identifier[550,556] name="caller"
    params: Identifier[557,562] name="count"
    body: BlockStatement[564,599]
      body[0]: ExpressionStatement[567,582]
        expression: CallExpression[567,581]
          callee: Identifier[567,574] name="guarded"
          arguments: Identifier[575,580] name="count"
      body[1]: ExpressionStatement[584,597]
        expression: CallExpression[584,596]
          callee: Identifier[584,588] name="note"
          arguments: Literal[589,595] value="last" raw="\"last\""
  body[8]: FunctionDeclaration[600,739]
    id: Identifier[609,616] name="leaving"
    params: Identifier[617,622] name="value"
    body: BlockStatement[624,739]
      body[0]: VariableDeclaration[627,646] kind="const"
        declarations: VariableDeclarator[633,645]
          id: Identifier[633,637] name="same"
          init: Identifier[640,645] name="value"
      body[1]: VariableDeclaration[648,720] kind="var"
        declarations: VariableDeclarator[652,719]
          id: Identifier[652,658] name="unread"
          init: ConditionalExpression[661,719]
            test: BinaryExpression[661,692] operator="==="
              left: Identifier[661,666] name="value"
              right: ObjectExpression[671,692]
                properties[0]: Property[673,680] kind="init"
                  key: Identifier[673,674] name="a"
                  value: Identifier[676,680] name="same"
                properties[1]: Property[682,690] kind="init"
                  key: Identifier[682,683] name="b"
                  value: Identifier[685,690] name="value"
            consequent: MemberExpression[695,712]
              object: CallExpression[695,706]
                callee: Identifier[695,699] name="held"
                arguments: Identifier[700,705] name="value"
              property: Identifier[707,712] name="value"
            alternate: Identifier[715,719] name="same"
      body[2]: ReturnStatement[722,737]
        argument: CallExpression[729,736]
          callee: Identifier[729,733] name="note"
          arguments: Literal[734,735] value=6 raw="6"
  body[9]: FunctionDeclaration[740,894]
    id: Identifier[749,756] name="guarded"
    params: Identifier[757,762] name="count"
    body: BlockStatement[764,894]
      body[0]: IfStatement[767,872]
        test: MemberExpression[771,788]
          object: CallExpression[771,782]
            callee: Identifier[771,775] name="held"
            arguments: Identifier[776,781] name="count"
          property: Identifier[783,788] name="value"
        consequent: BlockStatement[790,852]
          body[0]: ExpressionStatement[794,810]
            expression: CallExpression[794,809]
              callee: Identifier[794,798] name="note"
              arguments: Literal[799,808] value="guarded" raw="\"guarded\""
          body[1]: ForStatement[813,849]
            init: VariableDeclaration[818,827] kind="let"
              declarations: VariableDeclarator[822,827]
                id: Identifier[822,823] name="i"
                init: Literal[826,827] value=0 raw="0"
            test: BinaryExpression[829,834] operator="<"
              left: Identifier[829,830] name="i"
              right: Literal[833,834] value=2 raw="2"
            update: UpdateExpression[836,839] operator="++"
              argument: Identifier[836,837] name="i"
            body: ExpressionStatement[841,849]
              expression: CallExpression[841,848]
                callee: Identifier[841,845] name="note"
                arguments: Identifier[846,847] name="i"
        alternate: ExpressionStatement[858,872]
          expression: CallExpression[858,871]
            callee: Identifier[858,862] name="note"
            arguments: Literal[863,870] value="empty" raw="\"empty\""
      body[1]: ReturnStatement[874,892]
        argument: CallExpression[881,891]
          callee: Identifier[881,888] name="leaving"
          arguments: Literal[889,890] value=3 raw="3"
  body[10]: ExpressionStatement[895,905]
    expression: CallExpression[895,904]
      callee: Identifier[895,901] name="caller"
      arguments: Literal[902,903] value=1 raw="1"
  body[11]: ExpressionStatement[906,930]
    expression: CallExpression[906,929]
      callee: MemberExpression[906,917]
        object: Identifier[906,913] name="console"
        property: Identifier[914,917] name="log"
      arguments: CallExpression[918,928]
        callee: MemberExpression[918,926]
          object: Identifier[918,921] name="log"
          property: Identifier[922,926] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function note(value) {
  log.push(value);
  return value;
}
function held(value) {
  note("held");
  return { value: value };
}
function outer(value) {
  middle(value);
  note("after");
}
function inner(value) {
  const same = value;
  var unread = value === same ? held(value).value : 1;
  return note(5);
}
function middle(value) {
  note(value);
  return inner(2);
}
outer(1);
function caller(count) {
  guarded(count);
  note("last");
}
function leaving(value) {
  const same = value;
  var unread = value === { a: same, b: value } ? held(value).value : same;
  return note(6);
}
function guarded(count) {
  if (held(count).value) {
    note("guarded");
    for (let i = 0; i < 2; i++) note(i);
  } else note("empty");
  return leaving(3);
}
caller(1);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function note(value){log.push(value);return value}function held(value){note("held");return{value:value}}function outer(value){middle(value);note("after")}function inner(value){const same=value;var unread=value===same?held(value).value:1;return note(5)}function middle(value){note(value);return inner(2)}outer(1);function caller(count){guarded(count);note("last")}function leaving(value){const same=value;var unread=value==={a:same,b:value}?held(value).value:same;return note(6)}function guarded(count){if(held(count).value){note("guarded");for(let i=0;i<2;i++)note(i)}else note("empty");return leaving(3)}caller(1);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function note(value){return log.push(value),value}function held(value){return note("held"),{value:value}}function outer(value){middle(value),note("after")}function inner(value){return value===value&&held(value).value,note(5)}function middle(value){return note(value),inner(2)}outer(1);function caller(count){guarded(count),note("last")}function leaving(value){return value==={a:value,b:value}&&held(value).value,note(6)}function guarded(count){if(held(count).value){note("guarded");for(let i=0;i<2;i++)note(i)}else note("empty");return leaving(3)}caller(1),console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
var log=[];function note(e){return log.push(e),e}function held(e){return note("held"),{value:e}}if(note(1),held(2).value,note(5),note("after"),held(1).value){note("guarded");for(let e=0;e<2;e++)note(e)}else note("empty");({a:3,b:3})===3&&held(3).value,note(6),note("last"),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// A function called by a statement prints its body there, and so does one its
// `return` calls: that one's `return` must not leave what stands around both.
var log = [];
function note(value) {
	log.push(value);
	return value;
}
function held(value) {
	note("held");
	return { value: value };
}
function outer(value) {
	middle(value);
	note("after");
}
function inner(value) {
	const same = value;
	var unread = value === same ? held(value).value : 1;
	return note(5);
}
function middle(value) {
	note(value);
	return inner(2);
}
outer(1);
function caller(count) {
	guarded(count);
	note("last");
}
function leaving(value) {
	const same = value;
	var unread = value === { a: same, b: value } ? held(value).value : same;
	return note(6);
}
function guarded(count) {
	if (held(count).value) {
		note("guarded");
		for (let i = 0; i < 2; i++) note(i);
	} else note("empty");
	return leaving(3);
}
caller(1);
console.log(log.join());

```
