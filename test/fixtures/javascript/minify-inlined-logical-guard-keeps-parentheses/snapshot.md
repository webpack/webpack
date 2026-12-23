## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,18] ,[18,19] name[20,21] ,[21,22] name[23,24] ,[24,25] name[26,27] )[27,28] {[29,30] const[32,37] name[38,39] =[40,41] name[42,43] ([43,44] )[44,45] ||[46,48] name[49,50] ([50,51] )[51,52] ;[52,53] if[55,57] ([58,59] !/~[59,60] name[60,61] )[61,62] return[63,69] ;[69,70] if[72,74] ([75,76] name[76,77] ([77,78] )[78,79] )[79,80] name[81,82] ([82,83] )[83,84] ;[84,85] }[86,87] function[89,97] name[98,110] ([110,111] name[111,112] ,[112,113] name[114,115] ,[115,116] name[117,118] ,[118,119] name[120,121] )[121,122] {[123,124] const[126,131] name[132,133] =[134,135] name[136,137] ([137,138] )[138,139] ??[140,142] name[143,144] ([144,145] )[145,146] ;[146,147] if[149,151] ([152,153] !/~[153,154] name[154,155] )[155,156] return[157,163] ;[163,164] if[166,168] ([169,170] name[170,171] ([171,172] )[172,173] )[173,174] name[175,176] ([176,177] )[177,178] ;[178,179] }[180,181] function[183,191] name[192,199] ([199,200] name[200,205] ,[205,206] name[207,210] ,[210,211] name[212,222] )[222,223] {[224,225] const[227,232] name[233,240] =[241,242] name[243,248] .[248,249] name[249,257] ([257,258] string[258,261|259,260]="*" )[261,262] ||[263,265] name[266,271] .[271,272] name[272,280] ([280,281] name[281,284] )[284,285] ;[285,286] if[288,290] ([291,292] !/~[292,293] name[293,300] )[300,301] return[302,308] false[309,314] ;[314,315] if[317,319] ([320,321] name[321,331] .[331,332] name[332,337] ([337,338] ([338,339] name[339,348] )[348,349] =>[350,352] name[353,362] ([362,363] )[363,364] )[364,365] )[365,366] {[367,368] return[371,377] true[378,382] ;[382,383] }[385,386] return[388,394] false[395,400] ;[400,401] }[402,403] name[405,415] .[415,416] name[416,423] =[424,425] name[426,433] ;[433,434] name[435,445] .[445,446] name[446,458] =[459,460] name[461,473] ;[473,474] name[475,485] .[485,486] name[486,493] =[494,495] name[496,503] ;[503,504] const[506,511] name[512,517] =[518,519] [[520,521] ][521,522] ;[522,523] const[524,529] name[530,533] =[534,535] ([536,537] )[537,538] =>[539,541] num[542,543] ;[543,544] const[545,550] name[551,553] =[554,555] ([556,557] )[557,558] =>[559,561] num[562,563] ;[563,564] name[565,575] .[575,576] name[576,583] ([583,584] name[584,587] ,[587,588] name[589,591] ,[591,592] name[593,595] ,[595,596] ([597,598] )[598,599] =>[600,602] name[603,608] .[608,609] name[609,613] ([613,614] string[614,618|615,617]="or" )[618,619] )[619,620] ;[620,621] name[622,632] .[632,633] name[633,640] ([640,641] name[641,643] ,[643,644] name[645,648] ,[648,649] name[650,653] ,[653,654] ([655,656] )[656,657] =>[658,660] name[661,666] .[666,667] name[667,671] ([671,672] string[672,681|673,680]="or rest" )[681,682] )[682,683] ;[683,684] name[685,695] .[695,696] name[696,708] ([708,709] name[709,712] ,[712,713] name[714,716] ,[716,717] name[718,720] ,[720,721] ([722,723] )[723,724] =>[725,727] name[728,733] .[733,734] name[734,738] ([738,739] string[739,748|740,747]="nullish" )[748,749] )[749,750] ;[750,751] name[752,762] .[762,763] name[763,775] ([775,776] ([776,777] )[777,778] =>[779,781] null[782,786] ,[786,787] name[788,791] ,[791,792] name[793,796] ,[796,797] ([798,799] )[799,800] =>[801,803] name[804,809] .[809,810] name[810,814] ([814,815] string[815,829|816,828]="nullish rest" )[829,830] )[830,831] ;[831,832] name[833,840] .[840,841] name[841,844] ([844,845] name[847,852] .[852,853] name[853,857] ([857,858] string[858,861|859,860]="," )[861,862] ,[862,863] name[865,875] .[875,876] name[876,883] ([883,884] [[884,885] string[885,888|886,887]="*" ][888,889] ,[889,890] string[891,900|892,899]="example" ,[900,901] [[902,903] ([903,904] )[904,905] =>[906,908] false[909,914] ][914,915] )[915,916] ,[916,917] name[919,929] .[929,930] name[930,937] ([937,938] [[938,939] string[939,942|940,941]="*" ][942,943] ,[943,944] string[945,954|946,953]="example" ,[954,955] [[956,957] ([957,958] )[958,959] =>[960,962] true[963,967] ][967,968] )[968,969] )[970,971] ;[971,972] end=973
```

## parses: tree

```
Program[0,973] sourceType="module"
  body[0]: FunctionDeclaration[0,87]
    id: Identifier[9,16] name="orGuard"
    params[0]: Identifier[17,18] name="a"
    params[1]: Identifier[20,21] name="b"
    params[2]: Identifier[23,24] name="c"
    params[3]: Identifier[26,27] name="g"
    body: BlockStatement[29,87]
      body[0]: VariableDeclaration[32,53] kind="const"
        declarations: VariableDeclarator[38,52]
          id: Identifier[38,39] name="x"
          init: LogicalExpression[42,52] operator="||"
            left: CallExpression[42,45]
              callee: Identifier[42,43] name="a"
            right: CallExpression[49,52]
              callee: Identifier[49,50] name="b"
      body[1]: IfStatement[55,70]
        test: UnaryExpression[59,61] prefix operator="!"
          argument: Identifier[60,61] name="x"
        consequent: ReturnStatement[63,70]
      body[2]: IfStatement[72,85]
        test: CallExpression[76,79]
          callee: Identifier[76,77] name="c"
        consequent: ExpressionStatement[81,85]
          expression: CallExpression[81,84]
            callee: Identifier[81,82] name="g"
  body[1]: FunctionDeclaration[89,181]
    id: Identifier[98,110] name="nullishGuard"
    params[0]: Identifier[111,112] name="a"
    params[1]: Identifier[114,115] name="b"
    params[2]: Identifier[117,118] name="c"
    params[3]: Identifier[120,121] name="g"
    body: BlockStatement[123,181]
      body[0]: VariableDeclaration[126,147] kind="const"
        declarations: VariableDeclarator[132,146]
          id: Identifier[132,133] name="x"
          init: LogicalExpression[136,146] operator="??"
            left: CallExpression[136,139]
              callee: Identifier[136,137] name="a"
            right: CallExpression[143,146]
              callee: Identifier[143,144] name="b"
      body[1]: IfStatement[149,164]
        test: UnaryExpression[153,155] prefix operator="!"
          argument: Identifier[154,155] name="x"
        consequent: ReturnStatement[157,164]
      body[2]: IfStatement[166,179]
        test: CallExpression[170,173]
          callee: Identifier[170,171] name="c"
        consequent: ExpressionStatement[175,179]
          expression: CallExpression[175,178]
            callee: Identifier[175,176] name="g"
  body[2]: FunctionDeclaration[183,403]
    id: Identifier[192,199] name="isMatch"
    params[0]: Identifier[200,205] name="items"
    params[1]: Identifier[207,210] name="key"
    params[2]: Identifier[212,222] name="conditions"
    body: BlockStatement[224,403]
      body[0]: VariableDeclaration[227,286] kind="const"
        declarations: VariableDeclarator[233,285]
          id: Identifier[233,240] name="matches"
          init: LogicalExpression[243,285] operator="||"
            left: CallExpression[243,262]
              callee: MemberExpression[243,257]
                object: Identifier[243,248] name="items"
                property: Identifier[249,257] name="includes"
              arguments: Literal[258,261] value="*" raw="\"*\""
            right: CallExpression[266,285]
              callee: MemberExpression[266,280]
                object: Identifier[266,271] name="items"
                property: Identifier[272,280] name="includes"
              arguments: Identifier[281,284] name="key"
      body[1]: IfStatement[288,315]
        test: UnaryExpression[292,300] prefix operator="!"
          argument: Identifier[293,300] name="matches"
        consequent: ReturnStatement[302,315]
          argument: Literal[309,314] value=false raw="false"
      body[2]: IfStatement[317,386]
        test: CallExpression[321,365]
          callee: MemberExpression[321,337]
            object: Identifier[321,331] name="conditions"
            property: Identifier[332,337] name="every"
          arguments: ArrowFunctionExpression[338,364] expression
            params: Identifier[339,348] name="condition"
            body: CallExpression[353,364]
              callee: Identifier[353,362] name="condition"
        consequent: BlockStatement[367,386]
          body: ReturnStatement[371,383]
            argument: Literal[378,382] value=true raw="true"
      body[3]: ReturnStatement[388,401]
        argument: Literal[395,400] value=false raw="false"
  body[3]: ExpressionStatement[405,434]
    expression: AssignmentExpression[405,433] operator="="
      left: MemberExpression[405,423]
        object: Identifier[405,415] name="globalThis"
        property: Identifier[416,423] name="orGuard"
      right: Identifier[426,433] name="orGuard"
  body[4]: ExpressionStatement[435,474]
    expression: AssignmentExpression[435,473] operator="="
      left: MemberExpression[435,458]
        object: Identifier[435,445] name="globalThis"
        property: Identifier[446,458] name="nullishGuard"
      right: Identifier[461,473] name="nullishGuard"
  body[5]: ExpressionStatement[475,504]
    expression: AssignmentExpression[475,503] operator="="
      left: MemberExpression[475,493]
        object: Identifier[475,485] name="globalThis"
        property: Identifier[486,493] name="isMatch"
      right: Identifier[496,503] name="isMatch"
  body[6]: VariableDeclaration[506,523] kind="const"
    declarations: VariableDeclarator[512,522]
      id: Identifier[512,517] name="calls"
      init: ArrayExpression[520,522]
  body[7]: VariableDeclaration[524,544] kind="const"
    declarations: VariableDeclarator[530,543]
      id: Identifier[530,533] name="yes"
      init: ArrowFunctionExpression[536,543] expression
        body: Literal[542,543] value=1 raw="1"
  body[8]: VariableDeclaration[545,564] kind="const"
    declarations: VariableDeclarator[551,563]
      id: Identifier[551,553] name="no"
      init: ArrowFunctionExpression[556,563] expression
        body: Literal[562,563] value=0 raw="0"
  body[9]: ExpressionStatement[565,621]
    expression: CallExpression[565,620]
      callee: MemberExpression[565,583]
        object: Identifier[565,575] name="globalThis"
        property: Identifier[576,583] name="orGuard"
      arguments[0]: Identifier[584,587] name="yes"
      arguments[1]: Identifier[589,591] name="no"
      arguments[2]: Identifier[593,595] name="no"
      arguments[3]: ArrowFunctionExpression[597,619] expression
        body: CallExpression[603,619]
          callee: MemberExpression[603,613]
            object: Identifier[603,608] name="calls"
            property: Identifier[609,613] name="push"
          arguments: Literal[614,618] value="or" raw="\"or\""
  body[10]: ExpressionStatement[622,684]
    expression: CallExpression[622,683]
      callee: MemberExpression[622,640]
        object: Identifier[622,632] name="globalThis"
        property: Identifier[633,640] name="orGuard"
      arguments[0]: Identifier[641,643] name="no"
      arguments[1]: Identifier[645,648] name="yes"
      arguments[2]: Identifier[650,653] name="yes"
      arguments[3]: ArrowFunctionExpression[655,682] expression
        body: CallExpression[661,682]
          callee: MemberExpression[661,671]
            object: Identifier[661,666] name="calls"
            property: Identifier[667,671] name="push"
          arguments: Literal[672,681] value="or rest" raw="\"or rest\""
  body[11]: ExpressionStatement[685,751]
    expression: CallExpression[685,750]
      callee: MemberExpression[685,708]
        object: Identifier[685,695] name="globalThis"
        property: Identifier[696,708] name="nullishGuard"
      arguments[0]: Identifier[709,712] name="yes"
      arguments[1]: Identifier[714,716] name="no"
      arguments[2]: Identifier[718,720] name="no"
      arguments[3]: ArrowFunctionExpression[722,749] expression
        body: CallExpression[728,749]
          callee: MemberExpression[728,738]
            object: Identifier[728,733] name="calls"
            property: Identifier[734,738] name="push"
          arguments: Literal[739,748] value="nullish" raw="\"nullish\""
  body[12]: ExpressionStatement[752,832]
    expression: CallExpression[752,831]
      callee: MemberExpression[752,775]
        object: Identifier[752,762] name="globalThis"
        property: Identifier[763,775] name="nullishGuard"
      arguments[0]: ArrowFunctionExpression[776,786] expression
        body: Literal[782,786] raw="null"
      arguments[1]: Identifier[788,791] name="yes"
      arguments[2]: Identifier[793,796] name="yes"
      arguments[3]: ArrowFunctionExpression[798,830] expression
        body: CallExpression[804,830]
          callee: MemberExpression[804,814]
            object: Identifier[804,809] name="calls"
            property: Identifier[810,814] name="push"
          arguments: Literal[815,829] value="nullish rest" raw="\"nullish rest\""
  body[13]: ExpressionStatement[833,972]
    expression: CallExpression[833,971]
      callee: MemberExpression[833,844]
        object: Identifier[833,840] name="console"
        property: Identifier[841,844] name="log"
      arguments[0]: CallExpression[847,862]
        callee: MemberExpression[847,857]
          object: Identifier[847,852] name="calls"
          property: Identifier[853,857] name="join"
        arguments: Literal[858,861] value="," raw="\",\""
      arguments[1]: CallExpression[865,916]
        callee: MemberExpression[865,883]
          object: Identifier[865,875] name="globalThis"
          property: Identifier[876,883] name="isMatch"
        arguments[0]: ArrayExpression[884,889]
          elements: Literal[885,888] value="*" raw="\"*\""
        arguments[1]: Literal[891,900] value="example" raw="\"example\""
        arguments[2]: ArrayExpression[902,915]
          elements: ArrowFunctionExpression[903,914] expression
            body: Literal[909,914] value=false raw="false"
      arguments[2]: CallExpression[919,969]
        callee: MemberExpression[919,937]
          object: Identifier[919,929] name="globalThis"
          property: Identifier[930,937] name="isMatch"
        arguments[0]: ArrayExpression[938,943]
          elements: Literal[939,942] value="*" raw="\"*\""
        arguments[1]: Literal[945,954] value="example" raw="\"example\""
        arguments[2]: ArrayExpression[956,968]
          elements: ArrowFunctionExpression[957,967] expression
            body: Literal[963,967] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
