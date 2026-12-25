## tokenizes: tokens

```
comment[0,77|2,77|0,2]// const[78,83] name[84,87] =[88,89] [[90,91] ][91,92] ;[92,93] const[94,99] name[100,104] =[105,106] ([107,108] name[108,113] )[113,114] =>[115,117] name[118,121] .[121,122] name[122,126] ([126,127] name[127,132] )[132,133] ;[133,134] function[135,143] name[144,149] ([149,150] )[150,151] {[152,153] ([155,156] function[156,164] ([165,166] )[166,167] {[168,169] name[172,176] ([176,177] string[177,180|178,179]="a" )[180,181] ;[181,182] if[185,187] ([188,189] num[189,190] )[190,191] return[192,198] ;[198,199] return[202,208] name[209,213] ([213,214] string[214,221|215,220]="never" )[221,222] ;[222,223] }[225,226] )[226,227] ([227,228] )[228,229] ;[229,230] name[232,236] ([236,237] string[237,240|238,239]="b" )[240,241] ;[241,242] }[243,244] function[245,253] name[254,262] ([262,263] )[263,264] {[265,266] ([268,269] ([269,270] )[270,271] =>[272,274] {[275,276] if[279,281] ([282,283] `[283,284] template[284,285] ${[285,287] num[287,288] }[288,289] template[289,289] `[289,290] )[290,291] {[292,293] return[297,303] ;[303,304] }[307,308] return[311,317] name[318,322] ([322,323] string[323,330|324,329]="never" )[330,331] ;[331,332] }[334,335] )[335,336] ([336,337] )[337,338] ;[338,339] name[341,345] ([345,346] string[346,349|347,348]="c" )[349,350] ;[350,351] }[352,353] function[354,362] name[363,368] ([368,369] )[369,370] {[371,372] !/~[374,375] ([375,376] function[376,384] ([385,386] )[386,387] {[388,389] var[392,395] name[396,401] ;[401,402] if[405,407] ([408,409] !/~[409,410] name[410,415] )[415,416] {[417,418] return[422,428] ;[428,429] }[432,433] return[436,442] name[443,447] ([447,448] string[448,455|449,454]="never" )[455,456] ;[456,457] }[459,460] )[460,461] ([461,462] )[462,463] ;[463,464] name[466,470] ([470,471] string[471,474|472,473]="d" )[474,475] ;[475,476] }[477,478] function[479,487] name[488,495] ([495,496] )[496,497] {[498,499] ([501,502] ([502,503] )[503,504] =>[505,507] {[508,509] if[512,514] ([515,516] num[516,517] )[517,518] return[519,525] ;[525,526] return[529,535] name[536,540] ([540,541] string[541,544|542,543]="e" )[544,545] ;[545,546] }[548,549] )[549,550] ([550,551] )[551,552] ;[552,553] }[554,555] name[556,561] ([561,562] )[562,563] ;[563,564] name[565,573] ([573,574] )[574,575] ;[575,576] name[577,582] ([582,583] )[583,584] ;[584,585] name[586,593] ([593,594] )[594,595] ;[595,596] name[597,604] .[604,605] name[605,608] ([608,609] name[609,612] .[612,613] name[613,617] ([617,618] )[618,619] )[619,620] ;[620,621] end=622
```

## parses: tree

