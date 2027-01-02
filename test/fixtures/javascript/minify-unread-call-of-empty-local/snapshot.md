## tokenizes: tokens

```
comment[0,77|2,77|0,2]// comment[78,97|80,97|78,80]// const[98,103] name[104,107] =[108,109] [[110,111] ][111,112] ;[112,113] name[114,117] name[118,123] =[124,125] num[126,127] ;[127,128] function[129,137] name[138,147] ([147,148] name[148,153] )[153,154] {[155,156] const[158,163] name[164,169] =[170,171] function[172,180] ([181,182] )[182,183] {[184,185] }[185,186] ;[186,187] name[189,194] ;[194,195] name[197,202] ([202,203] name[203,208] )[208,209] ;[209,210] name[212,215] .[215,216] name[216,220] ([220,221] string[221,232|222,231]="statement" )[232,233] ;[233,234] }[235,236] function[237,245] name[246,251] ([251,252] )[252,253] {[254,255] const[257,262] name[263,268] =[269,270] function[271,279] name[280,283] ([283,284] )[284,285] {[286,287] }[287,288] ;[288,289] name[291,296] ;[296,297] name[299,304] ([304,305] )[305,306] ;[306,307] name[309,312] .[312,313] name[313,317] ([317,318] string[318,325|319,324]="named" )[325,326] ;[326,327] }[328,329] function[330,338] name[339,346] ([346,347] name[347,352] )[352,353] {[354,355] const[357,362] name[363,368] =[369,370] ([371,372] )[372,373] =>[374,376] {[377,378] }[378,379] ;[379,380] name[382,387] ;[387,388] name[390,395] :[395,396] name[397,402] ([402,403] name[403,408] )[408,409] ;[409,410] name[412,415] .[415,416] name[416,420] ([420,421] string[421,430|422,429]="labeled" )[430,431] ;[431,432] }[433,434] function[435,443] name[444,450] ([450,451] name[451,456] )[456,457] {[458,459] const[461,466] name[467,472] =[473,474] ([475,476] )[476,477] =>[478,480] {[481,482] }[482,483] ;[483,484] name[486,491] ;[491,492] while[494,499] ([500,501] name[501,506] ++/--[506,508] </>/<=/>=[509,510] num[511,512] )[512,513] name[514,519] ([519,520] name[520,525] )[525,526] ;[526,527] name[529,532] .[532,533] name[533,537] ([537,538] string[538,546|539,545]="looped" )[546,547] ;[547,548] }[549,550] function[551,559] name[560,567] ([567,568] name[568,573] )[573,574] {[575,576] const[578,583] name[584,589] =[590,591] ([592,593] )[593,594] =>[595,597] {[598,599] }[599,600] ;[600,601] name[603,608] ;[608,609] if[611,613] ([614,615] name[615,620] )[620,621] name[622,627] ([627,628] name[628,633] )[633,634] ;[634,635] name[637,640] .[640,641] name[641,645] ([645,646] string[646,655|647,654]="guarded" )[655,656] ;[656,657] }[658,659] name[660,669] ([669,670] num[670,671] )[671,672] ;[672,673] name[674,683] ([683,684] num[684,685] )[685,686] ;[686,687] name[688,693] ([693,694] )[694,695] ;[695,696] name[697,702] ([702,703] )[703,704] ;[704,705] name[706,713] ([713,714] num[714,715] )[715,716] ;[716,717] name[718,725] ([725,726] num[726,727] )[727,728] ;[728,729] name[730,736] ([736,737] num[737,738] )[738,739] ;[739,740] name[741,747] ([747,748] num[748,749] )[749,750] ;[750,751] name[752,759] ([759,760] num[760,761] )[761,762] ;[762,763] name[764,771] ([771,772] num[772,773] )[773,774] ;[774,775] name[776,783] .[783,784] name[784,787] ([787,788] name[788,791] .[791,792] name[792,796] ([796,797] )[797,798] )[798,799] ;[799,800] end=801
```

## parses: tree

