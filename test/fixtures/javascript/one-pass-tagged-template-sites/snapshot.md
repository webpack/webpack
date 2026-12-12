## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] ][12,13] ;[13,14] function[15,23] name[24,32] ([32,33] name[33,40] )[40,41] {[42,43] name[45,49] .[49,50] name[50,54] ([54,55] name[55,62] )[62,63] ;[63,64] return[66,72] name[73,80] ;[80,81] }[82,83] function[84,92] name[93,94] ([94,95] )[95,96] {[97,98] }[98,99] function[100,108] name[109,110] ([110,111] )[111,112] {[113,114] }[114,115] function[116,124] name[125,131] ([131,132] name[132,133] ,[133,134] name[135,136] )[136,137] {[138,139] if[141,143] ([144,145] name[145,146] )[146,147] name[148,156] `[156,157] template[157,158] `[158,159] ;[159,160] else[162,166] if[167,169] ([170,171] name[171,172] )[172,173] name[174,182] `[182,183] template[183,184] `[184,185] ;[185,186] }[187,188] function[189,197] name[198,203] ([203,204] name[204,205] )[205,206] {[207,208] if[210,212] ([213,214] name[214,215] )[215,216] name[217,225] `[225,226] template[226,227] `[227,228] ;[228,229] else[231,235] name[236,244] `[244,245] template[245,246] `[246,247] ;[247,248] }[249,250] function[251,259] name[260,272] ([272,273] name[273,274] )[274,275] {[276,277] if[279,281] ([282,283] name[283,284] )[284,285] {[286,287] name[290,291] ([291,292] )[292,293] ;[293,294] name[297,305] `[305,306] template[306,307] `[307,308] ;[308,309] }[311,312] else[313,317] {[318,319] name[322,323] ([323,324] )[324,325] ;[325,326] name[329,337] `[337,338] template[338,339] `[339,340] ;[340,341] }[343,344] }[345,346] function[347,355] name[356,361] ([361,362] name[362,363] ,[363,364] name[365,366] )[366,367] {[368,369] if[371,373] ([374,375] name[375,376] )[376,377] return[378,384] name[385,393] `[393,394] template[394,395] `[395,396] ;[396,397] if[399,401] ([402,403] name[403,404] )[404,405] return[406,412] name[413,421] `[421,422] template[422,423] `[423,424] ;[424,425] return[427,433] num[434,435] ;[435,436] }[437,438] function[439,447] name[448,458] ([458,459] name[459,460] )[460,461] {[462,463] if[465,467] ([468,469] name[469,470] )[470,471] return[472,478] name[479,487] `[487,488] template[488,489] `[489,490] ;[490,491] return[493,499] name[500,508] `[508,509] template[509,510] `[510,511] ;[511,512] }[513,514] function[515,523] name[524,532] ([532,533] name[533,534] ,[534,535] name[536,537] )[537,538] {[539,540] return[542,548] name[549,550] ?[551,552] name[553,561] `[561,562] template[562,563] `[563,564] :[565,566] name[567,568] ?[569,570] name[571,579] `[579,580] template[580,581] `[581,582] :[583,584] num[585,586] ;[586,587] }[588,589] function[590,598] name[599,604] ([604,605] name[605,609] ,[609,610] name[611,614] )[614,615] {[616,617] name[619,623] =[624,625] [[626,627] ][627,628] ;[628,629] name[631,634] ([634,635] num[635,636] ,[636,637] num[638,639] )[639,640] ;[640,641] name[643,646] ([646,647] num[647,648] ,[648,649] num[650,651] )[651,652] ;[652,653] name[655,662] .[662,663] name[663,666] ([666,667] name[667,671] ,[671,672] name[673,677] .[677,678] name[678,684] ,[684,685] name[686,690] [[690,691] num[691,692] ][692,693] ==/!=/===/!==[694,697] name[698,702] [[702,703] num[703,704] ][704,705] )[705,706] ;[706,707] }[708,709] name[710,715] ([715,716] string[716,724|717,723]="joined" ,[724,725] name[726,732] )[732,733] ;[733,734] name[735,740] ([740,741] string[741,748|742,747]="alike" ,[748,749] name[750,755] )[755,756] ;[756,757] name[758,763] ([763,764] string[764,778|765,777]="droppedHeads" ,[778,779] name[780,792] )[792,793] ;[793,794] name[795,800] ([800,801] string[801,808|802,807]="exits" ,[808,809] name[810,815] )[815,816] ;[816,817] name[818,823] ([823,824] string[824,836|825,835]="alikeExits" ,[836,837] name[838,848] )[848,849] ;[849,850] name[851,856] ([856,857] string[857,867|858,866]="branches" ,[867,868] name[869,877] )[877,878] ;[878,879] end=880
```

## parses: tree

```
Program[0,880] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[11,13]
  body[1]: FunctionDeclaration[15,83]
    id: Identifier[24,32] name="remember"
    params: Identifier[33,40] name="strings"
    body: BlockStatement[42,83]
      body[0]: ExpressionStatement[45,64]
        expression: CallExpression[45,63]
          callee: MemberExpression[45,54]
            object: Identifier[45,49] name="seen"
            property: Identifier[50,54] name="push"
          arguments: Identifier[55,62] name="strings"
      body[1]: ReturnStatement[66,81]
        argument: Identifier[73,80] name="strings"
  body[2]: FunctionDeclaration[84,99]
    id: Identifier[93,94] name="g"
    body: BlockStatement[97,99]
  body[3]: FunctionDeclaration[100,115]
    id: Identifier[109,110] name="h"
    body: BlockStatement[113,115]
  body[4]: FunctionDeclaration[116,188]
    id: Identifier[125,131] name="joined"
    params[0]: Identifier[132,133] name="a"
    params[1]: Identifier[135,136] name="b"
    body: BlockStatement[138,188]
      body: IfStatement[141,186]
        test: Identifier[145,146] name="a"
        consequent: ExpressionStatement[148,160]
          expression: TaggedTemplateExpression[148,159]
            tag: Identifier[148,156] name="remember"
            quasi: TemplateLiteral[156,159]
              quasis: TemplateElement[157,158] value={"raw":"x","cooked":"x"} tail
        alternate: IfStatement[167,186]
          test: Identifier[171,172] name="b"
          consequent: ExpressionStatement[174,186]
            expression: TaggedTemplateExpression[174,185]
              tag: Identifier[174,182] name="remember"
              quasi: TemplateLiteral[182,185]
                quasis: TemplateElement[183,184] value={"raw":"x","cooked":"x"} tail
  body[5]: FunctionDeclaration[189,250]
    id: Identifier[198,203] name="alike"
    params: Identifier[204,205] name="a"
    body: BlockStatement[207,250]
      body: IfStatement[210,248]
        test: Identifier[214,215] name="a"
        consequent: ExpressionStatement[217,229]
          expression: TaggedTemplateExpression[217,228]
            tag: Identifier[217,225] name="remember"
            quasi: TemplateLiteral[225,228]
              quasis: TemplateElement[226,227] value={"raw":"x","cooked":"x"} tail
        alternate: ExpressionStatement[236,248]
          expression: TaggedTemplateExpression[236,247]
            tag: Identifier[236,244] name="remember"
            quasi: TemplateLiteral[244,247]
              quasis: TemplateElement[245,246] value={"raw":"x","cooked":"x"} tail
  body[6]: FunctionDeclaration[251,346]
    id: Identifier[260,272] name="droppedHeads"
    params: Identifier[273,274] name="a"
    body: BlockStatement[276,346]
      body: IfStatement[279,344]
        test: Identifier[283,284] name="a"
        consequent: BlockStatement[286,312]
          body[0]: ExpressionStatement[290,294]
            expression: CallExpression[290,293]
              callee: Identifier[290,291] name="g"
          body[1]: ExpressionStatement[297,309]
            expression: TaggedTemplateExpression[297,308]
              tag: Identifier[297,305] name="remember"
              quasi: TemplateLiteral[305,308]
                quasis: TemplateElement[306,307] value={"raw":"x","cooked":"x"} tail
        alternate: BlockStatement[318,344]
          body[0]: ExpressionStatement[322,326]
            expression: CallExpression[322,325]
              callee: Identifier[322,323] name="h"
          body[1]: ExpressionStatement[329,341]
            expression: TaggedTemplateExpression[329,340]
              tag: Identifier[329,337] name="remember"
              quasi: TemplateLiteral[337,340]
                quasis: TemplateElement[338,339] value={"raw":"x","cooked":"x"} tail
  body[7]: FunctionDeclaration[347,438]
    id: Identifier[356,361] name="exits"
    params[0]: Identifier[362,363] name="a"
    params[1]: Identifier[365,366] name="b"
    body: BlockStatement[368,438]
      body[0]: IfStatement[371,397]
        test: Identifier[375,376] name="a"
        consequent: ReturnStatement[378,397]
          argument: TaggedTemplateExpression[385,396]
            tag: Identifier[385,393] name="remember"
            quasi: TemplateLiteral[393,396]
              quasis: TemplateElement[394,395] value={"raw":"x","cooked":"x"} tail
      body[1]: IfStatement[399,425]
        test: Identifier[403,404] name="b"
        consequent: ReturnStatement[406,425]
          argument: TaggedTemplateExpression[413,424]
            tag: Identifier[413,421] name="remember"
            quasi: TemplateLiteral[421,424]
              quasis: TemplateElement[422,423] value={"raw":"x","cooked":"x"} tail
      body[2]: ReturnStatement[427,436]
        argument: Literal[434,435] value=0 raw="0"
  body[8]: FunctionDeclaration[439,514]
    id: Identifier[448,458] name="alikeExits"
    params: Identifier[459,460] name="a"
    body: BlockStatement[462,514]
      body[0]: IfStatement[465,491]
        test: Identifier[469,470] name="a"
        consequent: ReturnStatement[472,491]
          argument: TaggedTemplateExpression[479,490]
            tag: Identifier[479,487] name="remember"
            quasi: TemplateLiteral[487,490]
              quasis: TemplateElement[488,489] value={"raw":"x","cooked":"x"} tail
      body[1]: ReturnStatement[493,512]
        argument: TaggedTemplateExpression[500,511]
          tag: Identifier[500,508] name="remember"
          quasi: TemplateLiteral[508,511]
            quasis: TemplateElement[509,510] value={"raw":"x","cooked":"x"} tail
  body[9]: FunctionDeclaration[515,589]
    id: Identifier[524,532] name="branches"
    params[0]: Identifier[533,534] name="a"
    params[1]: Identifier[536,537] name="b"
    body: BlockStatement[539,589]
      body: ReturnStatement[542,587]
        argument: ConditionalExpression[549,586]
          test: Identifier[549,550] name="a"
          consequent: TaggedTemplateExpression[553,564]
            tag: Identifier[553,561] name="remember"
            quasi: TemplateLiteral[561,564]
              quasis: TemplateElement[562,563] value={"raw":"x","cooked":"x"} tail
          alternate: ConditionalExpression[567,586]
            test: Identifier[567,568] name="b"
            consequent: TaggedTemplateExpression[571,582]
              tag: Identifier[571,579] name="remember"
              quasi: TemplateLiteral[579,582]
                quasis: TemplateElement[580,581] value={"raw":"x","cooked":"x"} tail
            alternate: Literal[585,586] value=0 raw="0"
  body[10]: FunctionDeclaration[590,709]
    id: Identifier[599,604] name="check"
    params[0]: Identifier[605,609] name="name"
    params[1]: Identifier[611,614] name="run"
    body: BlockStatement[616,709]
      body[0]: ExpressionStatement[619,629]
        expression: AssignmentExpression[619,628] operator="="
          left: Identifier[619,623] name="seen"
          right: ArrayExpression[626,628]
      body[1]: ExpressionStatement[631,641]
        expression: CallExpression[631,640]
          callee: Identifier[631,634] name="run"
          arguments[0]: Literal[635,636] value=1 raw="1"
          arguments[1]: Literal[638,639] value=0 raw="0"
      body[2]: ExpressionStatement[643,653]
        expression: CallExpression[643,652]
          callee: Identifier[643,646] name="run"
          arguments[0]: Literal[647,648] value=0 raw="0"
          arguments[1]: Literal[650,651] value=1 raw="1"
      body[3]: ExpressionStatement[655,707]
        expression: CallExpression[655,706]
          callee: MemberExpression[655,666]
            object: Identifier[655,662] name="console"
            property: Identifier[663,666] name="log"
          arguments[0]: Identifier[667,671] name="name"
          arguments[1]: MemberExpression[673,684]
            object: Identifier[673,677] name="seen"
            property: Identifier[678,684] name="length"
          arguments[2]: BinaryExpression[686,705] operator="==="
            left: MemberExpression[686,693] computed
              object: Identifier[686,690] name="seen"
              property: Literal[691,692] value=0 raw="0"
            right: MemberExpression[698,705] computed
              object: Identifier[698,702] name="seen"
              property: Literal[703,704] value=1 raw="1"
  body[11]: ExpressionStatement[710,734]
    expression: CallExpression[710,733]
      callee: Identifier[710,715] name="check"
      arguments[0]: Literal[716,724] value="joined" raw="\"joined\""
      arguments[1]: Identifier[726,732] name="joined"
  body[12]: ExpressionStatement[735,757]
    expression: CallExpression[735,756]
      callee: Identifier[735,740] name="check"
      arguments[0]: Literal[741,748] value="alike" raw="\"alike\""
      arguments[1]: Identifier[750,755] name="alike"
  body[13]: ExpressionStatement[758,794]
    expression: CallExpression[758,793]
      callee: Identifier[758,763] name="check"
      arguments[0]: Literal[764,778] value="droppedHeads" raw="\"droppedHeads\""
      arguments[1]: Identifier[780,792] name="droppedHeads"
  body[14]: ExpressionStatement[795,817]
    expression: CallExpression[795,816]
      callee: Identifier[795,800] name="check"
      arguments[0]: Literal[801,808] value="exits" raw="\"exits\""
      arguments[1]: Identifier[810,815] name="exits"
  body[15]: ExpressionStatement[818,850]
    expression: CallExpression[818,849]
      callee: Identifier[818,823] name="check"
      arguments[0]: Literal[824,836] value="alikeExits" raw="\"alikeExits\""
      arguments[1]: Identifier[838,848] name="alikeExits"
  body[16]: ExpressionStatement[851,879]
    expression: CallExpression[851,878]
      callee: Identifier[851,856] name="check"
      arguments[0]: Literal[857,867] value="branches" raw="\"branches\""
      arguments[1]: Identifier[869,877] name="branches"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
