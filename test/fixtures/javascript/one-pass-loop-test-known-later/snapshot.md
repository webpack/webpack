## tokenizes: tokens

```
comment[0,73|2,73|0,2]// comment[74,135|76,135|74,76]// function[136,144] name[145,153] ([153,154] )[154,155] {[156,157] var[159,162] name[163,170] =[171,172] num[173,174] ;[174,175] while[177,182] ([183,184] name[184,191] )[191,192] name[193,200] .[200,201] name[201,204] ([204,205] string[205,212|206,211]="never" )[212,213] ;[213,214] name[216,223] .[223,224] name[224,227] ([227,228] string[228,238|229,237]="constant" )[238,239] ;[239,240] }[241,242] name[243,251] ([251,252] )[252,253] ;[253,254] function[255,263] name[264,269] ([269,270] )[270,271] {[272,273] var[275,278] name[279,286] ;[286,287] for[289,292] ([293,294] ;[294,295] name[296,303] ;[303,304] )[305,306] name[307,314] .[314,315] name[315,318] ([318,319] string[319,326|320,325]="never" )[326,327] ;[327,328] name[330,337] .[337,338] name[338,341] ([341,342] string[342,349|343,348]="unset" )[349,350] ;[350,351] }[352,353] name[354,359] ([359,360] )[360,361] ;[361,362] function[363,371] name[372,379] ([379,380] )[380,381] {[382,383] var[385,388] name[389,396] ;[396,397] name[399,404] :[404,405] while[406,411] ([412,413] name[413,420] )[420,421] {[422,423] name[426,433] .[433,434] name[434,437] ([437,438] string[438,445|439,444]="never" )[445,446] ;[446,447] break[450,455] name[456,461] ;[461,462] }[464,465] name[467,474] .[474,475] name[475,478] ([478,479] string[479,488|480,487]="labeled" )[488,489] ;[489,490] }[491,492] name[493,500] ([500,501] )[501,502] ;[502,503] comment[504,568|506,568|504,506]// function[569,577] name[578,581] ([581,582] )[582,583] {[584,585] var[587,590] name[591,596] =[597,598] num[599,600] ;[600,601] name[603,608] =[609,610] num[611,612] ;[612,613] while[615,620] ([621,622] name[622,627] )[627,628] name[629,634] ++/--[634,636] ;[636,637] var[639,642] name[643,650] =[651,652] num[653,654] ;[654,655] while[657,662] ([663,664] name[664,671] )[671,672] name[673,680] =[681,682] num[683,684] ;[684,685] name[687,694] .[694,695] name[695,698] ([698,699] string[699,704|700,703]="set" ,[704,705] name[706,713] )[713,714] ;[714,715] }[716,717] name[718,721] ([721,722] )[722,723] ;[723,724] function[725,733] name[734,742] ([742,743] )[743,744] {[745,746] var[748,751] name[752,759] ;[759,760] while[762,767] ([768,769] name[769,776] )[776,777] var[778,781] name[782,786] =[787,788] num[789,790] ;[790,791] name[793,800] .[800,801] name[801,804] ([804,805] string[805,815|806,814]="hoisting" ,[815,816] name[817,821] )[821,822] ;[822,823] }[824,825] name[826,834] ([834,835] )[835,836] ;[836,837] end=838
```

## parses: tree

