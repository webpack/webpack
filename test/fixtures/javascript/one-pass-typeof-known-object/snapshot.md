## tokenizes: tokens

```
comment[0,69|2,69|0,2]// const[70,75] name[76,79] =[80,81] {[82,83] }[83,84] ;[84,85] if[86,88] ([89,90] typeof[90,96] name[97,100] ==/!=/===/!==[101,104] string[105,116|106,115]="undefined" )[116,117] name[118,125] .[125,126] name[126,129] ([129,130] typeof[130,136] name[137,140] )[140,141] ;[141,142] var[143,146] name[147,149] =[150,151] function[152,160] ([161,162] )[162,163] {[164,165] name[167,174] .[174,175] name[175,178] ([178,179] name[179,184] )[184,185] ;[185,186] }[187,188] ;[188,189] var[190,193] name[194,199] =[200,201] num[202,203] ;[203,204] name[205,210] ++/--[210,212] </>/<=/>=[213,214] num[215,216] &&[217,219] string[220,230|221,229]="function" ==/!=/===/!==[231,233] typeof[234,240] name[241,243] &&[244,246] name[247,249] ([249,250] )[250,251] ;[251,252] name[253,258] ++/--[258,260] </>/<=/>=[261,262] num[263,264] &&[265,267] string[268,278|269,277]="function" ==/!=/===/!==[279,281] typeof[282,288] name[289,291] &&[292,294] name[295,297] ([297,298] )[298,299] ;[299,300] function[301,309] name[310,318] ([318,319] )[319,320] {[321,322] return[324,330] num[331,332] ;[332,333] }[334,335] name[336,343] .[343,344] name[344,347] ([347,348] typeof[348,354] name[355,363] )[363,364] ;[364,365] comment[366,426|368,426|366,368]// name[427,434] .[434,435] name[435,438] ([438,439] typeof[439,445] name[446,451] )[451,452] ;[452,453] var[454,457] name[458,463] =[464,465] [[466,467] ][467,468] ;[468,469] name[470,477] .[477,478] name[478,481] ([481,482] typeof[482,488] name[489,494] )[494,495] ;[495,496] function[497,505] name[506,513] ([513,514] )[514,515] {[516,517] }[517,518] name[519,526] .[526,527] name[527,530] ([530,531] typeof[531,537] name[538,545] )[545,546] ;[546,547] name[548,555] =[556,557] num[558,559] ;[559,560] name[561,568] .[568,569] name[569,572] ([572,573] typeof[573,579] name[580,587] )[587,588] ;[588,589] function[590,598] name[599,604] ([604,605] )[605,606] {[607,608] return[610,616] typeof[617,623] name[624,628] ;[628,629] }[630,631] try[632,635] {[636,637] name[639,646] .[646,647] name[647,650] ([650,651] name[651,656] ([656,657] )[657,658] )[658,659] ;[659,660] }[661,662] catch[663,668] ([669,670] name[670,671] )[671,672] {[673,674] name[676,683] .[683,684] name[684,687] ([687,688] name[688,689] .[689,690] name[690,694] )[694,695] ;[695,696] }[697,698] const[699,704] name[705,709] =[710,711] regexp[712,715|713,714]=/x/ ;[715,716] name[717,724] .[724,725] name[725,728] ([728,729] name[729,734] ([734,735] )[735,736] ,[736,737] typeof[738,744] name[745,749] )[749,750] ;[750,751] {[752,753] function[755,763] name[764,771] ([771,772] )[772,773] {[774,775] }[775,776] }[777,778] name[779,786] .[786,787] name[787,790] ([790,791] typeof[791,797] name[798,805] )[805,806] ;[806,807] end=808
```

## parses: tree

