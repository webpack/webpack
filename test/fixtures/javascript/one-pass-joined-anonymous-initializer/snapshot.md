## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] return[20,26] num[27,28] ;[28,29] }[30,31] function[32,40] name[41,47] ([47,48] )[48,49] {[50,51] name[53,60] .[60,61] name[61,64] ([64,65] string[65,73|66,72]="effect" )[73,74] ;[74,75] }[76,77] function[78,86] name[87,90] ([90,91] )[91,92] {[93,94] var[96,99] name[100,101] =[102,103] name[104,109] ([109,110] )[110,111] ,[111,112] name[115,121] =[122,123] name[124,130] ([130,131] )[131,132] ,[132,133] name[136,140] =[141,142] function[143,151] ([152,153] )[153,154] {[155,156] }[156,157] ;[157,158] return[160,166] [[167,168] name[168,169] ,[169,170] name[171,172] ,[172,173] name[174,178] .[178,179] name[179,183] ,[183,184] name[185,189] .[189,190] name[190,194] ][194,195] ;[195,196] }[197,198] name[199,206] .[206,207] name[207,210] ([210,211] name[211,214] ([214,215] )[215,216] .[216,217] name[217,221] ([221,222] string[222,225|223,224]="," )[225,226] )[226,227] ;[227,228] function[229,237] name[238,246] ([246,247] )[247,248] {[249,250] var[252,255] name[256,257] =[258,259] name[260,265] ([265,266] )[266,267] ,[267,268] name[271,277] =[278,279] name[280,286] ([286,287] )[287,288] ,[288,289] name[292,296] =[297,298] class[299,304] {[305,306] }[306,307] ;[307,308] return[310,316] [[317,318] name[318,319] ,[319,320] name[321,322] ,[322,323] name[324,328] .[328,329] name[329,333] ,[333,334] name[335,339] .[339,340] name[340,344] ][344,345] ;[345,346] }[347,348] name[349,356] .[356,357] name[357,360] ([360,361] name[361,369] ([369,370] )[370,371] .[371,372] name[372,376] ([376,377] string[377,380|378,379]="," )[380,381] )[381,382] ;[382,383] function[384,392] name[393,401] ([401,402] )[402,403] {[404,405] var[407,410] name[411,412] =[413,414] name[415,420] ([420,421] )[421,422] ,[422,423] name[426,432] =[433,434] name[435,441] ([441,442] )[442,443] ,[443,444] name[447,451] =[452,453] ([454,455] )[455,456] =>[457,459] num[460,461] ;[461,462] return[464,470] [[471,472] name[472,473] ,[473,474] name[475,476] ,[476,477] name[478,482] .[482,483] name[483,487] ,[487,488] name[489,493] .[493,494] name[494,498] ][498,499] ;[499,500] }[501,502] name[503,510] .[510,511] name[511,514] ([514,515] name[515,523] ([523,524] )[524,525] .[525,526] name[526,530] ([530,531] string[531,534|532,533]="," )[534,535] )[535,536] ;[536,537] end=538
```

## parses: tree

```
Program[0,538] sourceType="module"
  body[0]: FunctionDeclaration[0,31]
    id: Identifier[9,14] name="first"
    body: BlockStatement[17,31]
      body: ReturnStatement[20,29]
        argument: Literal[27,28] value=1 raw="1"
  body[1]: FunctionDeclaration[32,77]
    id: Identifier[41,47] name="effect"
    body: BlockStatement[50,77]
      body: ExpressionStatement[53,75]
        expression: CallExpression[53,74]
          callee: MemberExpression[53,64]
            object: Identifier[53,60] name="console"
            property: Identifier[61,64] name="log"
          arguments: Literal[65,73] value="effect" raw="\"effect\""
  body[2]: FunctionDeclaration[78,198]
    id: Identifier[87,90] name="run"
    body: BlockStatement[93,198]
      body[0]: VariableDeclaration[96,158] kind="var"
        declarations[0]: VariableDeclarator[100,111]
          id: Identifier[100,101] name="a"
          init: CallExpression[104,111]
            callee: Identifier[104,109] name="first"
        declarations[1]: VariableDeclarator[115,132]
          id: Identifier[115,121] name="unused"
          init: CallExpression[124,132]
            callee: Identifier[124,130] name="effect"
        declarations[2]: VariableDeclarator[136,157]
          id: Identifier[136,140] name="live"
          init: FunctionExpression[143,157]
            body: BlockStatement[155,157]
      body[1]: ReturnStatement[160,196]
        argument: ArrayExpression[167,195]
          elements[0]: Identifier[168,169] name="a"
          elements[1]: Identifier[171,172] name="a"
          elements[2]: MemberExpression[174,183]
            object: Identifier[174,178] name="live"
            property: Identifier[179,183] name="name"
          elements[3]: MemberExpression[185,194]
            object: Identifier[185,189] name="live"
            property: Identifier[190,194] name="name"
  body[3]: ExpressionStatement[199,228]
    expression: CallExpression[199,227]
      callee: MemberExpression[199,210]
        object: Identifier[199,206] name="console"
        property: Identifier[207,210] name="log"
      arguments: CallExpression[211,226]
        callee: MemberExpression[211,221]
          object: CallExpression[211,216]
            callee: Identifier[211,214] name="run"
          property: Identifier[217,221] name="join"
        arguments: Literal[222,225] value="," raw="\",\""
  body[4]: FunctionDeclaration[229,348]
    id: Identifier[238,246] name="classRun"
    body: BlockStatement[249,348]
      body[0]: VariableDeclaration[252,308] kind="var"
        declarations[0]: VariableDeclarator[256,267]
          id: Identifier[256,257] name="a"
          init: CallExpression[260,267]
            callee: Identifier[260,265] name="first"
        declarations[1]: VariableDeclarator[271,288]
          id: Identifier[271,277] name="unused"
          init: CallExpression[280,288]
            callee: Identifier[280,286] name="effect"
        declarations[2]: VariableDeclarator[292,307]
          id: Identifier[292,296] name="live"
          init: ClassExpression[299,307]
            body: ClassBody[305,307]
      body[1]: ReturnStatement[310,346]
        argument: ArrayExpression[317,345]
          elements[0]: Identifier[318,319] name="a"
          elements[1]: Identifier[321,322] name="a"
          elements[2]: MemberExpression[324,333]
            object: Identifier[324,328] name="live"
            property: Identifier[329,333] name="name"
          elements[3]: MemberExpression[335,344]
            object: Identifier[335,339] name="live"
            property: Identifier[340,344] name="name"
  body[5]: ExpressionStatement[349,383]
    expression: CallExpression[349,382]
      callee: MemberExpression[349,360]
        object: Identifier[349,356] name="console"
        property: Identifier[357,360] name="log"
      arguments: CallExpression[361,381]
        callee: MemberExpression[361,376]
          object: CallExpression[361,371]
            callee: Identifier[361,369] name="classRun"
          property: Identifier[372,376] name="join"
        arguments: Literal[377,380] value="," raw="\",\""
  body[6]: FunctionDeclaration[384,502]
    id: Identifier[393,401] name="arrowRun"
    body: BlockStatement[404,502]
      body[0]: VariableDeclaration[407,462] kind="var"
        declarations[0]: VariableDeclarator[411,422]
          id: Identifier[411,412] name="a"
          init: CallExpression[415,422]
            callee: Identifier[415,420] name="first"
        declarations[1]: VariableDeclarator[426,443]
          id: Identifier[426,432] name="unused"
          init: CallExpression[435,443]
            callee: Identifier[435,441] name="effect"
        declarations[2]: VariableDeclarator[447,461]
          id: Identifier[447,451] name="live"
          init: ArrowFunctionExpression[454,461] expression
            body: Literal[460,461] value=1 raw="1"
      body[1]: ReturnStatement[464,500]
        argument: ArrayExpression[471,499]
          elements[0]: Identifier[472,473] name="a"
          elements[1]: Identifier[475,476] name="a"
          elements[2]: MemberExpression[478,487]
            object: Identifier[478,482] name="live"
            property: Identifier[483,487] name="name"
          elements[3]: MemberExpression[489,498]
            object: Identifier[489,493] name="live"
            property: Identifier[494,498] name="name"
  body[7]: ExpressionStatement[503,537]
    expression: CallExpression[503,536]
      callee: MemberExpression[503,514]
        object: Identifier[503,510] name="console"
        property: Identifier[511,514] name="log"
      arguments: CallExpression[515,535]
        callee: MemberExpression[515,530]
          object: CallExpression[515,525]
            callee: Identifier[515,523] name="arrowRun"
          property: Identifier[526,530] name="join"
        arguments: Literal[531,534] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
