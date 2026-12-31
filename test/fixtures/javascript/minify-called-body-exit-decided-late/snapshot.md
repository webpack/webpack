## tokenizes: tokens

```
comment[0,79|2,79|0,2]// comment[80,141|82,141|80,82]// const[142,147] name[148,151] =[152,153] [[154,155] ][155,156] ;[156,157] const[158,163] name[164,168] =[169,170] ([171,172] name[172,177] )[177,178] =>[179,181] name[182,185] .[185,186] name[186,190] ([190,191] name[191,196] )[196,197] ;[197,198] function[199,207] name[208,214] ([214,215] name[215,220] )[220,221] {[222,223] ([225,226] ([226,227] )[227,228] =>[229,231] {[232,233] if[236,238] ([239,240] name[240,245] ||[246,248] !/~[249,250] num[250,251] )[251,252] return[253,259] ;[259,260] name[263,267] ([267,268] string[268,275|269,274]="never" )[275,276] ;[276,277] }[279,280] )[280,281] ([281,282] )[282,283] ;[283,284] name[286,290] ([290,291] string[291,299|292,298]="either" )[299,300] ;[300,301] }[302,303] function[304,312] name[313,319] ([319,320] name[320,325] )[325,326] {[327,328] ([330,331] ([331,332] )[332,333] =>[334,336] {[337,338] if[341,343] ([344,345] name[345,350] ||[351,353] !/~[354,355] num[355,356] )[356,357] return[358,364] name[365,369] ([369,370] string[370,378|371,377]="valued" )[378,379] ;[379,380] name[383,387] ([387,388] string[388,395|389,394]="never" )[395,396] ;[396,397] }[399,400] )[400,401] ([401,402] )[402,403] ;[403,404] }[405,406] function[407,415] name[416,422] ([422,423] )[423,424] {[425,426] ([428,429] ([429,430] )[430,431] =>[432,434] {[435,436] ([439,440] function[440,448] ([449,450] name[450,455] ,[455,456] name[457,463] )[463,464] {[465,466] if[470,472] ([473,474] num[474,475] )[475,476] return[477,483] ;[483,484] name[488,492] ([492,493] string[493,500|494,499]="never" )[500,501] ;[501,502] }[505,506] )[506,507] ([507,508] num[508,509] )[509,510] ;[510,511] }[513,514] )[514,515] ([515,516] )[516,517] ;[517,518] name[520,524] ([524,525] string[525,533|526,532]="nested" )[533,534] ;[534,535] }[536,537] name[538,544] ([544,545] num[545,546] )[546,547] ;[547,548] name[549,555] ([555,556] num[556,557] )[557,558] ;[558,559] name[560,566] ([566,567] num[567,568] )[568,569] ;[569,570] name[571,577] ([577,578] num[578,579] )[579,580] ;[580,581] name[582,588] ([588,589] )[589,590] ;[590,591] name[592,599] .[599,600] name[600,603] ([603,604] name[604,607] .[607,608] name[608,612] ([612,613] )[613,614] )[614,615] ;[615,616] end=617
```

## parses: tree

