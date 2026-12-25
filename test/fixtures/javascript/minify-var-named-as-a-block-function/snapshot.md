## tokenizes: tokens

```
comment[0,81|2,81|0,2]// comment[82,154|84,154|82,84]// const[155,160] name[161,164] =[165,166] [[167,168] ][168,169] ;[169,170] const[171,176] name[177,181] =[182,183] ([184,185] name[185,190] )[190,191] =>[192,194] name[195,198] .[198,199] name[199,203] ([203,204] typeof[204,210] name[211,216] )[216,217] ;[217,218] function[219,227] name[228,232] ([232,233] )[233,234] {[235,236] var[238,241] name[242,247] ;[247,248] if[250,252] ([253,254] num[254,255] )[255,256] {[257,258] function[261,269] name[270,275] ([275,276] )[276,277] {[278,279] return[283,289] num[290,291] ;[291,292] }[295,296] }[298,299] name[301,305] ([305,306] name[306,311] )[311,312] ;[312,313] }[314,315] function[316,324] name[325,330] ([330,331] name[331,335] )[335,336] {[337,338] var[340,343] name[344,349] ;[349,350] name[352,356] ([356,357] name[357,362] )[362,363] ;[363,364] if[366,368] ([369,370] name[370,374] )[374,375] {[376,377] function[380,388] name[389,394] ([394,395] )[395,396] {[397,398] return[402,408] num[409,410] ;[410,411] }[414,415] }[417,418] name[420,424] ([424,425] name[425,430] )[430,431] ;[431,432] }[433,434] function[435,443] name[444,448] ([448,449] )[449,450] {[451,452] var[454,457] name[458,463] ;[463,464] name[466,470] ([470,471] name[471,476] )[476,477] ;[477,478] function[480,488] name[489,494] ([494,495] )[495,496] {[497,498] return[501,507] num[508,509] ;[509,510] }[512,513] }[514,515] function[516,524] name[525,531] ([531,532] )[532,533] {[534,535] var[537,540] name[541,546] ;[546,547] while[549,554] ([555,556] false[556,561] )[561,562] {[563,564] function[567,575] name[576,581] ([581,582] )[582,583] {[584,585] }[585,586] }[588,589] return[591,597] name[598,603] ;[603,604] }[605,606] name[607,611] ([611,612] )[612,613] ;[613,614] name[615,620] ([620,621] num[621,622] )[622,623] ;[623,624] name[625,630] ([630,631] num[631,632] )[632,633] ;[633,634] name[635,639] ([639,640] )[640,641] ;[641,642] name[643,647] ([647,648] name[648,654] ([654,655] )[655,656] )[656,657] ;[657,658] name[659,666] .[666,667] name[667,670] ([670,671] name[671,674] .[674,675] name[675,679] ([679,680] )[680,681] )[681,682] ;[682,683] end=684
```

## parses: tree

