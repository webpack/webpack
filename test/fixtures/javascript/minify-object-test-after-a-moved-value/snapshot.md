## tokenizes: tokens

```
comment[0,75|2,75|0,2]// var[76,79] name[80,83] =[84,85] [[86,87] ][87,88] ;[88,89] function[90,98] name[99,103] ([103,104] name[104,109] )[109,110] {[111,112] name[114,117] .[117,118] name[118,122] ([122,123] string[123,129|124,128]="next" )[129,130] ;[130,131] return[133,139] name[140,145] ==/!=/===/!==[146,149] num[150,151] ?[152,153] {[154,155] }[155,156] :[157,158] name[159,164] ==/!=/===/!==[165,168] num[169,170] ?[171,172] null[173,177] :[178,179] string[180,186|181,185]="text" ;[186,187] }[188,189] function[190,198] name[199,205] ([205,206] name[206,211] )[211,212] {[213,214] name[216,221] =[222,223] name[224,228] ([228,229] name[229,234] )[234,235] ;[235,236] if[238,240] ([241,242] name[242,247] ==/!=/===/!==[248,251] null[252,256] ||[257,259] typeof[260,266] name[267,272] ==/!=/===/!==[273,276] string[277,285|278,284]="object" )[285,286] name[287,290] .[290,291] name[291,295] ([295,296] string[296,303|297,302]="other" )[303,304] ;[304,305] else[307,311] name[312,315] .[315,316] name[316,320] ([320,321] string[321,329|322,328]="object" )[329,330] ;[330,331] }[332,333] function[334,342] name[343,347] ([347,348] name[348,353] )[353,354] {[355,356] name[358,363] =[364,365] name[366,370] ([370,371] name[371,376] )[376,377] ;[377,378] if[380,382] ([383,384] name[384,389] ==/!=/===/!==[390,393] null[394,398] &&[399,401] typeof[402,408] name[409,414] ==/!=/===/!==[415,418] string[419,427|420,426]="object" )[427,428] name[429,432] .[432,433] name[433,437] ([437,438] string[438,446|439,445]="object" )[446,447] ;[447,448] else[450,454] name[455,458] .[458,459] name[459,463] ([463,464] string[464,471|465,470]="other" )[471,472] ;[472,473] }[474,475] function[476,484] name[485,490] ([490,491] name[491,496] )[496,497] {[498,499] name[501,506] =[507,508] name[509,513] ([513,514] name[514,519] )[519,520] ;[520,521] if[523,525] ([526,527] name[527,532] ==/!=/===/!==[533,535] null[536,540] &&[541,543] typeof[544,550] name[551,556] ==/!=/===/!==[557,560] string[561,569|562,568]="object" )[569,570] name[571,574] .[574,575] name[575,579] ([579,580] string[580,588|581,587]="object" )[588,589] ;[589,590] }[591,592] function[593,601] name[602,610] ([610,611] name[611,616] )[616,617] {[618,619] name[621,626] =[627,628] name[629,633] ([633,634] name[634,639] )[639,640] ;[640,641] return[643,649] name[650,655] ==/!=/===/!==[656,659] null[660,664] ||[665,667] typeof[668,674] name[675,680] ==/!=/===/!==[681,684] string[685,693|686,692]="object" ?[694,695] name[696,701] :[702,703] num[704,705] ;[705,706] }[707,708] function[709,717] name[718,727] ([727,728] name[728,733] )[733,734] {[735,736] name[738,743] =[744,745] name[746,750] ([750,751] name[751,756] )[756,757] ;[757,758] if[760,762] ([763,764] typeof[764,770] name[771,776] ==/!=/===/!==[777,780] string[781,789|782,788]="object" &&[790,792] name[793,798] ==/!=/===/!==[799,802] null[803,807] )[807,808] name[809,812] .[812,813] name[813,817] ([817,818] string[818,826|819,825]="object" )[826,827] ;[827,828] }[829,830] [[831,832] num[832,833] ,[833,834] num[835,836] ,[836,837] num[838,839] ][839,840] .[840,841] name[841,848] ([848,849] function[849,857] ([858,859] name[859,864] )[864,865] {[866,867] name[869,875] ([875,876] name[876,881] )[881,882] ;[882,883] name[885,889] ([889,890] name[890,895] )[895,896] ;[896,897] name[899,904] ([904,905] name[905,910] )[910,911] ;[911,912] name[914,923] ([923,924] name[924,929] )[929,930] ;[930,931] name[933,936] .[936,937] name[937,941] ([941,942] name[942,950] ([950,951] name[951,956] )[956,957] )[957,958] ;[958,959] }[960,961] )[961,962] ;[962,963] name[964,971] .[971,972] name[972,975] ([975,976] name[976,979] .[979,980] name[980,984] ([984,985] )[985,986] )[986,987] ;[987,988] end=989
```

