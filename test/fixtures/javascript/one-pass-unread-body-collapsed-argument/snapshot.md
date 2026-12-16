## tokenizes: tokens

```
comment[0,75|2,75|0,2]// comment[76,154|78,154|76,78]// function[155,163] name[164,169] ([169,170] )[170,171] {[172,173] var[175,178] name[179,180] =[181,182] {[183,184] }[184,185] ;[185,186] !/~[188,189] function[189,197] ([198,199] name[199,200] )[200,201] {[202,203] name[206,213] .[213,214] name[214,217] ([217,218] typeof[218,224] name[225,226] ,[226,227] name[228,229] ==/!=/===/!==[230,233] name[234,235] )[235,236] ;[236,237] }[239,240] ([240,241] name[241,242] )[242,243] ;[243,244] }[245,246] function[247,255] name[256,261] ([261,262] )[262,263] {[264,265] var[267,270] name[271,272] =[273,274] function[275,283] ([284,285] )[285,286] {[287,288] }[288,289] ;[289,290] !/~[292,293] function[293,301] ([302,303] name[303,304] )[304,305] {[306,307] name[310,317] .[317,318] name[318,321] ([321,322] typeof[322,328] name[329,330] )[330,331] ;[331,332] }[334,335] ([335,336] name[336,337] )[337,338] ;[338,339] }[340,341] function[342,350] name[351,356] ([356,357] name[357,358] )[358,359] {[360,361] var[363,366] name[367,368] =[369,370] [[371,372] num[372,373] ][373,374] ;[374,375] if[377,379] ([380,381] name[381,382] )[382,383] !/~[386,387] function[387,395] ([396,397] name[397,398] )[398,399] {[400,401] name[405,412] .[412,413] name[413,416] ([416,417] name[417,418] ,[418,419] name[420,421] ==/!=/===/!==[422,425] name[426,427] )[427,428] ;[428,429] }[432,433] ([433,434] name[434,435] )[435,436] ;[436,437] return[439,445] num[446,447] ;[447,448] }[449,450] function[451,459] name[460,466] ([466,467] name[467,468] )[468,469] {[470,471] var[473,476] name[477,478] =[479,480] name[481,482] ?[483,484] name[485,486] .[486,487] name[487,488] :[489,490] num[491,492] ;[492,493] !/~[495,496] function[496,504] ([505,506] name[506,507] ,[507,508] name[509,510] )[510,511] {[512,513] name[516,523] .[523,524] name[524,527] ([527,528] name[528,529] )[529,530] ;[530,531] }[533,534] ([534,535] name[535,536] ,[536,537] num[538,539] )[539,540] ;[540,541] }[542,543] var[544,547] name[548,553] =[554,555] {[556,557] }[557,558] ,[558,559] name[561,566] =[567,568] num[569,570] ;[570,571] !/~[572,573] function[573,581] ([582,583] name[583,584] ,[584,585] name[586,587] )[587,588] {[589,590] name[592,599] .[599,600] name[600,603] ([603,604] typeof[604,610] name[611,612] ,[612,613] name[614,615] )[615,616] ;[616,617] }[618,619] ([619,620] name[620,625] ,[625,626] name[627,632] )[632,633] ;[633,634] name[635,640] ([640,641] )[641,642] ;[642,643] name[644,649] ([649,650] )[650,651] ;[651,652] name[653,658] ([658,659] num[659,660] )[660,661] ;[661,662] name[663,669] ([669,670] num[670,671] )[671,672] ;[672,673] end=674
```

## parses: tree

