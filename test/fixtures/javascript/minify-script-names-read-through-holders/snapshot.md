## tokenizes: tokens

```
comment[0,69|2,69|0,2]// var[70,73] name[74,83] =[84,85] string[86,94|87,93]="member" ;[94,95] var[96,99] name[100,111] =[112,113] string[114,124|115,123]="variable" ;[124,125] var[126,129] name[130,141] =[142,143] string[144,154|145,153]="returned" ;[154,155] var[156,159] name[160,169] =[170,171] string[172,180|173,179]="copied" ;[180,181] var[182,185] name[186,196] =[197,198] string[199,208|200,207]="applied" ;[208,209] var[210,213] name[214,222] =[223,224] string[225,232|226,231]="bound" ;[232,233] var[234,237] name[238,245] =[246,247] string[248,254|249,253]="eval" ;[254,255] var[256,259] name[260,271] =[272,273] string[274,284|275,283]="function" ;[284,285] var[286,289] name[290,301] =[302,303] string[304,313|305,312]="renamed" ;[313,314] name[315,322] .[322,323] name[323,326] ([326,327] {[327,328] name[329,333] :[333,334] this[335,339] }[340,341] .[341,342] name[342,346] .[346,347] name[347,356] )[356,357] ;[357,358] var[359,362] name[363,369] =[370,371] {[372,373] name[374,378] :[378,379] this[380,384] }[385,386] ;[386,387] name[388,395] .[395,396] name[396,399] ([399,400] name[400,406] .[406,407] name[407,411] .[411,412] name[412,423] ,[423,424] name[425,431] .[431,432] name[432,438] ([438,439] name[439,445] )[445,446] ==/!=/===/!==[447,450] name[451,457] )[457,458] ;[458,459] function[460,468] name[469,476] ([476,477] )[477,478] {[479,480] var[482,485] name[486,490] =[491,492] {[493,494] name[495,499] :[499,500] this[501,505] }[506,507] ;[507,508] return[510,516] name[517,521] ;[521,522] }[523,524] name[525,532] .[532,533] name[533,536] ([536,537] name[537,544] ([544,545] )[545,546] .[546,547] name[547,551] .[551,552] name[552,563] )[563,564] ;[564,565] var[566,569] name[570,576] =[577,578] name[579,586] ([586,587] )[587,588] ;[588,589] name[590,597] .[597,598] name[598,601] ([601,602] name[602,608] .[608,609] name[609,613] .[613,614] name[614,623] )[623,624] ;[624,625] function[626,634] name[635,642] ([642,643] name[643,648] )[648,649] {[650,651] name[653,660] .[660,661] name[661,664] ([664,665] name[665,670] .[670,671] name[671,681] )[681,682] ;[682,683] }[684,685] name[686,693] .[693,694] name[694,699] ([699,700] null[700,704] ,[704,705] [[706,707] this[707,711] ][711,712] )[712,713] ;[713,714] function[715,723] name[724,729] ([729,730] name[730,735] ,[735,736] name[737,743] )[743,744] {[745,746] name[748,755] .[755,756] name[756,759] ([759,760] name[760,765] ,[765,766] name[767,773] .[773,774] name[774,782] )[782,783] ;[783,784] }[785,786] name[787,792] .[792,793] name[793,797] ([797,798] null[798,802] ,[802,803] num[804,805] )[805,806] ([806,807] this[807,811] )[811,812] ;[812,813] var[814,817] name[818,826] =[827,828] name[829,833] ;[833,834] var[835,838] name[839,852] =[853,854] name[855,863] ;[863,864] name[865,872] .[872,873] name[873,876] ([876,877] name[877,890] ([890,891] string[891,900|892,899]="viaEval" )[900,901] )[901,902] ;[902,903] var[904,907] name[908,917] =[918,919] name[920,928] ;[928,929] var[930,933] name[934,948] =[949,950] name[951,960] ;[960,961] name[962,969] .[969,970] name[970,973] ([973,974] name[974,988] ([988,989] string[989,1009|990,1008]="return viaFunction" )[1009,1010] ([1010,1011] )[1011,1012] )[1012,1013] ;[1013,1014] name[1015,1022] .[1022,1023] name[1023,1026] ([1026,1027] name[1027,1038] )[1038,1039] ;[1039,1040] end=1041
```

## parses: tree

