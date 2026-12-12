## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,28] ([28,29] )[29,30] {[31,32] name[34,39] ++/--[39,41] ;[41,42] }[43,44] function[45,53] name[54,59] ([59,60] name[60,64] )[64,65] {[66,67] if[69,71] ([72,73] ([73,74] name[74,78] ([78,79] )[79,80] ,[80,81] name[82,86] )[86,87] )[87,88] return[89,95] string[96,101|97,100]="yes" +/-[102,103] name[104,109] ;[109,110] return[112,118] string[119,123|120,122]="no" +/-[124,125] name[126,131] ;[131,132] }[133,134] function[135,143] name[144,151] ([151,152] name[152,156] )[156,157] {[158,159] if[161,163] ([164,165] ([165,166] name[166,170] ([170,171] )[171,172] ,[172,173] !/~[174,175] name[175,179] )[179,180] )[180,181] return[182,188] string[189,194|190,193]="yes" +/-[195,196] name[197,202] ;[202,203] return[205,211] string[212,216|213,215]="no" +/-[217,218] name[219,224] ;[224,225] }[226,227] function[228,236] name[237,243] ([243,244] name[244,248] )[248,249] {[250,251] if[253,255] ([256,257] ([257,258] name[258,262] ([262,263] )[263,264] ,[264,265] !/~[266,267] name[267,271] .[271,272] name[272,274] )[274,275] )[275,276] throw[277,282] string[283,288|284,287]="yes" +/-[289,290] name[291,296] ;[296,297] throw[299,304] string[305,309|306,308]="no" +/-[310,311] name[312,317] ;[317,318] }[319,320] function[321,329] name[330,339] ([339,340] name[340,344] )[344,345] {[346,347] if[349,351] ([352,353] ([353,354] name[354,358] ([358,359] )[359,360] ,[360,361] !/~[362,363] name[363,367] )[367,368] )[368,369] name[370,375] =[376,377] num[378,380] ;[380,381] else[383,387] name[388,393] =[394,395] num[396,398] ;[398,399] name[401,408] .[408,409] name[409,412] ([412,413] name[413,418] )[418,419] ;[419,420] }[421,422] name[423,430] .[430,431] name[431,434] ([434,435] name[435,440] ([440,441] num[441,442] )[442,443] ,[443,444] name[445,450] ([450,451] num[451,452] )[452,453] ,[453,454] name[455,462] ([462,463] num[463,464] )[464,465] ,[465,466] name[467,474] ([474,475] num[475,476] )[476,477] )[477,478] ;[478,479] [[480,481] {[481,482] name[483,485] :[485,486] num[487,488] }[489,490] ,[490,491] {[492,493] name[494,496] :[496,497] num[498,499] }[500,501] ][501,502] .[502,503] name[503,510] ([510,511] function[511,519] ([520,521] name[521,525] )[525,526] {[527,528] try[530,533] {[534,535] name[538,544] ([544,545] name[545,549] )[549,550] ;[550,551] }[553,554] catch[555,560] ([561,562] name[562,567] )[567,568] {[569,570] name[573,580] .[580,581] name[581,584] ([584,585] name[585,590] )[590,591] ;[591,592] }[594,595] }[596,597] )[597,598] ;[598,599] name[600,609] ([609,610] num[610,611] )[611,612] ;[612,613] name[614,623] ([623,624] num[624,625] )[625,626] ;[626,627] function[628,636] name[637,641] ([641,642] name[642,646] )[646,647] {[648,649] if[651,653] ([654,655] ([655,656] name[656,660] ([660,661] )[661,662] ,[662,663] !/~[664,665] name[665,669] )[669,670] )[670,671] name[672,679] .[679,680] name[680,683] ([683,684] string[684,689|685,688]="yes" +/-[690,691] name[692,697] )[697,698] ;[698,699] else[701,705] name[706,713] .[713,714] name[714,718] ([718,719] string[719,723|720,722]="no" +/-[724,725] name[726,731] )[731,732] ;[732,733] }[734,735] name[736,740] ([740,741] num[741,742] )[742,743] ;[743,744] name[745,749] ([749,750] num[750,751] )[751,752] ;[752,753] end=754
```

## parses: tree

```
Program[0,754] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="count"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,44]
    id: Identifier[24,28] name="step"
    body: BlockStatement[31,44]
      body: ExpressionStatement[34,42]
        expression: UpdateExpression[34,41] operator="++"
          argument: Identifier[34,39] name="count"
  body[2]: FunctionDeclaration[45,134]
    id: Identifier[54,59] name="plain"
    params: Identifier[60,64] name="flag"
    body: BlockStatement[66,134]
      body[0]: IfStatement[69,110]
        test: SequenceExpression[74,86]
          expressions[0]: CallExpression[74,80]
            callee: Identifier[74,78] name="step"
          expressions[1]: Identifier[82,86] name="flag"
        consequent: ReturnStatement[89,110]
          argument: BinaryExpression[96,109] operator="+"
            left: Literal[96,101] value="yes" raw="\"yes\""
            right: Identifier[104,109] name="count"
      body[1]: ReturnStatement[112,132]
        argument: BinaryExpression[119,131] operator="+"
          left: Literal[119,123] value="no" raw="\"no\""
          right: Identifier[126,131] name="count"
  body[3]: FunctionDeclaration[135,227]
    id: Identifier[144,151] name="negated"
    params: Identifier[152,156] name="flag"
    body: BlockStatement[158,227]
      body[0]: IfStatement[161,203]
        test: SequenceExpression[166,179]
          expressions[0]: CallExpression[166,172]
            callee: Identifier[166,170] name="step"
          expressions[1]: UnaryExpression[174,179] prefix operator="!"
            argument: Identifier[175,179] name="flag"
        consequent: ReturnStatement[182,203]
          argument: BinaryExpression[189,202] operator="+"
            left: Literal[189,194] value="yes" raw="\"yes\""
            right: Identifier[197,202] name="count"
      body[1]: ReturnStatement[205,225]
        argument: BinaryExpression[212,224] operator="+"
          left: Literal[212,216] value="no" raw="\"no\""
          right: Identifier[219,224] name="count"
  body[4]: FunctionDeclaration[228,320]
    id: Identifier[237,243] name="thrown"
    params: Identifier[244,248] name="flag"
    body: BlockStatement[250,320]
      body[0]: IfStatement[253,297]
        test: SequenceExpression[258,274]
          expressions[0]: CallExpression[258,264]
            callee: Identifier[258,262] name="step"
          expressions[1]: UnaryExpression[266,274] prefix operator="!"
            argument: MemberExpression[267,274]
              object: Identifier[267,271] name="flag"
              property: Identifier[272,274] name="on"
        consequent: ThrowStatement[277,297]
          argument: BinaryExpression[283,296] operator="+"
            left: Literal[283,288] value="yes" raw="\"yes\""
            right: Identifier[291,296] name="count"
      body[1]: ThrowStatement[299,318]
        argument: BinaryExpression[305,317] operator="+"
          left: Literal[305,309] value="no" raw="\"no\""
          right: Identifier[312,317] name="count"
  body[5]: FunctionDeclaration[321,422]
    id: Identifier[330,339] name="statement"
    params: Identifier[340,344] name="flag"
    body: BlockStatement[346,422]
      body[0]: IfStatement[349,399]
        test: SequenceExpression[354,367]
          expressions[0]: CallExpression[354,360]
            callee: Identifier[354,358] name="step"
          expressions[1]: UnaryExpression[362,367] prefix operator="!"
            argument: Identifier[363,367] name="flag"
        consequent: ExpressionStatement[370,381]
          expression: AssignmentExpression[370,380] operator="="
            left: Identifier[370,375] name="count"
            right: Literal[378,380] value=10 raw="10"
        alternate: ExpressionStatement[388,399]
          expression: AssignmentExpression[388,398] operator="="
            left: Identifier[388,393] name="count"
            right: Literal[396,398] value=20 raw="20"
      body[1]: ExpressionStatement[401,420]
        expression: CallExpression[401,419]
          callee: MemberExpression[401,412]
            object: Identifier[401,408] name="console"
            property: Identifier[409,412] name="log"
          arguments: Identifier[413,418] name="count"
  body[6]: ExpressionStatement[423,479]
    expression: CallExpression[423,478]
      callee: MemberExpression[423,434]
        object: Identifier[423,430] name="console"
        property: Identifier[431,434] name="log"
      arguments[0]: CallExpression[435,443]
        callee: Identifier[435,440] name="plain"
        arguments: Literal[441,442] value=0 raw="0"
      arguments[1]: CallExpression[445,453]
        callee: Identifier[445,450] name="plain"
        arguments: Literal[451,452] value=1 raw="1"
      arguments[2]: CallExpression[455,465]
        callee: Identifier[455,462] name="negated"
        arguments: Literal[463,464] value=0 raw="0"
      arguments[3]: CallExpression[467,477]
        callee: Identifier[467,474] name="negated"
        arguments: Literal[475,476] value=1 raw="1"
  body[7]: ExpressionStatement[480,599]
    expression: CallExpression[480,598]
      callee: MemberExpression[480,510]
        object: ArrayExpression[480,502]
          elements[0]: ObjectExpression[481,490]
            properties: Property[483,488] kind="init"
              key: Identifier[483,485] name="on"
              value: Literal[487,488] value=0 raw="0"
          elements[1]: ObjectExpression[492,501]
            properties: Property[494,499] kind="init"
              key: Identifier[494,496] name="on"
              value: Literal[498,499] value=1 raw="1"
        property: Identifier[503,510] name="forEach"
      arguments: FunctionExpression[511,597]
        params: Identifier[521,525] name="flag"
        body: BlockStatement[527,597]
          body: TryStatement[530,595]
            block: BlockStatement[534,554]
              body: ExpressionStatement[538,551]
                expression: CallExpression[538,550]
                  callee: Identifier[538,544] name="thrown"
                  arguments: Identifier[545,549] name="flag"
            handler: CatchClause[555,595]
              param: Identifier[562,567] name="error"
              body: BlockStatement[569,595]
                body: ExpressionStatement[573,592]
                  expression: CallExpression[573,591]
                    callee: MemberExpression[573,584]
                      object: Identifier[573,580] name="console"
                      property: Identifier[581,584] name="log"
                    arguments: Identifier[585,590] name="error"
  body[8]: ExpressionStatement[600,613]
    expression: CallExpression[600,612]
      callee: Identifier[600,609] name="statement"
      arguments: Literal[610,611] value=0 raw="0"
  body[9]: ExpressionStatement[614,627]
    expression: CallExpression[614,626]
      callee: Identifier[614,623] name="statement"
      arguments: Literal[624,625] value=1 raw="1"
  body[10]: FunctionDeclaration[628,735]
    id: Identifier[637,641] name="both"
    params: Identifier[642,646] name="flag"
    body: BlockStatement[648,735]
      body: IfStatement[651,733]
        test: SequenceExpression[656,669]
          expressions[0]: CallExpression[656,662]
            callee: Identifier[656,660] name="step"
          expressions[1]: UnaryExpression[664,669] prefix operator="!"
            argument: Identifier[665,669] name="flag"
        consequent: ExpressionStatement[672,699]
          expression: CallExpression[672,698]
            callee: MemberExpression[672,683]
              object: Identifier[672,679] name="console"
              property: Identifier[680,683] name="log"
            arguments: BinaryExpression[684,697] operator="+"
              left: Literal[684,689] value="yes" raw="\"yes\""
              right: Identifier[692,697] name="count"
        alternate: ExpressionStatement[706,733]
          expression: CallExpression[706,732]
            callee: MemberExpression[706,718]
              object: Identifier[706,713] name="console"
              property: Identifier[714,718] name="info"
            arguments: BinaryExpression[719,731] operator="+"
              left: Literal[719,723] value="no" raw="\"no\""
              right: Identifier[726,731] name="count"
  body[11]: ExpressionStatement[736,744]
    expression: CallExpression[736,743]
      callee: Identifier[736,740] name="both"
      arguments: Literal[741,742] value=0 raw="0"
  body[12]: ExpressionStatement[745,753]
    expression: CallExpression[745,752]
      callee: Identifier[745,749] name="both"
      arguments: Literal[750,751] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var count = 0;