function orGuard(a, b, c, g) {
  const x = a() || b();
  if (!x) return;
  if (c()) g();
}

function nullishGuard(a, b, c, g) {
  const x = a() ?? b();
  if (!x) return;
  if (c()) g();
}

function isMatch(items, key, conditions) {
  const matches = items.includes("*") || items.includes(key);
  if (!matches) return false;
  if (conditions.every((condition) => condition())) {
    return true;
  }
  return false;
}

globalThis.orGuard = orGuard;
globalThis.nullishGuard = nullishGuard;
globalThis.isMatch = isMatch;

const calls = [];
const yes = () => 1;
const no = () => 0;
globalThis.orGuard(yes, no, no, () => calls.push("or"));
globalThis.orGuard(no, yes, yes, () => calls.push("or rest"));
globalThis.nullishGuard(yes, no, no, () => calls.push("nullish"));
globalThis.nullishGuard(() => null, yes, yes, () => calls.push("nullish rest"));
console.log(
  calls.join(","),
  globalThis.isMatch(["*"], "example", [() => false]),
  globalThis.isMatch(["*"], "example", [() => true])
);
```

## prints {"mode":"minify"}: code

```
function orGuard(a,b,c,g){const x=a()||b();if(!x)return;if(c())g()}function nullishGuard(a,b,c,g){const x=a()??b();if(!x)return;if(c())g()}function isMatch(items,key,conditions){const matches=items.includes("*")||items.includes(key);if(!matches)return false;if(conditions.every(condition=>condition())){return true}return false}globalThis.orGuard=orGuard;globalThis.nullishGuard=nullishGuard;globalThis.isMatch=isMatch;const calls=[];const yes=()=>1;const no=()=>0;globalThis.orGuard(yes,no,no,()=>calls.push("or"));globalThis.orGuard(no,yes,yes,()=>calls.push("or rest"));globalThis.nullishGuard(yes,no,no,()=>calls.push("nullish"));globalThis.nullishGuard(()=>null,yes,yes,()=>calls.push("nullish rest"));console.log(calls.join(","),globalThis.isMatch(["*"],"example",[()=>false]),globalThis.isMatch(["*"],"example",[()=>true]));
```

## prints {"mode":"minify","compress":{},"mangle":false,"sourceType":"module"}: code

```
globalThis.orGuard=function(a,b,c,g){if((a()||b())&&c())g()},globalThis.nullishGuard=function(a,b,c,g){if((a()??b())&&c())g()},globalThis.isMatch=function(items,key,conditions){return!!(items.includes("*")||items.includes(key))&&!!conditions.every(condition=>condition())};let calls=[],yes=()=>1,no=()=>0;globalThis.orGuard(yes,no,no,()=>calls.push("or")),globalThis.orGuard(no,yes,yes,()=>calls.push("or rest")),globalThis.nullishGuard(yes,no,no,()=>calls.push("nullish")),globalThis.nullishGuard(()=>null,yes,yes,()=>calls.push("nullish rest")),console.log(calls.join(","),globalThis.isMatch(["*"],"example",[()=>!1]),globalThis.isMatch(["*"],"example",[()=>!0]));
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"module"}: code

