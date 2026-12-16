## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,109|79,109|77,79]// function[110,118] name[119,122] ([122,123] name[123,124] ,[124,125] name[126,127] )[127,128] {[129,130] var[132,135] name[136,137] ,[137,138] name[139,140] ,[140,141] name[142,143] =[144,145] name[146,147] +/-[148,149] name[150,151] ;[151,152] name[154,155] =[156,157] name[158,159] *[160,161] name[162,163] +/-[164,165] name[166,167] ;[167,168] name[170,171] =[172,173] num[174,175] ;[175,176] return[178,184] name[185,186] +/-[187,188] name[189,190] ;[190,191] }[192,193] name[194,201] .[201,202] name[202,205] ([205,206] [[206,207] num[207,208] ,[208,209] num[210,211] ][211,212] .[212,213] name[213,216] ([216,217] name[217,220] )[220,221] )[221,222] ;[222,223] function[224,232] name[233,239] ([239,240] name[240,241] )[241,242] {[243,244] var[246,249] name[250,251] =[252,253] num[254,255] ;[255,256] name[258,259] =[260,261] [[262,263] name[263,264] ][264,265] ;[265,266] name[268,275] .[275,276] name[276,279] ([279,280] name[280,281] )[281,282] ;[282,283] }[284,285] [[286,287] num[287,288] ,[288,289] num[290,291] ][291,292] .[292,293] name[293,300] ([300,301] name[301,307] )[307,308] ;[308,309] comment[310,368|312,368|310,312]// var[369,372] name[373,378] =[379,380] [[381,382] ][382,383] ;[383,384] function[385,393] name[394,395] ([395,396] )[396,397] {[398,399] name[401,406] .[406,407] name[407,411] ([411,412] string[412,415|413,414]="g" )[415,416] ;[416,417] return[419,425] num[426,427] ;[427,428] }[429,430] function[431,439] name[440,441] ([441,442] )[442,443] {[444,445] name[447,452] .[452,453] name[453,457] ([457,458] string[458,461|459,460]="h" )[461,462] ;[462,463] return[465,471] num[472,473] ;[473,474] }[475,476] function[477,485] name[486,490] ([490,491] )[491,492] {[493,494] var[496,499] name[500,501] ,[501,502] name[503,504] ;[504,505] name[507,508] =[509,510] name[511,512] ([512,513] )[513,514] ;[514,515] name[517,518] =[519,520] name[521,522] ([522,523] )[523,524] ;[524,525] return[527,533] name[534,535] +/-[536,537] name[538,539] ;[539,540] }[541,542] name[543,550] .[550,551] name[551,554] ([554,555] [[555,556] num[556,557] ,[557,558] num[559,560] ][560,561] .[561,562] name[562,565] ([565,566] name[566,570] )[570,571] ,[571,572] name[573,574] ([574,575] )[575,576] ,[576,577] name[578,579] ([579,580] )[580,581] ,[581,582] name[583,588] .[588,589] name[589,593] ([593,594] )[594,595] )[595,596] ;[596,597] comment[598,653|600,653|598,600]// function[654,662] name[663,668] ([668,669] )[669,670] {[671,672] var[674,677] name[678,679] =[680,681] num[682,683] ;[683,684] name[686,687] =[688,689] num[690,691] ;[691,692] name[694,701] .[701,702] name[702,705] ([705,706] name[706,707] ,[707,708] name[709,710] )[710,711] ;[711,712] }[713,714] name[715,720] ([720,721] )[721,722] ;[722,723] name[724,729] ([729,730] )[730,731] ;[731,732] function[733,741] name[742,748] ([748,749] name[749,750] )[750,751] {[752,753] var[755,758] name[759,760] =[761,762] num[763,764] ;[764,765] name[767,768] =[769,770] name[771,772] ;[772,773] name[775,782] .[782,783] name[783,786] ([786,787] function[787,795] ([796,797] )[797,798] {[799,800] return[801,807] name[808,809] ;[809,810] }[811,812] ([812,813] )[813,814] )[814,815] ;[815,816] return[818,824] name[825,826] ;[826,827] }[828,829] name[830,837] .[837,838] name[838,841] ([841,842] [[842,843] num[843,844] ,[844,845] num[846,847] ][847,848] .[848,849] name[849,852] ([852,853] name[853,859] )[859,860] )[860,861] ;[861,862] end=863
```

## parses: tree

```
Program[0,863] sourceType="module"
  body[0]: FunctionDeclaration[110,193]
    id: Identifier[119,122] name="sum"
    params[0]: Identifier[123,124] name="x"
    params[1]: Identifier[126,127] name="y"
    body: BlockStatement[129,193]
      body[0]: VariableDeclaration[132,152] kind="var"
        declarations[0]: VariableDeclarator[136,137]
          id: Identifier[136,137] name="a"
        declarations[1]: VariableDeclarator[139,140]
          id: Identifier[139,140] name="b"
        declarations[2]: VariableDeclarator[142,151]
          id: Identifier[142,143] name="r"
          init: BinaryExpression[146,151] operator="+"
            left: Identifier[146,147] name="x"
            right: Identifier[150,151] name="y"
      body[1]: ExpressionStatement[154,168]
        expression: AssignmentExpression[154,167] operator="="
          left: Identifier[154,155] name="a"
          right: BinaryExpression[158,167] operator="-"
            left: BinaryExpression[158,163] operator="*"
              left: Identifier[158,159] name="r"
              right: Identifier[162,163] name="r"
            right: Identifier[166,167] name="r"
      body[2]: ExpressionStatement[170,176]
        expression: AssignmentExpression[170,175] operator="="
          left: Identifier[170,171] name="b"
          right: Literal[174,175] value=7 raw="7"
      body[3]: ReturnStatement[178,191]
        argument: BinaryExpression[185,190] operator="+"
          left: Identifier[185,186] name="a"
          right: Identifier[189,190] name="b"
  body[1]: ExpressionStatement[194,223]
    expression: CallExpression[194,222]
      callee: MemberExpression[194,205]
        object: Identifier[194,201] name="console"
        property: Identifier[202,205] name="log"
      arguments: CallExpression[206,221]
        callee: MemberExpression[206,216]
          object: ArrayExpression[206,212]
            elements[0]: Literal[207,208] value=1 raw="1"
            elements[1]: Literal[210,211] value=2 raw="2"
          property: Identifier[213,216] name="map"
        arguments: Identifier[217,220] name="sum"
  body[2]: FunctionDeclaration[224,285]
    id: Identifier[233,239] name="logged"
    params: Identifier[240,241] name="x"
    body: BlockStatement[243,285]
      body[0]: VariableDeclaration[246,256] kind="var"
        declarations: VariableDeclarator[250,255]
          id: Identifier[250,251] name="a"
          init: Literal[254,255] value=1 raw="1"
      body[1]: ExpressionStatement[258,266]
        expression: AssignmentExpression[258,265] operator="="
          left: Identifier[258,259] name="a"
          right: ArrayExpression[262,265]
            elements: Identifier[263,264] name="x"
      body[2]: ExpressionStatement[268,283]
        expression: CallExpression[268,282]
          callee: MemberExpression[268,279]
            object: Identifier[268,275] name="console"
            property: Identifier[276,279] name="log"
          arguments: Identifier[280,281] name="a"
  body[3]: ExpressionStatement[286,309]
    expression: CallExpression[286,308]
      callee: MemberExpression[286,300]
        object: ArrayExpression[286,292]
          elements[0]: Literal[287,288] value=1 raw="1"
          elements[1]: Literal[290,291] value=2 raw="2"
        property: Identifier[293,300] name="forEach"
      arguments: Identifier[301,307] name="logged"
  body[4]: VariableDeclaration[369,384] kind="var"
    declarations: VariableDeclarator[373,383]
      id: Identifier[373,378] name="order"
      init: ArrayExpression[381,383]
  body[5]: FunctionDeclaration[385,430]
    id: Identifier[394,395] name="g"
    body: BlockStatement[398,430]
      body[0]: ExpressionStatement[401,417]
        expression: CallExpression[401,416]
          callee: MemberExpression[401,411]
            object: Identifier[401,406] name="order"
            property: Identifier[407,411] name="push"
          arguments: Literal[412,415] value="g" raw="\"g\""
      body[1]: ReturnStatement[419,428]
        argument: Literal[426,427] value=1 raw="1"
  body[6]: FunctionDeclaration[431,476]
    id: Identifier[440,441] name="h"
    body: BlockStatement[444,476]
      body[0]: ExpressionStatement[447,463]
        expression: CallExpression[447,462]
          callee: MemberExpression[447,457]
            object: Identifier[447,452] name="order"
            property: Identifier[453,457] name="push"
          arguments: Literal[458,461] value="h" raw="\"h\""
      body[1]: ReturnStatement[465,474]
        argument: Literal[472,473] value=2 raw="2"
  body[7]: FunctionDeclaration[477,542]
    id: Identifier[486,490] name="both"
    body: BlockStatement[493,542]
      body[0]: VariableDeclaration[496,505] kind="var"
        declarations[0]: VariableDeclarator[500,501]
          id: Identifier[500,501] name="a"
        declarations[1]: VariableDeclarator[503,504]
          id: Identifier[503,504] name="b"
      body[1]: ExpressionStatement[507,515]
        expression: AssignmentExpression[507,514] operator="="
          left: Identifier[507,508] name="a"
          right: CallExpression[511,514]
            callee: Identifier[511,512] name="g"
      body[2]: ExpressionStatement[517,525]
        expression: AssignmentExpression[517,524] operator="="
          left: Identifier[517,518] name="b"
          right: CallExpression[521,524]
            callee: Identifier[521,522] name="h"
      body[3]: ReturnStatement[527,540]
        argument: BinaryExpression[534,539] operator="+"
          left: Identifier[534,535] name="b"
          right: Identifier[538,539] name="a"
  body[8]: ExpressionStatement[543,597]
    expression: CallExpression[543,596]
      callee: MemberExpression[543,554]
        object: Identifier[543,550] name="console"
        property: Identifier[551,554] name="log"
      arguments[0]: CallExpression[555,571]
        callee: MemberExpression[555,565]
          object: ArrayExpression[555,561]
            elements[0]: Literal[556,557] value=0 raw="0"
            elements[1]: Literal[559,560] value=1 raw="1"
          property: Identifier[562,565] name="map"
        arguments: Identifier[566,570] name="both"
      arguments[1]: CallExpression[573,576]
        callee: Identifier[573,574] name="g"
      arguments[2]: CallExpression[578,581]
        callee: Identifier[578,579] name="h"
      arguments[3]: CallExpression[583,595]
        callee: MemberExpression[583,593]
          object: Identifier[583,588] name="order"
          property: Identifier[589,593] name="join"
  body[9]: FunctionDeclaration[654,714]
    id: Identifier[663,668] name="twice"
    body: BlockStatement[671,714]
      body[0]: VariableDeclaration[674,684] kind="var"
        declarations: VariableDeclarator[678,683]
          id: Identifier[678,679] name="a"
          init: Literal[682,683] value=1 raw="1"
      body[1]: ExpressionStatement[686,692]
        expression: AssignmentExpression[686,691] operator="="
          left: Identifier[686,687] name="a"
          right: Literal[690,691] value=0 raw="0"
      body[2]: ExpressionStatement[694,712]
        expression: CallExpression[694,711]
          callee: MemberExpression[694,705]
            object: Identifier[694,701] name="console"
            property: Identifier[702,705] name="log"
          arguments[0]: Identifier[706,707] name="a"
          arguments[1]: Identifier[709,710] name="a"
  body[10]: ExpressionStatement[715,723]
    expression: CallExpression[715,722]
      callee: Identifier[715,720] name="twice"
  body[11]: ExpressionStatement[724,732]
    expression: CallExpression[724,731]
      callee: Identifier[724,729] name="twice"
  body[12]: FunctionDeclaration[733,829]
    id: Identifier[742,748] name="closed"
    params: Identifier[749,750] name="n"
    body: BlockStatement[752,829]
      body[0]: VariableDeclaration[755,765] kind="var"
        declarations: VariableDeclarator[759,764]
          id: Identifier[759,760] name="a"
          init: Literal[763,764] value=1 raw="1"
      body[1]: ExpressionStatement[767,773]
        expression: AssignmentExpression[767,772] operator="="
          left: Identifier[767,768] name="a"
          right: Identifier[771,772] name="n"
      body[2]: ExpressionStatement[775,816]
        expression: CallExpression[775,815]
          callee: MemberExpression[775,786]
            object: Identifier[775,782] name="console"
            property: Identifier[783,786] name="log"
          arguments: CallExpression[787,814]
            callee: FunctionExpression[787,812]
              body: BlockStatement[799,812]
                body: ReturnStatement[801,810]
                  argument: Identifier[808,809] name="a"
      body[3]: ReturnStatement[818,827]
        argument: Identifier[825,826] name="a"
  body[13]: ExpressionStatement[830,862]
    expression: CallExpression[830,861]
      callee: MemberExpression[830,841]
        object: Identifier[830,837] name="console"
        property: Identifier[838,841] name="log"
      arguments: CallExpression[842,860]
        callee: MemberExpression[842,852]
          object: ArrayExpression[842,848]
            elements[0]: Literal[843,844] value=3 raw="3"
            elements[1]: Literal[846,847] value=4 raw="4"
          property: Identifier[849,852] name="map"
        arguments: Identifier[853,859] name="closed"
