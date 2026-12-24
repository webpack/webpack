## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] ...[14,17] name[17,23] )[23,24] {[25,26] name[28,35] .[35,36] name[36,39] ([39,40] name[40,44] .[44,45] name[45,54] ([54,55] name[55,61] )[61,62] )[62,63] ;[63,64] }[65,66] function[67,75] name[76,79] ([79,80] )[80,81] {[82,83] var[85,88] name[89,93] =[94,95] [[96,97] string[97,100|98,99]="a" ,[100,101] [[102,103] string[103,106|104,105]="b" ,[106,107] string[108,111|109,110]="c" ][111,112] ][112,113] ;[113,114] name[116,120] ([120,121] name[121,125] [[125,126] num[126,127] ][127,128] )[128,129] ;[129,130] }[131,132] function[133,141] name[142,149] ([149,150] )[150,151] {[152,153] var[155,158] name[159,163] =[164,165] [[166,167] [[167,168] string[168,171|169,170]="b" ,[171,172] string[173,176|174,175]="c" ][176,177] ,[177,178] string[179,182|180,181]="a" ][182,183] ;[183,184] name[186,190] ([190,191] name[191,195] [[195,196] num[196,197] ][197,198] ,[198,199] name[200,204] [[204,205] num[205,206] ][206,207] )[207,208] ;[208,209] }[210,211] function[212,220] name[221,227] ([227,228] )[228,229] {[230,231] var[233,236] name[237,241] =[242,243] [[244,245] string[245,248|246,247]="a" ,[248,249] {[250,251] name[252,255] :[255,256] [[257,258] num[258,259] ][259,260] }[261,262] ][262,263] ;[263,264] name[266,270] ([270,271] name[271,275] [[275,276] num[276,277] ][277,278] ,[278,279] name[280,284] [[284,285] num[285,286] ][286,287] ,[287,288] num[289,290] )[290,291] ;[291,292] }[293,294] function[295,303] name[304,315] ([315,316] )[316,317] {[318,319] var[321,324] name[325,329] =[330,331] [[332,333] num[333,334] ,[334,335] [[336,337] num[337,338] ][338,339] ][339,340] ;[340,341] new[343,346] name[347,351] ([351,352] name[352,356] [[356,357] num[357,358] ][358,359] )[359,360] ;[360,361] }[362,363] function[364,372] name[373,379] ([379,380] )[380,381] {[382,383] var[385,388] name[389,393] =[394,395] [[396,397] num[397,398] ,[398,399] name[400,405] =>[406,408] name[409,414] +/-[415,416] num[417,418] ][418,419] ;[419,420] name[422,426] ([426,427] name[427,431] [[431,432] num[432,433] ][433,434] ([434,435] num[435,436] )[436,437] ,[437,438] name[439,443] [[443,444] num[444,445] ][445,446] )[446,447] ;[447,448] }[449,450] function[451,459] name[460,465] ([465,466] )[466,467] {[468,469] var[471,474] name[475,481] =[482,483] {[484,485] name[486,491] :[491,492] string[493,496|494,495]="a" ,[496,497] name[498,504] :[504,505] [[506,507] string[507,510|508,509]="b" ][510,511] }[512,513] ;[513,514] name[516,520] ([520,521] name[521,527] .[527,528] name[528,534] ,[534,535] name[536,542] .[542,543] name[543,548] )[548,549] ;[549,550] }[551,552] name[553,556] ([556,557] )[557,558] ;[558,559] name[560,567] ([567,568] )[568,569] ;[569,570] name[571,577] ([577,578] )[578,579] ;[579,580] name[581,592] ([592,593] )[593,594] ;[594,595] name[596,602] ([602,603] )[603,604] ;[604,605] name[606,611] ([611,612] )[612,613] ;[613,614] end=615
```

## parses: tree

```
Program[0,615] sourceType="module"
  body[0]: FunctionDeclaration[0,66]
    id: Identifier[9,13] name="pass"
    params: RestElement[14,23]
      argument: Identifier[17,23] name="values"
    body: BlockStatement[25,66]
      body: ExpressionStatement[28,64]
        expression: CallExpression[28,63]
          callee: MemberExpression[28,39]
            object: Identifier[28,35] name="console"
            property: Identifier[36,39] name="log"
          arguments: CallExpression[40,62]
            callee: MemberExpression[40,54]
              object: Identifier[40,44] name="JSON"
              property: Identifier[45,54] name="stringify"
            arguments: Identifier[55,61] name="values"
  body[1]: FunctionDeclaration[67,132]
    id: Identifier[76,79] name="one"
    body: BlockStatement[82,132]
      body[0]: VariableDeclaration[85,114] kind="var"
        declarations: VariableDeclarator[89,113]
          id: Identifier[89,93] name="list"
          init: ArrayExpression[96,113]
            elements[0]: Literal[97,100] value="a" raw="\"a\""
            elements[1]: ArrayExpression[102,112]
              elements[0]: Literal[103,106] value="b" raw="\"b\""
              elements[1]: Literal[108,111] value="c" raw="\"c\""
      body[1]: ExpressionStatement[116,130]
        expression: CallExpression[116,129]
          callee: Identifier[116,120] name="pass"
          arguments: MemberExpression[121,128] computed
            object: Identifier[121,125] name="list"
            property: Literal[126,127] value=1 raw="1"
  body[2]: FunctionDeclaration[133,211]
    id: Identifier[142,149] name="leading"
    body: BlockStatement[152,211]
      body[0]: VariableDeclaration[155,184] kind="var"
        declarations: VariableDeclarator[159,183]
          id: Identifier[159,163] name="list"
          init: ArrayExpression[166,183]
            elements[0]: ArrayExpression[167,177]
              elements[0]: Literal[168,171] value="b" raw="\"b\""
              elements[1]: Literal[173,176] value="c" raw="\"c\""
            elements[1]: Literal[179,182] value="a" raw="\"a\""
      body[1]: ExpressionStatement[186,209]
        expression: CallExpression[186,208]
          callee: Identifier[186,190] name="pass"
          arguments[0]: MemberExpression[191,198] computed
            object: Identifier[191,195] name="list"
            property: Literal[196,197] value=0 raw="0"
          arguments[1]: MemberExpression[200,207] computed
            object: Identifier[200,204] name="list"
            property: Literal[205,206] value=1 raw="1"
  body[3]: FunctionDeclaration[212,294]
    id: Identifier[221,227] name="middle"
    body: BlockStatement[230,294]
      body[0]: VariableDeclaration[233,264] kind="var"
        declarations: VariableDeclarator[237,263]
          id: Identifier[237,241] name="list"
          init: ArrayExpression[244,263]
            elements[0]: Literal[245,248] value="a" raw="\"a\""
            elements[1]: ObjectExpression[250,262]
              properties: Property[252,260] kind="init"
                key: Identifier[252,255] name="key"
                value: ArrayExpression[257,260]
                  elements: Literal[258,259] value=1 raw="1"
      body[1]: ExpressionStatement[266,292]
        expression: CallExpression[266,291]
          callee: Identifier[266,270] name="pass"
          arguments[0]: MemberExpression[271,278] computed
            object: Identifier[271,275] name="list"
            property: Literal[276,277] value=0 raw="0"
          arguments[1]: MemberExpression[280,287] computed
            object: Identifier[280,284] name="list"
            property: Literal[285,286] value=1 raw="1"
          arguments[2]: Literal[289,290] value=2 raw="2"
  body[4]: FunctionDeclaration[295,363]
    id: Identifier[304,315] name="constructed"
    body: BlockStatement[318,363]
      body[0]: VariableDeclaration[321,341] kind="var"
        declarations: VariableDeclarator[325,340]
          id: Identifier[325,329] name="list"
          init: ArrayExpression[332,340]
            elements[0]: Literal[333,334] value=1 raw="1"
            elements[1]: ArrayExpression[336,339]
              elements: Literal[337,338] value=2 raw="2"
      body[1]: ExpressionStatement[343,361]
        expression: NewExpression[343,360]
          callee: Identifier[347,351] name="pass"
          arguments: MemberExpression[352,359] computed
            object: Identifier[352,356] name="list"
            property: Literal[357,358] value=1 raw="1"
  body[5]: FunctionDeclaration[364,450]
    id: Identifier[373,379] name="called"
    body: BlockStatement[382,450]
      body[0]: VariableDeclaration[385,420] kind="var"
        declarations: VariableDeclarator[389,419]
          id: Identifier[389,393] name="list"
          init: ArrayExpression[396,419]
            elements[0]: Literal[397,398] value=1 raw="1"
            elements[1]: ArrowFunctionExpression[400,418] expression
              params: Identifier[400,405] name="value"
              body: BinaryExpression[409,418] operator="+"
                left: Identifier[409,414] name="value"
                right: Literal[417,418] value=1 raw="1"
      body[1]: ExpressionStatement[422,448]
        expression: CallExpression[422,447]
          callee: Identifier[422,426] name="pass"
          arguments[0]: CallExpression[427,437]
            callee: MemberExpression[427,434] computed
              object: Identifier[427,431] name="list"
              property: Literal[432,433] value=1 raw="1"
            arguments: Literal[435,436] value=3 raw="3"
          arguments[1]: MemberExpression[439,446] computed
            object: Identifier[439,443] name="list"
            property: Literal[444,445] value=0 raw="0"
  body[6]: FunctionDeclaration[451,552]
    id: Identifier[460,465] name="keyed"
    body: BlockStatement[468,552]
      body[0]: VariableDeclaration[471,514] kind="var"
        declarations: VariableDeclarator[475,513]
          id: Identifier[475,481] name="record"
          init: ObjectExpression[484,513]
            properties[0]: Property[486,496] kind="init"
              key: Identifier[486,491] name="first"
              value: Literal[493,496] value="a" raw="\"a\""
            properties[1]: Property[498,511] kind="init"
              key: Identifier[498,504] name="second"
              value: ArrayExpression[506,511]
                elements: Literal[507,510] value="b" raw="\"b\""
      body[1]: ExpressionStatement[516,550]
        expression: CallExpression[516,549]
          callee: Identifier[516,520] name="pass"
          arguments[0]: MemberExpression[521,534]
            object: Identifier[521,527] name="record"
            property: Identifier[528,534] name="second"
          arguments[1]: MemberExpression[536,548]
            object: Identifier[536,542] name="record"
            property: Identifier[543,548] name="first"
  body[7]: ExpressionStatement[553,559]
    expression: CallExpression[553,558]
      callee: Identifier[553,556] name="one"
  body[8]: ExpressionStatement[560,570]
    expression: CallExpression[560,569]
      callee: Identifier[560,567] name="leading"
  body[9]: ExpressionStatement[571,580]
    expression: CallExpression[571,579]
      callee: Identifier[571,577] name="middle"
  body[10]: ExpressionStatement[581,595]
    expression: CallExpression[581,594]
      callee: Identifier[581,592] name="constructed"
  body[11]: ExpressionStatement[596,605]
    expression: CallExpression[596,604]
      callee: Identifier[596,602] name="called"
  body[12]: ExpressionStatement[606,614]
    expression: CallExpression[606,613]
      callee: Identifier[606,611] name="keyed"
