## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[28,29] name[31,34] .[34,35] name[35,39] ([39,40] name[40,41] )[41,42] ;[42,43] return[45,51] name[52,53] ;[53,54] }[55,56] const[57,62] name[63,67] =[68,69] ([70,71] )[71,72] =>[73,75] {[76,77] }[77,78] ;[78,79] function[80,88] name[89,93] ([93,94] )[94,95] {[96,97] name[99,102] name[103,106] =[107,108] name[109,113] ([113,114] )[114,115] ;[115,116] return[118,124] name[125,128] ==/!=/===/!==[129,132] num[133,136] ?[137,138] string[139,145|140,144]="FAIL" :[146,147] string[148,154|149,153]="PASS" ;[154,155] }[156,157] name[158,165] .[165,166] name[166,169] ([169,170] name[170,174] ([174,175] )[175,176] )[176,177] ;[177,178] function[179,187] name[188,193] ([193,194] name[194,195] )[195,196] {[197,198] name[200,203] name[204,205] =[206,207] void[208,212] num[213,214] ;[214,215] name[217,218] ([218,219] )[219,220] ;[220,221] return[223,229] [[230,231] name[231,232] ==/!=/===/!==[233,236] void[237,241] num[242,243] ,[243,244] name[245,246] ==/!=/===/!==[247,250] null[251,255] ,[255,256] name[257,258] ==/!=/===/!==[259,261] null[262,266] ][266,267] ;[267,268] }[269,270] name[271,278] .[278,279] name[279,282] ([282,283] name[283,288] ([288,289] function[289,297] ([298,299] )[299,300] {[301,302] }[302,303] )[303,304] .[304,305] name[305,309] ([309,310] )[310,311] )[311,312] ;[312,313] function[314,322] name[323,328] ([328,329] )[329,330] {[331,332] const[334,339] name[340,341] =[342,343] ([344,345] )[345,346] =>[347,349] {[350,351] }[351,352] ;[352,353] return[355,361] name[362,363] ([363,364] )[364,365] ==/!=/===/!==[366,369] void[370,374] num[375,376] ;[376,377] }[378,379] name[380,387] .[387,388] name[388,391] ([391,392] name[392,397] ([397,398] )[398,399] )[399,400] ;[400,401] function[402,410] name[411,418] ([418,419] )[419,420] {[421,422] var[424,427] name[428,429] =[430,431] void[432,436] num[437,438] ;[438,439] function[441,449] name[450,451] ([451,452] )[452,453] {[454,455] name[458,459] =[460,461] num[462,463] ;[463,464] }[466,467] name[469,470] ([470,471] )[471,472] ;[472,473] return[475,481] name[482,483] ==/!=/===/!==[484,487] void[488,492] num[493,494] ;[494,495] }[496,497] name[498,505] .[505,506] name[506,509] ([509,510] name[510,517] ([517,518] )[518,519] )[519,520] ;[520,521] function[522,530] name[531,537] ([537,538] )[538,539] {[540,541] const[543,548] name[549,550] =[551,552] function[553,561] ([562,563] name[563,564] )[564,565] {[566,567] }[567,568] ;[568,569] return[571,577] name[578,579] ([579,580] name[580,581] ([581,582] num[582,583] )[583,584] )[584,585] ==/!=/===/!==[586,589] void[590,594] num[595,596] ;[596,597] }[598,599] name[600,607] .[607,608] name[608,611] ([611,612] name[612,618] ([618,619] )[619,620] ,[620,621] name[622,625] .[625,626] name[626,630] ([630,631] )[631,632] )[632,633] ;[633,634] end=635
```

## parses: tree

```
Program[0,635] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,56]
    id: Identifier[23,24] name="f"
    params: Identifier[25,26] name="v"
    body: BlockStatement[28,56]
      body[0]: ExpressionStatement[31,43]
        expression: CallExpression[31,42]
          callee: MemberExpression[31,39]
            object: Identifier[31,34] name="log"
            property: Identifier[35,39] name="push"
          arguments: Identifier[40,41] name="v"
      body[1]: ReturnStatement[45,54]
        argument: Identifier[52,53] name="v"
  body[2]: VariableDeclaration[57,79] kind="const"
    declarations: VariableDeclarator[63,78]
      id: Identifier[63,67] name="leak"
      init: ArrowFunctionExpression[70,78]
        body: BlockStatement[76,78]
  body[3]: FunctionDeclaration[80,157]
    id: Identifier[89,93] name="scan"
    body: BlockStatement[96,157]
      body[0]: VariableDeclaration[99,116] kind="let"
        declarations: VariableDeclarator[103,115]
          id: Identifier[103,106] name="len"
          init: CallExpression[109,115]
            callee: Identifier[109,113] name="leak"
      body[1]: ReturnStatement[118,155]
        argument: ConditionalExpression[125,154]
          test: BinaryExpression[125,136] operator="==="
            left: Identifier[125,128] name="len"
            right: Literal[133,136] value=123 raw="123"
          consequent: Literal[139,145] value="FAIL" raw="\"FAIL\""
          alternate: Literal[148,154] value="PASS" raw="\"PASS\""
  body[4]: ExpressionStatement[158,178]
    expression: CallExpression[158,177]
      callee: MemberExpression[158,169]
        object: Identifier[158,165] name="console"
        property: Identifier[166,169] name="log"
      arguments: CallExpression[170,176]
        callee: Identifier[170,174] name="scan"
  body[5]: FunctionDeclaration[179,270]
    id: Identifier[188,193] name="unset"
    params: Identifier[194,195] name="a"
    body: BlockStatement[197,270]
      body[0]: VariableDeclaration[200,215] kind="let"
        declarations: VariableDeclarator[204,214]
          id: Identifier[204,205] name="c"
          init: UnaryExpression[208,214] prefix operator="void"
            argument: Literal[213,214] value=0 raw="0"
      body[1]: ExpressionStatement[217,221]
        expression: CallExpression[217,220]
          callee: Identifier[217,218] name="a"
      body[2]: ReturnStatement[223,268]
        argument: ArrayExpression[230,267]
          elements[0]: BinaryExpression[231,243] operator="==="
            left: Identifier[231,232] name="c"
            right: UnaryExpression[237,243] prefix operator="void"
              argument: Literal[242,243] value=0 raw="0"
          elements[1]: BinaryExpression[245,255] operator="!=="
            left: Identifier[245,246] name="c"
            right: Literal[251,255] raw="null"
          elements[2]: BinaryExpression[257,266] operator="=="
            left: Identifier[257,258] name="c"
            right: Literal[262,266] raw="null"
  body[6]: ExpressionStatement[271,313]
    expression: CallExpression[271,312]
      callee: MemberExpression[271,282]
        object: Identifier[271,278] name="console"
        property: Identifier[279,282] name="log"
      arguments: CallExpression[283,311]
        callee: MemberExpression[283,309]
          object: CallExpression[283,304]
            callee: Identifier[283,288] name="unset"
            arguments: FunctionExpression[289,303]
              body: BlockStatement[301,303]
          property: Identifier[305,309] name="join"
  body[7]: FunctionDeclaration[314,379]
    id: Identifier[323,328] name="moved"
    body: BlockStatement[331,379]
      body[0]: VariableDeclaration[334,353] kind="const"
        declarations: VariableDeclarator[340,352]
          id: Identifier[340,341] name="k"
          init: ArrowFunctionExpression[344,352]
            body: BlockStatement[350,352]
      body[1]: ReturnStatement[355,377]
        argument: BinaryExpression[362,376] operator="==="
          left: CallExpression[362,365]
            callee: Identifier[362,363] name="k"
          right: UnaryExpression[370,376] prefix operator="void"
            argument: Literal[375,376] value=0 raw="0"
  body[8]: ExpressionStatement[380,401]
    expression: CallExpression[380,400]
      callee: MemberExpression[380,391]
        object: Identifier[380,387] name="console"
        property: Identifier[388,391] name="log"
      arguments: CallExpression[392,399]
        callee: Identifier[392,397] name="moved"
  body[9]: FunctionDeclaration[402,497]
    id: Identifier[411,418] name="written"
    body: BlockStatement[421,497]
      body[0]: VariableDeclaration[424,439] kind="var"
        declarations: VariableDeclarator[428,438]
          id: Identifier[428,429] name="c"
          init: UnaryExpression[432,438] prefix operator="void"
            argument: Literal[437,438] value=0 raw="0"
      body[1]: FunctionDeclaration[441,467]
        id: Identifier[450,451] name="m"
        body: BlockStatement[454,467]
          body: ExpressionStatement[458,464]
            expression: AssignmentExpression[458,463] operator="="
              left: Identifier[458,459] name="c"
              right: Literal[462,463] value=1 raw="1"
      body[2]: ExpressionStatement[469,473]
        expression: CallExpression[469,472]
          callee: Identifier[469,470] name="m"
      body[3]: ReturnStatement[475,495]
        argument: BinaryExpression[482,494] operator="==="
          left: Identifier[482,483] name="c"
          right: UnaryExpression[488,494] prefix operator="void"
            argument: Literal[493,494] value=0 raw="0"
  body[10]: ExpressionStatement[498,521]
    expression: CallExpression[498,520]
      callee: MemberExpression[498,509]
        object: Identifier[498,505] name="console"
        property: Identifier[506,509] name="log"
      arguments: CallExpression[510,519]
        callee: Identifier[510,517] name="written"
  body[11]: FunctionDeclaration[522,599]
    id: Identifier[531,537] name="passed"
    body: BlockStatement[540,599]
      body[0]: VariableDeclaration[543,569] kind="const"
        declarations: VariableDeclarator[549,568]
          id: Identifier[549,550] name="k"
          init: FunctionExpression[553,568]
            params: Identifier[563,564] name="x"
            body: BlockStatement[566,568]
      body[1]: ReturnStatement[571,597]
        argument: BinaryExpression[578,596] operator="==="
          left: CallExpression[578,585]
            callee: Identifier[578,579] name="k"
            arguments: CallExpression[580,584]
              callee: Identifier[580,581] name="f"
              arguments: Literal[582,583] value=2 raw="2"
          right: UnaryExpression[590,596] prefix operator="void"
            argument: Literal[595,596] value=0 raw="0"
  body[12]: ExpressionStatement[600,634]
    expression: CallExpression[600,633]
      callee: MemberExpression[600,611]
        object: Identifier[600,607] name="console"
        property: Identifier[608,611] name="log"
      arguments[0]: CallExpression[612,620]
        callee: Identifier[612,618] name="passed"
      arguments[1]: CallExpression[622,632]
        callee: MemberExpression[622,630]
          object: Identifier[622,625] name="log"
          property: Identifier[626,630] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function f(v) {
  log.push(v);
  return v;
}
const leak = () => {};
function scan() {
  let len = leak();
  return len === 123 ? "FAIL" : "PASS";
}
console.log(scan());
function unset(a) {
  let c = void 0;
  a();
  return [c === void 0, c !== null, c == null];
}
console.log(unset(function() {}).join());
function moved() {
  const k = () => {};
  return k() === void 0;
}
console.log(moved());
function written() {
  var c = void 0;
  function m() {
    c = 1;
  }
  m();
  return c === void 0;
}
console.log(written());
function passed() {
  const k = function(x) {};
  return k(f(2)) === void 0;
}
console.log(passed(), log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function f(v){log.push(v);return v}const leak=()=>{};function scan(){let len=leak();return len===123?"FAIL":"PASS"}console.log(scan());function unset(a){let c=void 0;a();return[c===void 0,c!==null,c==null]}console.log(unset(function(){}).join());function moved(){const k=()=>{};return k()===void 0}console.log(moved());function written(){var c=void 0;function m(){c=1}m();return c===void 0}console.log(written());function passed(){const k=function(x){};return k(f(2))===void 0}console.log(passed(),log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];console.log("PASS"),console.log(function(a){let c;a();return[c===void 0,c!==null,c==null]}(function(){}).join()),console.log(!0),console.log(function(){var c=void 0;return c=1,c===void 0}()),console.log(function(){}((log.push(2),2))===void 0,log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function f(v){return log.push(v),v}const leak=()=>{};function scan(){return leak()===123?"FAIL":"PASS"}console.log(scan());function unset(a){let c;a();return[c===void 0,c!==null,c==null]}console.log(unset(function(){}).join());function moved(){return!0}console.log(moved());function written(){var c=void 0;return c=1,c===void 0}console.log(written());function passed(){return function(){}(f(2))===void 0}console.log(passed(),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function f(v) {
	log.push(v);
	return v;
}
const leak = () => {};
function scan() {
	let len = leak();
	return len === 123 ? "FAIL" : "PASS";
}
console.log(scan());
function unset(a) {
	let c = void 0;
	a();
	return [c === void 0, c !== null, c == null];
}
console.log(unset(function () {}).join());
function moved() {
	const k = () => {};
	return k() === void 0;
}
console.log(moved());
function written() {
	var c = void 0;
	function m() {
		c = 1;
	}
	m();
	return c === void 0;
}
console.log(written());
function passed() {
	const k = function (x) {};
	return k(f(2)) === void 0;
}
console.log(passed(), log.join());

```