```
Program[0,674] sourceType="module"
  body[0]: FunctionDeclaration[155,246]
    id: Identifier[164,169] name="fresh"
    body: BlockStatement[172,246]
      body[0]: VariableDeclaration[175,186] kind="var"
        declarations: VariableDeclarator[179,185]
          id: Identifier[179,180] name="c"
          init: ObjectExpression[183,185]
      body[1]: ExpressionStatement[188,244]
        expression: UnaryExpression[188,243] prefix operator="!"
          argument: CallExpression[189,243]
            callee: FunctionExpression[189,240]
              params: Identifier[199,200] name="x"
              body: BlockStatement[202,240]
                body: ExpressionStatement[206,237]
                  expression: CallExpression[206,236]
                    callee: MemberExpression[206,217]
                      object: Identifier[206,213] name="console"
                      property: Identifier[214,217] name="log"
                    arguments[0]: UnaryExpression[218,226] prefix operator="typeof"
                      argument: Identifier[225,226] name="x"
                    arguments[1]: BinaryExpression[228,235] operator="==="
                      left: Identifier[228,229] name="x"
                      right: Identifier[234,235] name="x"
            arguments: Identifier[241,242] name="c"
  body[1]: FunctionDeclaration[247,341]
    id: Identifier[256,261] name="moved"
    body: BlockStatement[264,341]
      body[0]: VariableDeclaration[267,290] kind="var"
        declarations: VariableDeclarator[271,289]
          id: Identifier[271,272] name="c"
          init: FunctionExpression[275,289]
            body: BlockStatement[287,289]
      body[1]: ExpressionStatement[292,339]
        expression: UnaryExpression[292,338] prefix operator="!"
          argument: CallExpression[293,338]
            callee: FunctionExpression[293,335]
              params: Identifier[303,304] name="x"
              body: BlockStatement[306,335]
                body: ExpressionStatement[310,332]
                  expression: CallExpression[310,331]
                    callee: MemberExpression[310,321]
                      object: Identifier[310,317] name="console"
                      property: Identifier[318,321] name="log"
                    arguments: UnaryExpression[322,330] prefix operator="typeof"
                      argument: Identifier[329,330] name="x"
            arguments: Identifier[336,337] name="c"
  body[2]: FunctionDeclaration[342,450]
    id: Identifier[351,356] name="twice"
    params: Identifier[357,358] name="y"
    body: BlockStatement[360,450]
      body[0]: VariableDeclaration[363,375] kind="var"
        declarations: VariableDeclarator[367,374]
          id: Identifier[367,368] name="c"
          init: ArrayExpression[371,374]
            elements: Literal[372,373] value=1 raw="1"
      body[1]: IfStatement[377,437]
        test: Identifier[381,382] name="y"
        consequent: ExpressionStatement[386,437]
          expression: UnaryExpression[386,436] prefix operator="!"
            argument: CallExpression[387,436]
              callee: FunctionExpression[387,433]
                params: Identifier[397,398] name="x"
                body: BlockStatement[400,433]
                  body: ExpressionStatement[405,429]
                    expression: CallExpression[405,428]
                      callee: MemberExpression[405,416]
                        object: Identifier[405,412] name="console"
                        property: Identifier[413,416] name="log"
                      arguments[0]: Identifier[417,418] name="x"
                      arguments[1]: BinaryExpression[420,427] operator="==="
                        left: Identifier[420,421] name="x"
                        right: Identifier[426,427] name="x"
              arguments: Identifier[434,435] name="c"
      body[2]: ReturnStatement[439,448]
        argument: Literal[446,447] value=1 raw="1"
  body[3]: FunctionDeclaration[451,543]
    id: Identifier[460,466] name="unread"
    params: Identifier[467,468] name="y"
    body: BlockStatement[470,543]
      body[0]: VariableDeclaration[473,493] kind="var"
        declarations: VariableDeclarator[477,492]
          id: Identifier[477,478] name="c"
          init: ConditionalExpression[481,492]
            test: Identifier[481,482] name="y"
            consequent: MemberExpression[485,488]
              object: Identifier[485,486] name="y"
              property: Identifier[487,488] name="c"
            alternate: Literal[491,492] value=1 raw="1"
      body[1]: ExpressionStatement[495,541]
        expression: UnaryExpression[495,540] prefix operator="!"
          argument: CallExpression[496,540]
            callee: FunctionExpression[496,534]
              params[0]: Identifier[506,507] name="x"
              params[1]: Identifier[509,510] name="z"
              body: BlockStatement[512,534]
                body: ExpressionStatement[516,531]
                  expression: CallExpression[516,530]
                    callee: MemberExpression[516,527]
                      object: Identifier[516,523] name="console"
                      property: Identifier[524,527] name="log"
                    arguments: Identifier[528,529] name="z"
            arguments[0]: Identifier[535,536] name="c"
            arguments[1]: Literal[538,539] value=2 raw="2"
  body[4]: VariableDeclaration[544,571] kind="var"
    declarations[0]: VariableDeclarator[548,558]
      id: Identifier[548,553] name="given"
      init: ObjectExpression[556,558]
    declarations[1]: VariableDeclarator[561,570]
      id: Identifier[561,566] name="other"
      init: Literal[569,570] value=2 raw="2"
  body[5]: ExpressionStatement[572,634]
    expression: UnaryExpression[572,633] prefix operator="!"
      argument: CallExpression[573,633]
        callee: FunctionExpression[573,619]
          params[0]: Identifier[583,584] name="x"
          params[1]: Identifier[586,587] name="y"
          body: BlockStatement[589,619]
            body: ExpressionStatement[592,617]
              expression: CallExpression[592,616]
                callee: MemberExpression[592,603]
                  object: Identifier[592,599] name="console"
                  property: Identifier[600,603] name="log"
                arguments[0]: UnaryExpression[604,612] prefix operator="typeof"
                  argument: Identifier[611,612] name="x"
                arguments[1]: Identifier[614,615] name="y"
        arguments[0]: Identifier[620,625] name="given"
        arguments[1]: Identifier[627,632] name="other"
  body[6]: ExpressionStatement[635,643]
    expression: CallExpression[635,642]
      callee: Identifier[635,640] name="fresh"
  body[7]: ExpressionStatement[644,652]
    expression: CallExpression[644,651]
      callee: Identifier[644,649] name="moved"
  body[8]: ExpressionStatement[653,662]
    expression: CallExpression[653,661]
      callee: Identifier[653,658] name="twice"
      arguments: Literal[659,660] value=1 raw="1"
  body[9]: ExpressionStatement[663,673]
    expression: CallExpression[663,672]
      callee: Identifier[663,669] name="unread"
      arguments: Literal[670,671] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function fresh() {
  var c = {};
  !function (x) {
    console.log(typeof x, x === x);
  }(c);
}
function moved() {
  var c = function () {};
  !function (x) {
    console.log(typeof x);
  }(c);
}
function twice(y) {
  var c = [1];
  if (y) !function (x) {
    console.log(x, x === x);
  }(c);
  return 1;
}
function unread(y) {
  var c = y ? y.c : 1;
  !function (x, z) {
    console.log(z);
  }(c, 2);
}
var given = {}, other = 2;
!function (x, y) {
  console.log(typeof x, y);
}(given, other);
fresh();
moved();
twice(1);
unread(0);
```