```
Program[0,617] sourceType="module"
  body[0]: VariableDeclaration[142,157] kind="const"
    declarations: VariableDeclarator[148,156]
      id: Identifier[148,151] name="log"
      init: ArrayExpression[154,156]
  body[1]: VariableDeclaration[158,198] kind="const"
    declarations: VariableDeclarator[164,197]
      id: Identifier[164,168] name="push"
      init: ArrowFunctionExpression[171,197] expression
        params: Identifier[172,177] name="value"
        body: CallExpression[182,197]
          callee: MemberExpression[182,190]
            object: Identifier[182,185] name="log"
            property: Identifier[186,190] name="push"
          arguments: Identifier[191,196] name="value"
  body[2]: FunctionDeclaration[199,303]
    id: Identifier[208,214] name="either"
    params: Identifier[215,220] name="value"
    body: BlockStatement[222,303]
      body[0]: ExpressionStatement[225,284]
        expression: CallExpression[225,283]
          callee: ArrowFunctionExpression[226,280]
            body: BlockStatement[232,280]
              body[0]: IfStatement[236,260]
                test: LogicalExpression[240,251] operator="||"
                  left: Identifier[240,245] name="value"
                  right: UnaryExpression[249,251] prefix operator="!"
                    argument: Literal[250,251] value=0 raw="0"
                consequent: ReturnStatement[253,260]
              body[1]: ExpressionStatement[263,277]
                expression: CallExpression[263,276]
                  callee: Identifier[263,267] name="push"
                  arguments: Literal[268,275] value="never" raw="\"never\""
      body[1]: ExpressionStatement[286,301]
        expression: CallExpression[286,300]
          callee: Identifier[286,290] name="push"
          arguments: Literal[291,299] value="either" raw="\"either\""
  body[3]: FunctionDeclaration[304,406]
    id: Identifier[313,319] name="valued"
    params: Identifier[320,325] name="value"
    body: BlockStatement[327,406]
      body: ExpressionStatement[330,404]
        expression: CallExpression[330,403]
          callee: ArrowFunctionExpression[331,400]
            body: BlockStatement[337,400]
              body[0]: IfStatement[341,380]
                test: LogicalExpression[345,356] operator="||"
                  left: Identifier[345,350] name="value"
                  right: UnaryExpression[354,356] prefix operator="!"
                    argument: Literal[355,356] value=0 raw="0"
                consequent: ReturnStatement[358,380]
                  argument: CallExpression[365,379]
                    callee: Identifier[365,369] name="push"
                    arguments: Literal[370,378] value="valued" raw="\"valued\""
              body[1]: ExpressionStatement[383,397]
                expression: CallExpression[383,396]
                  callee: Identifier[383,387] name="push"
                  arguments: Literal[388,395] value="never" raw="\"never\""
  body[4]: FunctionDeclaration[407,537]
    id: Identifier[416,422] name="nested"
    body: BlockStatement[425,537]
      body[0]: ExpressionStatement[428,518]
        expression: CallExpression[428,517]
          callee: ArrowFunctionExpression[429,514]
            body: BlockStatement[435,514]
              body: ExpressionStatement[439,511]
                expression: CallExpression[439,510]
                  callee: FunctionExpression[440,506]
                    params[0]: Identifier[450,455] name="first"
                    params[1]: Identifier[457,463] name="second"
                    body: BlockStatement[465,506]
                      body[0]: IfStatement[470,484]
                        test: Literal[474,475] value=2 raw="2"
                        consequent: ReturnStatement[477,484]
                      body[1]: ExpressionStatement[488,502]
                        expression: CallExpression[488,501]
                          callee: Identifier[488,492] name="push"
                          arguments: Literal[493,500] value="never" raw="\"never\""
                  arguments: Literal[508,509] value=1 raw="1"
      body[1]: ExpressionStatement[520,535]
        expression: CallExpression[520,534]
          callee: Identifier[520,524] name="push"
          arguments: Literal[525,533] value="nested" raw="\"nested\""
  body[5]: ExpressionStatement[538,548]
    expression: CallExpression[538,547]
      callee: Identifier[538,544] name="either"
      arguments: Literal[545,546] value=0 raw="0"
  body[6]: ExpressionStatement[549,559]
    expression: CallExpression[549,558]
      callee: Identifier[549,555] name="either"
      arguments: Literal[556,557] value=1 raw="1"
  body[7]: ExpressionStatement[560,570]
    expression: CallExpression[560,569]
      callee: Identifier[560,566] name="valued"
      arguments: Literal[567,568] value=0 raw="0"
  body[8]: ExpressionStatement[571,581]
    expression: CallExpression[571,580]
      callee: Identifier[571,577] name="valued"
      arguments: Literal[578,579] value=1 raw="1"
  body[9]: ExpressionStatement[582,591]
    expression: CallExpression[582,590]
      callee: Identifier[582,588] name="nested"
  body[10]: ExpressionStatement[592,616]
    expression: CallExpression[592,615]
      callee: MemberExpression[592,603]
        object: Identifier[592,599] name="console"
        property: Identifier[600,603] name="log"
      arguments: CallExpression[604,614]
        callee: MemberExpression[604,612]
          object: Identifier[604,607] name="log"
          property: Identifier[608,612] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const push = (value) => log.push(value);
function either(value) {
  (
    () => {
      if (value || !0) return;
      push("never");
    }
  )();
  push("either");
}
function valued(value) {
  (
    () => {
      if (value || !0) return push("valued");
      push("never");
    }
  )();
}
function nested() {
  (
    () => {
      (
        function (first, second) {
          if (2) return;
          push("never");
        }
      )(1);
    }
  )();
  push("nested");
}
either(0);
either(1);
valued(0);
valued(1);
nested();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const push=value=>log.push(value);function either(value){(()=>{if(value||!0)return;push("never")})();push("either")}function valued(value){(()=>{if(value||!0)return push("valued");push("never")})()}function nested(){(()=>{(function(first,second){if(2)return;push("never")})(1)})();push("nested")}either(0);either(1);valued(0);valued(1);nested();console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[],push=value=>log.push(value);function either(value){push("either")}function valued(value){push("valued")}function nested(){push("nested")}either(0),either(1),valued(0),valued(1),nested(),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// A body standing in its call's place ends at an exit whose test is known only
// by what it runs, and an emptied call in it prints nothing.
const log = [];
const push = (value) => log.push(value);
function either(value) {
	(() => {
		if (value || !0) return;
		push("never");
	})();
	push("either");
}
function valued(value) {
	(() => {
		if (value || !0) return push("valued");
		push("never");
	})();
}
function nested() {
	(() => {
		(function (first, second) {
			if (2) return;
			push("never");
		})(1);
	})();
	push("nested");
}
either(0);
either(1);
valued(0);
valued(1);
nested();
console.log(log.join());

```