## parses: tree

```
Program[0,989] sourceType="module"
  body[0]: VariableDeclaration[76,89] kind="var"
    declarations: VariableDeclarator[80,88]
      id: Identifier[80,83] name="log"
      init: ArrayExpression[86,88]
  body[1]: FunctionDeclaration[90,189]
    id: Identifier[99,103] name="next"
    params: Identifier[104,109] name="value"
    body: BlockStatement[111,189]
      body[0]: ExpressionStatement[114,131]
        expression: CallExpression[114,130]
          callee: MemberExpression[114,122]
            object: Identifier[114,117] name="log"
            property: Identifier[118,122] name="push"
          arguments: Literal[123,129] value="next" raw="\"next\""
      body[1]: ReturnStatement[133,187]
        argument: ConditionalExpression[140,186]
          test: BinaryExpression[140,151] operator="==="
            left: Identifier[140,145] name="value"
            right: Literal[150,151] value=1 raw="1"
          consequent: ObjectExpression[154,156]
          alternate: ConditionalExpression[159,186]
            test: BinaryExpression[159,170] operator="==="
              left: Identifier[159,164] name="value"
              right: Literal[169,170] value=2 raw="2"
            consequent: Literal[173,177] raw="null"
            alternate: Literal[180,186] value="text" raw="\"text\""
  body[2]: FunctionDeclaration[190,333]
    id: Identifier[199,205] name="either"
    params: Identifier[206,211] name="value"
    body: BlockStatement[213,333]
      body[0]: ExpressionStatement[216,236]
        expression: AssignmentExpression[216,235] operator="="
          left: Identifier[216,221] name="value"
          right: CallExpression[224,235]
            callee: Identifier[224,228] name="next"
            arguments: Identifier[229,234] name="value"
      body[1]: IfStatement[238,331]
        test: LogicalExpression[242,285] operator="||"
          left: BinaryExpression[242,256] operator="==="
            left: Identifier[242,247] name="value"
            right: Literal[252,256] raw="null"
          right: BinaryExpression[260,285] operator="!=="
            left: UnaryExpression[260,272] prefix operator="typeof"
              argument: Identifier[267,272] name="value"
            right: Literal[277,285] value="object" raw="\"object\""
        consequent: ExpressionStatement[287,305]
          expression: CallExpression[287,304]
            callee: MemberExpression[287,295]
              object: Identifier[287,290] name="log"
              property: Identifier[291,295] name="push"
            arguments: Literal[296,303] value="other" raw="\"other\""
        alternate: ExpressionStatement[312,331]
          expression: CallExpression[312,330]
            callee: MemberExpression[312,320]
              object: Identifier[312,315] name="log"
              property: Identifier[316,320] name="push"
            arguments: Literal[321,329] value="object" raw="\"object\""
  body[3]: FunctionDeclaration[334,475]
    id: Identifier[343,347] name="both"
    params: Identifier[348,353] name="value"
    body: BlockStatement[355,475]
      body[0]: ExpressionStatement[358,378]
        expression: AssignmentExpression[358,377] operator="="
          left: Identifier[358,363] name="value"
          right: CallExpression[366,377]
            callee: Identifier[366,370] name="next"
            arguments: Identifier[371,376] name="value"
      body[1]: IfStatement[380,473]
        test: LogicalExpression[384,427] operator="&&"
          left: BinaryExpression[384,398] operator="!=="
            left: Identifier[384,389] name="value"
            right: Literal[394,398] raw="null"
          right: BinaryExpression[402,427] operator="==="
            left: UnaryExpression[402,414] prefix operator="typeof"
              argument: Identifier[409,414] name="value"
            right: Literal[419,427] value="object" raw="\"object\""
        consequent: ExpressionStatement[429,448]
          expression: CallExpression[429,447]
            callee: MemberExpression[429,437]
              object: Identifier[429,432] name="log"
              property: Identifier[433,437] name="push"
            arguments: Literal[438,446] value="object" raw="\"object\""
        alternate: ExpressionStatement[455,473]
          expression: CallExpression[455,472]
            callee: MemberExpression[455,463]
              object: Identifier[455,458] name="log"
              property: Identifier[459,463] name="push"
            arguments: Literal[464,471] value="other" raw="\"other\""
  body[4]: FunctionDeclaration[476,592]
    id: Identifier[485,490] name="loose"
    params: Identifier[491,496] name="value"
    body: BlockStatement[498,592]
      body[0]: ExpressionStatement[501,521]
        expression: AssignmentExpression[501,520] operator="="
          left: Identifier[501,506] name="value"
          right: CallExpression[509,520]
            callee: Identifier[509,513] name="next"
            arguments: Identifier[514,519] name="value"
      body[1]: IfStatement[523,590]
        test: LogicalExpression[527,569] operator="&&"
          left: BinaryExpression[527,540] operator="!="
            left: Identifier[527,532] name="value"
            right: Literal[536,540] raw="null"
          right: BinaryExpression[544,569] operator="==="
            left: UnaryExpression[544,556] prefix operator="typeof"
              argument: Identifier[551,556] name="value"
            right: Literal[561,569] value="object" raw="\"object\""
        consequent: ExpressionStatement[571,590]
          expression: CallExpression[571,589]
            callee: MemberExpression[571,579]
              object: Identifier[571,574] name="log"
              property: Identifier[575,579] name="push"
            arguments: Literal[580,588] value="object" raw="\"object\""
  body[5]: FunctionDeclaration[593,708]
    id: Identifier[602,610] name="returned"
    params: Identifier[611,616] name="value"
    body: BlockStatement[618,708]
      body[0]: ExpressionStatement[621,641]
        expression: AssignmentExpression[621,640] operator="="
          left: Identifier[621,626] name="value"
          right: CallExpression[629,640]
            callee: Identifier[629,633] name="next"
            arguments: Identifier[634,639] name="value"
      body[1]: ReturnStatement[643,706]
        argument: ConditionalExpression[650,705]
          test: LogicalExpression[650,693] operator="||"
            left: BinaryExpression[650,664] operator="==="
              left: Identifier[650,655] name="value"
              right: Literal[660,664] raw="null"
            right: BinaryExpression[668,693] operator="!=="
              left: UnaryExpression[668,680] prefix operator="typeof"
                argument: Identifier[675,680] name="value"
              right: Literal[685,693] value="object" raw="\"object\""
          consequent: Identifier[696,701] name="value"
          alternate: Literal[704,705] value=7 raw="7"
  body[6]: FunctionDeclaration[709,830]
    id: Identifier[718,727] name="typeFirst"
    params: Identifier[728,733] name="value"
    body: BlockStatement[735,830]
      body[0]: ExpressionStatement[738,758]
        expression: AssignmentExpression[738,757] operator="="
          left: Identifier[738,743] name="value"
          right: CallExpression[746,757]
            callee: Identifier[746,750] name="next"
            arguments: Identifier[751,756] name="value"
      body[1]: IfStatement[760,828]
        test: LogicalExpression[764,807] operator="&&"
          left: BinaryExpression[764,789] operator="==="
            left: UnaryExpression[764,776] prefix operator="typeof"
              argument: Identifier[771,776] name="value"
            right: Literal[781,789] value="object" raw="\"object\""
          right: BinaryExpression[793,807] operator="!=="
            left: Identifier[793,798] name="value"
            right: Literal[803,807] raw="null"
        consequent: ExpressionStatement[809,828]
          expression: CallExpression[809,827]
            callee: MemberExpression[809,817]
              object: Identifier[809,812] name="log"
              property: Identifier[813,817] name="push"
            arguments: Literal[818,826] value="object" raw="\"object\""
  body[7]: ExpressionStatement[831,963]
    expression: CallExpression[831,962]
      callee: MemberExpression[831,848]
        object: ArrayExpression[831,840]
          elements[0]: Literal[832,833] value=1 raw="1"
          elements[1]: Literal[835,836] value=2 raw="2"
          elements[2]: Literal[838,839] value=3 raw="3"
        property: Identifier[841,848] name="forEach"
      arguments: FunctionExpression[849,961]
        params: Identifier[859,864] name="value"
        body: BlockStatement[866,961]
          body[0]: ExpressionStatement[869,883]
            expression: CallExpression[869,882]
              callee: Identifier[869,875] name="either"
              arguments: Identifier[876,881] name="value"
          body[1]: ExpressionStatement[885,897]
            expression: CallExpression[885,896]
              callee: Identifier[885,889] name="both"
              arguments: Identifier[890,895] name="value"
          body[2]: ExpressionStatement[899,912]
            expression: CallExpression[899,911]
              callee: Identifier[899,904] name="loose"
              arguments: Identifier[905,910] name="value"
          body[3]: ExpressionStatement[914,931]
            expression: CallExpression[914,930]
              callee: Identifier[914,923] name="typeFirst"
              arguments: Identifier[924,929] name="value"
          body[4]: ExpressionStatement[933,959]
            expression: CallExpression[933,958]
              callee: MemberExpression[933,941]
                object: Identifier[933,936] name="log"
                property: Identifier[937,941] name="push"
              arguments: CallExpression[942,957]
                callee: Identifier[942,950] name="returned"
                arguments: Identifier[951,956] name="value"
  body[8]: ExpressionStatement[964,988]
    expression: CallExpression[964,987]
      callee: MemberExpression[964,975]
        object: Identifier[964,971] name="console"
        property: Identifier[972,975] name="log"
      arguments: CallExpression[976,986]
        callee: MemberExpression[976,984]
          object: Identifier[976,979] name="log"
          property: Identifier[980,984] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function next(value) {
  log.push("next");
  return value === 1 ? {} : value === 2 ? null : "text";
}
function either(value) {
  value = next(value);
  if (value === null || typeof value !== "object") log.push(
    "other"
  ); else log.push("object");
}
function both(value) {
  value = next(value);
  if (value !== null && typeof value === "object") log.push(
    "object"
  ); else log.push("other");
}
function loose(value) {
  value = next(value);
  if (value != null && typeof value === "object") log.push("object");
}
function returned(value) {
  value = next(value);
  return value === null || typeof value !== "object" ? value : 7;
}
function typeFirst(value) {
  value = next(value);
  if (typeof value === "object" && value !== null) log.push("object");
}
[1, 2, 3].forEach(function (value) {
  either(value);
  both(value);
  loose(value);
  typeFirst(value);
  log.push(returned(value));
});
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function next(value){log.push("next");return value===1?{}:value===2?null:"text"}function either(value){value=next(value);if(value===null||typeof value!=="object")log.push("other");else log.push("object")}function both(value){value=next(value);if(value!==null&&typeof value==="object")log.push("object");else log.push("other")}function loose(value){value=next(value);if(value!=null&&typeof value==="object")log.push("object")}function returned(value){value=next(value);return value===null||typeof value!=="object"?value:7}function typeFirst(value){value=next(value);if(typeof value==="object"&&value!==null)log.push("object")}[1,2,3].forEach(function(value){either(value);both(value);loose(value);typeFirst(value);log.push(returned(value))});console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{}}: code

```
var log=[];function next(e){return log.push("next"),e===1?{}:e===2?null:"text"}function either(e){(e=next(e))===null||"object"!=typeof e?log.push("other"):log.push("object")}function both(e){(e=next(e))!==null&&"object"==typeof e?log.push("object"):log.push("other")}function loose(e){(e=next(e))!=null&&"object"==typeof e&&log.push("object")}function returned(e){return(e=next(e))===null||"object"!=typeof e?e:7}function typeFirst(e){"object"==typeof(e=next(e))&&e!==null&&log.push("object")}[1,2,3].forEach(function(e){either(e),both(e),loose(e),typeFirst(e),log.push(returned(e))}),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// The `null` test reading the value moved into it keeps that value's code.
var log = [];
function next(value) {
	log.push("next");
	return value === 1 ? {} : value === 2 ? null : "text";
}
function either(value) {
	value = next(value);
	if (value === null || typeof value !== "object") log.push("other");
	else log.push("object");
}
function both(value) {
	value = next(value);
	if (value !== null && typeof value === "object") log.push("object");
	else log.push("other");
}
function loose(value) {
	value = next(value);
	if (value != null && typeof value === "object") log.push("object");
}
function returned(value) {
	value = next(value);
	return value === null || typeof value !== "object" ? value : 7;
}
function typeFirst(value) {
	value = next(value);
	if (typeof value === "object" && value !== null) log.push("object");
}
[1, 2, 3].forEach(function (value) {
	either(value);
	both(value);
	loose(value);
	typeFirst(value);
	log.push(returned(value));
});
console.log(log.join());

```