```
Program[0,1041] sourceType="module"
  body[0]: VariableDeclaration[70,95] kind="var"
    declarations: VariableDeclarator[74,94]
      id: Identifier[74,83] name="viaMember"
      init: Literal[86,94] value="member" raw="\"member\""
  body[1]: VariableDeclaration[96,125] kind="var"
    declarations: VariableDeclarator[100,124]
      id: Identifier[100,111] name="viaVariable"
      init: Literal[114,124] value="variable" raw="\"variable\""
  body[2]: VariableDeclaration[126,155] kind="var"
    declarations: VariableDeclarator[130,154]
      id: Identifier[130,141] name="viaReturned"
      init: Literal[144,154] value="returned" raw="\"returned\""
  body[3]: VariableDeclaration[156,181] kind="var"
    declarations: VariableDeclarator[160,180]
      id: Identifier[160,169] name="viaCopied"
      init: Literal[172,180] value="copied" raw="\"copied\""
  body[4]: VariableDeclaration[182,209] kind="var"
    declarations: VariableDeclarator[186,208]
      id: Identifier[186,196] name="viaApplied"
      init: Literal[199,208] value="applied" raw="\"applied\""
  body[5]: VariableDeclaration[210,233] kind="var"
    declarations: VariableDeclarator[214,232]
      id: Identifier[214,222] name="viaBound"
      init: Literal[225,232] value="bound" raw="\"bound\""
  body[6]: VariableDeclaration[234,255] kind="var"
    declarations: VariableDeclarator[238,254]
      id: Identifier[238,245] name="viaEval"
      init: Literal[248,254] value="eval" raw="\"eval\""
  body[7]: VariableDeclaration[256,285] kind="var"
    declarations: VariableDeclarator[260,284]
      id: Identifier[260,271] name="viaFunction"
      init: Literal[274,284] value="function" raw="\"function\""
  body[8]: VariableDeclaration[286,314] kind="var"
    declarations: VariableDeclarator[290,313]
      id: Identifier[290,301] name="renamedName"
      init: Literal[304,313] value="renamed" raw="\"renamed\""
  body[9]: ExpressionStatement[315,358]
    expression: CallExpression[315,357]
      callee: MemberExpression[315,326]
        object: Identifier[315,322] name="console"
        property: Identifier[323,326] name="log"
      arguments: MemberExpression[327,356]
        object: MemberExpression[327,346]
          object: ObjectExpression[327,341]
            properties: Property[329,339] kind="init"
              key: Identifier[329,333] name="held"
              value: ThisExpression[335,339]
          property: Identifier[342,346] name="held"
        property: Identifier[347,356] name="viaMember"
  body[10]: VariableDeclaration[359,387] kind="var"
    declarations: VariableDeclarator[363,386]
      id: Identifier[363,369] name="holder"
      init: ObjectExpression[372,386]
        properties: Property[374,384] kind="init"
          key: Identifier[374,378] name="held"
          value: ThisExpression[380,384]
  body[11]: ExpressionStatement[388,459]
    expression: CallExpression[388,458]
      callee: MemberExpression[388,399]
        object: Identifier[388,395] name="console"
        property: Identifier[396,399] name="log"
      arguments[0]: MemberExpression[400,423]
        object: MemberExpression[400,411]
          object: Identifier[400,406] name="holder"
          property: Identifier[407,411] name="held"
        property: Identifier[412,423] name="viaVariable"
      arguments[1]: BinaryExpression[425,457] operator="==="
        left: CallExpression[425,446]
          callee: MemberExpression[425,438]
            object: Identifier[425,431] name="Object"
            property: Identifier[432,438] name="freeze"
          arguments: Identifier[439,445] name="holder"
        right: Identifier[451,457] name="holder"
  body[12]: FunctionDeclaration[460,524]
    id: Identifier[469,476] name="returns"
    body: BlockStatement[479,524]
      body[0]: VariableDeclaration[482,508] kind="var"
        declarations: VariableDeclarator[486,507]
          id: Identifier[486,490] name="made"
          init: ObjectExpression[493,507]
            properties: Property[495,505] kind="init"
              key: Identifier[495,499] name="held"
              value: ThisExpression[501,505]
      body[1]: ReturnStatement[510,522]
        argument: Identifier[517,521] name="made"
  body[13]: ExpressionStatement[525,565]
    expression: CallExpression[525,564]
      callee: MemberExpression[525,536]
        object: Identifier[525,532] name="console"
        property: Identifier[533,536] name="log"
      arguments: MemberExpression[537,563]
        object: MemberExpression[537,551]
          object: CallExpression[537,546]
            callee: Identifier[537,544] name="returns"
          property: Identifier[547,551] name="held"
        property: Identifier[552,563] name="viaReturned"
  body[14]: VariableDeclaration[566,589] kind="var"
    declarations: VariableDeclarator[570,588]
      id: Identifier[570,576] name="copied"
      init: CallExpression[579,588]
        callee: Identifier[579,586] name="returns"
  body[15]: ExpressionStatement[590,625]
    expression: CallExpression[590,624]
      callee: MemberExpression[590,601]
        object: Identifier[590,597] name="console"
        property: Identifier[598,601] name="log"
      arguments: MemberExpression[602,623]
        object: MemberExpression[602,613]
          object: Identifier[602,608] name="copied"
          property: Identifier[609,613] name="held"
        property: Identifier[614,623] name="viaCopied"
  body[16]: FunctionDeclaration[626,685]
    id: Identifier[635,642] name="applied"
    params: Identifier[643,648] name="first"
    body: BlockStatement[650,685]
      body: ExpressionStatement[653,683]
        expression: CallExpression[653,682]
          callee: MemberExpression[653,664]
            object: Identifier[653,660] name="console"
            property: Identifier[661,664] name="log"
          arguments: MemberExpression[665,681]
            object: Identifier[665,670] name="first"
            property: Identifier[671,681] name="viaApplied"
  body[17]: ExpressionStatement[686,714]
    expression: CallExpression[686,713]
      callee: MemberExpression[686,699]
        object: Identifier[686,693] name="applied"
        property: Identifier[694,699] name="apply"
      arguments[0]: Literal[700,704] raw="null"
      arguments[1]: ArrayExpression[706,712]
        elements: ThisExpression[707,711]
  body[18]: FunctionDeclaration[715,786]
    id: Identifier[724,729] name="bound"
    params[0]: Identifier[730,735] name="first"
    params[1]: Identifier[737,743] name="second"
    body: BlockStatement[745,786]
      body: ExpressionStatement[748,784]
        expression: CallExpression[748,783]
          callee: MemberExpression[748,759]
            object: Identifier[748,755] name="console"
            property: Identifier[756,759] name="log"
          arguments[0]: Identifier[760,765] name="first"
          arguments[1]: MemberExpression[767,782]
            object: Identifier[767,773] name="second"
            property: Identifier[774,782] name="viaBound"
  body[19]: ExpressionStatement[787,813]
    expression: CallExpression[787,812]
      callee: CallExpression[787,806]
        callee: MemberExpression[787,797]
          object: Identifier[787,792] name="bound"
          property: Identifier[793,797] name="bind"
        arguments[0]: Literal[798,802] raw="null"
        arguments[1]: Literal[804,805] value=1 raw="1"
      arguments: ThisExpression[807,811]
  body[20]: VariableDeclaration[814,834] kind="var"
    declarations: VariableDeclarator[818,833]
      id: Identifier[818,826] name="evaluate"
      init: Identifier[829,833] name="eval"
  body[21]: VariableDeclaration[835,864] kind="var"
    declarations: VariableDeclarator[839,863]
      id: Identifier[839,852] name="evaluateAgain"
      init: Identifier[855,863] name="evaluate"
  body[22]: ExpressionStatement[865,903]
    expression: CallExpression[865,902]
      callee: MemberExpression[865,876]
        object: Identifier[865,872] name="console"
        property: Identifier[873,876] name="log"
      arguments: CallExpression[877,901]
        callee: Identifier[877,890] name="evaluateAgain"
        arguments: Literal[891,900] value="viaEval" raw="\"viaEval\""
  body[23]: VariableDeclaration[904,929] kind="var"
    declarations: VariableDeclarator[908,928]
      id: Identifier[908,917] name="construct"
      init: Identifier[920,928] name="Function"
  body[24]: VariableDeclaration[930,961] kind="var"
    declarations: VariableDeclarator[934,960]
      id: Identifier[934,948] name="constructAgain"
      init: Identifier[951,960] name="construct"
  body[25]: ExpressionStatement[962,1014]
    expression: CallExpression[962,1013]
      callee: MemberExpression[962,973]
        object: Identifier[962,969] name="console"
        property: Identifier[970,973] name="log"
      arguments: CallExpression[974,1012]
        callee: CallExpression[974,1010]
          callee: Identifier[974,988] name="constructAgain"
          arguments: Literal[989,1009] value="return viaFunction" raw="\"return viaFunction\""
  body[26]: ExpressionStatement[1015,1040]
    expression: CallExpression[1015,1039]
      callee: MemberExpression[1015,1026]
        object: Identifier[1015,1022] name="console"
        property: Identifier[1023,1026] name="log"
      arguments: Identifier[1027,1038] name="renamedName"
```

