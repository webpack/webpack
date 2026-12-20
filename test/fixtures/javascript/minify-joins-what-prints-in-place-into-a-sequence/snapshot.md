## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] {[20,21] name[24,29] ([29,30] )[30,31] ;[31,32] }[34,35] return[37,43] num[44,45] ;[45,46] }[47,48] function[49,57] name[58,63] ([63,64] )[64,65] {[66,67] name[69,74] ([74,75] )[75,76] ;[76,77] {[79,80] name[83,89] ([89,90] )[90,91] ;[91,92] }[94,95] }[96,97] function[98,106] name[107,111] ([111,112] )[112,113] {[114,115] if[117,119] ([120,121] num[121,122] )[122,123] {[124,125] name[128,133] ([133,134] )[134,135] ;[135,136] }[138,139] return[141,147] num[148,149] ;[149,150] }[151,152] function[153,161] name[162,170] ([170,171] )[171,172] {[173,174] try[176,179] {[180,181] }[183,184] finally[185,192] {[193,194] name[197,202] ([202,203] )[203,204] ;[204,205] }[207,208] return[210,216] num[217,218] ;[218,219] }[220,221] function[222,230] name[231,237] ([237,238] name[238,245] )[245,246] {[247,248] name[250,255] ([255,256] )[256,257] ;[257,258] while[260,265] ([266,267] name[267,274] .[274,275] name[275,279] )[279,280] break[281,286] ;[286,287] name[289,295] ([295,296] )[296,297] ;[297,298] }[299,300] function[301,309] name[310,317] ([317,318] name[318,325] )[325,326] {[327,328] name[330,335] ([335,336] )[336,337] ;[337,338] for[340,343] ([344,345] name[345,351] ([351,352] )[352,353] ;[353,354] name[355,362] .[362,363] name[363,367] ;[367,368] )[369,370] break[371,376] ;[376,377] return[379,385] num[386,387] ;[387,388] }[389,390] function[391,399] name[400,407] ([407,408] )[408,409] {[410,411] name[413,418] ([418,419] )[419,420] ;[420,421] name[423,428] :[428,429] for[430,433] ([434,435] ;[435,436] ;[436,437] )[437,438] break[439,444] name[445,450] ;[450,451] }[452,453] function[454,462] name[463,469] ([469,470] )[470,471] {[472,473] {[475,476] name[479,482] name[483,488] =[489,490] name[491,496] ([496,497] )[497,498] ;[498,499] name[502,507] ([507,508] )[508,509] ;[509,510] }[512,513] name[515,521] ([521,522] )[522,523] ;[523,524] }[525,526] function[527,535] name[536,541] ([541,542] )[542,543] {[544,545] name[547,554] .[554,555] name[555,558] ([558,559] string[559,566|560,565]="first" )[566,567] ;[567,568] return[570,576] function[577,585] ([586,587] )[587,588] {[589,590] }[590,591] ;[591,592] }[593,594] function[595,603] name[604,610] ([610,611] )[611,612] {[613,614] name[616,623] .[623,624] name[624,627] ([627,628] string[628,636|629,635]="second" )[636,637] ;[637,638] }[639,640] name[641,648] .[648,649] name[649,652] ([652,653] name[653,658] ([658,659] )[659,660] ,[660,661] name[662,667] ([667,668] )[668,669] ,[669,670] name[671,675] ([675,676] )[676,677] ,[677,678] name[679,687] ([687,688] )[688,689] ,[689,690] name[691,697] ([697,698] {[698,699] }[699,700] )[700,701] ,[701,702] name[703,710] ([710,711] {[711,712] }[712,713] )[713,714] ,[714,715] name[716,723] ([723,724] )[724,725] ,[725,726] name[727,733] ([733,734] )[734,735] )[735,736] ;[736,737] end=738
```

## parses: tree

```
Program[0,738] sourceType="module"
  body[0]: FunctionDeclaration[0,48]
    id: Identifier[9,14] name="block"
    body: BlockStatement[17,48]
      body[0]: BlockStatement[20,35]
        body: ExpressionStatement[24,32]
          expression: CallExpression[24,31]
            callee: Identifier[24,29] name="first"
      body[1]: ReturnStatement[37,46]
        argument: Literal[44,45] value=1 raw="1"
  body[1]: FunctionDeclaration[49,97]
    id: Identifier[58,63] name="after"
    body: BlockStatement[66,97]
      body[0]: ExpressionStatement[69,77]
        expression: CallExpression[69,76]
          callee: Identifier[69,74] name="first"
      body[1]: BlockStatement[79,95]
        body: ExpressionStatement[83,92]
          expression: CallExpression[83,91]
            callee: Identifier[83,89] name="second"
  body[2]: FunctionDeclaration[98,152]
    id: Identifier[107,111] name="kept"
    body: BlockStatement[114,152]
      body[0]: IfStatement[117,139]
        test: Literal[121,122] value=1 raw="1"
        consequent: BlockStatement[124,139]
          body: ExpressionStatement[128,136]
            expression: CallExpression[128,135]
              callee: Identifier[128,133] name="first"
      body[1]: ReturnStatement[141,150]
        argument: Literal[148,149] value=2 raw="2"
  body[3]: FunctionDeclaration[153,221]
    id: Identifier[162,170] name="finished"
    body: BlockStatement[173,221]
      body[0]: TryStatement[176,208]
        block: BlockStatement[180,184]
        finalizer: BlockStatement[193,208]
          body: ExpressionStatement[197,205]
            expression: CallExpression[197,204]
              callee: Identifier[197,202] name="first"
      body[1]: ReturnStatement[210,219]
        argument: Literal[217,218] value=3 raw="3"
  body[4]: FunctionDeclaration[222,300]
    id: Identifier[231,237] name="tested"
    params: Identifier[238,245] name="options"
    body: BlockStatement[247,300]
      body[0]: ExpressionStatement[250,258]
        expression: CallExpression[250,257]
          callee: Identifier[250,255] name="first"
      body[1]: WhileStatement[260,287]
        test: MemberExpression[267,279]
          object: Identifier[267,274] name="options"
          property: Identifier[275,279] name="read"
        body: BreakStatement[281,287]
      body[2]: ExpressionStatement[289,298]
        expression: CallExpression[289,297]
          callee: Identifier[289,295] name="second"
  body[5]: FunctionDeclaration[301,390]
    id: Identifier[310,317] name="started"
    params: Identifier[318,325] name="options"
    body: BlockStatement[327,390]
      body[0]: ExpressionStatement[330,338]
        expression: CallExpression[330,337]
          callee: Identifier[330,335] name="first"
      body[1]: ForStatement[340,377]
        init: CallExpression[345,353]
          callee: Identifier[345,351] name="second"
        test: MemberExpression[355,367]
          object: Identifier[355,362] name="options"
          property: Identifier[363,367] name="read"
        body: BreakStatement[371,377]
      body[2]: ReturnStatement[379,388]
        argument: Literal[386,387] value=4 raw="4"
  body[6]: FunctionDeclaration[391,453]
    id: Identifier[400,407] name="labeled"
    body: BlockStatement[410,453]
      body[0]: ExpressionStatement[413,421]
        expression: CallExpression[413,420]
          callee: Identifier[413,418] name="first"
      body[1]: LabeledStatement[423,451]
        label: Identifier[423,428] name="outer"
        body: ForStatement[430,451]
          body: BreakStatement[439,451]
            label: Identifier[445,450] name="outer"
  body[7]: FunctionDeclaration[454,526]
    id: Identifier[463,469] name="scoped"
    body: BlockStatement[472,526]
      body[0]: BlockStatement[475,513]
        body[0]: VariableDeclaration[479,499] kind="let"
          declarations: VariableDeclarator[483,498]
            id: Identifier[483,488] name="value"
            init: CallExpression[491,498]
              callee: Identifier[491,496] name="first"
        body[1]: ExpressionStatement[502,510]
          expression: CallExpression[502,509]
            callee: Identifier[502,507] name="value"
      body[1]: ExpressionStatement[515,524]
        expression: CallExpression[515,523]
          callee: Identifier[515,521] name="second"
  body[8]: FunctionDeclaration[527,594]
    id: Identifier[536,541] name="first"
    body: BlockStatement[544,594]
      body[0]: ExpressionStatement[547,568]
        expression: CallExpression[547,567]
          callee: MemberExpression[547,558]
            object: Identifier[547,554] name="console"
            property: Identifier[555,558] name="log"
          arguments: Literal[559,566] value="first" raw="\"first\""
      body[1]: ReturnStatement[570,592]
        argument: FunctionExpression[577,591]
          body: BlockStatement[589,591]
  body[9]: FunctionDeclaration[595,640]
    id: Identifier[604,610] name="second"
    body: BlockStatement[613,640]
      body: ExpressionStatement[616,638]
        expression: CallExpression[616,637]
          callee: MemberExpression[616,627]
            object: Identifier[616,623] name="console"
            property: Identifier[624,627] name="log"
          arguments: Literal[628,636] value="second" raw="\"second\""
  body[10]: ExpressionStatement[641,737]
    expression: CallExpression[641,736]
      callee: MemberExpression[641,652]
        object: Identifier[641,648] name="console"
        property: Identifier[649,652] name="log"
      arguments[0]: CallExpression[653,660]
        callee: Identifier[653,658] name="block"
      arguments[1]: CallExpression[662,669]
        callee: Identifier[662,667] name="after"
      arguments[2]: CallExpression[671,677]
        callee: Identifier[671,675] name="kept"
      arguments[3]: CallExpression[679,689]
        callee: Identifier[679,687] name="finished"
      arguments[4]: CallExpression[691,701]
        callee: Identifier[691,697] name="tested"
        arguments: ObjectExpression[698,700]
      arguments[5]: CallExpression[703,714]
        callee: Identifier[703,710] name="started"
        arguments: ObjectExpression[711,713]
      arguments[6]: CallExpression[716,725]
        callee: Identifier[716,723] name="labeled"
      arguments[7]: CallExpression[727,735]
        callee: Identifier[727,733] name="scoped"
