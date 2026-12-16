## tokenizes: tokens

```
comment[0,74|2,74|0,2]// comment[75,138|77,138|75,77]// var[139,142] name[143,146] =[147,148] [[149,150] ][150,151] ;[151,152] function[153,161] name[162,165] ([165,166] )[166,167] {[168,169] name[171,174] .[174,175] name[175,179] ([179,180] string[180,185|181,184]="run" )[185,186] ;[186,187] return[189,195] num[196,197] ;[197,198] }[199,200] while[201,206] ([207,208] num[208,209] )[209,210] {[211,212] name[214,217] .[217,218] name[218,222] ([222,223] string[223,230|224,229]="never" )[230,231] ;[231,232] var[234,237] name[238,243] =[244,245] num[246,247] ;[247,248] }[249,250] name[251,258] .[258,259] name[259,262] ([262,263] name[263,268] )[268,269] ;[269,270] while[271,276] ([277,278] ([278,279] name[279,282] ([282,283] )[283,284] ,[284,285] num[286,287] )[287,288] )[288,289] {[290,291] name[293,296] .[296,297] name[297,301] ([301,302] string[302,309|303,308]="never" )[309,310] ;[310,311] var[313,316] name[317,323] =[324,325] num[326,327] ;[327,328] }[329,330] name[331,338] .[338,339] name[339,342] ([342,343] name[343,349] ,[349,350] name[351,354] .[354,355] name[355,359] ([359,360] )[360,361] )[361,362] ;[362,363] for[364,367] ([368,369] var[369,372] name[373,378] =[379,380] num[381,382] ,[382,383] name[384,389] ;[389,390] name[391,396] &&[397,399] ([400,401] name[401,406] ||[407,409] name[410,415] )[415,416] &&[417,419] num[420,421] ;[421,422] ++/--[423,425] name[425,430] )[430,431] {[432,433] name[435,438] .[438,439] name[439,443] ([443,444] string[444,451|445,450]="never" )[451,452] ;[452,453] var[455,458] name[459,464] =[465,466] num[467,468] ;[468,469] }[470,471] name[472,479] .[479,480] name[480,483] ([483,484] name[484,489] ,[489,490] name[491,496] ,[496,497] name[498,503] )[503,504] ;[504,505] name[506,511] :[511,512] for[513,516] ([517,518] ;[518,519] name[520,523] ([523,524] )[524,525] &&[526,528] num[529,530] ;[530,531] )[532,533] {[534,535] var[537,540] name[541,547] =[548,549] num[550,551] ;[551,552] break[554,559] name[560,565] ;[565,566] }[567,568] name[569,576] .[576,577] name[577,580] ([580,581] name[581,587] ,[587,588] name[589,592] .[592,593] name[593,597] ([597,598] )[598,599] )[599,600] ;[600,601] name[602,607] :[607,608] while[609,614] ([615,616] name[616,619] ([619,620] )[620,621] &&[622,624] num[625,626] )[626,627] {[628,629] var[631,634] name[635,640] =[641,642] num[643,644] ;[644,645] break[647,652] name[653,658] ;[658,659] }[660,661] name[662,669] .[669,670] name[670,673] ([673,674] name[674,679] ,[679,680] name[681,684] .[684,685] name[685,689] ([689,690] )[690,691] )[691,692] ;[692,693] function[694,702] name[703,709] ([709,710] )[710,711] {[712,713] while[715,720] ([721,722] !/~[722,723] ([723,724] name[724,727] .[727,728] name[728,734] +/-[735,736] string[737,740|738,739]="0" )[740,741] )[741,742] {[743,744] var[747,750] name[751,756] =[757,758] num[759,760] ;[760,761] }[763,764] return[766,772] typeof[773,779] name[780,785] ;[785,786] }[787,788] name[789,796] .[796,797] name[797,800] ([800,801] name[801,807] ([807,808] )[808,809] )[809,810] ;[810,811] while[812,817] ([818,819] num[819,820] )[820,821] var[822,825] name[826,832] =[833,834] num[835,836] ;[836,837] name[838,845] .[845,846] name[846,849] ([849,850] string[850,856|851,855]="done" )[856,857] ;[857,858] end=859
```