## prints {"mode":"beautify"}: code

```
var viaMember = "member";
var viaVariable = "variable";
var viaReturned = "returned";
var viaCopied = "copied";
var viaApplied = "applied";
var viaBound = "bound";
var viaEval = "eval";
var viaFunction = "function";
var renamedName = "renamed";
console.log({ held: this }.held.viaMember);
var holder = { held: this };
console.log(holder.held.viaVariable, Object.freeze(holder) === holder);
function returns() {
  var made = { held: this };
  return made;
}
console.log(returns().held.viaReturned);
var copied = returns();
console.log(copied.held.viaCopied);
function applied(first) {
  console.log(first.viaApplied);
}
applied.apply(null, [this]);
function bound(first, second) {
  console.log(first, second.viaBound);
}
bound.bind(null, 1)(this);
var evaluate = eval;
var evaluateAgain = evaluate;
console.log(evaluateAgain("viaEval"));
var construct = Function;
var constructAgain = construct;
console.log(constructAgain("return viaFunction")());
console.log(renamedName);
```

## prints {"mode":"minify"}: code

```
var viaMember="member";var viaVariable="variable";var viaReturned="returned";var viaCopied="copied";var viaApplied="applied";var viaBound="bound";var viaEval="eval";var viaFunction="function";var renamedName="renamed";console.log({held:this}.held.viaMember);var holder={held:this};console.log(holder.held.viaVariable,Object.freeze(holder)===holder);function returns(){var made={held:this};return made}console.log(returns().held.viaReturned);var copied=returns();console.log(copied.held.viaCopied);function applied(first){console.log(first.viaApplied)}applied.apply(null,[this]);function bound(first,second){console.log(first,second.viaBound)}bound.bind(null,1)(this);var evaluate=eval;var evaluateAgain=evaluate;console.log(evaluateAgain("viaEval"));var construct=Function;var constructAgain=construct;console.log(constructAgain("return viaFunction")());console.log(renamedName);
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":{"toplevel":true}}: code

```
var viaMember="member";var viaVariable="variable";var viaReturned="returned";var viaCopied="copied";var viaApplied="applied";var viaBound="bound";var viaEval="eval";var viaFunction="function";var renamedName="renamed";console.log({held:this}.held.viaMember);var holder={held:this};console.log(holder.held.viaVariable,Object.freeze(holder)===holder);function returns(){var e={held:this};return e}console.log(returns().held.viaReturned);var copied=returns();console.log(copied.held.viaCopied);function applied(e){console.log(e.viaApplied)}applied.apply(null,[this]);function bound(e,a){console.log(e,a.viaBound)}bound.bind(null,1)(this);var evaluate=eval;var evaluateAgain=evaluate;console.log(evaluateAgain("viaEval"));var construct=Function;var constructAgain=construct;console.log(constructAgain("return viaFunction")());console.log(renamedName);
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{"toplevel":true}}: code