```
Program[0,622] sourceType="module"
  body[0]: VariableDeclaration[78,93] kind="const"
    declarations: VariableDeclarator[84,92]
      id: Identifier[84,87] name="log"
      init: ArrayExpression[90,92]
  body[1]: VariableDeclaration[94,134] kind="const"
    declarations: VariableDeclarator[100,133]
      id: Identifier[100,104] name="push"
      init: ArrowFunctionExpression[107,133] expression
        params: Identifier[108,113] name="value"
        body: CallExpression[118,133]
          callee: MemberExpression[118,126]
            object: Identifier[118,121] name="log"
            property: Identifier[122,126] name="push"
          arguments: Identifier[127,132] name="value"
  body[2]: FunctionDeclaration[135,244]
    id: Identifier[144,149] name="first"
    body: BlockStatement[152,244]
      body[0]: ExpressionStatement[155,230]
        expression: CallExpression[155,229]
          callee: FunctionExpression[156,226]
            body: BlockStatement[168,226]
              body[0]: ExpressionStatement[172,182]
                expression: CallExpression[172,181]
                  callee: Identifier[172,176] name="push"
                  arguments: Literal[177,180] value="a" raw="\"a\""
              body[1]: IfStatement[185,199]
                test: Literal[189,190] value=2 raw="2"
                consequent: ReturnStatement[192,199]
              body[2]: ReturnStatement[202,223]
                argument: CallExpression[209,222]
                  callee: Identifier[209,213] name="push"
                  arguments: Literal[214,221] value="never" raw="\"never\""
      body[1]: ExpressionStatement[232,242]
        expression: CallExpression[232,241]
          callee: Identifier[232,236] name="push"
          arguments: Literal[237,240] value="b" raw="\"b\""
  body[3]: FunctionDeclaration[245,353]
    id: Identifier[254,262] name="template"
    body: BlockStatement[265,353]
      body[0]: ExpressionStatement[268,339]
        expression: CallExpression[268,338]
          callee: ArrowFunctionExpression[269,335]
            body: BlockStatement[275,335]
              body[0]: IfStatement[279,308]
                test: TemplateLiteral[283,290]
                  quasis[0]: TemplateElement[284,285] value={"raw":"x","cooked":"x"}
                  quasis[1]: TemplateElement[289,289] value={"raw":"","cooked":""} tail
                  expressions: Literal[287,288] value=0 raw="0"
                consequent: BlockStatement[292,308]
                  body: ReturnStatement[297,304]
              body[1]: ReturnStatement[311,332]
                argument: CallExpression[318,331]
                  callee: Identifier[318,322] name="push"
                  arguments: Literal[323,330] value="never" raw="\"never\""
      body[1]: ExpressionStatement[341,351]
        expression: CallExpression[341,350]
          callee: Identifier[341,345] name="push"
          arguments: Literal[346,349] value="c" raw="\"c\""
  body[4]: FunctionDeclaration[354,478]
    id: Identifier[363,368] name="unset"
    body: BlockStatement[371,478]
      body[0]: ExpressionStatement[374,464]
        expression: UnaryExpression[374,463] prefix operator="!"
          argument: CallExpression[375,463]
            callee: FunctionExpression[376,460]
              body: BlockStatement[388,460]
                body[0]: VariableDeclaration[392,402] kind="var"
                  declarations: VariableDeclarator[396,401]
                    id: Identifier[396,401] name="value"
                body[1]: IfStatement[405,433]
                  test: UnaryExpression[409,415] prefix operator="!"
                    argument: Identifier[410,415] name="value"
                  consequent: BlockStatement[417,433]
                    body: ReturnStatement[422,429]
                body[2]: ReturnStatement[436,457]
                  argument: CallExpression[443,456]
                    callee: Identifier[443,447] name="push"
                    arguments: Literal[448,455] value="never" raw="\"never\""
      body[1]: ExpressionStatement[466,476]
        expression: CallExpression[466,475]
          callee: Identifier[466,470] name="push"
          arguments: Literal[471,474] value="d" raw="\"d\""
  body[5]: FunctionDeclaration[479,555]
    id: Identifier[488,495] name="untaken"
    body: BlockStatement[498,555]
      body: ExpressionStatement[501,553]
        expression: CallExpression[501,552]
          callee: ArrowFunctionExpression[502,549]
            body: BlockStatement[508,549]
              body[0]: IfStatement[512,526]
                test: Literal[516,517] value=0 raw="0"
                consequent: ReturnStatement[519,526]
              body[1]: ReturnStatement[529,546]
                argument: CallExpression[536,545]
                  callee: Identifier[536,540] name="push"
                  arguments: Literal[541,544] value="e" raw="\"e\""
  body[6]: ExpressionStatement[556,564]
    expression: CallExpression[556,563]
      callee: Identifier[556,561] name="first"
  body[7]: ExpressionStatement[565,576]
    expression: CallExpression[565,575]
      callee: Identifier[565,573] name="template"
  body[8]: ExpressionStatement[577,585]
    expression: CallExpression[577,584]
      callee: Identifier[577,582] name="unset"
  body[9]: ExpressionStatement[586,596]
    expression: CallExpression[586,595]
      callee: Identifier[586,593] name="untaken"
  body[10]: ExpressionStatement[597,621]
    expression: CallExpression[597,620]
      callee: MemberExpression[597,608]
        object: Identifier[597,604] name="console"
        property: Identifier[605,608] name="log"
      arguments: CallExpression[609,619]
        callee: MemberExpression[609,617]
          object: Identifier[609,612] name="log"
          property: Identifier[613,617] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const push = (value) => log.push(value);
function first() {
  (
    function () {
      push("a");
      if (2) return;
      return push("never");
    }
  )();
  push("b");
}
function template() {
  (
    () => {
      if (`x${0}`) {
        return;
      }
      return push("never");
    }
  )();
  push("c");
}
function unset() {
  !function () {
    var value;
    if (!value) {
      return;
    }
    return push("never");
  }();
  push("d");
}
function untaken() {
  (
    () => {
      if (0) return;
      return push("e");
    }
  )();
}
first();
template();
unset();
untaken();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const push=value=>log.push(value);function first(){(function(){push("a");if(2)return;return push("never")})();push("b")}function template(){(()=>{if(`x${0}`){return}return push("never")})();push("c")}function unset(){!function(){var value;if(!value){return}return push("never")}();push("d")}function untaken(){(()=>{if(0)return;return push("e")})()}first();template();unset();untaken();console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[],push=value=>log.push(value);function first(){push("a"),push("b")}function template(){push("c")}function unset(){push("d")}function untaken(){push("e")}first(),template(),unset(),untaken(),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// A call standing as its body runs nothing past an exit whose test is known.
const log = [];
const push = (value) => log.push(value);
function first() {
	(function () {
		push("a");
		if (2) return;
		return push("never");
	})();
	push("b");
}
function template() {
	(() => {
		if (`x${0}`) {
			return;
		}
		return push("never");
	})();
	push("c");
}
function unset() {
	!(function () {
		var value;
		if (!value) {
			return;
		}
		return push("never");
	})();
	push("d");
}
function untaken() {
	(() => {
		if (0) return;
		return push("e");
	})();
}
first();
template();
unset();
untaken();
console.log(log.join());

```
