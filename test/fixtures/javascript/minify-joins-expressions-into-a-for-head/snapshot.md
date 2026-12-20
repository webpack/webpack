## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,23] )[23,24] {[25,26] name[28,33] ([33,34] )[34,35] ;[35,36] name[38,44] ([44,45] )[45,46] ;[46,47] for[49,52] ([53,54] ;[54,55] name[56,63] .[63,64] name[64,69] </>/<=/>=[70,71] num[72,73] ;[73,74] )[75,76] name[77,84] .[84,85] name[85,90] ++/--[90,92] ;[92,93] return[95,101] name[102,109] .[109,110] name[110,115] ;[115,116] }[117,118] function[119,127] name[128,135] ([135,136] name[136,143] )[143,144] {[145,146] name[148,153] ([153,154] )[154,155] ;[155,156] for[158,161] ([162,163] name[163,169] ([169,170] )[170,171] ;[171,172] name[173,180] .[180,181] name[181,186] </>/<=/>=[187,188] num[189,190] ;[190,191] )[192,193] name[194,201] .[201,202] name[202,207] ++/--[207,209] ;[209,210] return[212,218] name[219,226] .[226,227] name[227,232] ;[232,233] }[234,235] function[236,244] name[245,252] ([252,253] name[253,260] )[260,261] {[262,263] name[265,270] ([270,271] )[271,272] ;[272,273] for[275,278] ([279,280] var[280,283] name[284,290] =[291,292] num[293,294] ;[294,295] name[296,303] .[303,304] name[304,309] </>/<=/>=[310,311] num[312,313] ;[313,314] )[315,316] name[317,324] .[324,325] name[325,330] ++/--[330,332] ;[332,333] return[335,341] name[342,349] .[349,350] name[350,355] ;[355,356] }[357,358] function[359,367] name[368,373] ([373,374] name[374,381] )[381,382] {[383,384] name[386,391] ([391,392] string[392,396|393,395]="in" )[396,397] ;[397,398] name[400,406] ([406,407] )[407,408] ;[408,409] for[411,414] ([415,416] ;[416,417] name[418,425] .[425,426] name[426,431] </>/<=/>=[432,433] num[434,435] ;[435,436] )[437,438] name[439,446] .[446,447] name[447,452] ++/--[452,454] ;[454,455] return[457,463] name[464,471] .[471,472] name[472,477] ;[477,478] }[479,480] function[481,489] name[490,495] ([495,496] name[496,501] )[501,502] {[503,504] name[506,513] .[513,514] name[514,517] ([517,518] string[518,525|519,524]="first" ,[525,526] name[527,532] )[532,533] ;[533,534] }[535,536] function[537,545] name[546,552] ([552,553] )[553,554] {[555,556] name[558,565] .[565,566] name[566,569] ([569,570] string[570,578|571,577]="second" )[578,579] ;[579,580] }[581,582] name[583,590] .[590,591] name[591,594] ([594,595] name[595,601] ([601,602] {[602,603] name[604,609] :[609,610] num[611,612] }[613,614] )[614,615] ,[615,616] name[617,624] ([624,625] {[625,626] name[627,632] :[632,633] num[634,635] }[636,637] )[637,638] ,[638,639] name[640,647] ([647,648] {[648,649] name[650,655] :[655,656] num[657,658] }[659,660] )[660,661] ,[661,662] name[663,668] ([668,669] {[669,670] name[671,676] :[676,677] num[678,679] }[680,681] )[681,682] )[682,683] ;[683,684] end=685
```

## parses: tree

```
Program[0,685] sourceType="module"
  body[0]: FunctionDeclaration[0,118]
    id: Identifier[9,15] name="joined"
    params: Identifier[16,23] name="options"
    body: BlockStatement[25,118]
      body[0]: ExpressionStatement[28,36]
        expression: CallExpression[28,35]
          callee: Identifier[28,33] name="first"
      body[1]: ExpressionStatement[38,47]
        expression: CallExpression[38,46]
          callee: Identifier[38,44] name="second"
      body[2]: ForStatement[49,93]
        test: BinaryExpression[56,73] operator="<"
          left: MemberExpression[56,69]
            object: Identifier[56,63] name="options"
            property: Identifier[64,69] name="count"
          right: Literal[72,73] value=2 raw="2"
        body: ExpressionStatement[77,93]
          expression: UpdateExpression[77,92] operator="++"
            argument: MemberExpression[77,90]
              object: Identifier[77,84] name="options"
              property: Identifier[85,90] name="count"
      body[3]: ReturnStatement[95,116]
        argument: MemberExpression[102,115]
          object: Identifier[102,109] name="options"
          property: Identifier[110,115] name="count"
  body[1]: FunctionDeclaration[119,235]
    id: Identifier[128,135] name="started"
    params: Identifier[136,143] name="options"
    body: BlockStatement[145,235]
      body[0]: ExpressionStatement[148,156]
        expression: CallExpression[148,155]
          callee: Identifier[148,153] name="first"
      body[1]: ForStatement[158,210]
        init: CallExpression[163,171]
          callee: Identifier[163,169] name="second"
        test: BinaryExpression[173,190] operator="<"
          left: MemberExpression[173,186]
            object: Identifier[173,180] name="options"
            property: Identifier[181,186] name="count"
          right: Literal[189,190] value=3 raw="3"
        body: ExpressionStatement[194,210]
          expression: UpdateExpression[194,209] operator="++"
            argument: MemberExpression[194,207]
              object: Identifier[194,201] name="options"
              property: Identifier[202,207] name="count"
      body[2]: ReturnStatement[212,233]
        argument: MemberExpression[219,232]
          object: Identifier[219,226] name="options"
          property: Identifier[227,232] name="count"
  body[2]: FunctionDeclaration[236,358]
    id: Identifier[245,252] name="dropped"
    params: Identifier[253,260] name="options"
    body: BlockStatement[262,358]
      body[0]: ExpressionStatement[265,273]
        expression: CallExpression[265,272]
          callee: Identifier[265,270] name="first"
      body[1]: ForStatement[275,333]
        init: VariableDeclaration[280,294] kind="var"
          declarations: VariableDeclarator[284,294]
            id: Identifier[284,290] name="unused"
            init: Literal[293,294] value=0 raw="0"
        test: BinaryExpression[296,313] operator="<"
          left: MemberExpression[296,309]
            object: Identifier[296,303] name="options"
            property: Identifier[304,309] name="count"
          right: Literal[312,313] value=4 raw="4"
        body: ExpressionStatement[317,333]
          expression: UpdateExpression[317,332] operator="++"
            argument: MemberExpression[317,330]
              object: Identifier[317,324] name="options"
              property: Identifier[325,330] name="count"
      body[2]: ReturnStatement[335,356]
        argument: MemberExpression[342,355]
          object: Identifier[342,349] name="options"
          property: Identifier[350,355] name="count"
  body[3]: FunctionDeclaration[359,480]
    id: Identifier[368,373] name="apart"
    params: Identifier[374,381] name="options"
    body: BlockStatement[383,480]
      body[0]: ExpressionStatement[386,398]
        expression: CallExpression[386,397]
          callee: Identifier[386,391] name="first"
          arguments: Literal[392,396] value="in" raw="\"in\""
      body[1]: ExpressionStatement[400,409]
        expression: CallExpression[400,408]
          callee: Identifier[400,406] name="second"
      body[2]: ForStatement[411,455]
        test: BinaryExpression[418,435] operator="<"
          left: MemberExpression[418,431]
            object: Identifier[418,425] name="options"
            property: Identifier[426,431] name="count"
          right: Literal[434,435] value=5 raw="5"
        body: ExpressionStatement[439,455]
          expression: UpdateExpression[439,454] operator="++"
            argument: MemberExpression[439,452]
              object: Identifier[439,446] name="options"
              property: Identifier[447,452] name="count"
      body[3]: ReturnStatement[457,478]
        argument: MemberExpression[464,477]
          object: Identifier[464,471] name="options"
          property: Identifier[472,477] name="count"
  body[4]: FunctionDeclaration[481,536]
    id: Identifier[490,495] name="first"
    params: Identifier[496,501] name="value"
    body: BlockStatement[503,536]
      body: ExpressionStatement[506,534]
        expression: CallExpression[506,533]
          callee: MemberExpression[506,517]
            object: Identifier[506,513] name="console"
            property: Identifier[514,517] name="log"
          arguments[0]: Literal[518,525] value="first" raw="\"first\""
          arguments[1]: Identifier[527,532] name="value"
  body[5]: FunctionDeclaration[537,582]
    id: Identifier[546,552] name="second"
    body: BlockStatement[555,582]
      body: ExpressionStatement[558,580]
        expression: CallExpression[558,579]
          callee: MemberExpression[558,569]
            object: Identifier[558,565] name="console"
            property: Identifier[566,569] name="log"
          arguments: Literal[570,578] value="second" raw="\"second\""
  body[6]: ExpressionStatement[583,684]
    expression: CallExpression[583,683]
      callee: MemberExpression[583,594]
        object: Identifier[583,590] name="console"
        property: Identifier[591,594] name="log"
      arguments[0]: CallExpression[595,615]
        callee: Identifier[595,601] name="joined"
        arguments: ObjectExpression[602,614]
          properties: Property[604,612] kind="init"
            key: Identifier[604,609] name="count"
            value: Literal[611,612] value=0 raw="0"
      arguments[1]: CallExpression[617,638]
        callee: Identifier[617,624] name="started"
        arguments: ObjectExpression[625,637]
          properties: Property[627,635] kind="init"
            key: Identifier[627,632] name="count"
            value: Literal[634,635] value=0 raw="0"
      arguments[2]: CallExpression[640,661]
        callee: Identifier[640,647] name="dropped"
        arguments: ObjectExpression[648,660]
          properties: Property[650,658] kind="init"
            key: Identifier[650,655] name="count"
            value: Literal[657,658] value=0 raw="0"
      arguments[3]: CallExpression[663,682]
        callee: Identifier[663,668] name="apart"
        arguments: ObjectExpression[669,681]
          properties: Property[671,679] kind="init"
            key: Identifier[671,676] name="count"
            value: Literal[678,679] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function joined(options) {
  first();
  second();
  for (;options.count < 2;) options.count++;
  return options.count;
}
function started(options) {
  first();
  for (second(); options.count < 3;) options.count++;
  return options.count;
}
function dropped(options) {
  first();
  for (var unused = 0; options.count < 4;) options.count++;
  return options.count;
}
function apart(options) {
  first("in");
  second();
  for (;options.count < 5;) options.count++;
  return options.count;
}
function first(value) {
  console.log("first", value);
}
function second() {
  console.log("second");
}
console.log(
  joined({ count: 0 }),
  started({ count: 0 }),
  dropped({ count: 0 }),
  apart({ count: 0 })
);
```

## prints {"mode":"minify"}: code

```
function joined(options){first();second();for(;options.count<2;)options.count++;return options.count}function started(options){first();for(second();options.count<3;)options.count++;return options.count}function dropped(options){first();for(var unused=0;options.count<4;)options.count++;return options.count}function apart(options){first("in");second();for(;options.count<5;)options.count++;return options.count}function first(value){console.log("first",value)}function second(){console.log("second")}console.log(joined({count:0}),started({count:0}),dropped({count:0}),apart({count:0}));
```

## prints {"mode":"minify","mangle":false}: code

```
function joined(options){for(first(),second();options.count<2;)options.count++;return options.count}function started(options){for(first(),second();options.count<3;)options.count++;return options.count}function dropped(options){for(first();options.count<4;)options.count++;return options.count}function apart(options){first("in");for(second();options.count<5;)options.count++;return options.count}function first(value){console.log("first",value)}function second(){console.log("second")}console.log(joined({count:0}),started({count:0}),dropped({count:0}),apart({count:0}));
```

## prints {"mode":"copy"}: code

```
function joined(options) {
	first();
	second();
	for (; options.count < 2; ) options.count++;
	return options.count;
}
function started(options) {
	first();
	for (second(); options.count < 3; ) options.count++;
	return options.count;
}
function dropped(options) {
	first();
	for (var unused = 0; options.count < 4; ) options.count++;
	return options.count;
}
function apart(options) {
	first("in");
	second();
	for (; options.count < 5; ) options.count++;
	return options.count;
}
function first(value) {
	console.log("first", value);
}
function second() {
	console.log("second");
}
console.log(joined({ count: 0 }), started({ count: 0 }), dropped({ count: 0 }), apart({ count: 0 }));

```