```
var viaMember="member",viaVariable="variable",viaReturned="returned",viaCopied="copied",viaApplied="applied",viaBound="bound",viaEval="eval",viaFunction="function",renamedName="renamed";console.log(this.viaMember);var holder={held:this};console.log(holder.held.viaVariable,Object.freeze(holder)===holder);function returns(){return{held:this}}console.log(returns().held.viaReturned);var copied=returns();console.log(copied.held.viaCopied);function applied(e){console.log(e.viaApplied)}applied.apply(null,[this]);function bound(e,a){console.log(e,a.viaBound)}bound.bind(null,1)(this);var evaluate=eval,evaluateAgain=evaluate;console.log(evaluateAgain("viaEval"));var construct=Function,constructAgain=construct;console.log(constructAgain("return viaFunction")()),console.log(renamedName);
```

## prints {"mode":"copy"}: code

```
// Each `via...` is read off the global object, so it keeps its name.
var viaMember = "member";
var viaVariable = "variable";
var viaReturned = "returned";
var viaCopied = "copied";
var viaApplied = "applied";
var viaBound = "bound";
var viaEval = "eval";
var viaFunction = "function";
var renamedName = "renamed";
console.log({ held: this }.held.viaMember);
var holder = { held: this };
console.log(holder.held.viaVariable, Object.freeze(holder) === holder);
function returns() {
	var made = { held: this };
	return made;
}
console.log(returns().held.viaReturned);
var copied = returns();
console.log(copied.held.viaCopied);
function applied(first) {
	console.log(first.viaApplied);
}
applied.apply(null, [this]);
function bound(first, second) {
	console.log(first, second.viaBound);
}
bound.bind(null, 1)(this);
var evaluate = eval;
var evaluateAgain = evaluate;
console.log(evaluateAgain("viaEval"));
var construct = Function;
var constructAgain = construct;
console.log(constructAgain("return viaFunction")());
console.log(renamedName);

```