function step() {
  count++;
}
function plain(flag) {
  if (step(), flag) return "yes" + count;
  return "no" + count;
}
function negated(flag) {
  if (step(), !flag) return "yes" + count;
  return "no" + count;
}
function thrown(flag) {
  if (step(), !flag.on) throw "yes" + count;
  throw "no" + count;
}
function statement(flag) {
  if (step(), !flag) count = 10; else count = 20;
  console.log(count);
}
console.log(plain(0), plain(1), negated(0), negated(1));
[{ on: 0 }, { on: 1 }].forEach(
  function(flag) {
    try {
      thrown(flag);
    } catch (error) {
      console.log(error);
    }
  }
);
statement(0);
statement(1);
function both(flag) {
  if (step(), !flag) console.log("yes" + count); else console.info(
    "no" + count
  );
}
both(0);
both(1);
```

## prints {"mode":"minify"}: code

```
var count=0;function step(){count++}function plain(flag){if(step(),flag)return"yes"+count;return"no"+count}function negated(flag){if(step(),!flag)return"yes"+count;return"no"+count}function thrown(flag){if(step(),!flag.on)throw"yes"+count;throw"no"+count}function statement(flag){if(step(),!flag)count=10;else count=20;console.log(count)}console.log(plain(0),plain(1),negated(0),negated(1));[{on:0},{on:1}].forEach(function(flag){try{thrown(flag)}catch(error){console.log(error)}});statement(0);statement(1);function both(flag){if(step(),!flag)console.log("yes"+count);else console.info("no"+count)}both(0);both(1);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var count=0;function step(){count++}function plain(flag){return step(),flag?"yes"+count:"no"+count}function negated(flag){return step(),flag?"no"+count:"yes"+count}function statement(flag){count=(step(),!flag)?10:20,console.log(count)}console.log(plain(0),plain(1),negated(0),negated(1)),[{on:0},{on:1}].forEach(function(flag){try{throw step(),flag.on?"no"+count:"yes"+count}catch(error){console.log(error)}}),statement(0),statement(1);function both(flag){step(),flag?console.info("no"+count):console.log("yes"+count)}both(0),both(1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var count=0;function step(){count++}function plain(flag){return step(),flag?"yes"+count:"no"+count}function negated(flag){return step(),flag?"no"+count:"yes"+count}function thrown(flag){throw step(),flag.on?"no"+count:"yes"+count}function statement(flag){count=(step(),!flag)?10:20,console.log(count)}console.log(plain(0),plain(1),negated(0),negated(1)),[{on:0},{on:1}].forEach(function(flag){try{thrown(flag)}catch(error){console.log(error)}}),statement(0),statement(1);function both(flag){step(),flag?console.info("no"+count):console.log("yes"+count)}both(0),both(1);
```

## prints {"mode":"copy"}: code

```
var count = 0;
function step() {
	count++;
}
function plain(flag) {
	if ((step(), flag)) return "yes" + count;
	return "no" + count;
}
function negated(flag) {
	if ((step(), !flag)) return "yes" + count;
	return "no" + count;
}
function thrown(flag) {
	if ((step(), !flag.on)) throw "yes" + count;
	throw "no" + count;
}
function statement(flag) {
	if ((step(), !flag)) count = 10;
	else count = 20;
	console.log(count);
}
console.log(plain(0), plain(1), negated(0), negated(1));
[{ on: 0 }, { on: 1 }].forEach(function (flag) {
	try {
		thrown(flag);
	} catch (error) {
		console.log(error);
	}
});
statement(0);
statement(1);
function both(flag) {
	if ((step(), !flag)) console.log("yes" + count);
	else console.info("no" + count);
}
both(0);
both(1);

```