function remember(strings) {
  seen.push(strings);
  return strings;
}
function g() {}
function h() {}
function joined(a, b) {
  if (a) remember`x`; else if (b) remember`x`;
}
function alike(a) {
  if (a) remember`x`; else remember`x`;
}
function droppedHeads(a) {
  if (a) {
    g();
    remember`x`;
  } else {
    h();
    remember`x`;
  }
}
function exits(a, b) {
  if (a) return remember`x`;
  if (b) return remember`x`;
  return 0;
}
function alikeExits(a) {
  if (a) return remember`x`;
  return remember`x`;
}
function branches(a, b) {
  return a ? remember`x` : b ? remember`x` : 0;
}
function check(name, run) {
  seen = [];
  run(1, 0);
  run(0, 1);
  console.log(name, seen.length, seen[0] === seen[1]);
}
check("joined", joined);
check("alike", alike);
check("droppedHeads", droppedHeads);
check("exits", exits);
check("alikeExits", alikeExits);
check("branches", branches);
```

## prints {"mode":"minify"}: code

```
var seen=[];function remember(strings){seen.push(strings);return strings}function g(){}function h(){}function joined(a,b){if(a)remember`x`;else if(b)remember`x`}function alike(a){if(a)remember`x`;else remember`x`}function droppedHeads(a){if(a){g();remember`x`}else{h();remember`x`}}function exits(a,b){if(a)return remember`x`;if(b)return remember`x`;return 0}function alikeExits(a){if(a)return remember`x`;return remember`x`}function branches(a,b){return a?remember`x`:b?remember`x`:0}function check(name,run){seen=[];run(1,0);run(0,1);console.log(name,seen.length,seen[0]===seen[1])}check("joined",joined);check("alike",alike);check("droppedHeads",droppedHeads);check("exits",exits);check("alikeExits",alikeExits);check("branches",branches);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var seen=[];function remember(strings){return seen.push(strings),strings}function check(name,run){seen=[],run(1,0),run(0,1),console.log(name,seen.length,seen[0]===seen[1])}check("joined",function(a,b){a?remember`x`:b&&remember`x`}),check("alike",function(a){a?remember`x`:remember`x`}),check("droppedHeads",function(a){a?remember`x`:remember`x`}),check("exits",function(a,b){return a?remember`x`:b?remember`x`:0}),check("alikeExits",function(a){return a?remember`x`:remember`x`}),check("branches",function(a,b){return a?remember`x`:b?remember`x`:0});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[];function remember(strings){return seen.push(strings),strings}function g(){}function h(){}function joined(a,b){a?remember`x`:b&&remember`x`}function alike(a){a?remember`x`:remember`x`}function droppedHeads(a){a?(g(),remember`x`):(h(),remember`x`)}function exits(a,b){return a?remember`x`:b?remember`x`:0}function alikeExits(a){return a?remember`x`:remember`x`}function branches(a,b){return a?remember`x`:b?remember`x`:0}function check(name,run){seen=[],run(1,0),run(0,1),console.log(name,seen.length,seen[0]===seen[1])}check("joined",joined),check("alike",alike),check("droppedHeads",droppedHeads),check("exits",exits),check("alikeExits",alikeExits),check("branches",branches);
```

## prints {"mode":"copy"}: code

```
var seen = [];
function remember(strings) {
	seen.push(strings);
	return strings;
}
function g() {}
function h() {}
function joined(a, b) {
	if (a) remember`x`;
	else if (b) remember`x`;
}
function alike(a) {
	if (a) remember`x`;
	else remember`x`;
}
function droppedHeads(a) {
	if (a) {
		g();
		remember`x`;
	} else {
		h();
		remember`x`;
	}
}
function exits(a, b) {
	if (a) return remember`x`;
	if (b) return remember`x`;
	return 0;
}
function alikeExits(a) {
	if (a) return remember`x`;
	return remember`x`;
}
function branches(a, b) {
	return a ? remember`x` : b ? remember`x` : 0;
}
function check(name, run) {
	seen = [];
	run(1, 0);
	run(0, 1);
	console.log(name, seen.length, seen[0] === seen[1]);
}
check("joined", joined);
check("alike", alike);
check("droppedHeads", droppedHeads);
check("exits", exits);
check("alikeExits", alikeExits);
check("branches", branches);

```