```
globalThis.orGuard=function(s,l,i,n){if((s()||l())&&i())n()},globalThis.nullishGuard=function(s,l,i,n){if((s()??l())&&i())n()},globalThis.isMatch=function(s,l,i){return!!(s.includes("*")||s.includes(l))&&!!i.every(s=>s())};let s=[],l=()=>1,i=()=>0;globalThis.orGuard(l,i,i,()=>s.push("or")),globalThis.orGuard(i,l,l,()=>s.push("or rest")),globalThis.nullishGuard(l,i,i,()=>s.push("nullish")),globalThis.nullishGuard(()=>null,l,l,()=>s.push("nullish rest")),console.log(s.join(","),globalThis.isMatch(["*"],"example",[()=>!1]),globalThis.isMatch(["*"],"example",[()=>!0]));
```

## prints {"mode":"copy"}: code

```
function orGuard(a, b, c, g) {
	const x = a() || b();
	if (!x) return;
	if (c()) g();
}

function nullishGuard(a, b, c, g) {
	const x = a() ?? b();
	if (!x) return;
	if (c()) g();
}

function isMatch(items, key, conditions) {
	const matches = items.includes("*") || items.includes(key);
	if (!matches) return false;
	if (conditions.every((condition) => condition())) {
		return true;
	}
	return false;
}

globalThis.orGuard = orGuard;
globalThis.nullishGuard = nullishGuard;
globalThis.isMatch = isMatch;

const calls = [];
const yes = () => 1;
const no = () => 0;
globalThis.orGuard(yes, no, no, () => calls.push("or"));
globalThis.orGuard(no, yes, yes, () => calls.push("or rest"));
globalThis.nullishGuard(yes, no, no, () => calls.push("nullish"));
globalThis.nullishGuard(() => null, yes, yes, () => calls.push("nullish rest"));
console.log(
	calls.join(","),
	globalThis.isMatch(["*"], "example", [() => false]),
	globalThis.isMatch(["*"], "example", [() => true])
);

```
