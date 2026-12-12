## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] string[12,32|13,31]="COMPASS? Overpass." ;[32,33] name[34,41] .[41,42] name[42,45] ([45,46] name[46,50] .[50,51] name[51,60] ([60,61] name[61,66] .[66,67] name[67,72] ([72,73] new[73,76] name[77,83] ([83,84] string[84,92|85,91]="(pass)" ,[92,93] string[94,98|95,97]="ig" )[98,99] )[99,100] )[100,101] )[101,102] ;[102,103] name[104,111] .[111,112] name[112,115] ([115,116] name[116,122] ([122,123] string[123,133|124,132]="^https//" )[133,134] .[134,135] name[135,141] ,[141,142] name[143,149] ([149,150] name[150,156] ([156,157] string[157,160|158,159]="/" )[160,161] )[161,162] )[162,163] ;[163,164] name[165,172] .[172,173] name[173,176] ([176,177] num[177,178] /[179,180] name[181,187] ([187,188] string[188,192|189,191]="ab" )[192,193] .[193,194] name[194,200] .[200,201] name[201,207] ,[207,208] name[209,215] ([215,216] string[216,219|217,218]="x" )[219,220] instanceof[221,231] name[232,238] )[238,239] ;[239,240] name[241,248] .[248,249] name[249,252] ([252,253] name[253,259] ([259,260] string[260,262|261,261]="" )[262,263] .[263,264] name[264,268] ([268,269] string[269,272|270,271]="q" )[272,273] ,[273,274] name[275,281] ([281,282] string[282,285|283,284]="a" ,[285,286] string[287,290|288,289]="g" )[290,291] ==/!=/===/!==[292,295] name[296,302] ([302,303] string[303,306|304,305]="a" ,[306,307] string[308,311|309,310]="g" )[311,312] )[312,313] ;[313,314] function[315,323] name[324,328] ([328,329] )[329,330] {[331,332] return[334,340] name[341,347] ([347,348] string[348,351|349,350]="x" ,[351,352] string[353,356|354,355]="g" )[356,357] ;[357,358] }[359,360] var[361,364] name[365,370] =[371,372] name[373,377] ([377,378] )[378,379] ;[379,380] name[381,386] .[386,387] name[387,396] =[397,398] num[399,400] ;[400,401] name[402,409] .[409,410] name[410,413] ([413,414] name[414,419] ==/!=/===/!==[420,423] name[424,428] ([428,429] )[429,430] ,[430,431] name[432,436] ([436,437] )[437,438] .[438,439] name[439,448] )[448,449] ;[449,450] try[451,454] {[455,456] name[458,464] ([464,465] string[465,468|466,467]="[" )[468,469] ;[469,470] }[471,472] catch[473,478] ([479,480] name[480,485] )[485,486] {[487,488] name[490,497] .[497,498] name[498,501] ([501,502] name[502,507] .[507,508] name[508,512] )[512,513] ;[513,514] }[515,516] try[517,520] {[521,522] name[524,530] ([530,531] string[531,534|532,533]="a" ,[534,535] string[536,540|537,539]="gg" )[540,541] ;[541,542] }[543,544] catch[545,550] ([551,552] name[552,557] )[557,558] {[559,560] name[562,569] .[569,570] name[570,573] ([573,574] name[574,579] .[579,580] name[580,584] )[584,585] ;[585,586] }[587,588] name[589,596] .[596,597] name[597,600] ([600,601] name[601,607] ([607,608] string[608,619|609,618]="</script>" )[619,620] .[620,621] name[621,625] ([625,626] string[626,637|627,636]="</script>" )[637,638] )[638,639] ;[639,640] end=641
```

## parses: tree

```
Program[0,641] sourceType="module"
  body[0]: VariableDeclaration[0,33] kind="var"
    declarations: VariableDeclarator[4,32]
      id: Identifier[4,9] name="words"
      init: Literal[12,32] value="COMPASS? Overpass." raw="\"COMPASS? Overpass.\""
  body[1]: ExpressionStatement[34,103]
    expression: CallExpression[34,102]
      callee: MemberExpression[34,45]
        object: Identifier[34,41] name="console"
        property: Identifier[42,45] name="log"
      arguments: CallExpression[46,101]
        callee: MemberExpression[46,60]
          object: Identifier[46,50] name="JSON"
          property: Identifier[51,60] name="stringify"
        arguments: CallExpression[61,100]
          callee: MemberExpression[61,72]
            object: Identifier[61,66] name="words"
            property: Identifier[67,72] name="match"
          arguments: NewExpression[73,99]
            callee: Identifier[77,83] name="RegExp"
            arguments[0]: Literal[84,92] value="(pass)" raw="\"(pass)\""
            arguments[1]: Literal[94,98] value="ig" raw="\"ig\""
  body[2]: ExpressionStatement[104,164]
    expression: CallExpression[104,163]
      callee: MemberExpression[104,115]
        object: Identifier[104,111] name="console"
        property: Identifier[112,115] name="log"
      arguments[0]: MemberExpression[116,141]
        object: CallExpression[116,134]
          callee: Identifier[116,122] name="RegExp"
          arguments: Literal[123,133] value="^https//" raw="\"^https//\""
        property: Identifier[135,141] name="source"
      arguments[1]: CallExpression[143,162]
        callee: Identifier[143,149] name="String"
        arguments: CallExpression[150,161]
          callee: Identifier[150,156] name="RegExp"
          arguments: Literal[157,160] value="/" raw="\"/\""
  body[3]: ExpressionStatement[165,240]
    expression: CallExpression[165,239]
      callee: MemberExpression[165,176]
        object: Identifier[165,172] name="console"
        property: Identifier[173,176] name="log"
      arguments[0]: BinaryExpression[177,207] operator="/"
        left: Literal[177,178] value=4 raw="4"
        right: MemberExpression[181,207]
          object: MemberExpression[181,200]
            object: CallExpression[181,193]
              callee: Identifier[181,187] name="RegExp"
              arguments: Literal[188,192] value="ab" raw="\"ab\""
            property: Identifier[194,200] name="source"
          property: Identifier[201,207] name="length"
      arguments[1]: BinaryExpression[209,238] operator="instanceof"
        left: CallExpression[209,220]
          callee: Identifier[209,215] name="RegExp"
          arguments: Literal[216,219] value="x" raw="\"x\""
        right: Identifier[232,238] name="RegExp"
  body[4]: ExpressionStatement[241,314]
    expression: CallExpression[241,313]
      callee: MemberExpression[241,252]
        object: Identifier[241,248] name="console"
        property: Identifier[249,252] name="log"
      arguments[0]: CallExpression[253,273]
        callee: MemberExpression[253,268]
          object: CallExpression[253,263]
            callee: Identifier[253,259] name="RegExp"
            arguments: Literal[260,262] raw="\"\""
          property: Identifier[264,268] name="test"
        arguments: Literal[269,272] value="q" raw="\"q\""
      arguments[1]: BinaryExpression[275,312] operator="!=="
        left: CallExpression[275,291]
          callee: Identifier[275,281] name="RegExp"
          arguments[0]: Literal[282,285] value="a" raw="\"a\""
          arguments[1]: Literal[287,290] value="g" raw="\"g\""
        right: CallExpression[296,312]
          callee: Identifier[296,302] name="RegExp"
          arguments[0]: Literal[303,306] value="a" raw="\"a\""
          arguments[1]: Literal[308,311] value="g" raw="\"g\""
  body[5]: FunctionDeclaration[315,360]
    id: Identifier[324,328] name="make"
    body: BlockStatement[331,360]
      body: ReturnStatement[334,358]
        argument: CallExpression[341,357]
          callee: Identifier[341,347] name="RegExp"
          arguments[0]: Literal[348,351] value="x" raw="\"x\""
          arguments[1]: Literal[353,356] value="g" raw="\"g\""
  body[6]: VariableDeclaration[361,380] kind="var"
    declarations: VariableDeclarator[365,379]
      id: Identifier[365,370] name="first"
      init: CallExpression[373,379]
        callee: Identifier[373,377] name="make"
  body[7]: ExpressionStatement[381,401]
    expression: AssignmentExpression[381,400] operator="="
      left: MemberExpression[381,396]
        object: Identifier[381,386] name="first"
        property: Identifier[387,396] name="lastIndex"
      right: Literal[399,400] value=3 raw="3"
  body[8]: ExpressionStatement[402,450]
    expression: CallExpression[402,449]
      callee: MemberExpression[402,413]
        object: Identifier[402,409] name="console"
        property: Identifier[410,413] name="log"
      arguments[0]: BinaryExpression[414,430] operator="==="
        left: Identifier[414,419] name="first"
        right: CallExpression[424,430]
          callee: Identifier[424,428] name="make"
      arguments[1]: MemberExpression[432,448]
        object: CallExpression[432,438]
          callee: Identifier[432,436] name="make"
        property: Identifier[439,448] name="lastIndex"
  body[9]: TryStatement[451,516]
    block: BlockStatement[455,472]
      body: ExpressionStatement[458,470]
        expression: CallExpression[458,469]
          callee: Identifier[458,464] name="RegExp"
          arguments: Literal[465,468] value="[" raw="\"[\""
    handler: CatchClause[473,516]
      param: Identifier[480,485] name="error"
      body: BlockStatement[487,516]
        body: ExpressionStatement[490,514]
          expression: CallExpression[490,513]
            callee: MemberExpression[490,501]
              object: Identifier[490,497] name="console"
              property: Identifier[498,501] name="log"
            arguments: MemberExpression[502,512]
              object: Identifier[502,507] name="error"
              property: Identifier[508,512] name="name"
  body[10]: TryStatement[517,588]
    block: BlockStatement[521,544]
      body: ExpressionStatement[524,542]
        expression: CallExpression[524,541]
          callee: Identifier[524,530] name="RegExp"
          arguments[0]: Literal[531,534] value="a" raw="\"a\""
          arguments[1]: Literal[536,540] value="gg" raw="\"gg\""
    handler: CatchClause[545,588]
      param: Identifier[552,557] name="error"
      body: BlockStatement[559,588]
        body: ExpressionStatement[562,586]
          expression: CallExpression[562,585]
            callee: MemberExpression[562,573]
              object: Identifier[562,569] name="console"
              property: Identifier[570,573] name="log"
            arguments: MemberExpression[574,584]
              object: Identifier[574,579] name="error"
              property: Identifier[580,584] name="name"
  body[11]: ExpressionStatement[589,640]
    expression: CallExpression[589,639]
      callee: MemberExpression[589,600]
        object: Identifier[589,596] name="console"
        property: Identifier[597,600] name="log"
      arguments: CallExpression[601,638]
        callee: MemberExpression[601,625]
          object: CallExpression[601,620]
            callee: Identifier[601,607] name="RegExp"
            arguments: Literal[608,619] value="</script>" raw="\"</script>\""
          property: Identifier[621,625] name="test"
        arguments: Literal[626,637] value="</script>" raw="\"</script>\""
