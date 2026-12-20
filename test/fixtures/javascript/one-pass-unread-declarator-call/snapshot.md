## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,28] ([28,29] )[29,30] {[31,32] return[34,40] ++/--[41,43] name[43,48] ;[48,49] }[50,51] function[52,60] name[61,66] ([66,67] )[67,68] {[69,70] var[72,75] name[76,82] =[83,84] ([85,86] function[86,94] ([95,96] )[96,97] {[98,99] name[102,107] =[108,109] num[110,111] +/-[112,113] name[114,119] ;[119,120] }[122,123] )[123,124] ([124,125] ([125,126] name[126,131] =[132,133] name[134,139] +/-[140,141] num[142,143] )[143,144] )[144,145] ;[145,146] return[148,154] name[155,160] ;[160,161] }[162,163] name[164,171] .[171,172] name[172,175] ([175,176] name[176,181] ([181,182] )[182,183] )[183,184] ;[184,185] function[186,194] name[195,201] ([201,202] )[202,203] {[204,205] var[207,210] name[211,217] =[218,219] ([220,221] function[221,229] ([230,231] name[231,236] )[236,237] {[238,239] name[242,246] ([246,247] name[247,252] )[252,253] ;[253,254] }[256,257] )[257,258] ([258,259] name[259,263] ([263,264] )[264,265] )[265,266] ;[266,267] return[269,275] name[276,281] ;[281,282] }[283,284] name[285,292] .[292,293] name[293,296] ([296,297] name[297,303] ([303,304] )[304,305] )[305,306] ;[306,307] function[308,316] name[317,321] ([321,322] )[322,323] {[324,325] var[327,330] name[331,335] =[336,337] ([338,339] function[339,347] ([348,349] )[349,350] {[351,352] name[356,360] ([360,361] )[361,362] ;[362,363] }[366,367] )[367,368] ([368,369] )[369,370] ,[370,371] name[374,379] =[380,381] name[382,386] ;[386,387] return[389,395] name[396,401] ;[401,402] }[403,404] name[405,412] .[412,413] name[413,416] ([416,417] name[417,421] ([421,422] )[422,423] )[423,424] ;[424,425] function[426,434] name[435,442] ([442,443] )[443,444] {[445,446] name[448,451] name[452,458] =[459,460] ([461,462] function[462,470] ([471,472] )[472,473] {[474,475] if[478,480] ([481,482] name[482,487] </>/<=/>=[488,489] num[490,493] )[493,494] return[495,501] ;[501,502] name[505,509] ([509,510] )[510,511] ;[511,512] }[514,515] )[515,516] ([516,517] )[517,518] ;[518,519] return[521,527] name[528,533] ;[533,534] }[535,536] name[537,544] .[544,545] name[545,548] ([548,549] name[549,556] ([556,557] )[557,558] )[558,559] ;[559,560] function[561,569] name[570,575] ([575,576] name[576,577] )[577,578] {[579,580] var[582,585] name[586,592] =[593,594] ([595,596] function[596,604] ([605,606] )[606,607] {[608,609] name[612,613] =[614,615] num[616,617] ;[617,618] }[620,621] )[621,622] ([622,623] )[623,624] ;[624,625] return[627,633] name[634,635] ;[635,636] }[637,638] name[639,646] .[646,647] name[647,650] ([650,651] name[651,656] ([656,657] num[657,658] )[658,659] )[659,660] ;[660,661] function[662,670] name[671,680] ([680,681] )[681,682] {[683,684] var[686,689] name[690,696] =[697,698] ([699,700] function[700,708] name[709,714] ([714,715] )[715,716] {[717,718] name[721,725] ([725,726] )[726,727] ;[727,728] return[731,737] name[738,743] ;[743,744] }[746,747] )[747,748] ([748,749] )[749,750] ;[750,751] return[753,759] name[760,765] ;[765,766] }[767,768] name[769,776] .[776,777] name[777,780] ([780,781] name[781,790] ([790,791] )[791,792] )[792,793] ;[793,794] end=795
```

## parses: tree

```
Program[0,795] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="count"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,51]
    id: Identifier[24,28] name="step"
    body: BlockStatement[31,51]
      body: ReturnStatement[34,49]
        argument: UpdateExpression[41,48] prefix operator="++"
          argument: Identifier[43,48] name="count"
  body[2]: FunctionDeclaration[52,163]
    id: Identifier[61,66] name="plain"
    body: BlockStatement[69,163]
      body[0]: VariableDeclaration[72,146] kind="var"
        declarations: VariableDeclarator[76,145]
          id: Identifier[76,82] name="unused"
          init: CallExpression[85,145]
            callee: FunctionExpression[86,123]
              body: BlockStatement[98,123]
                body: ExpressionStatement[102,120]
                  expression: AssignmentExpression[102,119] operator="="
                    left: Identifier[102,107] name="count"
                    right: BinaryExpression[110,119] operator="+"
                      left: Literal[110,111] value=1 raw="1"
                      right: Identifier[114,119] name="count"
            arguments: AssignmentExpression[126,143] operator="="
              left: Identifier[126,131] name="count"
              right: BinaryExpression[134,143] operator="+"
                left: Identifier[134,139] name="count"
                right: Literal[142,143] value=1 raw="1"
      body[1]: ReturnStatement[148,161]
        argument: Identifier[155,160] name="count"
  body[3]: ExpressionStatement[164,185]
    expression: CallExpression[164,184]
      callee: MemberExpression[164,175]
        object: Identifier[164,171] name="console"
        property: Identifier[172,175] name="log"
      arguments: CallExpression[176,183]
        callee: Identifier[176,181] name="plain"
  body[4]: FunctionDeclaration[186,284]
    id: Identifier[195,201] name="passed"
    body: BlockStatement[204,284]
      body[0]: VariableDeclaration[207,267] kind="var"
        declarations: VariableDeclarator[211,266]
          id: Identifier[211,217] name="unused"
          init: CallExpression[220,266]
            callee: FunctionExpression[221,257]
              params: Identifier[231,236] name="value"
              body: BlockStatement[238,257]
                body: ExpressionStatement[242,254]
                  expression: CallExpression[242,253]
                    callee: Identifier[242,246] name="step"
                    arguments: Identifier[247,252] name="value"
            arguments: CallExpression[259,265]
              callee: Identifier[259,263] name="step"
      body[1]: ReturnStatement[269,282]
        argument: Identifier[276,281] name="count"
  body[5]: ExpressionStatement[285,307]
    expression: CallExpression[285,306]
      callee: MemberExpression[285,296]
        object: Identifier[285,292] name="console"
        property: Identifier[293,296] name="log"
      arguments: CallExpression[297,305]
        callee: Identifier[297,303] name="passed"
  body[6]: FunctionDeclaration[308,404]
    id: Identifier[317,321] name="kept"
    body: BlockStatement[324,404]
      body[0]: VariableDeclaration[327,387] kind="var"
        declarations[0]: VariableDeclarator[331,370]
          id: Identifier[331,335] name="used"
          init: CallExpression[338,370]
            callee: FunctionExpression[339,367]
              body: BlockStatement[351,367]
                body: ExpressionStatement[356,363]
                  expression: CallExpression[356,362]
                    callee: Identifier[356,360] name="step"
        declarations[1]: VariableDeclarator[374,386]
          id: Identifier[374,379] name="other"
          init: Identifier[382,386] name="used"
      body[1]: ReturnStatement[389,402]
        argument: Identifier[396,401] name="other"
  body[7]: ExpressionStatement[405,425]
    expression: CallExpression[405,424]
      callee: MemberExpression[405,416]
        object: Identifier[405,412] name="console"
        property: Identifier[413,416] name="log"
      arguments: CallExpression[417,423]
        callee: Identifier[417,421] name="kept"
  body[8]: FunctionDeclaration[426,536]
    id: Identifier[435,442] name="guarded"
    body: BlockStatement[445,536]
      body[0]: VariableDeclaration[448,519] kind="let"
        declarations: VariableDeclarator[452,518]
          id: Identifier[452,458] name="unused"
          init: CallExpression[461,518]
            callee: FunctionExpression[462,515]
              body: BlockStatement[474,515]
                body[0]: IfStatement[478,502]
                  test: BinaryExpression[482,493] operator=">"
                    left: Identifier[482,487] name="count"
                    right: Literal[490,493] value=100 raw="100"
                  consequent: ReturnStatement[495,502]
                body[1]: ExpressionStatement[505,512]
                  expression: CallExpression[505,511]
                    callee: Identifier[505,509] name="step"
      body[1]: ReturnStatement[521,534]
        argument: Identifier[528,533] name="count"
  body[9]: ExpressionStatement[537,560]
    expression: CallExpression[537,559]
      callee: MemberExpression[537,548]
        object: Identifier[537,544] name="console"
        property: Identifier[545,548] name="log"
      arguments: CallExpression[549,558]
        callee: Identifier[549,556] name="guarded"
  body[10]: FunctionDeclaration[561,638]
    id: Identifier[570,575] name="reads"
    params: Identifier[576,577] name="x"
    body: BlockStatement[579,638]
      body[0]: VariableDeclaration[582,625] kind="var"
        declarations: VariableDeclarator[586,624]
          id: Identifier[586,592] name="unused"
          init: CallExpression[595,624]
            callee: FunctionExpression[596,621]
              body: BlockStatement[608,621]
                body: ExpressionStatement[612,618]
                  expression: AssignmentExpression[612,617] operator="="
                    left: Identifier[612,613] name="x"
                    right: Literal[616,617] value=5 raw="5"
      body[1]: ReturnStatement[627,636]
        argument: Identifier[634,635] name="x"
  body[11]: ExpressionStatement[639,661]
    expression: CallExpression[639,660]
      callee: MemberExpression[639,650]
        object: Identifier[639,646] name="console"
        property: Identifier[647,650] name="log"
      arguments: CallExpression[651,659]
        callee: Identifier[651,656] name="reads"
        arguments: Literal[657,658] value=1 raw="1"
  body[12]: FunctionDeclaration[662,768]
    id: Identifier[671,680] name="selfNamed"
    body: BlockStatement[683,768]
      body[0]: VariableDeclaration[686,751] kind="var"
        declarations: VariableDeclarator[690,750]
          id: Identifier[690,696] name="unused"
          init: CallExpression[699,750]
            callee: FunctionExpression[700,747]
              id: Identifier[709,714] name="named"
              body: BlockStatement[717,747]
                body[0]: ExpressionStatement[721,728]
                  expression: CallExpression[721,727]
                    callee: Identifier[721,725] name="step"
                body[1]: ReturnStatement[731,744]
                  argument: Identifier[738,743] name="named"
      body[1]: ReturnStatement[753,766]
        argument: Identifier[760,765] name="count"
  body[13]: ExpressionStatement[769,794]
    expression: CallExpression[769,793]
      callee: MemberExpression[769,780]
        object: Identifier[769,776] name="console"
        property: Identifier[777,780] name="log"
      arguments: CallExpression[781,792]
        callee: Identifier[781,790] name="selfNamed"