```
Program[0,808] sourceType="module"
  body[0]: VariableDeclaration[70,85] kind="const"
    declarations: VariableDeclarator[76,84]
      id: Identifier[76,79] name="obj"
      init: ObjectExpression[82,84]
  body[1]: IfStatement[86,142]
    test: BinaryExpression[90,116] operator="!=="
      left: UnaryExpression[90,100] prefix operator="typeof"
        argument: Identifier[97,100] name="obj"
      right: Literal[105,116] value="undefined" raw="\"undefined\""
    consequent: ExpressionStatement[118,142]
      expression: CallExpression[118,141]
        callee: MemberExpression[118,129]
          object: Identifier[118,125] name="console"
          property: Identifier[126,129] name="log"
        arguments: UnaryExpression[130,140] prefix operator="typeof"
          argument: Identifier[137,140] name="obj"
  body[2]: VariableDeclaration[143,189] kind="var"
    declarations: VariableDeclarator[147,188]
      id: Identifier[147,149] name="fn"
      init: FunctionExpression[152,188]
        body: BlockStatement[164,188]
          body: ExpressionStatement[167,186]
            expression: CallExpression[167,185]
              callee: MemberExpression[167,178]
                object: Identifier[167,174] name="console"
                property: Identifier[175,178] name="log"
              arguments: Identifier[179,184] name="count"
  body[3]: VariableDeclaration[190,204] kind="var"
    declarations: VariableDeclarator[194,203]
      id: Identifier[194,199] name="count"
      init: Literal[202,203] value=0 raw="0"
  body[4]: ExpressionStatement[205,252]
    expression: LogicalExpression[205,251] operator="&&"
      left: LogicalExpression[205,243] operator="&&"
        left: BinaryExpression[205,216] operator="<"
          left: UpdateExpression[205,212] operator="++"
            argument: Identifier[205,210] name="count"
          right: Literal[215,216] value=2 raw="2"
        right: BinaryExpression[220,243] operator="=="
          left: Literal[220,230] value="function" raw="\"function\""
          right: UnaryExpression[234,243] prefix operator="typeof"
            argument: Identifier[241,243] name="fn"
      right: CallExpression[247,251]
        callee: Identifier[247,249] name="fn"
  body[5]: ExpressionStatement[253,300]
    expression: LogicalExpression[253,299] operator="&&"
      left: LogicalExpression[253,291] operator="&&"
        left: BinaryExpression[253,264] operator="<"
          left: UpdateExpression[253,260] operator="++"
            argument: Identifier[253,258] name="count"
          right: Literal[263,264] value=2 raw="2"
        right: BinaryExpression[268,291] operator="=="
          left: Literal[268,278] value="function" raw="\"function\""
          right: UnaryExpression[282,291] prefix operator="typeof"
            argument: Identifier[289,291] name="fn"
      right: CallExpression[295,299]
        callee: Identifier[295,297] name="fn"
  body[6]: FunctionDeclaration[301,335]
    id: Identifier[310,318] name="declared"
    body: BlockStatement[321,335]
      body: ReturnStatement[324,333]
        argument: Literal[331,332] value=1 raw="1"
  body[7]: ExpressionStatement[336,365]
    expression: CallExpression[336,364]
      callee: MemberExpression[336,347]
        object: Identifier[336,343] name="console"
        property: Identifier[344,347] name="log"
      arguments: UnaryExpression[348,363] prefix operator="typeof"
        argument: Identifier[355,363] name="declared"
  body[8]: ExpressionStatement[427,453]
    expression: CallExpression[427,452]
      callee: MemberExpression[427,438]
        object: Identifier[427,434] name="console"
        property: Identifier[435,438] name="log"
      arguments: UnaryExpression[439,451] prefix operator="typeof"
        argument: Identifier[446,451] name="later"
  body[9]: VariableDeclaration[454,469] kind="var"
    declarations: VariableDeclarator[458,468]
      id: Identifier[458,463] name="later"
      init: ArrayExpression[466,468]
  body[10]: ExpressionStatement[470,496]
    expression: CallExpression[470,495]
      callee: MemberExpression[470,481]
        object: Identifier[470,477] name="console"
        property: Identifier[478,481] name="log"
      arguments: UnaryExpression[482,494] prefix operator="typeof"
        argument: Identifier[489,494] name="later"
  body[11]: FunctionDeclaration[497,518]
    id: Identifier[506,513] name="changed"
    body: BlockStatement[516,518]
  body[12]: ExpressionStatement[519,547]
    expression: CallExpression[519,546]
      callee: MemberExpression[519,530]
        object: Identifier[519,526] name="console"
        property: Identifier[527,530] name="log"
      arguments: UnaryExpression[531,545] prefix operator="typeof"
        argument: Identifier[538,545] name="changed"
  body[13]: ExpressionStatement[548,560]
    expression: AssignmentExpression[548,559] operator="="
      left: Identifier[548,555] name="changed"
      right: Literal[558,559] value=1 raw="1"
  body[14]: ExpressionStatement[561,589]
    expression: CallExpression[561,588]
      callee: MemberExpression[561,572]
        object: Identifier[561,568] name="console"
        property: Identifier[569,572] name="log"
      arguments: UnaryExpression[573,587] prefix operator="typeof"
        argument: Identifier[580,587] name="changed"
  body[15]: FunctionDeclaration[590,631]
    id: Identifier[599,604] name="early"
    body: BlockStatement[607,631]
      body: ReturnStatement[610,629]
        argument: UnaryExpression[617,628] prefix operator="typeof"
          argument: Identifier[624,628] name="dead"
  body[16]: TryStatement[632,698]
    block: BlockStatement[636,662]
      body: ExpressionStatement[639,660]
        expression: CallExpression[639,659]
          callee: MemberExpression[639,650]
            object: Identifier[639,646] name="console"
            property: Identifier[647,650] name="log"
          arguments: CallExpression[651,658]
            callee: Identifier[651,656] name="early"
    handler: CatchClause[663,698]
      param: Identifier[670,671] name="e"
      body: BlockStatement[673,698]
        body: ExpressionStatement[676,696]
          expression: CallExpression[676,695]
            callee: MemberExpression[676,687]
              object: Identifier[676,683] name="console"
              property: Identifier[684,687] name="log"
            arguments: MemberExpression[688,694]
              object: Identifier[688,689] name="e"
              property: Identifier[690,694] name="name"
  body[17]: VariableDeclaration[699,716] kind="const"
    declarations: VariableDeclarator[705,715]
      id: Identifier[705,709] name="dead"
      init: Literal[712,715] raw="/x/"
  body[18]: ExpressionStatement[717,751]
    expression: CallExpression[717,750]
      callee: MemberExpression[717,728]
        object: Identifier[717,724] name="console"
        property: Identifier[725,728] name="log"
      arguments[0]: CallExpression[729,736]
        callee: Identifier[729,734] name="early"
      arguments[1]: UnaryExpression[738,749] prefix operator="typeof"
        argument: Identifier[745,749] name="dead"
  body[19]: BlockStatement[752,778]
    body: FunctionDeclaration[755,776]
      id: Identifier[764,771] name="inBlock"
      body: BlockStatement[774,776]
  body[20]: ExpressionStatement[779,807]
    expression: CallExpression[779,806]
      callee: MemberExpression[779,790]
        object: Identifier[779,786] name="console"
        property: Identifier[787,790] name="log"
      arguments: UnaryExpression[791,805] prefix operator="typeof"
        argument: Identifier[798,805] name="inBlock"
```

