## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] function[17,25] name[26,32] ([32,33] )[33,34] {[35,36] name[38,44] .[44,45] name[45,49] ([49,50] string[50,58|51,57]="effect" )[58,59] ;[59,60] }[61,62] function[63,71] name[72,79] ([79,80] )[80,81] {[82,83] var[85,88] name[89,94] =[95,96] void[97,101] name[102,108] ([108,109] )[109,110] ;[110,111] return[113,119] name[120,125] ;[125,126] }[127,128] function[129,137] name[138,146] ([146,147] )[147,148] {[149,150] var[152,155] name[156,161] =[162,163] void[164,168] ([169,170] name[170,175] =[176,177] num[178,179] )[179,180] ;[180,181] return[183,189] name[190,195] ;[195,196] }[197,198] function[199,207] name[208,216] ([216,217] )[217,218] {[219,220] var[222,225] name[226,231] =[232,233] void[234,238] ([239,240] function[240,248] ([248,249] )[249,250] {[251,252] name[255,260] =[261,262] num[263,264] ;[264,265] }[267,268] )[268,269] ([269,270] )[270,271] ;[271,272] return[274,280] name[281,286] ;[286,287] }[288,289] function[290,298] name[299,308] ([308,309] name[309,314] )[314,315] {[316,317] var[319,322] name[323,328] =[329,330] void[331,335] name[336,342] ([342,343] )[343,344] ;[344,345] return[347,353] name[354,359] ;[359,360] }[361,362] function[363,371] name[372,381] ([381,382] name[382,387] =[388,389] num[390,391] )[391,392] {[393,394] var[396,399] name[400,405] =[406,407] void[408,412] name[413,419] ([419,420] )[420,421] ;[421,422] return[424,430] name[431,436] ;[436,437] }[438,439] function[440,448] name[449,453] ([453,454] )[454,455] {[456,457] for[459,462] ([463,464] var[464,467] name[468,469] =[470,471] num[472,473] ;[473,474] name[475,476] </>/<=/>=[477,478] num[479,480] ;[480,481] name[482,483] ++/--[483,485] )[485,486] {[487,488] var[491,494] name[495,500] =[501,502] void[503,507] name[508,514] .[514,515] name[515,519] ([519,520] name[520,525] )[525,526] ;[526,527] name[530,535] =[536,537] num[538,539] ;[539,540] }[542,543] return[545,551] name[552,557] ;[557,558] }[559,560] function[561,569] name[570,581] ([581,582] )[582,583] {[584,585] var[587,590] name[591,596] =[597,598] void[599,603] name[604,608] ([608,609] )[609,610] ;[610,611] function[613,621] name[622,626] ([626,627] )[627,628] {[629,630] name[633,639] .[639,640] name[640,644] ([644,645] name[645,650] )[650,651] ;[651,652] }[654,655] return[657,663] name[664,669] ;[669,670] }[671,672] name[673,680] .[680,681] name[681,684] ([684,685] name[685,692] ([692,693] )[693,694] ,[694,695] name[696,704] ([704,705] )[705,706] ,[706,707] name[708,716] ([716,717] )[717,718] ,[718,719] name[720,729] ([729,730] num[730,731] )[731,732] ,[732,733] name[734,743] ([743,744] )[744,745] ,[745,746] name[747,751] ([751,752] )[752,753] ,[753,754] name[755,766] ([766,767] )[767,768] )[768,769] ;[769,770] name[771,778] .[778,779] name[779,782] ([782,783] name[783,789] .[789,790] name[790,794] ([794,795] string[795,798|796,797]="," )[798,799] )[799,800] ;[800,801] end=802
```

## parses: tree

```
Program[0,802] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[13,15]
  body[1]: FunctionDeclaration[17,62]
    id: Identifier[26,32] name="effect"
    body: BlockStatement[35,62]
      body: ExpressionStatement[38,60]
        expression: CallExpression[38,59]
          callee: MemberExpression[38,49]
            object: Identifier[38,44] name="events"
            property: Identifier[45,49] name="push"
          arguments: Literal[50,58] value="effect" raw="\"effect\""
  body[2]: FunctionDeclaration[63,128]
    id: Identifier[72,79] name="initial"
    body: BlockStatement[82,128]
      body[0]: VariableDeclaration[85,111] kind="var"
        declarations: VariableDeclarator[89,110]
          id: Identifier[89,94] name="local"
          init: UnaryExpression[97,110] prefix operator="void"
            argument: CallExpression[102,110]
              callee: Identifier[102,108] name="effect"
      body[1]: ReturnStatement[113,126]
        argument: Identifier[120,125] name="local"
  body[3]: FunctionDeclaration[129,198]
    id: Identifier[138,146] name="assigned"
    body: BlockStatement[149,198]
      body[0]: VariableDeclaration[152,181] kind="var"
        declarations: VariableDeclarator[156,180]
          id: Identifier[156,161] name="local"
          init: UnaryExpression[164,180] prefix operator="void"
            argument: AssignmentExpression[170,179] operator="="
              left: Identifier[170,175] name="local"
              right: Literal[178,179] value=3 raw="3"
      body[1]: ReturnStatement[183,196]
        argument: Identifier[190,195] name="local"
  body[4]: FunctionDeclaration[199,289]
    id: Identifier[208,216] name="captured"
    body: BlockStatement[219,289]
      body[0]: VariableDeclaration[222,272] kind="var"
        declarations: VariableDeclarator[226,271]
          id: Identifier[226,231] name="local"
          init: UnaryExpression[234,271] prefix operator="void"
            argument: CallExpression[239,271]
              callee: FunctionExpression[240,268]
                body: BlockStatement[251,268]
                  body: ExpressionStatement[255,265]
                    expression: AssignmentExpression[255,264] operator="="
                      left: Identifier[255,260] name="local"
                      right: Literal[263,264] value=4 raw="4"
      body[1]: ReturnStatement[274,287]
        argument: Identifier[281,286] name="local"
  body[5]: FunctionDeclaration[290,362]
    id: Identifier[299,308] name="parameter"
    params: Identifier[309,314] name="local"
    body: BlockStatement[316,362]
      body[0]: VariableDeclaration[319,345] kind="var"
        declarations: VariableDeclarator[323,344]
          id: Identifier[323,328] name="local"
          init: UnaryExpression[331,344] prefix operator="void"
            argument: CallExpression[336,344]
              callee: Identifier[336,342] name="effect"
      body[1]: ReturnStatement[347,360]
        argument: Identifier[354,359] name="local"
  body[6]: FunctionDeclaration[363,439]
    id: Identifier[372,381] name="defaulted"
    params: AssignmentPattern[382,391]
      left: Identifier[382,387] name="local"
      right: Literal[390,391] value=2 raw="2"
    body: BlockStatement[393,439]
      body[0]: VariableDeclaration[396,422] kind="var"
        declarations: VariableDeclarator[400,421]
          id: Identifier[400,405] name="local"
          init: UnaryExpression[408,421] prefix operator="void"
            argument: CallExpression[413,421]
              callee: Identifier[413,419] name="effect"
      body[1]: ReturnStatement[424,437]
        argument: Identifier[431,436] name="local"
  body[7]: FunctionDeclaration[440,560]
    id: Identifier[449,453] name="loop"
    body: BlockStatement[456,560]
      body[0]: ForStatement[459,543]
        init: VariableDeclaration[464,473] kind="var"
          declarations: VariableDeclarator[468,473]
            id: Identifier[468,469] name="i"
            init: Literal[472,473] value=0 raw="0"
        test: BinaryExpression[475,480] operator="<"
          left: Identifier[475,476] name="i"
          right: Literal[479,480] value=2 raw="2"
        update: UpdateExpression[482,485] operator="++"
          argument: Identifier[482,483] name="i"
        body: BlockStatement[487,543]
          body[0]: VariableDeclaration[491,527] kind="var"
            declarations: VariableDeclarator[495,526]
              id: Identifier[495,500] name="local"
              init: UnaryExpression[503,526] prefix operator="void"
                argument: CallExpression[508,526]
                  callee: MemberExpression[508,519]
                    object: Identifier[508,514] name="events"
                    property: Identifier[515,519] name="push"
                  arguments: Identifier[520,525] name="local"
          body[1]: ExpressionStatement[530,540]
            expression: AssignmentExpression[530,539] operator="="
              left: Identifier[530,535] name="local"
              right: Literal[538,539] value=5 raw="5"
      body[1]: ReturnStatement[545,558]
        argument: Identifier[552,557] name="local"
  body[8]: FunctionDeclaration[561,672]
    id: Identifier[570,581] name="readInitial"
    body: BlockStatement[584,672]
      body[0]: VariableDeclaration[587,611] kind="var"
        declarations: VariableDeclarator[591,610]
          id: Identifier[591,596] name="local"
          init: UnaryExpression[599,610] prefix operator="void"
            argument: CallExpression[604,610]
              callee: Identifier[604,608] name="read"
      body[1]: FunctionDeclaration[613,655]
        id: Identifier[622,626] name="read"
        body: BlockStatement[629,655]
          body: ExpressionStatement[633,652]
            expression: CallExpression[633,651]
              callee: MemberExpression[633,644]
                object: Identifier[633,639] name="events"
                property: Identifier[640,644] name="push"
              arguments: Identifier[645,650] name="local"
      body[2]: ReturnStatement[657,670]
        argument: Identifier[664,669] name="local"
  body[9]: ExpressionStatement[673,770]
    expression: CallExpression[673,769]
      callee: MemberExpression[673,684]
        object: Identifier[673,680] name="console"
        property: Identifier[681,684] name="log"
      arguments[0]: CallExpression[685,694]
        callee: Identifier[685,692] name="initial"
      arguments[1]: CallExpression[696,706]
        callee: Identifier[696,704] name="assigned"
      arguments[2]: CallExpression[708,718]
        callee: Identifier[708,716] name="captured"
      arguments[3]: CallExpression[720,732]
        callee: Identifier[720,729] name="parameter"
        arguments: Literal[730,731] value=2 raw="2"
      arguments[4]: CallExpression[734,745]
        callee: Identifier[734,743] name="defaulted"
      arguments[5]: CallExpression[747,753]
        callee: Identifier[747,751] name="loop"
      arguments[6]: CallExpression[755,768]
        callee: Identifier[755,766] name="readInitial"
  body[10]: ExpressionStatement[771,801]
    expression: CallExpression[771,800]
      callee: MemberExpression[771,782]
        object: Identifier[771,778] name="console"
        property: Identifier[779,782] name="log"
      arguments: CallExpression[783,799]
        callee: MemberExpression[783,794]
          object: Identifier[783,789] name="events"
          property: Identifier[790,794] name="join"
        arguments: Literal[795,798] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var events = [];