```

## prints {"mode":"beautify"}: code

```
function pass(...values) {
  console.log(JSON.stringify(values));
}
function one() {
  var list = ["a", ["b", "c"]];
  pass(list[1]);
}
function leading() {
  var list = [["b", "c"], "a"];
  pass(list[0], list[1]);
}
function middle() {
  var list = ["a", { key: [1] }];
  pass(list[0], list[1], 2);
}
function constructed() {
  var list = [1, [2]];
  new pass(list[1]);
}
function called() {
  var list = [1, (value) => value + 1];
  pass(list[1](3), list[0]);
}
function keyed() {
  var record = { first: "a", second: ["b"] };
  pass(record.second, record.first);
}
one();
leading();
middle();
constructed();
called();
keyed();
```

## prints {"mode":"minify"}: code

```
function pass(...values){console.log(JSON.stringify(values))}function one(){var list=["a",["b","c"]];pass(list[1])}function leading(){var list=[["b","c"],"a"];pass(list[0],list[1])}function middle(){var list=["a",{key:[1]}];pass(list[0],list[1],2)}function constructed(){var list=[1,[2]];new pass(list[1])}function called(){var list=[1,value=>value+1];pass(list[1](3),list[0])}function keyed(){var record={first:"a",second:["b"]};pass(record.second,record.first)}one();leading();middle();constructed();called();keyed();
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function pass(...s){console.log(JSON.stringify(s))}function one(){pass(["b","c"])}function leading(){pass(["b","c"],"a")}function middle(){pass("a",{key:[1]},2)}function constructed(){new pass([2])}function called(){var s=[1,s=>s+1];pass(s[1](3),s[0])}function keyed(){pass(["b"],"a")}one(),leading(),middle(),constructed(),called(),keyed();
```

## prints {"mode":"copy"}: code

```
function pass(...values) {
	console.log(JSON.stringify(values));
}
function one() {
	var list = ["a", ["b", "c"]];
	pass(list[1]);
}
function leading() {
	var list = [["b", "c"], "a"];
	pass(list[0], list[1]);
}
function middle() {
	var list = ["a", { key: [1] }];
	pass(list[0], list[1], 2);
}
function constructed() {
	var list = [1, [2]];
	new pass(list[1]);
}
function called() {
	var list = [1, value => value + 1];
	pass(list[1](3), list[0]);
}
function keyed() {
	var record = { first: "a", second: ["b"] };
	pass(record.second, record.first);
}
one();
leading();
middle();
constructed();
called();
keyed();

```