```

## prints {"mode":"beautify"}: code

```
var count = 0;
function step() {
  return ++count;
}
function plain() {
  var unused =
    function () {
      count = 1 + count;
    }(count = count + 1);
  return count;
}
console.log(plain());
function passed() {
  var unused =
    function (value) {
      step(value);
    }(step());
  return count;
}
console.log(passed());
function kept() {
  var used =
    function () {
      step();
    }(),
  other = used;
  return other;
}
console.log(kept());
function guarded() {
  let unused =
    function () {
      if (count > 100) return;
      step();
    }();
  return count;
}
console.log(guarded());
function reads(x) {
  var unused =
    function () {
      x = 5;
    }();
  return x;
}
console.log(reads(1));
function selfNamed() {
  var unused =
    function named() {
      step();
      return named;
    }();
  return count;
}
console.log(selfNamed());
```

## prints {"mode":"minify"}: code

```
var count=0;function step(){return++count}function plain(){var unused=function(){count=1+count}(count=count+1);return count}console.log(plain());function passed(){var unused=function(value){step(value)}(step());return count}console.log(passed());function kept(){var used=function(){step()}(),other=used;return other}console.log(kept());function guarded(){let unused=function(){if(count>100)return;step()}();return count}console.log(guarded());function reads(x){var unused=function(){x=5}();return x}console.log(reads(1));function selfNamed(){var unused=function named(){step();return named}();return count}console.log(selfNamed());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var count=0;function step(){return++count}console.log(function(){return count+=1,count=1+count,count}()),console.log(function(){return step(),step(),count}()),console.log(void step()),console.log(function(){return count>100||step(),count}()),console.log(function(x){return x=5,x}(1)),console.log(function(){return function named(){return step(),named}(),count}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var count=0;function step(){return++count}function plain(){return count+=1,count=1+count,count}console.log(plain());function passed(){return step(),step(),count}console.log(passed());function kept(){return void step()}console.log(kept());function guarded(){return count>100||step(),count}console.log(guarded());function reads(x){return x=5,x}console.log(reads(1));function selfNamed(){return function named(){return step(),named}(),count}console.log(selfNamed());
```

## prints {"mode":"copy"}: code

```
var count = 0;
function step() {
	return ++count;
}
function plain() {
	var unused = (function () {
		count = 1 + count;
	})((count = count + 1));
	return count;
}
console.log(plain());
function passed() {
	var unused = (function (value) {
		step(value);
	})(step());
	return count;
}
console.log(passed());
function kept() {
	var used = (function () {
			step();
		})(),
		other = used;
	return other;
}
console.log(kept());
function guarded() {
	let unused = (function () {
		if (count > 100) return;
		step();
	})();
	return count;
}
console.log(guarded());
function reads(x) {
	var unused = (function () {
		x = 5;
	})();
	return x;
}
console.log(reads(1));
function selfNamed() {
	var unused = (function named() {
		step();
		return named;
	})();
	return count;
}
console.log(selfNamed());

```