## parses: tree

```
Program[0,859] sourceType="module"
  body[0]: VariableDeclaration[139,152] kind="var"
    declarations: VariableDeclarator[143,151]
      id: Identifier[143,146] name="log"
      init: ArrayExpression[149,151]
  body[1]: FunctionDeclaration[153,200]
    id: Identifier[162,165] name="run"
    body: BlockStatement[168,200]
      body[0]: ExpressionStatement[171,187]
        expression: CallExpression[171,186]
          callee: MemberExpression[171,179]
            object: Identifier[171,174] name="log"
            property: Identifier[175,179] name="push"
          arguments: Literal[180,185] value="run" raw="\"run\""
      body[1]: ReturnStatement[189,198]
        argument: Literal[196,197] value=0 raw="0"
  body[2]: WhileStatement[201,250]
    test: Literal[208,209] value=0 raw="0"
    body: BlockStatement[211,250]
      body[0]: ExpressionStatement[214,232]
        expression: CallExpression[214,231]
          callee: MemberExpression[214,222]
            object: Identifier[214,217] name="log"
            property: Identifier[218,222] name="push"
          arguments: Literal[223,230] value="never" raw="\"never\""
      body[1]: VariableDeclaration[234,248] kind="var"
        declarations: VariableDeclarator[238,247]
          id: Identifier[238,243] name="first"
          init: Literal[246,247] value=1 raw="1"
  body[3]: ExpressionStatement[251,270]
    expression: CallExpression[251,269]
      callee: MemberExpression[251,262]
        object: Identifier[251,258] name="console"
        property: Identifier[259,262] name="log"
      arguments: Identifier[263,268] name="first"
  body[4]: WhileStatement[271,330]
    test: SequenceExpression[279,287]
      expressions[0]: CallExpression[279,284]
        callee: Identifier[279,282] name="run"
      expressions[1]: Literal[286,287] value=0 raw="0"
    body: BlockStatement[290,330]
      body[0]: ExpressionStatement[293,311]
        expression: CallExpression[293,310]
          callee: MemberExpression[293,301]
            object: Identifier[293,296] name="log"
            property: Identifier[297,301] name="push"
          arguments: Literal[302,309] value="never" raw="\"never\""
      body[1]: VariableDeclaration[313,328] kind="var"
        declarations: VariableDeclarator[317,327]
          id: Identifier[317,323] name="second"
          init: Literal[326,327] value=2 raw="2"
  body[5]: ExpressionStatement[331,363]
    expression: CallExpression[331,362]
      callee: MemberExpression[331,342]
        object: Identifier[331,338] name="console"
        property: Identifier[339,342] name="log"
      arguments[0]: Identifier[343,349] name="second"
      arguments[1]: CallExpression[351,361]
        callee: MemberExpression[351,359]
          object: Identifier[351,354] name="log"
          property: Identifier[355,359] name="join"
  body[6]: ForStatement[364,471]
    init: VariableDeclaration[369,389] kind="var"
      declarations[0]: VariableDeclarator[373,382]
        id: Identifier[373,378] name="index"
        init: Literal[381,382] value=1 raw="1"
      declarations[1]: VariableDeclarator[384,389]
        id: Identifier[384,389] name="other"
    test: LogicalExpression[391,421] operator="&&"
      left: LogicalExpression[391,416] operator="&&"
        left: Identifier[391,396] name="index"
        right: LogicalExpression[401,415] operator="||"
          left: Identifier[401,406] name="other"
          right: Identifier[410,415] name="index"
      right: Literal[420,421] value=0 raw="0"
    update: UpdateExpression[423,430] prefix operator="++"
      argument: Identifier[425,430] name="index"
    body: BlockStatement[432,471]
      body[0]: ExpressionStatement[435,453]
        expression: CallExpression[435,452]
          callee: MemberExpression[435,443]
            object: Identifier[435,438] name="log"
            property: Identifier[439,443] name="push"
          arguments: Literal[444,451] value="never" raw="\"never\""
      body[1]: VariableDeclaration[455,469] kind="var"
        declarations: VariableDeclarator[459,468]
          id: Identifier[459,464] name="third"
          init: Literal[467,468] value=3 raw="3"
  body[7]: ExpressionStatement[472,505]
    expression: CallExpression[472,504]
      callee: MemberExpression[472,483]
        object: Identifier[472,479] name="console"
        property: Identifier[480,483] name="log"
      arguments[0]: Identifier[484,489] name="index"
      arguments[1]: Identifier[491,496] name="other"
      arguments[2]: Identifier[498,503] name="third"
  body[8]: LabeledStatement[506,568]
    label: Identifier[506,511] name="outer"
    body: ForStatement[513,568]
      test: LogicalExpression[520,530] operator="&&"
        left: CallExpression[520,525]
          callee: Identifier[520,523] name="run"
        right: Literal[529,530] value=0 raw="0"
      body: BlockStatement[534,568]
        body[0]: VariableDeclaration[537,552] kind="var"
          declarations: VariableDeclarator[541,551]
            id: Identifier[541,547] name="fourth"
            init: Literal[550,551] value=4 raw="4"
        body[1]: BreakStatement[554,566]
          label: Identifier[560,565] name="outer"
  body[9]: ExpressionStatement[569,601]
    expression: CallExpression[569,600]
      callee: MemberExpression[569,580]
        object: Identifier[569,576] name="console"
        property: Identifier[577,580] name="log"
      arguments[0]: Identifier[581,587] name="fourth"
      arguments[1]: CallExpression[589,599]
        callee: MemberExpression[589,597]
          object: Identifier[589,592] name="log"
          property: Identifier[593,597] name="join"
  body[10]: LabeledStatement[602,661]
    label: Identifier[602,607] name="inner"
    body: WhileStatement[609,661]
      test: LogicalExpression[616,626] operator="&&"
        left: CallExpression[616,621]
          callee: Identifier[616,619] name="run"
        right: Literal[625,626] value=0 raw="0"
      body: BlockStatement[628,661]
        body[0]: VariableDeclaration[631,645] kind="var"
          declarations: VariableDeclarator[635,644]
            id: Identifier[635,640] name="fifth"
            init: Literal[643,644] value=5 raw="5"
        body[1]: BreakStatement[647,659]
          label: Identifier[653,658] name="inner"
  body[11]: ExpressionStatement[662,693]
    expression: CallExpression[662,692]
      callee: MemberExpression[662,673]
        object: Identifier[662,669] name="console"
        property: Identifier[670,673] name="log"
      arguments[0]: Identifier[674,679] name="fifth"
      arguments[1]: CallExpression[681,691]
        callee: MemberExpression[681,689]
          object: Identifier[681,684] name="log"
          property: Identifier[685,689] name="join"
  body[12]: FunctionDeclaration[694,788]
    id: Identifier[703,709] name="scoped"
    body: BlockStatement[712,788]
      body[0]: WhileStatement[715,764]
        test: UnaryExpression[722,741] prefix operator="!"
          argument: BinaryExpression[724,740] operator="+"
            left: MemberExpression[724,734]
              object: Identifier[724,727] name="log"
              property: Identifier[728,734] name="length"
            right: Literal[737,740] value="0" raw="\"0\""
        body: BlockStatement[743,764]
          body: VariableDeclaration[747,761] kind="var"
            declarations: VariableDeclarator[751,760]
              id: Identifier[751,756] name="sixth"
              init: Literal[759,760] value=6 raw="6"
      body[1]: ReturnStatement[766,786]
        argument: UnaryExpression[773,785] prefix operator="typeof"
          argument: Identifier[780,785] name="sixth"
  body[13]: ExpressionStatement[789,811]
    expression: CallExpression[789,810]
      callee: MemberExpression[789,800]
        object: Identifier[789,796] name="console"
        property: Identifier[797,800] name="log"
      arguments: CallExpression[801,809]
        callee: Identifier[801,807] name="scoped"
  body[14]: WhileStatement[812,837]
    test: Literal[819,820] value=0 raw="0"
    body: VariableDeclaration[822,837] kind="var"
      declarations: VariableDeclarator[826,836]
        id: Identifier[826,832] name="unread"
        init: Literal[835,836] value=7 raw="7"
  body[15]: ExpressionStatement[838,858]
    expression: CallExpression[838,857]
      callee: MemberExpression[838,849]
        object: Identifier[838,845] name="console"
        property: Identifier[846,849] name="log"
      arguments: Literal[850,856] value="done" raw="\"done\""
```