```
Program[0,801] sourceType="module"
  body[0]: VariableDeclaration[98,113] kind="const"
    declarations: VariableDeclarator[104,112]
      id: Identifier[104,107] name="log"
      init: ArrayExpression[110,112]
  body[1]: VariableDeclaration[114,128] kind="let"
    declarations: VariableDeclarator[118,127]
      id: Identifier[118,123] name="turns"
      init: Literal[126,127] value=0 raw="0"
  body[2]: FunctionDeclaration[129,236]
    id: Identifier[138,147] name="statement"
    params: Identifier[148,153] name="value"
    body: BlockStatement[155,236]
      body[0]: VariableDeclaration[158,187] kind="const"
        declarations: VariableDeclarator[164,186]
          id: Identifier[164,169] name="empty"
          init: FunctionExpression[172,186]
            body: BlockStatement[184,186]
      body[1]: ExpressionStatement[189,195]
        expression: Identifier[189,194] name="empty"
      body[2]: ExpressionStatement[197,210]
        expression: CallExpression[197,209]
          callee: Identifier[197,202] name="empty"
          arguments: Identifier[203,208] name="value"
      body[3]: ExpressionStatement[212,234]
        expression: CallExpression[212,233]
          callee: MemberExpression[212,220]
            object: Identifier[212,215] name="log"
            property: Identifier[216,220] name="push"
          arguments: Literal[221,232] value="statement" raw="\"statement\""
  body[3]: FunctionDeclaration[237,329]
    id: Identifier[246,251] name="named"
    body: BlockStatement[254,329]
      body[0]: VariableDeclaration[257,289] kind="const"
        declarations: VariableDeclarator[263,288]
          id: Identifier[263,268] name="empty"
          init: FunctionExpression[271,288]
            id: Identifier[280,283] name="own"
            body: BlockStatement[286,288]
      body[1]: ExpressionStatement[291,297]
        expression: Identifier[291,296] name="empty"
      body[2]: ExpressionStatement[299,307]
        expression: CallExpression[299,306]
          callee: Identifier[299,304] name="empty"
      body[3]: ExpressionStatement[309,327]
        expression: CallExpression[309,326]
          callee: MemberExpression[309,317]
            object: Identifier[309,312] name="log"
            property: Identifier[313,317] name="push"
          arguments: Literal[318,325] value="named" raw="\"named\""
  body[4]: FunctionDeclaration[330,434]
    id: Identifier[339,346] name="labeled"
    params: Identifier[347,352] name="value"
    body: BlockStatement[354,434]
      body[0]: VariableDeclaration[357,380] kind="const"
        declarations: VariableDeclarator[363,379]
          id: Identifier[363,368] name="empty"
          init: ArrowFunctionExpression[371,379]
            body: BlockStatement[377,379]
      body[1]: ExpressionStatement[382,388]
        expression: Identifier[382,387] name="empty"
      body[2]: LabeledStatement[390,410]
        label: Identifier[390,395] name="outer"
        body: ExpressionStatement[397,410]
          expression: CallExpression[397,409]
            callee: Identifier[397,402] name="empty"
            arguments: Identifier[403,408] name="value"
      body[3]: ExpressionStatement[412,432]
        expression: CallExpression[412,431]
          callee: MemberExpression[412,420]
            object: Identifier[412,415] name="log"
            property: Identifier[416,420] name="push"
          arguments: Literal[421,430] value="labeled" raw="\"labeled\""
  body[5]: FunctionDeclaration[435,550]
    id: Identifier[444,450] name="looped"
    params: Identifier[451,456] name="value"
    body: BlockStatement[458,550]
      body[0]: VariableDeclaration[461,484] kind="const"
        declarations: VariableDeclarator[467,483]
          id: Identifier[467,472] name="empty"
          init: ArrowFunctionExpression[475,483]
            body: BlockStatement[481,483]
      body[1]: ExpressionStatement[486,492]
        expression: Identifier[486,491] name="empty"
      body[2]: WhileStatement[494,527]
        test: BinaryExpression[501,512] operator="<"
          left: UpdateExpression[501,508] operator="++"
            argument: Identifier[501,506] name="turns"
          right: Literal[511,512] value=2 raw="2"
        body: ExpressionStatement[514,527]
          expression: CallExpression[514,526]
            callee: Identifier[514,519] name="empty"
            arguments: Identifier[520,525] name="value"
      body[3]: ExpressionStatement[529,548]
        expression: CallExpression[529,547]
          callee: MemberExpression[529,537]
            object: Identifier[529,532] name="log"
            property: Identifier[533,537] name="push"
          arguments: Literal[538,546] value="looped" raw="\"looped\""
  body[6]: FunctionDeclaration[551,659]
    id: Identifier[560,567] name="guarded"
    params: Identifier[568,573] name="value"
    body: BlockStatement[575,659]
      body[0]: VariableDeclaration[578,601] kind="const"
        declarations: VariableDeclarator[584,600]
          id: Identifier[584,589] name="empty"
          init: ArrowFunctionExpression[592,600]
            body: BlockStatement[598,600]
      body[1]: ExpressionStatement[603,609]
        expression: Identifier[603,608] name="empty"
      body[2]: IfStatement[611,635]
        test: Identifier[615,620] name="turns"
        consequent: ExpressionStatement[622,635]
          expression: CallExpression[622,634]
            callee: Identifier[622,627] name="empty"
            arguments: Identifier[628,633] name="value"
      body[3]: ExpressionStatement[637,657]
        expression: CallExpression[637,656]
          callee: MemberExpression[637,645]
            object: Identifier[637,640] name="log"
            property: Identifier[641,645] name="push"
          arguments: Literal[646,655] value="guarded" raw="\"guarded\""
  body[7]: ExpressionStatement[660,673]
    expression: CallExpression[660,672]
      callee: Identifier[660,669] name="statement"
      arguments: Literal[670,671] value=1 raw="1"
  body[8]: ExpressionStatement[674,687]
    expression: CallExpression[674,686]
      callee: Identifier[674,683] name="statement"
      arguments: Literal[684,685] value=2 raw="2"
  body[9]: ExpressionStatement[688,696]
    expression: CallExpression[688,695]
      callee: Identifier[688,693] name="named"
  body[10]: ExpressionStatement[697,705]
    expression: CallExpression[697,704]
      callee: Identifier[697,702] name="named"
  body[11]: ExpressionStatement[706,717]
    expression: CallExpression[706,716]
      callee: Identifier[706,713] name="labeled"
      arguments: Literal[714,715] value=1 raw="1"
  body[12]: ExpressionStatement[718,729]
    expression: CallExpression[718,728]
      callee: Identifier[718,725] name="labeled"
      arguments: Literal[726,727] value=2 raw="2"
  body[13]: ExpressionStatement[730,740]
    expression: CallExpression[730,739]
      callee: Identifier[730,736] name="looped"
      arguments: Literal[737,738] value=1 raw="1"
  body[14]: ExpressionStatement[741,751]
    expression: CallExpression[741,750]
      callee: Identifier[741,747] name="looped"
      arguments: Literal[748,749] value=2 raw="2"
  body[15]: ExpressionStatement[752,763]
    expression: CallExpression[752,762]
      callee: Identifier[752,759] name="guarded"
      arguments: Literal[760,761] value=1 raw="1"
  body[16]: ExpressionStatement[764,775]
    expression: CallExpression[764,774]
      callee: Identifier[764,771] name="guarded"
      arguments: Literal[772,773] value=0 raw="0"
  body[17]: ExpressionStatement[776,800]
    expression: CallExpression[776,799]
      callee: MemberExpression[776,787]
        object: Identifier[776,783] name="console"
        property: Identifier[784,787] name="log"
      arguments: CallExpression[788,798]
        callee: MemberExpression[788,796]
          object: Identifier[788,791] name="log"
          property: Identifier[792,796] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
let turns = 0;
function statement(value) {
  const empty = function () {};
  empty;
  empty(value);
  log.push("statement");
}
function named() {
  const empty = function own() {};
  empty;
  empty();
  log.push("named");
}
function labeled(value) {
  const empty = () => {};
  empty;
  outer: empty(value);
  log.push("labeled");
}
function looped(value) {
  const empty = () => {};
  empty;
  while (turns++ < 2) empty(value);
  log.push("looped");
}
function guarded(value) {
  const empty = () => {};
  empty;
  if (turns) empty(value);
  log.push("guarded");
}
statement(1);
statement(2);
named();
named();
labeled(1);
labeled(2);
looped(1);
looped(2);
guarded(1);
guarded(0);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];let turns=0;function statement(value){const empty=function(){};empty;empty(value);log.push("statement")}function named(){const empty=function own(){};empty;empty();log.push("named")}function labeled(value){const empty=()=>{};empty;outer:empty(value);log.push("labeled")}function looped(value){const empty=()=>{};empty;while(turns++<2)empty(value);log.push("looped")}function guarded(value){const empty=()=>{};empty;if(turns)empty(value);log.push("guarded")}statement(1);statement(2);named();named();labeled(1);labeled(2);looped(1);looped(2);guarded(1);guarded(0);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[];let turns=0;function statement(value){log.push("statement")}function named(){log.push("named")}function labeled(value){log.push("labeled")}function looped(value){for(;turns++<2;);log.push("looped")}function guarded(value){turns;log.push("guarded")}statement(1);statement(2);named();named();labeled(1);labeled(2);looped(1);looped(2);guarded(1);guarded(0);console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// A call of an empty local, read elsewhere where nothing reads it, goes with
// the declaration.
const log = [];
let turns = 0;
function statement(value) {
	const empty = function () {};
	empty;
	empty(value);
	log.push("statement");
}
function named() {
	const empty = function own() {};
	empty;
	empty();
	log.push("named");
}
function labeled(value) {
	const empty = () => {};
	empty;
	outer: empty(value);
	log.push("labeled");
}
function looped(value) {
	const empty = () => {};
	empty;
	while (turns++ < 2) empty(value);
	log.push("looped");
}
function guarded(value) {
	const empty = () => {};
	empty;
	if (turns) empty(value);
	log.push("guarded");
}
statement(1);
statement(2);
named();
named();
labeled(1);
labeled(2);
looped(1);
looped(2);
guarded(1);
guarded(0);
console.log(log.join());

```
