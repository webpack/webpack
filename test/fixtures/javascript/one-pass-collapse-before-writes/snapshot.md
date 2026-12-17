## tokenizes: tokens

```
comment[0,77|2,77|0,2]// comment[78,122|80,122|78,80]// var[123,126] name[127,128] =[129,130] num[131,132] ;[132,133] function[134,142] name[143,147] ([147,148] )[148,149] {[150,151] return[153,159] ++/--[160,162] name[162,163] ;[163,164] }[165,166] function[167,175] name[176,179] ([179,180] name[180,185] )[185,186] {[187,188] name[190,197] .[197,198] name[198,201] ([201,202] name[202,207] )[207,208] ;[208,209] }[210,211] function[212,220] name[221,229] ([229,230] )[230,231] {[232,233] var[235,238] name[239,244] =[245,246] name[247,251] ([251,252] )[252,253] ;[253,254] name[256,261] ==/!=/===/!==[262,265] ([266,267] name[267,272] =[273,274] name[275,279] ([279,280] )[280,281] )[281,282] ?[283,284] name[285,288] ([288,289] string[289,298|290,297]="changed" )[298,299] :[300,301] name[302,305] ([305,306] string[306,312|307,311]="same" )[312,313] ;[313,314] }[315,316] name[317,325] ([325,326] )[326,327] ;[327,328] function[329,337] name[338,346] ([346,347] )[347,348] {[349,350] var[352,355] name[356,361] =[362,363] name[364,368] ([368,369] )[369,370] ;[370,371] name[373,376] ([376,377] name[377,382] )[382,383] ;[383,384] name[386,391] =[392,393] name[394,398] ([398,399] )[399,400] ;[400,401] }[402,403] name[404,412] ([412,413] )[413,414] ;[414,415] function[416,424] *[424,425] name[426,433] ([433,434] )[434,435] {[436,437] var[439,442] name[443,448] =[449,450] name[451,455] ([455,456] )[456,457] ;[457,458] name[460,465] name[466,471] ;[471,472] name[474,479] =[480,481] name[482,486] ([486,487] )[487,488] ;[488,489] }[490,491] name[492,499] .[499,500] name[500,503] ([503,504] [[504,505] ][505,506] .[506,507] name[507,513] ([513,514] name[514,519] .[519,520] name[520,524] ([524,525] name[525,532] ([532,533] )[533,534] )[534,535] )[535,536] ,[536,537] name[538,539] )[539,540] ;[540,541] function[542,550] name[551,558] ([558,559] )[559,560] {[561,562] var[564,567] name[568,573] =[574,575] name[576,580] ([580,581] )[581,582] ;[582,583] name[585,588] ([588,589] name[589,594] )[594,595] ;[595,596] name[598,603] ++/--[603,605] ;[605,606] }[607,608] name[609,616] ([616,617] )[617,618] ;[618,619] function[620,628] name[629,638] ([638,639] )[639,640] {[641,642] var[644,647] name[648,653] =[654,655] name[656,660] ([660,661] )[661,662] ;[662,663] name[665,668] ([668,669] name[669,674] )[674,675] ;[675,676] name[678,683] =[684,685] name[686,690] ([690,691] )[691,692] ;[692,693] return[695,701] name[702,707] ;[707,708] }[709,710] name[711,714] ([714,715] name[715,724] ([724,725] )[725,726] )[726,727] ;[727,728] function[729,737] name[738,745] ([745,746] )[746,747] {[748,749] var[751,754] name[755,760] =[761,762] name[763,767] ([767,768] )[768,769] ;[769,770] name[772,775] ([775,776] name[776,781] )[781,782] ;[782,783] return[785,791] function[792,800] ([801,802] )[802,803] {[804,805] name[808,813] =[814,815] num[816,817] ;[817,818] }[820,821] ;[821,822] }[823,824] name[825,832] ([832,833] )[833,834] ([834,835] )[835,836] ;[836,837] name[838,845] .[845,846] name[846,849] ([849,850] name[850,851] )[851,852] ;[852,853] end=854
```

## parses: tree