```
Program[0,684] sourceType="module"
  body[0]: VariableDeclaration[155,170] kind="const"
    declarations: VariableDeclarator[161,169]
      id: Identifier[161,164] name="log"
      init: ArrayExpression[167,169]
  body[1]: VariableDeclaration[171,218] kind="const"
    declarations: VariableDeclarator[177,217]
      id: Identifier[177,181] name="note"
      init: ArrowFunctionExpression[184,217] expression
        params: Identifier[185,190] name="value"
        body: CallExpression[195,217]
          callee: MemberExpression[195,203]
            object: Identifier[195,198] name="log"
            property: Identifier[199,203] name="push"
          arguments: UnaryExpression[204,216] prefix operator="typeof"
            argument: Identifier[211,216] name="value"
  body[2]: FunctionDeclaration[219,315]
    id: Identifier[228,232] name="dead"
    body: BlockStatement[235,315]
      body[0]: VariableDeclaration[238,248] kind="var"
        declarations: VariableDeclarator[242,247]
          id: Identifier[242,247] name="named"
      body[1]: IfStatement[250,299]
        test: Literal[254,255] value=0 raw="0"
        consequent: BlockStatement[257,299]
          body: FunctionDeclaration[261,296]
            id: Identifier[270,275] name="named"
            body: BlockStatement[278,296]
              body: ReturnStatement[283,292]
                argument: Literal[290,291] value=1 raw="1"
      body[2]: ExpressionStatement[301,313]
        expression: CallExpression[301,312]
          callee: Identifier[301,305] name="note"
          arguments: Identifier[306,311] name="named"
  body[3]: FunctionDeclaration[316,434]
    id: Identifier[325,330] name="maybe"
    params: Identifier[331,335] name="kind"
    body: BlockStatement[337,434]
      body[0]: VariableDeclaration[340,350] kind="var"
        declarations: VariableDeclarator[344,349]
          id: Identifier[344,349] name="named"
      body[1]: ExpressionStatement[352,364]
        expression: CallExpression[352,363]
          callee: Identifier[352,356] name="note"
          arguments: Identifier[357,362] name="named"
      body[2]: IfStatement[366,418]
        test: Identifier[370,374] name="kind"
        consequent: BlockStatement[376,418]
          body: FunctionDeclaration[380,415]
            id: Identifier[389,394] name="named"
            body: BlockStatement[397,415]
              body: ReturnStatement[402,411]
                argument: Literal[409,410] value=2 raw="2"
      body[3]: ExpressionStatement[420,432]
        expression: CallExpression[420,431]
          callee: Identifier[420,424] name="note"
          arguments: Identifier[425,430] name="named"
  body[4]: FunctionDeclaration[435,515]
    id: Identifier[444,448] name="body"
    body: BlockStatement[451,515]
      body[0]: VariableDeclaration[454,464] kind="var"
        declarations: VariableDeclarator[458,463]
          id: Identifier[458,463] name="named"
      body[1]: ExpressionStatement[466,478]
        expression: CallExpression[466,477]
          callee: Identifier[466,470] name="note"
          arguments: Identifier[471,476] name="named"
      body[2]: FunctionDeclaration[480,513]
        id: Identifier[489,494] name="named"
        body: BlockStatement[497,513]
          body: ReturnStatement[501,510]
            argument: Literal[508,509] value=3 raw="3"
  body[5]: FunctionDeclaration[516,606]
    id: Identifier[525,531] name="looped"
    body: BlockStatement[534,606]
      body[0]: VariableDeclaration[537,547] kind="var"
        declarations: VariableDeclarator[541,546]
          id: Identifier[541,546] name="named"
      body[1]: WhileStatement[549,589]
        test: Literal[556,561] value=false raw="false"
        body: BlockStatement[563,589]
          body: FunctionDeclaration[567,586]
            id: Identifier[576,581] name="named"
            body: BlockStatement[584,586]
      body[2]: ReturnStatement[591,604]
        argument: Identifier[598,603] name="named"
  body[6]: ExpressionStatement[607,614]
    expression: CallExpression[607,613]
      callee: Identifier[607,611] name="dead"
  body[7]: ExpressionStatement[615,624]
    expression: CallExpression[615,623]
      callee: Identifier[615,620] name="maybe"
      arguments: Literal[621,622] value=0 raw="0"
  body[8]: ExpressionStatement[625,634]
    expression: CallExpression[625,633]
      callee: Identifier[625,630] name="maybe"
      arguments: Literal[631,632] value=1 raw="1"
  body[9]: ExpressionStatement[635,642]
    expression: CallExpression[635,641]
      callee: Identifier[635,639] name="body"
  body[10]: ExpressionStatement[643,658]
    expression: CallExpression[643,657]
      callee: Identifier[643,647] name="note"
      arguments: CallExpression[648,656]
        callee: Identifier[648,654] name="looped"
  body[11]: ExpressionStatement[659,683]
    expression: CallExpression[659,682]
      callee: MemberExpression[659,670]
        object: Identifier[659,666] name="console"
        property: Identifier[667,670] name="log"
      arguments: CallExpression[671,681]
        callee: MemberExpression[671,679]
          object: Identifier[671,674] name="log"
          property: Identifier[675,679] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const note = (value) => log.push(typeof value);
function dead() {
  var named;
  if (0) {
    function named() {
      return 1;
    }
  }
  note(named);
}
function maybe(kind) {
  var named;
  note(named);
  if (kind) {
    function named() {
      return 2;
    }
  }
  note(named);
}
function body() {
  var named;
  note(named);
  function named() {
    return 3;
  }
}
function looped() {
  var named;
  while (false) {
    function named() {}
  }
  return named;
}
dead();
maybe(0);
maybe(1);
body();
note(looped());
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const note=value=>log.push(typeof value);function dead(){var named;if(0){function named(){return 1}}note(named)}function maybe(kind){var named;note(named);if(kind){function named(){return 2}}note(named)}function body(){var named;note(named);function named(){return 3}}function looped(){var named;while(false){function named(){}}return named}dead();maybe(0);maybe(1);body();note(looped());console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{}}: code

```
const log=[],note=n=>log.push(typeof n);function dead(){var n;note(n)}function maybe(n){var e;note(e);if(n){function e(){return 2}}note(e)}function body(){note(n);function n(){return 3}}function looped(){var n;return n}dead(),maybe(0),maybe(1),body(),note(looped()),console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
const log=[],note=value=>log.push(typeof value);function dead(){var named;note(named)}function maybe(kind){var named;note(named);if(kind){function named(){return 2}}note(named)}function body(){note(named);function named(){return 3}}function looped(){var named;return named}dead(),maybe(0),maybe(1),body(),note(looped()),console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
let n=[],e=e=>n.push(typeof e);function o(n){var o;e(o);if(n){function o(){return 2}}e(o)}!function(){var n;e(n)}(),o(0),o(1),e(a);function a(){return 3}e(function(){var n;return n}()),console.log(n.join());
```

## prints {"mode":"minify","sourceType":"script","ecma":2020,"compress":{"ecma":2020,"passes":2},"mangle":{}}: code

```
const log=[],note=n=>log.push(typeof n);function dead(){var n;note(n)}function maybe(n){var o;note(o);if(n){function o(){return 2}}note(o)}function body(){note(n);function n(){return 3}}function looped(){var n;return n}dead(),maybe(0),maybe(1),body(),note(looped()),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// A `var` setting nothing stays where only a function a block holds declares its
// name too, which may never run; one the body declares takes its place.
const log = [];
const note = (value) => log.push(typeof value);
function dead() {
	var named;
	if (0) {
		function named() {
			return 1;
		}
	}
	note(named);
}
function maybe(kind) {
	var named;
	note(named);
	if (kind) {
		function named() {
			return 2;
		}
	}
	note(named);
}
function body() {
	var named;
	note(named);
	function named() {
		return 3;
	}
}
function looped() {
	var named;
	while (false) {
		function named() {}
	}
	return named;
}
dead();
maybe(0);
maybe(1);
body();
note(looped());
console.log(log.join());

```