## prints {"mode":"beautify"}: code

```
var log = [];
function run() {
  log.push("run");
  return 0;
}
while (0) {
  log.push("never");
  var first = 1;
}
console.log(first);
while (run(), 0) {
  log.push("never");
  var second = 2;
}
console.log(second, log.join());
for (var index = 1, other; index && (other || index) && 0; ++index) {
  log.push("never");
  var third = 3;
}
console.log(index, other, third);
outer: for (;run() && 0;) {
  var fourth = 4;
  break outer;
}
console.log(fourth, log.join());
inner: while (run() && 0) {
  var fifth = 5;
  break inner;
}
console.log(fifth, log.join());
function scoped() {
  while (!(log.length + "0")) {
    var sixth = 6;
  }
  return typeof sixth;
}
console.log(scoped());
while (0) var unread = 7;
console.log("done");
```

## prints {"mode":"minify"}: code

```
var log=[];function run(){log.push("run");return 0}while(0){log.push("never");var first=1}console.log(first);while(run(),0){log.push("never");var second=2}console.log(second,log.join());for(var index=1,other;index&&(other||index)&&0;++index){log.push("never");var third=3}console.log(index,other,third);outer:for(;run()&&0;){var fourth=4;break outer}console.log(fourth,log.join());inner:while(run()&&0){var fifth=5;break inner}console.log(fifth,log.join());function scoped(){while(!(log.length+"0")){var sixth=6}return typeof sixth}console.log(scoped());while(0)var unread=7;console.log("done");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function run(){return log.push("run"),0}console.log(void 0);var second;run(),console.log(second,log.join());var index=1,other,third;console.log(index,other,third);var fourth;run(),console.log(fourth,log.join());var fifth;run(),console.log(fifth,log.join()),console.log(function(){var sixth;log.length+"0";return typeof sixth}()),console.log("done");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],first,unread;function run(){return log.push("run"),0}console.log(first);var second;run(),console.log(second,log.join());var index=1,other,third;console.log(index,other,third);var fourth;run(),console.log(fourth,log.join());var fifth;run(),console.log(fifth,log.join());function scoped(){var sixth;log.length+"0";return typeof sixth}console.log(scoped()),console.log("done");
```

## prints {"mode":"copy"}: code

```
// A loop whose test is known false runs its start and test alone, a `var`
// declaring the names its body declares, a `while` as a `for`.
var log = [];
function run() {
	log.push("run");
	return 0;
}
while (0) {
	log.push("never");
	var first = 1;
}
console.log(first);
while ((run(), 0)) {
	log.push("never");
	var second = 2;
}
console.log(second, log.join());
for (var index = 1, other; index && (other || index) && 0; ++index) {
	log.push("never");
	var third = 3;
}
console.log(index, other, third);
outer: for (; run() && 0; ) {
	var fourth = 4;
	break outer;
}
console.log(fourth, log.join());
inner: while (run() && 0) {
	var fifth = 5;
	break inner;
}
console.log(fifth, log.join());
function scoped() {
	while (!(log.length + "0")) {
		var sixth = 6;
	}
	return typeof sixth;
}
console.log(scoped());
while (0) var unread = 7;
console.log("done");

```