```

## prints {"mode":"beautify"}: code

```
function sum(x, y) {
  var a, b, r = x + y;
  a = r * r - r;
  b = 7;
  return a + b;
}
console.log([1, 2].map(sum));
function logged(x) {
  var a = 1;
  a = [x];
  console.log(a);
}
[1, 2].forEach(logged);
var order = [];
function g() {
  order.push("g");
  return 1;
}
function h() {
  order.push("h");
  return 2;
}
function both() {
  var a, b;
  a = g();
  b = h();
  return b + a;
}
console.log([0, 1].map(both), g(), h(), order.join());
function twice() {
  var a = 1;
  a = 0;
  console.log(a, a);
}
twice();
twice();
function closed(n) {
  var a = 1;
  a = n;
  console.log(
    function () {
      return a;
    }()
  );
  return a;
}
console.log([3, 4].map(closed));
```

## prints {"mode":"minify"}: code

```
function sum(x,y){var a,b,r=x+y;a=r*r-r;b=7;return a+b}console.log([1,2].map(sum));function logged(x){var a=1;a=[x];console.log(a)}[1,2].forEach(logged);var order=[];function g(){order.push("g");return 1}function h(){order.push("h");return 2}function both(){var a,b;a=g();b=h();return b+a}console.log([0,1].map(both),g(),h(),order.join());function twice(){var a=1;a=0;console.log(a,a)}twice();twice();function closed(n){var a=1;a=n;console.log(function(){return a}());return a}console.log([3,4].map(closed));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log([1,2].map(function(x,y){var r=x+y;return r*r-r+7})),[1,2].forEach(function(x){console.log([x])});var order=[];function g(){return order.push("g"),1}function h(){return order.push("h"),2}console.log([0,1].map(function(){var a=g();return h()+a}),g(),h(),order.join());function twice(){console.log(0,0)}twice();twice(),console.log([3,4].map(function(n){var a=1;return a=n,console.log(a),a}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function sum(x,y){var r=x+y;return r*r-r+7}console.log([1,2].map(sum));function logged(x){console.log([x])}[1,2].forEach(logged);var order=[];function g(){return order.push("g"),1}function h(){return order.push("h"),2}function both(){var a=g();return h()+a}console.log([0,1].map(both),g(),h(),order.join());function twice(){console.log(0,0)}twice();twice();function closed(n){var a=1;return a=n,console.log(a),a}console.log([3,4].map(closed));
```

## prints {"mode":"copy"}: code

```
// An assignment folds past a callee or a left side running nothing, and the
// one before it then folds too.
function sum(x, y) {
	var a, b, r = x + y;
	a = r * r - r;
	b = 7;
	return a + b;
}
console.log([1, 2].map(sum));
function logged(x) {
	var a = 1;
	a = [x];
	console.log(a);
}
[1, 2].forEach(logged);
// A value running code stays before a call it would pass.
var order = [];
function g() {
	order.push("g");
	return 1;
}
function h() {
	order.push("h");
	return 2;
}
function both() {
	var a, b;
	a = g();
	b = h();
	return b + a;
}
console.log([0, 1].map(both), g(), h(), order.join());
// Read again, or by a closure, a name keeps its write.
function twice() {
	var a = 1;
	a = 0;
	console.log(a, a);
}
twice();
twice();
function closed(n) {
	var a = 1;
	a = n;
	console.log(function () { return a; }());
	return a;
}
console.log([3, 4].map(closed));

```