```
Program[0,838] sourceType="module"
  body[0]: FunctionDeclaration[136,242]
    id: Identifier[145,153] name="constant"
    body: BlockStatement[156,242]
      body[0]: VariableDeclaration[159,175] kind="var"
        declarations: VariableDeclarator[163,174]
          id: Identifier[163,170] name="running"
          init: Literal[173,174] value=0 raw="0"
      body[1]: WhileStatement[177,214]
        test: Identifier[184,191] name="running"
        body: ExpressionStatement[193,214]
          expression: CallExpression[193,213]
            callee: MemberExpression[193,204]
              object: Identifier[193,200] name="console"
              property: Identifier[201,204] name="log"
            arguments: Literal[205,212] value="never" raw="\"never\""
      body[2]: ExpressionStatement[216,240]
        expression: CallExpression[216,239]
          callee: MemberExpression[216,227]
            object: Identifier[216,223] name="console"
            property: Identifier[224,227] name="log"
          arguments: Literal[228,238] value="constant" raw="\"constant\""
  body[1]: ExpressionStatement[243,254]
    expression: CallExpression[243,253]
      callee: Identifier[243,251] name="constant"
  body[2]: FunctionDeclaration[255,353]
    id: Identifier[264,269] name="unset"
    body: BlockStatement[272,353]
      body[0]: VariableDeclaration[275,287] kind="var"
        declarations: VariableDeclarator[279,286]
          id: Identifier[279,286] name="running"
      body[1]: ForStatement[289,328]
        test: Identifier[296,303] name="running"
        body: ExpressionStatement[307,328]
          expression: CallExpression[307,327]
            callee: MemberExpression[307,318]
              object: Identifier[307,314] name="console"
              property: Identifier[315,318] name="log"
            arguments: Literal[319,326] value="never" raw="\"never\""
      body[2]: ExpressionStatement[330,351]
        expression: CallExpression[330,350]
          callee: MemberExpression[330,341]
            object: Identifier[330,337] name="console"
            property: Identifier[338,341] name="log"
          arguments: Literal[342,349] value="unset" raw="\"unset\""
  body[3]: ExpressionStatement[354,362]
    expression: CallExpression[354,361]
      callee: Identifier[354,359] name="unset"
  body[4]: FunctionDeclaration[363,492]
    id: Identifier[372,379] name="labeled"
    body: BlockStatement[382,492]
      body[0]: VariableDeclaration[385,397] kind="var"
        declarations: VariableDeclarator[389,396]
          id: Identifier[389,396] name="running"
      body[1]: LabeledStatement[399,465]
        label: Identifier[399,404] name="outer"
        body: WhileStatement[406,465]
          test: Identifier[413,420] name="running"
          body: BlockStatement[422,465]
            body[0]: ExpressionStatement[426,447]
              expression: CallExpression[426,446]
                callee: MemberExpression[426,437]
                  object: Identifier[426,433] name="console"
                  property: Identifier[434,437] name="log"
                arguments: Literal[438,445] value="never" raw="\"never\""
            body[1]: BreakStatement[450,462]
              label: Identifier[456,461] name="outer"
      body[2]: ExpressionStatement[467,490]
        expression: CallExpression[467,489]
          callee: MemberExpression[467,478]
            object: Identifier[467,474] name="console"
            property: Identifier[475,478] name="log"
          arguments: Literal[479,488] value="labeled" raw="\"labeled\""
  body[5]: ExpressionStatement[493,503]
    expression: CallExpression[493,502]
      callee: Identifier[493,500] name="labeled"
  body[6]: FunctionDeclaration[569,717]
    id: Identifier[578,581] name="set"
    body: BlockStatement[584,717]
      body[0]: VariableDeclaration[587,601] kind="var"
        declarations: VariableDeclarator[591,600]
          id: Identifier[591,596] name="count"
          init: Literal[599,600] value=2 raw="2"
      body[1]: ExpressionStatement[603,613]
        expression: AssignmentExpression[603,612] operator="="
          left: Identifier[603,608] name="count"
          right: Literal[611,612] value=0 raw="0"
      body[2]: WhileStatement[615,637]
        test: Identifier[622,627] name="count"
        body: ExpressionStatement[629,637]
          expression: UpdateExpression[629,636] operator="--"
            argument: Identifier[629,634] name="count"
      body[3]: VariableDeclaration[639,655] kind="var"
        declarations: VariableDeclarator[643,654]
          id: Identifier[643,650] name="running"
          init: Literal[653,654] value=1 raw="1"
      body[4]: WhileStatement[657,685]
        test: Identifier[664,671] name="running"
        body: ExpressionStatement[673,685]
          expression: AssignmentExpression[673,684] operator="="
            left: Identifier[673,680] name="running"
            right: Literal[683,684] value=0 raw="0"
      body[5]: ExpressionStatement[687,715]
        expression: CallExpression[687,714]
          callee: MemberExpression[687,698]
            object: Identifier[687,694] name="console"
            property: Identifier[695,698] name="log"
          arguments[0]: Literal[699,704] value="set" raw="\"set\""
          arguments[1]: Identifier[706,713] name="running"
  body[7]: ExpressionStatement[718,724]
    expression: CallExpression[718,723]
      callee: Identifier[718,721] name="set"
  body[8]: FunctionDeclaration[725,825]
    id: Identifier[734,742] name="hoisting"
    body: BlockStatement[745,825]
      body[0]: VariableDeclaration[748,760] kind="var"
        declarations: VariableDeclarator[752,759]
          id: Identifier[752,759] name="running"
      body[1]: WhileStatement[762,791]
        test: Identifier[769,776] name="running"
        body: VariableDeclaration[778,791] kind="var"
          declarations: VariableDeclarator[782,790]
            id: Identifier[782,786] name="seen"
            init: Literal[789,790] value=1 raw="1"
      body[2]: ExpressionStatement[793,823]
        expression: CallExpression[793,822]
          callee: MemberExpression[793,804]
            object: Identifier[793,800] name="console"
            property: Identifier[801,804] name="log"
          arguments[0]: Literal[805,815] value="hoisting" raw="\"hoisting\""
          arguments[1]: Identifier[817,821] name="seen"
  body[9]: ExpressionStatement[826,837]
    expression: CallExpression[826,836]
      callee: Identifier[826,834] name="hoisting"
```