```

## prints {"mode":"beautify"}: code

```
function block() {
  {
    first();
  }
  return 1;
}
function after() {
  first();
  {
    second();
  }
}
function kept() {
  if (1) {
    first();
  }
  return 2;
}
function finished() {
  try {} finally {
    first();
  }
  return 3;
}
function tested(options) {
  first();
  while (options.read) break;
  second();
}
function started(options) {
  first();
  for (second(); options.read;) break;
  return 4;
}
function labeled() {
  first();
  outer: for (;;) break outer;
}
function scoped() {
  {
    let value = first();
    value();
  }
  second();
}
function first() {
  console.log("first");
  return function () {};
}
function second() {
  console.log("second");
}
console.log(
  block(),
  after(),
  kept(),
  finished(),
  tested({}),
  started({}),
  labeled(),
  scoped()
);
```

## prints {"mode":"minify"}: code

```
function block(){{first()}return 1}function after(){first();{second()}}function kept(){if(1){first()}return 2}function finished(){try{}finally{first()}return 3}function tested(options){first();while(options.read)break;second()}function started(options){first();for(second();options.read;)break;return 4}function labeled(){first();outer:for(;;)break outer}function scoped(){{let value=first();value()}second()}function first(){console.log("first");return function(){}}function second(){console.log("second")}console.log(block(),after(),kept(),finished(),tested({}),started({}),labeled(),scoped());
```

## prints {"mode":"minify","mangle":false}: code

```
function block(){return first(),1}function after(){first(),second()}function kept(){return first(),2}function finished(){return first(),3}function tested(options){first(),options.read,second()}function started(options){return first(),second(),options.read,4}function labeled(){first()}function scoped(){first()(),second()}function first(){return console.log("first"),function(){}}function second(){console.log("second")}console.log(block(),after(),kept(),finished(),tested({}),started({}),labeled(),scoped());
```

## prints {"mode":"copy"}: code

```
function block() {
	{
		first();
	}
	return 1;
}
function after() {
	first();
	{
		second();
	}
}
function kept() {
	if (1) {
		first();
	}
	return 2;
}
function finished() {
	try {
	} finally {
		first();
	}
	return 3;
}
function tested(options) {
	first();
	while (options.read) break;
	second();
}
function started(options) {
	first();
	for (second(); options.read; ) break;
	return 4;
}
function labeled() {
	first();
	outer: for (;;) break outer;
}
function scoped() {
	{
		let value = first();
		value();
	}
	second();
}
function first() {
	console.log("first");
	return function () {};
}
function second() {
	console.log("second");
}
console.log(block(), after(), kept(), finished(), tested({}), started({}), labeled(), scoped());

```