function first() {
  return 1;
}
function effect() {
  console.log("effect");
}
function run() {
  var a = first(), unused = effect(), live = function () {};
  return [a, a, live.name, live.name];
}
console.log(run().join(","));
function classRun() {
  var a = first(), unused = effect(), live = class {};
  return [a, a, live.name, live.name];
}
console.log(classRun().join(","));
function arrowRun() {
  var a = first(), unused = effect(), live = () => 1;
  return [a, a, live.name, live.name];
}
console.log(arrowRun().join(","));
```

## prints {"mode":"minify"}: code

```
function first(){return 1}function effect(){console.log("effect")}function run(){var a=first(),unused=effect(),live=function(){};return[a,a,live.name,live.name]}console.log(run().join(","));function classRun(){var a=first(),unused=effect(),live=class{};return[a,a,live.name,live.name]}console.log(classRun().join(","));function arrowRun(){var a=first(),unused=effect(),live=()=>1;return[a,a,live.name,live.name]}console.log(arrowRun().join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false,"keepFnames":true,"keepClassnames":true}: code

```
function first(){return 1}function effect(){console.log("effect")}function run(){var a=first();effect();var live=function(){};return[a,a,live.name,live.name]}console.log(run().join(","));function classRun(){var a=first();effect();var live=class{};return[a,a,live.name,live.name]}console.log(classRun().join(","));function arrowRun(){var a=first();effect();var live=()=>1;return[a,a,live.name,live.name]}console.log(arrowRun().join(","));
```

## prints {"mode":"copy"}: code

```
function first() {
	return 1;
}
function effect() {
	console.log("effect");
}
function run() {
	var a = first(),
		unused = effect(),
		live = function () {};
	return [a, a, live.name, live.name];
}
console.log(run().join(","));
function classRun() {
	var a = first(),
		unused = effect(),
		live = class {};
	return [a, a, live.name, live.name];
}
console.log(classRun().join(","));
function arrowRun() {
	var a = first(),
		unused = effect(),
		live = () => 1;
	return [a, a, live.name, live.name];
}
console.log(arrowRun().join(","));

```