```
Program[0,854] sourceType="module"
  body[0]: VariableDeclaration[123,133] kind="var"
    declarations: VariableDeclarator[127,132]
      id: Identifier[127,128] name="n"
      init: Literal[131,132] value=0 raw="0"
  body[1]: FunctionDeclaration[134,166]
    id: Identifier[143,147] name="next"
    body: BlockStatement[150,166]
      body: ReturnStatement[153,164]
        argument: UpdateExpression[160,163] prefix operator="++"
          argument: Identifier[162,163] name="n"
  body[2]: FunctionDeclaration[167,211]
    id: Identifier[176,179] name="log"
    params: Identifier[180,185] name="value"
    body: BlockStatement[187,211]
      body: ExpressionStatement[190,209]
        expression: CallExpression[190,208]
          callee: MemberExpression[190,201]
            object: Identifier[190,197] name="console"
            property: Identifier[198,201] name="log"
          arguments: Identifier[202,207] name="value"
  body[3]: FunctionDeclaration[212,316]
    id: Identifier[221,229] name="compared"
    body: BlockStatement[232,316]
      body[0]: VariableDeclaration[235,254] kind="var"
        declarations: VariableDeclarator[239,253]
          id: Identifier[239,244] name="value"
          init: CallExpression[247,253]
            callee: Identifier[247,251] name="next"
      body[1]: ExpressionStatement[256,314]
        expression: ConditionalExpression[256,313]
          test: BinaryExpression[256,282] operator="!=="
            left: Identifier[256,261] name="value"
            right: AssignmentExpression[267,281] operator="="
              left: Identifier[267,272] name="value"
              right: CallExpression[275,281]
                callee: Identifier[275,279] name="next"
          consequent: CallExpression[285,299]
            callee: Identifier[285,288] name="log"
            arguments: Literal[289,298] value="changed" raw="\"changed\""
          alternate: CallExpression[302,313]
            callee: Identifier[302,305] name="log"
            arguments: Literal[306,312] value="same" raw="\"same\""
  body[4]: ExpressionStatement[317,328]
    expression: CallExpression[317,327]
      callee: Identifier[317,325] name="compared"
  body[5]: FunctionDeclaration[329,403]
    id: Identifier[338,346] name="setAfter"
    body: BlockStatement[349,403]
      body[0]: VariableDeclaration[352,371] kind="var"
        declarations: VariableDeclarator[356,370]
          id: Identifier[356,361] name="value"
          init: CallExpression[364,370]
            callee: Identifier[364,368] name="next"
      body[1]: ExpressionStatement[373,384]
        expression: CallExpression[373,383]
          callee: Identifier[373,376] name="log"
          arguments: Identifier[377,382] name="value"
      body[2]: ExpressionStatement[386,401]
        expression: AssignmentExpression[386,400] operator="="
          left: Identifier[386,391] name="value"
          right: CallExpression[394,400]
            callee: Identifier[394,398] name="next"
  body[6]: ExpressionStatement[404,415]
    expression: CallExpression[404,414]
      callee: Identifier[404,412] name="setAfter"
  body[7]: FunctionDeclaration[416,491] generator
    id: Identifier[426,433] name="yielded"
    body: BlockStatement[436,491]
      body[0]: VariableDeclaration[439,458] kind="var"
        declarations: VariableDeclarator[443,457]
          id: Identifier[443,448] name="value"
          init: CallExpression[451,457]
            callee: Identifier[451,455] name="next"
      body[1]: ExpressionStatement[460,472]
        expression: YieldExpression[460,471]
          argument: Identifier[466,471] name="value"
      body[2]: ExpressionStatement[474,489]
        expression: AssignmentExpression[474,488] operator="="
          left: Identifier[474,479] name="value"
          right: CallExpression[482,488]
            callee: Identifier[482,486] name="next"
  body[8]: ExpressionStatement[492,541]
    expression: CallExpression[492,540]
      callee: MemberExpression[492,503]
        object: Identifier[492,499] name="console"
        property: Identifier[500,503] name="log"
      arguments[0]: CallExpression[504,536]
        callee: MemberExpression[504,513]
          object: ArrayExpression[504,506]
          property: Identifier[507,513] name="concat"
        arguments: CallExpression[514,535]
          callee: MemberExpression[514,524]
            object: Identifier[514,519] name="Array"
            property: Identifier[520,524] name="from"
          arguments: CallExpression[525,534]
            callee: Identifier[525,532] name="yielded"
      arguments[1]: Identifier[538,539] name="n"
  body[9]: FunctionDeclaration[542,608]
    id: Identifier[551,558] name="updated"
    body: BlockStatement[561,608]
      body[0]: VariableDeclaration[564,583] kind="var"
        declarations: VariableDeclarator[568,582]
          id: Identifier[568,573] name="value"
          init: CallExpression[576,582]
            callee: Identifier[576,580] name="next"
      body[1]: ExpressionStatement[585,596]
        expression: CallExpression[585,595]
          callee: Identifier[585,588] name="log"
          arguments: Identifier[589,594] name="value"
      body[2]: ExpressionStatement[598,606]
        expression: UpdateExpression[598,605] operator="++"
          argument: Identifier[598,603] name="value"
  body[10]: ExpressionStatement[609,619]
    expression: CallExpression[609,618]
      callee: Identifier[609,616] name="updated"
  body[11]: FunctionDeclaration[620,710]
    id: Identifier[629,638] name="readAgain"
    body: BlockStatement[641,710]
      body[0]: VariableDeclaration[644,663] kind="var"
        declarations: VariableDeclarator[648,662]
          id: Identifier[648,653] name="value"
          init: CallExpression[656,662]
            callee: Identifier[656,660] name="next"
      body[1]: ExpressionStatement[665,676]
        expression: CallExpression[665,675]
          callee: Identifier[665,668] name="log"
          arguments: Identifier[669,674] name="value"
      body[2]: ExpressionStatement[678,693]
        expression: AssignmentExpression[678,692] operator="="
          left: Identifier[678,683] name="value"
          right: CallExpression[686,692]
            callee: Identifier[686,690] name="next"
      body[3]: ReturnStatement[695,708]
        argument: Identifier[702,707] name="value"
  body[12]: ExpressionStatement[711,728]
    expression: CallExpression[711,727]
      callee: Identifier[711,714] name="log"
      arguments: CallExpression[715,726]
        callee: Identifier[715,724] name="readAgain"
  body[13]: FunctionDeclaration[729,824]
    id: Identifier[738,745] name="closure"
    body: BlockStatement[748,824]
      body[0]: VariableDeclaration[751,770] kind="var"
        declarations: VariableDeclarator[755,769]
          id: Identifier[755,760] name="value"
          init: CallExpression[763,769]
            callee: Identifier[763,767] name="next"
      body[1]: ExpressionStatement[772,783]
        expression: CallExpression[772,782]
          callee: Identifier[772,775] name="log"
          arguments: Identifier[776,781] name="value"
      body[2]: ReturnStatement[785,822]
        argument: FunctionExpression[792,821]
          body: BlockStatement[804,821]
            body: ExpressionStatement[808,818]
              expression: AssignmentExpression[808,817] operator="="
                left: Identifier[808,813] name="value"
                right: Literal[816,817] value=7 raw="7"
  body[14]: ExpressionStatement[825,837]
    expression: CallExpression[825,836]
      callee: CallExpression[825,834]
        callee: Identifier[825,832] name="closure"
  body[15]: ExpressionStatement[838,853]
    expression: CallExpression[838,852]
      callee: MemberExpression[838,849]
        object: Identifier[838,845] name="console"
        property: Identifier[846,849] name="log"
      arguments: Identifier[850,851] name="n"
```

