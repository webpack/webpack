## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] comment[14,91|16,91|14,16]// comment[92,164|94,164|92,94]// var[165,168] name[169,172] =[173,174] [[175,176] ][176,177] ;[177,178] function[179,187] name[188,193] ([193,194] )[194,195] {[196,197] name[199,202] name[203,208] =[209,210] num[211,212] ;[212,213] switch[215,221] ([222,223] name[223,228] )[228,229] {[230,231] case[234,238] name[239,244] :[244,245] name[249,254] function[255,263] name[264,269] ([269,270] )[270,271] {[272,273] }[273,274] }[276,277] return[279,285] name[286,291] ;[291,292] }[293,294] function[295,303] name[304,312] ([312,313] )[313,314] {[315,316] switch[318,324] ([325,326] num[326,327] )[327,328] {[329,330] case[333,337] name[338,343] :[343,344] function[348,356] name[357,362] ([362,363] )[363,364] {[365,366] }[366,367] name[371,374] .[374,375] name[375,379] ([379,380] string[380,387|381,386]="named" )[387,388] ;[388,389] break[393,398] ;[398,399] default[402,409] :[409,410] name[414,417] .[417,418] name[418,422] ([422,423] string[423,432|424,431]="default" )[432,433] ;[433,434] }[436,437] }[438,439] function[440,448] name[449,454] ([454,455] )[455,456] {[457,458] switch[460,466] ([467,468] num[468,469] )[469,470] {[471,472] case[475,479] name[480,485] :[485,486] function[490,498] name[499,504] ([504,505] )[505,506] {[507,508] }[508,509] break[513,518] ;[518,519] case[522,526] num[527,528] :[528,529] name[533,536] .[536,537] name[537,541] ([541,542] string[542,547|543,546]="two" )[547,548] ;[548,549] }[551,552] }[553,554] comment[555,599|557,599|555,557]// function[600,608] name[609,613] ([613,614] )[614,615] {[616,617] switch[619,625] ([626,627] num[627,628] )[628,629] {[630,631] case[634,638] name[639,644] :[644,645] function[649,657] name[658,663] ([663,664] )[664,665] {[666,667] }[667,668] break[672,677] ;[677,678] default[681,688] :[688,689] name[693,696] .[696,697] name[697,701] ([701,702] typeof[702,708] name[709,714] )[714,715] ;[715,716] }[718,719] }[720,721] name[722,730] ([730,731] )[731,732] ;[732,733] name[734,739] ([739,740] )[740,741] ;[741,742] name[743,747] ([747,748] )[748,749] ;[749,750] name[751,758] .[758,759] name[759,762] ([762,763] name[763,768] ([768,769] )[769,770] ,[770,771] name[772,775] )[775,776] ;[776,777] end=778
```

## parses: tree

```
Program[0,778] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[165,178] kind="var"
    declarations: VariableDeclarator[169,177]
      id: Identifier[169,172] name="log"
      init: ArrayExpression[175,177]
  body[2]: FunctionDeclaration[179,294]
    id: Identifier[188,193] name="known"
    body: BlockStatement[196,294]
      body[0]: VariableDeclaration[199,213] kind="let"
        declarations: VariableDeclarator[203,212]
          id: Identifier[203,208] name="value"
          init: Literal[211,212] value=1 raw="1"
      body[1]: SwitchStatement[215,277]
        discriminant: Identifier[223,228] name="value"
        cases: SwitchCase[234,274]
          test: Identifier[239,244] name="value"
          consequent: FunctionDeclaration[249,274] async
            id: Identifier[264,269] name="value"
            body: BlockStatement[272,274]
      body[2]: ReturnStatement[279,292]
        argument: Identifier[286,291] name="value"
  body[3]: FunctionDeclaration[295,439]
    id: Identifier[304,312] name="fallback"
    body: BlockStatement[315,439]
      body: SwitchStatement[318,437]
        discriminant: Literal[326,327] value=1 raw="1"
        cases[0]: SwitchCase[333,399]
          test: Identifier[338,343] name="named"
          consequent[0]: FunctionDeclaration[348,367]
            id: Identifier[357,362] name="named"
            body: BlockStatement[365,367]
          consequent[1]: ExpressionStatement[371,389]
            expression: CallExpression[371,388]
              callee: MemberExpression[371,379]
                object: Identifier[371,374] name="log"
                property: Identifier[375,379] name="push"
              arguments: Literal[380,387] value="named" raw="\"named\""
          consequent[2]: BreakStatement[393,399]
        cases[1]: SwitchCase[402,434]
          consequent: ExpressionStatement[414,434]
            expression: CallExpression[414,433]
              callee: MemberExpression[414,422]
                object: Identifier[414,417] name="log"
                property: Identifier[418,422] name="push"
              arguments: Literal[423,432] value="default" raw="\"default\""
  body[4]: FunctionDeclaration[440,554]
    id: Identifier[449,454] name="later"
    body: BlockStatement[457,554]
      body: SwitchStatement[460,552]
        discriminant: Literal[468,469] value=2 raw="2"
        cases[0]: SwitchCase[475,519]
          test: Identifier[480,485] name="named"
          consequent[0]: FunctionDeclaration[490,509]
            id: Identifier[499,504] name="named"
            body: BlockStatement[507,509]
          consequent[1]: BreakStatement[513,519]
        cases[1]: SwitchCase[522,549]
          test: Literal[527,528] value=2 raw="2"
          consequent: ExpressionStatement[533,549]
            expression: CallExpression[533,548]
              callee: MemberExpression[533,541]
                object: Identifier[533,536] name="log"
                property: Identifier[537,541] name="push"
              arguments: Literal[542,547] value="two" raw="\"two\""
  body[5]: FunctionDeclaration[600,721]
    id: Identifier[609,613] name="read"
    body: BlockStatement[616,721]
      body: SwitchStatement[619,719]
        discriminant: Literal[627,628] value=1 raw="1"
        cases[0]: SwitchCase[634,678]
          test: Identifier[639,644] name="named"
          consequent[0]: FunctionDeclaration[649,668]
            id: Identifier[658,663] name="named"
            body: BlockStatement[666,668]
          consequent[1]: BreakStatement[672,678]
        cases[1]: SwitchCase[681,716]
          consequent: ExpressionStatement[693,716]
            expression: CallExpression[693,715]
              callee: MemberExpression[693,701]
                object: Identifier[693,696] name="log"
                property: Identifier[697,701] name="push"
              arguments: UnaryExpression[702,714] prefix operator="typeof"
                argument: Identifier[709,714] name="named"
  body[6]: ExpressionStatement[722,733]
    expression: CallExpression[722,732]
      callee: Identifier[722,730] name="fallback"
  body[7]: ExpressionStatement[734,742]
    expression: CallExpression[734,741]
      callee: Identifier[734,739] name="later"
  body[8]: ExpressionStatement[743,750]
    expression: CallExpression[743,749]
      callee: Identifier[743,747] name="read"
  body[9]: ExpressionStatement[751,777]
    expression: CallExpression[751,776]
      callee: MemberExpression[751,762]
        object: Identifier[751,758] name="console"
        property: Identifier[759,762] name="log"
      arguments[0]: CallExpression[763,770]
        callee: Identifier[763,768] name="known"
      arguments[1]: Identifier[772,775] name="log"
