## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] comment[14,66|16,66|14,16]// function[67,75] name[76,81] ([81,82] name[82,83] )[83,84] {[85,86] {[88,89] name[92,95] name[96,97] =[98,99] num[100,101] ;[101,102] name[105,110] ([110,111] )[111,112] ;[112,113] }[115,116] var[118,121] name[122,126] =[127,128] function[129,137] ([138,139] )[139,140] {[141,142] }[142,143] ;[143,144] function[146,154] name[155,160] ([160,161] )[161,162] {[163,164] name[167,170] .[170,171] name[171,175] ([175,176] name[176,177] ,[177,178] typeof[179,185] name[186,190] )[190,191] ;[191,192] }[194,195] }[196,197] comment[198,258|200,258|198,200]// function[259,267] name[268,274] ([274,275] )[275,276] {[277,278] var[280,283] name[284,288] =[289,290] function[291,299] ([300,301] )[301,302] {[303,304] }[304,305] ;[305,306] function[308,316] name[317,321] ([321,322] )[322,323] {[324,325] name[328,331] .[331,332] name[332,336] ([336,337] name[337,341] )[341,342] ;[342,343] name[346,350] ([350,351] )[351,352] ;[352,353] }[355,356] function[358,366] name[367,372] ([372,373] )[373,374] {[375,376] name[379,382] .[382,383] name[383,387] ([387,388] name[388,392] )[392,393] ;[393,394] name[397,403] ([403,404] )[404,405] ;[405,406] }[408,409] function[411,419] name[420,426] ([426,427] )[427,428] {[429,430] name[433,438] ([438,439] )[439,440] ;[440,441] }[443,444] return[446,452] num[453,454] ;[454,455] }[456,457] comment[458,522|460,522|458,460]// function[523,531] name[532,539] ([539,540] name[540,545] )[545,546] {[547,548] const[550,555] name[556,560] =[561,562] name[563,568] ;[568,569] name[571,580] [[580,581] num[581,582] ][582,583] =[584,585] num[586,587] ;[587,588] return[590,596] name[597,601] ;[601,602] }[603,604] var[605,608] name[609,615] =[616,617] {[618,619] }[619,620] ;[620,621] function[622,630] name[631,637] ([637,638] name[638,642] ,[642,643] name[644,647] )[647,648] {[649,650] if[652,654] ([655,656] !/~[656,657] !/~[657,658] ([658,659] name[659,665] .[665,666] name[666,667] =[668,669] name[670,674] ([674,675] )[675,676] )[676,677] )[677,678] name[679,682] ([682,683] )[683,684] ;[684,685] }[686,687] name[688,693] ([693,694] num[694,695] )[695,696] ;[696,697] name[698,701] .[701,702] name[702,706] ([706,707] name[707,713] ([713,714] )[714,715] ,[715,716] name[717,724] ([724,725] num[725,726] )[726,727] )[727,728] ;[728,729] name[730,736] ([736,737] ([739,740] )[740,741] =>[742,744] num[745,746] ,[746,747] ([749,750] )[750,751] =>[752,754] name[755,758] .[758,759] name[759,763] ([763,764] string[764,770|765,769]="used" )[770,771] )[772,773] ;[773,774] name[775,778] .[778,779] name[779,783] ([783,784] name[784,790] .[790,791] name[791,792] ,[792,793] typeof[794,800] new[801,804] ([805,806] function[806,814] ([815,816] )[816,817] {[818,819] return[821,827] num[828,829] ;[829,830] }[831,832] )[832,833] ([833,834] )[834,835] )[835,836] ;[836,837] name[838,845] .[845,846] name[846,849] ([849,850] name[850,853] .[853,854] name[854,858] ([858,859] )[859,860] )[860,861] ;[861,862] end=863
```

## parses: tree

```
Program[0,863] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[67,197]
    id: Identifier[76,81] name="early"
    params: Identifier[82,83] name="x"
    body: BlockStatement[85,197]
      body[0]: BlockStatement[88,116]
        body[0]: VariableDeclaration[92,102] kind="let"
          declarations: VariableDeclarator[96,101]
            id: Identifier[96,97] name="x"
            init: Literal[100,101] value=1 raw="1"
        body[1]: ExpressionStatement[105,113]
          expression: CallExpression[105,112]
            callee: Identifier[105,110] name="later"
      body[1]: VariableDeclaration[118,144] kind="var"
        declarations: VariableDeclarator[122,143]
          id: Identifier[122,126] name="made"
          init: FunctionExpression[129,143]
            body: BlockStatement[141,143]
      body[2]: FunctionDeclaration[146,195]
        id: Identifier[155,160] name="later"
        body: BlockStatement[163,195]
          body: ExpressionStatement[167,192]
            expression: CallExpression[167,191]
              callee: MemberExpression[167,175]
                object: Identifier[167,170] name="log"
                property: Identifier[171,175] name="push"
              arguments[0]: Identifier[176,177] name="x"
              arguments[1]: UnaryExpression[179,190] prefix operator="typeof"
                argument: Identifier[186,190] name="made"
  body[2]: FunctionDeclaration[259,457]
    id: Identifier[268,274] name="cycles"
    body: BlockStatement[277,457]
      body[0]: VariableDeclaration[280,306] kind="var"
        declarations: VariableDeclarator[284,305]
          id: Identifier[284,288] name="held"
          init: FunctionExpression[291,305]
            body: BlockStatement[303,305]
      body[1]: FunctionDeclaration[308,356]
        id: Identifier[317,321] name="self"
        body: BlockStatement[324,356]
          body[0]: ExpressionStatement[328,343]
            expression: CallExpression[328,342]
              callee: MemberExpression[328,336]
                object: Identifier[328,331] name="log"
                property: Identifier[332,336] name="push"
              arguments: Identifier[337,341] name="held"
          body[1]: ExpressionStatement[346,353]
            expression: CallExpression[346,352]
              callee: Identifier[346,350] name="self"
      body[2]: FunctionDeclaration[358,409]
        id: Identifier[367,372] name="first"
        body: BlockStatement[375,409]
          body[0]: ExpressionStatement[379,394]
            expression: CallExpression[379,393]
              callee: MemberExpression[379,387]
                object: Identifier[379,382] name="log"
                property: Identifier[383,387] name="push"
              arguments: Identifier[388,392] name="held"
          body[1]: ExpressionStatement[397,406]
            expression: CallExpression[397,405]
              callee: Identifier[397,403] name="second"
      body[3]: FunctionDeclaration[411,444]
        id: Identifier[420,426] name="second"
        body: BlockStatement[429,444]
          body: ExpressionStatement[433,441]
            expression: CallExpression[433,440]
              callee: Identifier[433,438] name="first"
      body[4]: ReturnStatement[446,455]
        argument: Literal[453,454] value=1 raw="1"
  body[3]: FunctionDeclaration[523,604]
    id: Identifier[532,539] name="aliased"
    params: Identifier[540,545] name="value"
    body: BlockStatement[547,604]
      body[0]: VariableDeclaration[550,569] kind="const"
        declarations: VariableDeclarator[556,568]
          id: Identifier[556,560] name="copy"
          init: Identifier[563,568] name="value"
      body[1]: ExpressionStatement[571,588]
        expression: AssignmentExpression[571,587] operator="="
          left: MemberExpression[571,583] computed
            object: Identifier[571,580] name="arguments"
            property: Literal[581,582] value=0 raw="0"
          right: Literal[586,587] value=2 raw="2"
      body[2]: ReturnStatement[590,602]
        argument: Identifier[597,601] name="copy"
  body[4]: VariableDeclaration[605,621] kind="var"
    declarations: VariableDeclarator[609,620]
      id: Identifier[609,615] name="target"
      init: ObjectExpression[618,620]
  body[5]: FunctionDeclaration[622,687]
    id: Identifier[631,637] name="tested"
    params[0]: Identifier[638,642] name="make"
    params[1]: Identifier[644,647] name="use"
    body: BlockStatement[649,687]
      body: IfStatement[652,685]
        test: UnaryExpression[656,677] prefix operator="!"
          argument: UnaryExpression[657,677] prefix operator="!"
            argument: AssignmentExpression[659,676] operator="="
              left: MemberExpression[659,667]
                object: Identifier[659,665] name="target"
                property: Identifier[666,667] name="y"
              right: CallExpression[670,676]
                callee: Identifier[670,674] name="make"
        consequent: ExpressionStatement[679,685]
          expression: CallExpression[679,684]
            callee: Identifier[679,682] name="use"
  body[6]: ExpressionStatement[688,697]
    expression: CallExpression[688,696]
      callee: Identifier[688,693] name="early"
      arguments: Literal[694,695] value=5 raw="5"
  body[7]: ExpressionStatement[698,729]
    expression: CallExpression[698,728]
      callee: MemberExpression[698,706]
        object: Identifier[698,701] name="log"
        property: Identifier[702,706] name="push"
      arguments[0]: CallExpression[707,715]
        callee: Identifier[707,713] name="cycles"
      arguments[1]: CallExpression[717,727]
        callee: Identifier[717,724] name="aliased"
        arguments: Literal[725,726] value=1 raw="1"
  body[8]: ExpressionStatement[730,774]
    expression: CallExpression[730,773]
      callee: Identifier[730,736] name="tested"
      arguments[0]: ArrowFunctionExpression[739,746] expression
        body: Literal[745,746] value=1 raw="1"
      arguments[1]: ArrowFunctionExpression[749,771] expression
        body: CallExpression[755,771]
          callee: MemberExpression[755,763]
            object: Identifier[755,758] name="log"
            property: Identifier[759,763] name="push"
          arguments: Literal[764,770] value="used" raw="\"used\""
  body[9]: ExpressionStatement[775,837]
    expression: CallExpression[775,836]
      callee: MemberExpression[775,783]
        object: Identifier[775,778] name="log"
        property: Identifier[779,783] name="push"
      arguments[0]: MemberExpression[784,792]
        object: Identifier[784,790] name="target"
        property: Identifier[791,792] name="y"
      arguments[1]: UnaryExpression[794,835] prefix operator="typeof"
        argument: NewExpression[801,835]
          callee: FunctionExpression[806,832]
            body: BlockStatement[818,832]
              body: ReturnStatement[821,830]
                argument: Literal[828,829] value=1 raw="1"
  body[10]: ExpressionStatement[838,862]
    expression: CallExpression[838,861]
      callee: MemberExpression[838,849]
        object: Identifier[838,845] name="console"
        property: Identifier[846,849] name="log"
      arguments: CallExpression[850,860]
        callee: MemberExpression[850,858]
          object: Identifier[850,853] name="log"
          property: Identifier[854,858] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function early(x) {
  {
    let x = 1;
    later();
  }
  var made = function () {};
  function later() {
    log.push(x, typeof made);
  }
}
function cycles() {
  var held = function () {};
  function self() {
    log.push(held);
    self();
  }
  function first() {
    log.push(held);
    second();
  }
  function second() {
    first();
  }
  return 1;
}
function aliased(value) {
  const copy = value;
  arguments[0] = 2;
  return copy;
}
var target = {};
function tested(make, use) {
  if (!!(target.y = make())) use();
}
early(5);
log.push(cycles(), aliased(1));
tested(() => 1, () => log.push("used"));
log.push(
  target.y,
  typeof new function () {
    return 1;
  }()
);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function early(x){{let x=1;later()}var made=function(){};function later(){log.push(x,typeof made)}}function cycles(){var held=function(){};function self(){log.push(held);self()}function first(){log.push(held);second()}function second(){first()}return 1}function aliased(value){const copy=value;arguments[0]=2;return copy}var target={};function tested(make,use){if(!!(target.y=make()))use()}early(5);log.push(cycles(),aliased(1));tested(()=>1,()=>log.push("used"));log.push(target.y,typeof new function(){return 1});console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function early(x){later();var made=function(){};function later(){log.push(x,typeof made)}}function cycles(){return 1}function aliased(value){let copy=value;return arguments[0]=2,copy}var target={};function tested(make,use){(target.y=make())&&use()}early(5),log.push(cycles(),aliased(1)),tested(()=>1,()=>log.push("used")),log.push(target.y,typeof new function(){return 1}),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function early(x){later();var made=function(){};function later(){log.push(x,typeof made)}}function cycles(){return 1}function aliased(value){let copy=value;return arguments[0]=2,copy}var target={};function tested(make,use){(target.y=make())&&use()}early(5),log.push(cycles(),aliased(1)),tested(()=>1,()=>log.push(`used`)),log.push(target.y,typeof new function(){return 1}),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
// A function called before a value it reads is set.
function early(x) {
	{
		let x = 1;
		later();
	}
	var made = function () {};
	function later() {
		log.push(x, typeof made);
	}
}
// A function whose only call is its own, or one in a cycle.
function cycles() {
	var held = function () {};
	function self() {
		log.push(held);
		self();
	}
	function first() {
		log.push(held);
		second();
	}
	function second() {
		first();
	}
	return 1;
}
// A write of `arguments[0]` sets the parameter an alias copied.
function aliased(value) {
	const copy = value;
	arguments[0] = 2;
	return copy;
}
var target = {};
function tested(make, use) {
	if (!!(target.y = make())) use();
}
early(5);
log.push(cycles(), aliased(1));
tested(
	() => 1,
	() => log.push("used")
);
log.push(target.y, typeof new (function () {
	return 1;
})());
console.log(log.join());

```