## prints {"mode":"beautify"}: code

```
const obj = {};
if (typeof obj !== "undefined") console.log(typeof obj);
var fn =
  function() {
    console.log(count);
  };
var count = 0;
count++ < 2 && "function" == typeof fn && fn();
count++ < 2 && "function" == typeof fn && fn();
function declared() {
  return 1;
}
console.log(typeof declared);
console.log(typeof later);
var later = [];
console.log(typeof later);
function changed() {}
console.log(typeof changed);
changed = 1;
console.log(typeof changed);
function early() {
  return typeof dead;
}
try {
  console.log(early());
} catch (e) {
  console.log(e.name);
}
const dead = /x/;
console.log(early(), typeof dead);
{
  function inBlock() {}
}
console.log(typeof inBlock);
```

## prints {"mode":"minify"}: code

```
const obj={};if(typeof obj!=="undefined")console.log(typeof obj);var fn=function(){console.log(count)};var count=0;count++<2&&"function"==typeof fn&&fn();count++<2&&"function"==typeof fn&&fn();function declared(){return 1}console.log(typeof declared);console.log(typeof later);var later=[];console.log(typeof later);function changed(){}console.log(typeof changed);changed=1;console.log(typeof changed);function early(){return typeof dead}try{console.log(early())}catch(e){console.log(e.name)}const dead=/x/;console.log(early(),typeof dead);{function inBlock(){}}console.log(typeof inBlock);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("object");var fn=function(){console.log(count)},count=0;count++<2&&fn(),count++<2&&fn(),console.log("function"),console.log(typeof later);var later=[];console.log(typeof later);function changed(){}console.log(typeof changed),changed=1,console.log(typeof changed);function early(){return typeof dead}try{console.log(early())}catch(e){console.log(e.name)}let dead=/x/;console.log(early(),"object");{function inBlock(){}}console.log(typeof inBlock);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const obj={};console.log("object");var fn=function(){console.log(count)},count=0;count++<2&&"function"==typeof fn&&fn(),count++<2&&"function"==typeof fn&&fn();function declared(){return 1}console.log(typeof declared),console.log(typeof later);var later=[];console.log(typeof later);function changed(){}console.log(typeof changed),changed=1,console.log(typeof changed);function early(){return typeof dead}try{console.log(early())}catch(e){console.log(e.name)}const dead=/x/;console.log(early(),"object");{function inBlock(){}}console.log(typeof inBlock);
```

## prints {"mode":"copy"}: code

```
// A `typeof` of a name set to an object or function nothing changes.
const obj = {};
if (typeof obj !== "undefined") console.log(typeof obj);
var fn = function () {
	console.log(count);
};
var count = 0;
count++ < 2 && "function" == typeof fn && fn();
count++ < 2 && "function" == typeof fn && fn();
function declared() {
	return 1;
}
console.log(typeof declared);
// Read before it is set, or written, its type is not known.
console.log(typeof later);
var later = [];
console.log(typeof later);
function changed() {}
console.log(typeof changed);
changed = 1;
console.log(typeof changed);
function early() {
	return typeof dead;
}
try {
	console.log(early());
} catch (e) {
	console.log(e.name);
}
const dead = /x/;
console.log(early(), typeof dead);
{
	function inBlock() {}
}
console.log(typeof inBlock);

```
