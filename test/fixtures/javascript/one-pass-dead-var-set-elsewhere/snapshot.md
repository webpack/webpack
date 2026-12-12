## tokenizes: tokens

```
comment[0,77|2,77|0,2]// function[78,86] name[87,91] ([91,92] name[92,96] )[96,97] {[98,99] if[101,103] ([104,105] num[105,106] )[106,107] for[108,111] ([112,113] var[113,116] name[117,121] name[122,124] name[125,129] )[129,130] ;[130,131] name[133,137] =[138,139] num[140,141] ;[141,142] while[144,149] ([150,151] num[151,152] )[152,153] for[154,157] ([158,159] var[159,162] name[163,166] in[167,169] name[170,174] )[174,175] ;[175,176] name[178,181] =[182,183] name[184,188] ;[188,189] return[191,197] string[198,204|199,203]="loop" ;[204,205] }[206,207] function[208,216] name[217,222] ([222,223] name[223,227] )[227,228] {[229,230] if[232,234] ([235,236] num[236,237] )[237,238] {[239,240] var[243,246] name[247,252] =[253,254] num[255,256] ;[256,257] for[260,263] ([264,265] ;[265,266] ;[266,267] )[267,268] ;[268,269] }[271,272] name[274,279] =[280,281] name[282,289] .[289,290] name[290,293] ([293,294] string[294,301|295,300]="value" )[301,302] ;[302,303] return[305,311] name[312,317] ==/!=/===/!==[318,321] name[322,331] ;[331,332] }[333,334] comment[335,404|337,404|335,337]// function[405,413] name[414,418] ([418,419] name[419,423] )[423,424] {[425,426] if[428,430] ([431,432] num[432,433] )[433,434] for[435,438] ([439,440] var[440,443] name[444,448] name[449,451] name[452,456] )[456,457] ;[457,458] name[460,464] =[465,466] num[467,468] ;[468,469] return[471,477] name[478,482] ;[482,483] }[484,485] function[486,494] name[495,503] ([503,504] )[504,505] {[506,507] if[509,511] ([512,513] num[513,514] )[514,515] for[516,519] ([520,521] var[521,524] name[525,530] name[531,533] [[534,535] ][535,536] )[536,537] ;[537,538] name[540,545] _=[546,548] num[549,550] ;[550,551] return[553,559] name[560,565] ;[565,566] }[567,568] function[569,577] name[578,585] ([585,586] )[586,587] {[588,589] if[591,593] ([594,595] num[595,596] )[596,597] for[598,601] ([602,603] var[603,606] name[607,612] name[613,615] [[616,617] ][617,618] )[618,619] ;[619,620] [[622,623] name[623,628] ][628,629] =[630,631] [[632,633] num[633,634] ][634,635] ;[635,636] return[638,644] typeof[645,651] name[652,657] ;[657,658] }[659,660] function[661,669] name[670,673] ([673,674] name[674,679] )[679,680] {[681,682] name[684,691] .[691,692] name[692,695] ([695,696] name[696,701] )[701,702] ;[702,703] }[704,705] name[706,713] .[713,714] name[714,717] ([717,718] name[718,722] ([722,723] [[723,724] num[724,725] ][725,726] )[726,727] ,[727,728] name[729,734] ([734,735] [[735,736] ][736,737] )[737,738] ,[738,739] name[740,744] ([744,745] [[745,746] ][746,747] )[747,748] ,[748,749] name[750,758] ([758,759] )[759,760] ,[760,761] name[762,769] ([769,770] )[770,771] )[771,772] ;[772,773] end=774
```

## parses: tree