function effect() {
  events.push("effect");
}
function initial() {
  var local = void effect();
  return local;
}
function assigned() {
  var local = void (local = 3);
  return local;
}
function captured() {
  var local =
    void function () {
      local = 4;
    }();
  return local;
}
function parameter(local) {
  var local = void effect();
  return local;
}
function defaulted(local = 2) {
  var local = void effect();
  return local;
}
function loop() {
  for (var i = 0; i < 2; i++) {
    var local = void events.push(local);
    local = 5;
  }
  return local;
}
function readInitial() {
  var local = void read();
  function read() {
    events.push(local);
  }
  return local;
}
console.log(
  initial(),
  assigned(),
  captured(),
  parameter(2),
  defaulted(),
  loop(),
  readInitial()
);
console.log(events.join(","));
```

## prints {"mode":"minify"}: code

```
var events=[];function effect(){events.push("effect")}function initial(){var local=void effect();return local}function assigned(){var local=void(local=3);return local}function captured(){var local=void function(){local=4}();return local}function parameter(local){var local=void effect();return local}function defaulted(local=2){var local=void effect();return local}function loop(){for(var i=0;i<2;i++){var local=void events.push(local);local=5}return local}function readInitial(){var local=void read();function read(){events.push(local)}return local}console.log(initial(),assigned(),captured(),parameter(2),defaulted(),loop(),readInitial());console.log(events.join(","));
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"reduce_vars":true},"mangle":false}: code