## prints {"mode":"beautify"}: code

```
var n = 0;
function next() {
  return ++n;
}
function log(value) {
  console.log(value);
}
function compared() {
  var value = next();
  value !== (value = next()) ? log("changed") : log("same");
}
compared();
function setAfter() {
  var value = next();
  log(value);
  value = next();
}
setAfter();
function* yielded() {
  var value = next();
  yield value;
  value = next();
}
console.log([].concat(Array.from(yielded())), n);
function updated() {
  var value = next();
  log(value);
  value++;
}
updated();
function readAgain() {
  var value = next();
  log(value);
  value = next();
  return value;
}
log(readAgain());
function closure() {
  var value = next();
  log(value);
  return function () {
    value = 7;
  };
}
closure()();
console.log(n);
```

## prints {"mode":"minify"}: code

```
var n=0;function next(){return++n}function log(value){console.log(value)}function compared(){var value=next();value!==(value=next())?log("changed"):log("same")}compared();function setAfter(){var value=next();log(value);value=next()}setAfter();function*yielded(){var value=next();yield value;value=next()}console.log([].concat(Array.from(yielded())),n);function updated(){var value=next();log(value);value++}updated();function readAgain(){var value=next();log(value);value=next();return value}log(readAgain());function closure(){var value=next();log(value);return function(){value=7}}closure()();console.log(n);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var n=0;function next(){return++n}function log(value){console.log(value)}next()!==next()?log("changed"):log("same");var value=next();log(value),next(),console.log([].concat(Array.from(function*(){var value=next();yield value,next()}())),n),function(){var value=next();log(value),value++}(),log(function(){var value=next();return log(value),value=next()}()),function(){var value=next();return log(value),function(){value=7}}()(),console.log(n);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var n=0;function next(){return++n}function log(value){console.log(value)}function compared(){next()!==next()?log("changed"):log("same")}compared();function setAfter(){var value=next();log(value),next()}setAfter();function*yielded(){var value=next();yield value,next()}console.log([].concat(Array.from(yielded())),n);function updated(){var value=next();log(value),value++}updated();function readAgain(){var value=next();return log(value),value=next()}log(readAgain());function closure(){var value=next();return log(value),function(){value=7}}closure()(),console.log(n);
```

## prints {"mode":"copy"}: code

```
// A `var` read once, then only set with `=`, folds its value into that read,
// each write then printing its value alone.
var n = 0;
function next() {
	return ++n;
}
function log(value) {
	console.log(value);
}
function compared() {
	var value = next();
	value !== (value = next()) ? log("changed") : log("same");
}
compared();
function setAfter() {
	var value = next();
	log(value);
	value = next();
}
setAfter();
function* yielded() {
	var value = next();
	yield value;
	value = next();
}
console.log([].concat(Array.from(yielded())), n);
function updated() {
	var value = next();
	log(value);
	value++;
}
updated();
function readAgain() {
	var value = next();
	log(value);
	value = next();
	return value;
}
log(readAgain());
function closure() {
	var value = next();
	log(value);
	return function () {
		value = 7;
	};
}
closure()();
console.log(n);

```