```
Program[0,774] sourceType="module"
  body[0]: FunctionDeclaration[78,207]
    id: Identifier[87,91] name="loop"
    params: Identifier[92,96] name="list"
    body: BlockStatement[98,207]
      body[0]: IfStatement[101,131]
        test: Literal[105,106] value=0 raw="0"
        consequent: ForOfStatement[108,131]
          left: VariableDeclaration[113,121] kind="var"
            declarations: VariableDeclarator[117,121]
              id: Identifier[117,121] name="item"
          right: Identifier[125,129] name="list"
          body: EmptyStatement[130,131]
      body[1]: ExpressionStatement[133,142]
        expression: AssignmentExpression[133,141] operator="="
          left: Identifier[133,137] name="item"
          right: Literal[140,141] value=1 raw="1"
      body[2]: WhileStatement[144,176]
        test: Literal[151,152] value=0 raw="0"
        body: ForInStatement[154,176]
          left: VariableDeclaration[159,166] kind="var"
            declarations: VariableDeclarator[163,166]
              id: Identifier[163,166] name="key"
          right: Identifier[170,174] name="list"
          body: EmptyStatement[175,176]
      body[3]: ExpressionStatement[178,189]
        expression: AssignmentExpression[178,188] operator="="
          left: Identifier[178,181] name="key"
          right: Identifier[184,188] name="list"
      body[4]: ReturnStatement[191,205]
        argument: Literal[198,204] value="loop" raw="\"loop\""
  body[1]: FunctionDeclaration[208,334]
    id: Identifier[217,222] name="value"
    params: Identifier[223,227] name="list"
    body: BlockStatement[229,334]
      body[0]: IfStatement[232,272]
        test: Literal[236,237] value=0 raw="0"
        consequent: BlockStatement[239,272]
          body[0]: VariableDeclaration[243,257] kind="var"
            declarations: VariableDeclarator[247,256]
              id: Identifier[247,252] name="total"
              init: Literal[255,256] value=5 raw="5"
          body[1]: ForStatement[260,269]
            body: EmptyStatement[268,269]
      body[1]: ExpressionStatement[274,303]
        expression: AssignmentExpression[274,302] operator="="
          left: Identifier[274,279] name="total"
          right: CallExpression[282,302]
            callee: MemberExpression[282,293]
              object: Identifier[282,289] name="console"
              property: Identifier[290,293] name="log"
            arguments: Literal[294,301] value="value" raw="\"value\""
      body[2]: ReturnStatement[305,332]
        argument: BinaryExpression[312,331] operator="==="
          left: Identifier[312,317] name="total"
          right: Identifier[322,331] name="undefined"
  body[2]: FunctionDeclaration[405,485]
    id: Identifier[414,418] name="read"
    params: Identifier[419,423] name="list"
    body: BlockStatement[425,485]
      body[0]: IfStatement[428,458]
        test: Literal[432,433] value=0 raw="0"
        consequent: ForOfStatement[435,458]
          left: VariableDeclaration[440,448] kind="var"
            declarations: VariableDeclarator[444,448]
              id: Identifier[444,448] name="item"
          right: Identifier[452,456] name="list"
          body: EmptyStatement[457,458]
      body[1]: ExpressionStatement[460,469]
        expression: AssignmentExpression[460,468] operator="="
          left: Identifier[460,464] name="item"
          right: Literal[467,468] value=1 raw="1"
      body[2]: ReturnStatement[471,483]
        argument: Identifier[478,482] name="item"
  body[3]: FunctionDeclaration[486,568]
    id: Identifier[495,503] name="compound"
    body: BlockStatement[506,568]
      body[0]: IfStatement[509,538]
        test: Literal[513,514] value=0 raw="0"
        consequent: ForOfStatement[516,538]
          left: VariableDeclaration[521,530] kind="var"
            declarations: VariableDeclarator[525,530]
              id: Identifier[525,530] name="count"
          right: ArrayExpression[534,536]
          body: EmptyStatement[537,538]
      body[1]: ExpressionStatement[540,551]
        expression: AssignmentExpression[540,550] operator="+="
          left: Identifier[540,545] name="count"
          right: Literal[549,550] value=1 raw="1"
      body[2]: ReturnStatement[553,566]
        argument: Identifier[560,565] name="count"
  body[4]: FunctionDeclaration[569,660]
    id: Identifier[578,585] name="pattern"
    body: BlockStatement[588,660]
      body[0]: IfStatement[591,620]
        test: Literal[595,596] value=0 raw="0"
        consequent: ForOfStatement[598,620]
          left: VariableDeclaration[603,612] kind="var"
            declarations: VariableDeclarator[607,612]
              id: Identifier[607,612] name="first"
          right: ArrayExpression[616,618]
          body: EmptyStatement[619,620]
      body[1]: ExpressionStatement[622,636]
        expression: AssignmentExpression[622,635] operator="="
          left: ArrayPattern[622,629]
            elements: Identifier[623,628] name="first"
          right: ArrayExpression[632,635]
            elements: Literal[633,634] value=2 raw="2"
      body[2]: ReturnStatement[638,658]
        argument: UnaryExpression[645,657] prefix operator="typeof"
          argument: Identifier[652,657] name="first"
  body[5]: FunctionDeclaration[661,705]
    id: Identifier[670,673] name="run"
    params: Identifier[674,679] name="label"
    body: BlockStatement[681,705]
      body: ExpressionStatement[684,703]
        expression: CallExpression[684,702]
          callee: MemberExpression[684,695]
            object: Identifier[684,691] name="console"
            property: Identifier[692,695] name="log"
          arguments: Identifier[696,701] name="label"
  body[6]: ExpressionStatement[706,773]
    expression: CallExpression[706,772]
      callee: MemberExpression[706,717]
        object: Identifier[706,713] name="console"
        property: Identifier[714,717] name="log"
      arguments[0]: CallExpression[718,727]
        callee: Identifier[718,722] name="loop"
        arguments: ArrayExpression[723,726]
          elements: Literal[724,725] value=1 raw="1"
      arguments[1]: CallExpression[729,738]
        callee: Identifier[729,734] name="value"
        arguments: ArrayExpression[735,737]
      arguments[2]: CallExpression[740,748]
        callee: Identifier[740,744] name="read"
        arguments: ArrayExpression[745,747]
      arguments[3]: CallExpression[750,760]
        callee: Identifier[750,758] name="compound"
      arguments[4]: CallExpression[762,771]
        callee: Identifier[762,769] name="pattern"
```