## prints {"mode":"minify"}: code

```
function fresh(){var c={};!function(x){console.log(typeof x,x===x)}(c)}function moved(){var c=function(){};!function(x){console.log(typeof x)}(c)}function twice(y){var c=[1];if(y)!function(x){console.log(x,x===x)}(c);return 1}function unread(y){var c=y?y.c:1;!function(x,z){console.log(z)}(c,2)}var given={},other=2;!function(x,y){console.log(typeof x,y)}(given,other);fresh();moved();twice(1);unread(0);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
!function(x){console.log(typeof x,2)}({}),!function(x){console.log(typeof x,x==x)}({}),!function(x){console.log(typeof x)}(function(){}),!function(x){console.log(x,x==x)}([1]),console.log(2);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function fresh(){!function(x){console.log(typeof x,x==x)}({})}function moved(){!function(x){console.log(typeof x)}(function(){})}function twice(y){return y&&!function(x){console.log(x,x==x)}([1]),1}function unread(y){y&&y.c,console.log(2)}var given={},other=2;console.log(typeof given,other),fresh(),moved(),twice(1),unread(0);
```

## prints {"mode":"copy"}: code

```
// A call printed as its function's statements prints each parameter as the
// name passed, so that name must print as itself, not a value folded into it.
function fresh() {
	var c = {};
	!function (x) {
		console.log(typeof x, x === x);
	}(c);
}
function moved() {
	var c = function () {};
	!function (x) {
		console.log(typeof x);
	}(c);
}
function twice(y) {
	var c = [1];
	if (y)
		!function (x) {
			console.log(x, x === x);
		}(c);
	return 1;
}
function unread(y) {
	var c = y ? y.c : 1;
	!function (x, z) {
		console.log(z);
	}(c, 2);
}
var given = {},
	other = 2;
!function (x, y) {
	console.log(typeof x, y);
}(given, other);
fresh();
moved();
twice(1);
unread(0);

```