```

## prints {"mode":"beautify"}: code

```
var words = "COMPASS? Overpass.";
console.log(JSON.stringify(words.match(new RegExp("(pass)", "ig"))));
console.log(RegExp("^https//").source, String(RegExp("/")));
console.log(4 / RegExp("ab").source.length, RegExp("x") instanceof RegExp);
console.log(RegExp("").test("q"), RegExp("a", "g") !== RegExp("a", "g"));
function make() {
  return RegExp("x", "g");
}
var first = make();
first.lastIndex = 3;
console.log(first === make(), make().lastIndex);
try {
  RegExp("[");
} catch (error) {
  console.log(error.name);
}
try {
  RegExp("a", "gg");
} catch (error) {
  console.log(error.name);
}
console.log(RegExp("<\/script>").test("<\/script>"));
```

## prints {"mode":"minify"}: code

```
var words="COMPASS? Overpass.";console.log(JSON.stringify(words.match(new RegExp("(pass)","ig"))));console.log(RegExp("^https//").source,String(RegExp("/")));console.log(4/RegExp("ab").source.length,RegExp("x")instanceof RegExp);console.log(RegExp("").test("q"),RegExp("a","g")!==RegExp("a","g"));function make(){return RegExp("x","g")}var first=make();first.lastIndex=3;console.log(first===make(),make().lastIndex);try{RegExp("[")}catch(error){console.log(error.name)}try{RegExp("a","gg")}catch(error){console.log(error.name)}console.log(RegExp("<\/script>").test("<\/script>"));
```

## prints {"mode":"minify","compress":{"toplevel":true,"unsafe":true},"mangle":false}: code

```
console.log(JSON.stringify("COMPASS? Overpass.".match(/(pass)/gi))),console.log(/^https\/\//.source,(/\//)+""),console.log(4/ /ab/.source.length,/x/ instanceof RegExp),console.log(/(?:)/.test("q"),/a/g!==/a/g);function make(){return/x/g}var first=make();first.lastIndex=3,console.log(first===make(),make().lastIndex);try{RegExp("[")}catch(error){console.log(error.name)}try{RegExp("a","gg")}catch(error){console.log(error.name)}console.log(/<\/script>/.test("<\/script>"));
```

## prints {"mode":"minify","compress":{"unsafe":true},"mangle":false}: code

```
var words="COMPASS? Overpass.";console.log(JSON.stringify(words.match(/(pass)/gi))),console.log(/^https\/\//.source,(/\//)+""),console.log(4/ /ab/.source.length,/x/ instanceof RegExp),console.log(/(?:)/.test("q"),/a/g!==/a/g);function make(){return/x/g}var first=make();first.lastIndex=3,console.log(first===make(),make().lastIndex);try{RegExp("[")}catch(error){console.log(error.name)}try{RegExp("a","gg")}catch(error){console.log(error.name)}console.log(/<\/script>/.test("<\/script>"));
```

## prints {"mode":"copy"}: code

```
var words = "COMPASS? Overpass.";
console.log(JSON.stringify(words.match(new RegExp("(pass)", "ig"))));
console.log(RegExp("^https//").source, String(RegExp("/")));
console.log(4 / RegExp("ab").source.length, RegExp("x") instanceof RegExp);
console.log(RegExp("").test("q"), RegExp("a", "g") !== RegExp("a", "g"));
function make() {
	return RegExp("x", "g");
}
var first = make();
first.lastIndex = 3;
console.log(first === make(), make().lastIndex);
try {
	RegExp("[");
} catch (error) {
	console.log(error.name);
}
try {
	RegExp("a", "gg");
} catch (error) {
	console.log(error.name);
}
console.log(RegExp("</script>").test("</script>"));

```