## prints {"mode":"beautify"}: code

```
function loop(list) {
  if (0) for (var item of list) ;
  item = 1;
  while (0) for (var key in list) ;
  key = list;
  return "loop";
}
function value(list) {
  if (0) {
    var total = 5;
    for (;;) ;
  }
  total = console.log("value");
  return total === undefined;
}
function read(list) {
  if (0) for (var item of list) ;
  item = 1;
  return item;
}
function compound() {
  if (0) for (var count of []) ;
  count += 1;
  return count;
}
function pattern() {
  if (0) for (var first of []) ;
  [first] = [2];
  return typeof first;
}
function run(label) {
  console.log(label);
}
console.log(loop([1]), value([]), read([]), compound(), pattern());
```

## prints {"mode":"minify"}: code

```
function loop(list){if(0)for(var item of list);item=1;while(0)for(var key in list);key=list;return"loop"}function value(list){if(0){var total=5;for(;;);}total=console.log("value");return total===undefined}function read(list){if(0)for(var item of list);item=1;return item}function compound(){if(0)for(var count of[]);count+=1;return count}function pattern(){if(0)for(var first of[]);[first]=[2];return typeof first}function run(label){console.log(label)}console.log(loop([1]),value([]),read([]),compound(),pattern());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function loop(list){var key;return"loop"}function value(list){if(0)for(;;);return console.log("value")===void 0}function read(list){if(0)for(var item of list);return 1}function compound(){if(0)for(var count of[]);return count+=1}function pattern(){if(0)for(var first of[]);return[first]=[2],typeof first}function run(label){console.log(label)}console.log(loop(),value(),read([]),compound(),pattern());
```

## prints {"mode":"minify","compress":{}}: code

```
function loop(o){var n;return"loop"}function value(o){if(0)for(;;);return console.log("value")===void 0}function read(o){if(0)for(var t of o);return 1}function compound(){if(0)for(var o of[]);return o+=1}function pattern(){if(0)for(var o of[]);return[o]=[2],typeof o}function run(o){console.log(o)}console.log(loop(),value(),read([]),compound(),pattern());
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
function loop(list){var key;return"loop"}function value(list){if(0)for(;;);return console.log("value")===void 0}function read(list){if(0)for(var item of list);return 1}function compound(){if(0)for(var count of[]);return count+=1}function pattern(){if(0)for(var first of[]);return[first]=[2],typeof first}function run(label){console.log(label)}console.log(loop(),value(),read([]),compound(),pattern());
```

## prints {"mode":"copy"}: code

```
// Dead code declaring a `var` that elsewhere is only set goes with the sets.
function loop(list) {
	if (0) for (var item of list);
	item = 1;
	while (0) for (var key in list);
	key = list;
	return "loop";
}
function value(list) {
	if (0) {
		var total = 5;
		for (;;);
	}
	total = console.log("value");
	return total === undefined;
}
// A read, a compound write or a destructuring keeps the declaration.
function read(list) {
	if (0) for (var item of list);
	item = 1;
	return item;
}
function compound() {
	if (0) for (var count of []);
	count += 1;
	return count;
}
function pattern() {
	if (0) for (var first of []);
	[first] = [2];
	return typeof first;
}
function run(label) {
	console.log(label);
}
console.log(loop([1]), value([]), read([]), compound(), pattern());

```