```
var events=[];function effect(){events.push("effect")}function initial(){return void effect()}function assigned(){var local=void(local=3);return local}function captured(){var local=void function(){local=4}();return local}function parameter(local){return void effect()}function defaulted(local=2){return void effect()}function loop(){for(var i=0;i<2;i++){var local=void events.push(local);local=5}return local}function readInitial(){events.push(void 0)}console.log(initial(),assigned(),captured(),parameter(),defaulted(),loop(),readInitial());console.log(events.join(","));
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"reduce_vars":false},"mangle":false}: code

```
var events=[];function effect(){events.push("effect")}function initial(){return void effect()}function assigned(){var local=void(local=3);return local}function captured(){var local=void function(){local=4}();return local}function parameter(local){return void effect()}function defaulted(local=2){return void effect()}function loop(){for(var i=0;i<2;i++){var local=void events.push(local);local=5}return local}function readInitial(){events.push(void 0)}console.log(initial(),assigned(),captured(),parameter(),defaulted(),loop(),readInitial());console.log(events.join(","));
```

## prints {"mode":"copy"}: code

```
var events = [];
function effect() {
	events.push("effect");
}
function initial() {
	var local = void effect();
	return local;
}
function assigned() {
	var local = void (local = 3);
	return local;
}
function captured() {
	var local = void (function() {
		local = 4;
	})();
	return local;
}
function parameter(local) {
	var local = void effect();
	return local;
}
function defaulted(local = 2) {
	var local = void effect();
	return local;
}
function loop() {
	for (var i = 0; i < 2; i++) {
		var local = void events.push(local);
		local = 5;
	}
	return local;
}
function readInitial() {
	var local = void read();
	function read() {
		events.push(local);
	}
	return local;
}
console.log(initial(), assigned(), captured(), parameter(2), defaulted(), loop(), readInitial());
console.log(events.join(","));

```