```

## prints {"mode":"beautify"}: code

```
"use strict";
var log = [];
function known() {
  let value = 1;
  switch (value) {
    case value:
    async function value() {}
  }
  return value;
}
function fallback() {
  switch (1) {
    case named:
    function named() {}
    log.push("named");
    break;
    default:
    log.push("default");
  }
}
function later() {
  switch (2) {
    case named:
    function named() {}
    break;
    case 2:
    log.push("two");
  }
}
function read() {
  switch (1) {
    case named:
    function named() {}
    break;
    default:
    log.push(typeof named);
  }
}
fallback();
later();
read();
console.log(known(), log);
```

## prints {"mode":"minify"}: code

```
"use strict";var log=[];function known(){let value=1;switch(value){case value:async function value(){}}return value}function fallback(){switch(1){case named:function named(){}log.push("named");break;default:log.push("default")}}function later(){switch(2){case named:function named(){}break;case 2:log.push("two")}}function read(){switch(1){case named:function named(){}break;default:log.push(typeof named)}}fallback();later();read();console.log(known(),log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
"use strict";var log=[];function known(){return 1}function fallback(){log.push("default")}function later(){log.push("two")}function read(){switch(1){case named:function named(){}break;default:log.push(typeof named)}}fallback(),later(),read(),console.log(known(),log);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
"use strict";var log=[];(function(){log.push("default")})();(function(){log.push("two")})();(function(){switch(1){case a:function a(){}break;default:log.push(typeof a)}})();console.log(1,log);
```

## prints {"mode":"copy"}: code

```
"use strict";
// A case testing a function the `switch` declares, made as it is entered and
// equal to no primitive, never matches: a known `switch` folds past it.
var log = [];
function known() {
	let value = 1;
	switch (value) {
		case value:
			async function value() {}
	}
	return value;
}
function fallback() {
	switch (1) {
		case named:
			function named() {}
			log.push("named");
			break;
		default:
			log.push("default");
	}
}
function later() {
	switch (2) {
		case named:
			function named() {}
			break;
		case 2:
			log.push("two");
	}
}
// One a kept case reads keeps the `switch`.
function read() {
	switch (1) {
		case named:
			function named() {}
			break;
		default:
			log.push(typeof named);
	}
}
fallback();
later();
read();
console.log(known(), log);

```