## prints {"mode":"beautify"}: code

```
function constant() {
  var running = 0;
  while (running) console.log("never");
  console.log("constant");
}
constant();
function unset() {
  var running;
  for (;running;) console.log("never");
  console.log("unset");
}
unset();
function labeled() {
  var running;
  outer: while (running) {
    console.log("never");
    break outer;
  }
  console.log("labeled");
}
labeled();
function set() {
  var count = 2;
  count = 0;
  while (count) count--;
  var running = 1;
  while (running) running = 0;
  console.log("set", running);
}
set();
function hoisting() {
  var running;
  while (running) var seen = 1;
  console.log("hoisting", seen);
}
hoisting();
```

## prints {"mode":"minify"}: code

```
function constant(){var running=0;while(running)console.log("never");console.log("constant")}constant();function unset(){var running;for(;running;)console.log("never");console.log("unset")}unset();function labeled(){var running;outer:while(running){console.log("never");break outer}console.log("labeled")}labeled();function set(){var count=2;count=0;while(count)count--;var running=1;while(running)running=0;console.log("set",running)}set();function hoisting(){var running;while(running)var seen=1;console.log("hoisting",seen)}hoisting();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("constant"),console.log("unset"),console.log("labeled");for(var count=0;count;)count--;for(var running=1;running;)running=0;console.log("set",running),console.log("hoisting",void 0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function constant(){console.log("constant")}constant();function unset(){console.log("unset")}unset();function labeled(){console.log("labeled")}labeled();function set(){for(var count=0;count;)count--;for(var running=1;running;)running=0;console.log("set",running)}set();function hoisting(){console.log("hoisting",void 0)}hoisting();
```

## prints {"mode":"copy"}: code

```
// A loop whose test reads a constant or a `var` nothing sets, known once
// the walk is done, never runs, as an `if` reading one does.
function constant() {
	var running = 0;
	while (running) console.log("never");
	console.log("constant");
}
constant();
function unset() {
	var running;
	for (; running; ) console.log("never");
	console.log("unset");
}
unset();
function labeled() {
	var running;
	outer: while (running) {
		console.log("never");
		break outer;
	}
	console.log("labeled");
}
labeled();
// One whose test is set, or whose body declares a `var`, stays.
function set() {
	var count = 2;
	count = 0;
	while (count) count--;
	var running = 1;
	while (running) running = 0;
	console.log("set", running);
}
set();
function hoisting() {
	var running;
	while (running) var seen = 1;
	console.log("hoisting", seen);
}
hoisting();

```
