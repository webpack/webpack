## tokenizes: tokens

```
comment[0,81|2,81|0,2]// function[82,90] name[91,95] ([95,96] name[96,97] )[97,98] {[99,100] var[102,105] name[106,107] =[108,109] num[110,111] ,[111,112] name[113,114] =[115,116] num[117,118] ,[118,119] name[120,121] =[122,123] num[124,125] ;[125,126] return[128,134] +/-[135,136] name[136,137] +/-[138,139] name[140,141] ;[141,142] }[143,144] name[145,152] .[152,153] name[153,156] ([156,157] [[157,158] num[158,159] ,[159,160] num[161,162] ][162,163] .[163,164] name[164,167] ([167,168] name[168,172] )[172,173] )[173,174] ;[174,175] function[176,184] name[185,191] ([191,192] name[192,193] )[193,194] {[195,196] var[198,201] name[202,203] =[204,205] num[206,207] ,[207,208] name[209,210] =[211,212] name[213,214] ;[214,215] return[217,223] name[224,225] ;[225,226] }[227,228] name[229,236] .[236,237] name[237,240] ([240,241] [[241,242] string[242,245|243,244]="x" ,[245,246] string[247,250|248,249]="y" ][250,251] .[251,252] name[252,255] ([255,256] name[256,262] )[262,263] )[263,264] ;[264,265] comment[266,312|268,312|266,268]// var[313,316] name[317,322] =[323,324] num[325,326] ;[326,327] function[328,336] name[337,343] ([343,344] )[344,345] {[346,347] name[349,354] ++/--[354,356] ;[356,357] return[359,365] string[366,373|367,372]="early" ;[373,374] }[375,376] function[377,385] name[386,390] ([390,391] name[391,392] )[392,393] {[394,395] var[397,400] name[401,402] =[403,404] name[405,411] ([411,412] )[412,413] ,[413,414] name[415,416] =[417,418] name[419,420] ;[420,421] return[423,429] name[430,431] +/-[432,433] string[434,437|435,436]="!" ;[437,438] }[439,440] name[441,448] .[448,449] name[449,452] ([452,453] [[453,454] string[454,460|455,459]="late" ,[460,461] string[462,469|463,468]="later" ][469,470] .[470,471] name[471,474] ([474,475] name[475,479] )[479,480] ,[480,481] name[482,487] )[487,488] ;[488,489] comment[490,559|492,559|490,492]// function[560,568] name[569,574] ([574,575] name[575,579] )[579,580] {[581,582] var[584,587] name[588,589] =[590,591] num[592,593] ,[593,594] name[595,596] =[597,598] num[599,600] ;[600,601] if[603,605] ([606,607] name[607,611] )[611,612] var[613,616] name[617,618] =[619,620] num[621,622] ;[622,623] return[625,631] name[632,633] ;[633,634] }[635,636] name[637,644] .[644,645] name[645,648] ([648,649] [[649,650] num[650,651] ,[651,652] num[653,654] ][654,655] .[655,656] name[656,659] ([659,660] name[660,665] )[665,666] )[666,667] ;[667,668] comment[669,731|671,731|669,671]// function[732,740] name[741,748] ([748,749] name[749,750] )[750,751] {[752,753] var[755,758] name[759,760] =[761,762] name[763,764] ,[764,765] name[766,767] =[768,769] name[770,771] +/-[772,773] num[774,775] ;[775,776] return[778,784] name[785,786] ;[786,787] }[788,789] name[790,797] .[797,798] name[798,801] ([801,802] [[802,803] num[803,804] ,[804,805] num[806,807] ][807,808] .[808,809] name[809,812] ([812,813] name[813,820] )[820,821] )[821,822] ;[822,823] function[824,832] name[833,839] ([839,840] name[840,841] )[841,842] {[843,844] var[846,849] name[850,851] =[852,853] num[854,855] ,[855,856] name[857,858] =[859,860] function[861,869] ([870,871] )[871,872] {[873,874] return[875,881] name[882,883] ;[883,884] }[885,886] ,[886,887] name[888,889] =[890,891] num[892,893] ;[893,894] return[896,902] name[903,904] ([904,905] name[905,906] )[906,907] +/-[908,909] name[910,911] ([911,912] name[912,913] )[913,914] ;[914,915] }[916,917] name[918,925] .[925,926] name[926,929] ([929,930] [[930,931] function[931,939] ([940,941] name[941,942] )[942,943] {[944,945] return[946,952] name[953,954] ([954,955] )[955,956] ;[956,957] }[958,959] ,[959,960] function[961,969] ([970,971] name[971,972] )[972,973] {[974,975] return[976,982] name[983,984] ([984,985] )[985,986] +/-[987,988] num[989,990] ;[990,991] }[992,993] ][993,994] .[994,995] name[995,998] ([998,999] name[999,1005] )[1005,1006] )[1006,1007] ;[1007,1008] end=1009
```

## parses: tree

```
Program[0,1009] sourceType="module"
  body[0]: FunctionDeclaration[82,144]
    id: Identifier[91,95] name="last"
    params: Identifier[96,97] name="b"
    body: BlockStatement[99,144]
      body[0]: VariableDeclaration[102,126] kind="var"
        declarations[0]: VariableDeclarator[106,111]
          id: Identifier[106,107] name="a"
          init: Literal[110,111] value=5 raw="5"
        declarations[1]: VariableDeclarator[113,118]
          id: Identifier[113,114] name="a"
          init: Literal[117,118] value=1 raw="1"
        declarations[2]: VariableDeclarator[120,125]
          id: Identifier[120,121] name="a"
          init: Literal[124,125] value=3 raw="3"
      body[1]: ReturnStatement[128,142]
        argument: BinaryExpression[135,141] operator="+"
          left: UnaryExpression[135,137] prefix operator="-"
            argument: Identifier[136,137] name="a"
          right: Identifier[140,141] name="b"
  body[1]: ExpressionStatement[145,175]
    expression: CallExpression[145,174]
      callee: MemberExpression[145,156]
        object: Identifier[145,152] name="console"
        property: Identifier[153,156] name="log"
      arguments: CallExpression[157,173]
        callee: MemberExpression[157,167]
          object: ArrayExpression[157,163]
            elements[0]: Literal[158,159] value=1 raw="1"
            elements[1]: Literal[161,162] value=2 raw="2"
          property: Identifier[164,167] name="map"
        arguments: Identifier[168,172] name="last"
  body[2]: FunctionDeclaration[176,228]
    id: Identifier[185,191] name="passed"
    params: Identifier[192,193] name="x"
    body: BlockStatement[195,228]
      body[0]: VariableDeclaration[198,215] kind="var"
        declarations[0]: VariableDeclarator[202,207]
          id: Identifier[202,203] name="a"
          init: Literal[206,207] value=3 raw="3"
        declarations[1]: VariableDeclarator[209,214]
          id: Identifier[209,210] name="a"
          init: Identifier[213,214] name="x"
      body[1]: ReturnStatement[217,226]
        argument: Identifier[224,225] name="a"
  body[3]: ExpressionStatement[229,265]
    expression: CallExpression[229,264]
      callee: MemberExpression[229,240]
        object: Identifier[229,236] name="console"
        property: Identifier[237,240] name="log"
      arguments: CallExpression[241,263]
        callee: MemberExpression[241,255]
          object: ArrayExpression[241,251]
            elements[0]: Literal[242,245] value="x" raw="\"x\""
            elements[1]: Literal[247,250] value="y" raw="\"y\""
          property: Identifier[252,255] name="map"
        arguments: Identifier[256,262] name="passed"
  body[4]: VariableDeclaration[313,327] kind="var"
    declarations: VariableDeclarator[317,326]
      id: Identifier[317,322] name="calls"
      init: Literal[325,326] value=0 raw="0"
  body[5]: FunctionDeclaration[328,376]
    id: Identifier[337,343] name="effect"
    body: BlockStatement[346,376]
      body[0]: ExpressionStatement[349,357]
        expression: UpdateExpression[349,356] operator="++"
          argument: Identifier[349,354] name="calls"
      body[1]: ReturnStatement[359,374]
        argument: Literal[366,373] value="early" raw="\"early\""
  body[6]: FunctionDeclaration[377,440]
    id: Identifier[386,390] name="kept"
    params: Identifier[391,392] name="x"
    body: BlockStatement[394,440]
      body[0]: VariableDeclaration[397,421] kind="var"
        declarations[0]: VariableDeclarator[401,413]
          id: Identifier[401,402] name="a"
          init: CallExpression[405,413]
            callee: Identifier[405,411] name="effect"
        declarations[1]: VariableDeclarator[415,420]
          id: Identifier[415,416] name="a"
          init: Identifier[419,420] name="x"
      body[1]: ReturnStatement[423,438]
        argument: BinaryExpression[430,437] operator="+"
          left: Identifier[430,431] name="a"
          right: Literal[434,437] value="!" raw="\"!\""
  body[7]: ExpressionStatement[441,489]
    expression: CallExpression[441,488]
      callee: MemberExpression[441,452]
        object: Identifier[441,448] name="console"
        property: Identifier[449,452] name="log"
      arguments[0]: CallExpression[453,480]
        callee: MemberExpression[453,474]
          object: ArrayExpression[453,470]
            elements[0]: Literal[454,460] value="late" raw="\"late\""
            elements[1]: Literal[462,469] value="later" raw="\"later\""
          property: Identifier[471,474] name="map"
        arguments: Identifier[475,479] name="kept"
      arguments[1]: Identifier[482,487] name="calls"
  body[8]: FunctionDeclaration[560,636]
    id: Identifier[569,574] name="again"
    params: Identifier[575,579] name="flag"
    body: BlockStatement[581,636]
      body[0]: VariableDeclaration[584,601] kind="var"
        declarations[0]: VariableDeclarator[588,593]
          id: Identifier[588,589] name="a"
          init: Literal[592,593] value=1 raw="1"
        declarations[1]: VariableDeclarator[595,600]
          id: Identifier[595,596] name="a"
          init: Literal[599,600] value=2 raw="2"
      body[1]: IfStatement[603,623]
        test: Identifier[607,611] name="flag"
        consequent: VariableDeclaration[613,623] kind="var"
          declarations: VariableDeclarator[617,622]
            id: Identifier[617,618] name="a"
            init: Literal[621,622] value=3 raw="3"
      body[2]: ReturnStatement[625,634]
        argument: Identifier[632,633] name="a"
  body[9]: ExpressionStatement[637,668]
    expression: CallExpression[637,667]
      callee: MemberExpression[637,648]
        object: Identifier[637,644] name="console"
        property: Identifier[645,648] name="log"
      arguments: CallExpression[649,666]
        callee: MemberExpression[649,659]
          object: ArrayExpression[649,655]
            elements[0]: Literal[650,651] value=0 raw="0"
            elements[1]: Literal[653,654] value=1 raw="1"
          property: Identifier[656,659] name="map"
        arguments: Identifier[660,665] name="again"
  body[10]: FunctionDeclaration[732,789]
    id: Identifier[741,748] name="chained"
    params: Identifier[749,750] name="x"
    body: BlockStatement[752,789]
      body[0]: VariableDeclaration[755,776] kind="var"
        declarations[0]: VariableDeclarator[759,764]
          id: Identifier[759,760] name="a"
          init: Identifier[763,764] name="x"
        declarations[1]: VariableDeclarator[766,775]
          id: Identifier[766,767] name="a"
          init: BinaryExpression[770,775] operator="+"
            left: Identifier[770,771] name="a"
            right: Literal[774,775] value=1 raw="1"
      body[1]: ReturnStatement[778,787]
        argument: Identifier[785,786] name="a"
  body[11]: ExpressionStatement[790,823]
    expression: CallExpression[790,822]
      callee: MemberExpression[790,801]
        object: Identifier[790,797] name="console"
        property: Identifier[798,801] name="log"
      arguments: CallExpression[802,821]
        callee: MemberExpression[802,812]
          object: ArrayExpression[802,808]
            elements[0]: Literal[803,804] value=1 raw="1"
            elements[1]: Literal[806,807] value=2 raw="2"
          property: Identifier[809,812] name="map"
        arguments: Identifier[813,820] name="chained"
  body[12]: FunctionDeclaration[824,917]
    id: Identifier[833,839] name="closed"
    params: Identifier[840,841] name="g"
    body: BlockStatement[843,917]
      body[0]: VariableDeclaration[846,894] kind="var"
        declarations[0]: VariableDeclarator[850,855]
          id: Identifier[850,851] name="a"
          init: Literal[854,855] value=1 raw="1"
        declarations[1]: VariableDeclarator[857,886]
          id: Identifier[857,858] name="f"
          init: FunctionExpression[861,886]
            body: BlockStatement[873,886]
              body: ReturnStatement[875,884]
                argument: Identifier[882,883] name="a"
        declarations[2]: VariableDeclarator[888,893]
          id: Identifier[888,889] name="a"
          init: Literal[892,893] value=2 raw="2"
      body[1]: ReturnStatement[896,915]
        argument: BinaryExpression[903,914] operator="+"
          left: CallExpression[903,907]
            callee: Identifier[903,904] name="g"
            arguments: Identifier[905,906] name="f"
          right: CallExpression[910,914]
            callee: Identifier[910,911] name="g"
            arguments: Identifier[912,913] name="f"
  body[13]: ExpressionStatement[918,1008]
    expression: CallExpression[918,1007]
      callee: MemberExpression[918,929]
        object: Identifier[918,925] name="console"
        property: Identifier[926,929] name="log"
      arguments: CallExpression[930,1006]
        callee: MemberExpression[930,998]
          object: ArrayExpression[930,994]
            elements[0]: FunctionExpression[931,959]
              params: Identifier[941,942] name="f"
              body: BlockStatement[944,959]
                body: ReturnStatement[946,957]
                  argument: CallExpression[953,956]
                    callee: Identifier[953,954] name="f"
            elements[1]: FunctionExpression[961,993]
              params: Identifier[971,972] name="f"
              body: BlockStatement[974,993]
                body: ReturnStatement[976,991]
                  argument: BinaryExpression[983,990] operator="+"
                    left: CallExpression[983,986]
                      callee: Identifier[983,984] name="f"
                    right: Literal[989,990] value=1 raw="1"
          property: Identifier[995,998] name="map"
        arguments: Identifier[999,1005] name="closed"
```

## prints {"mode":"beautify"}: code

```
function last(b) {
  var a = 5, a = 1, a = 3;
  return -a + b;
}
console.log([1, 2].map(last));
function passed(x) {
  var a = 3, a = x;
  return a;
}
console.log(["x", "y"].map(passed));
var calls = 0;
function effect() {
  calls++;
  return "early";
}
function kept(x) {
  var a = effect(), a = x;
  return a + "!";
}
console.log(["late", "later"].map(kept), calls);
function again(flag) {
  var a = 1, a = 2;
  if (flag) var a = 3;
  return a;
}
console.log([0, 1].map(again));
function chained(x) {
  var a = x, a = a + 1;
  return a;
}
console.log([1, 2].map(chained));
function closed(g) {
  var a = 1,
  f =
    function() {
      return a;
    },
  a = 2;
  return g(f) + g(f);
}
console.log(
  [
    function(f) {
      return f();
    },
    function(f) {
      return f() + 1;
    }
  ].map(closed)
);
```

## prints {"mode":"minify"}: code

```
function last(b){var a=5,a=1,a=3;return-a+b}console.log([1,2].map(last));function passed(x){var a=3,a=x;return a}console.log(["x","y"].map(passed));var calls=0;function effect(){calls++;return"early"}function kept(x){var a=effect(),a=x;return a+"!"}console.log(["late","later"].map(kept),calls);function again(flag){var a=1,a=2;if(flag)var a=3;return a}console.log([0,1].map(again));function chained(x){var a=x,a=a+1;return a}console.log([1,2].map(chained));function closed(g){var a=1,f=function(){return a},a=2;return g(f)+g(f)}console.log([function(f){return f()},function(f){return f()+1}].map(closed));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log([1,2].map(function(b){return-3+b})),console.log(["x","y"].map(function(x){return x}));var calls=0;console.log(["late","later"].map(function(x){return calls++,x+"!"}),calls),console.log([0,1].map(function(flag){var a=1,a=2;if(flag)a=3;return a})),console.log([1,2].map(function(x){var a=x,a=a+1;return a})),console.log([function(f){return f()},function(f){return f()+1}].map(function(g){var a=1,f=function(){return a},a=2;return g(f)+g(f)}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function last(b){return-3+b}console.log([1,2].map(last));function passed(x){return x}console.log(["x","y"].map(passed));var calls=0;function effect(){calls++;return"early"}function kept(x){return effect(),x+"!"}console.log(["late","later"].map(kept),calls);function again(flag){var a=1,a=2;if(flag)a=3;return a}console.log([0,1].map(again));function chained(x){var a=x,a=a+1;return a}console.log([1,2].map(chained));function closed(g){var a=1,f=function(){return a},a=2;return g(f)+g(f)}console.log([function(f){return f()},function(f){return f()+1}].map(closed));
```

## prints {"mode":"copy"}: code

```
// The last declarator of a name its list alone declares sets what the read sees.
function last(b) {
	var a = 5, a = 1, a = 3;
	return -a + b;
}
console.log([1, 2].map(last));
function passed(x) {
	var a = 3, a = x;
	return a;
}
console.log(["x", "y"].map(passed));
// An earlier value that runs code keeps them.
var calls = 0;
function effect() {
	calls++;
	return "early";
}
function kept(x) {
	var a = effect(), a = x;
	return a + "!";
}
console.log(["late", "later"].map(kept), calls);
// Declared again in another statement, a name keeps its declarators.
function again(flag) {
	var a = 1, a = 2;
	if (flag) var a = 3;
	return a;
}
console.log([0, 1].map(again));
// Read by another declarator or a closure, it keeps them too.
function chained(x) {
	var a = x, a = a + 1;
	return a;
}
console.log([1, 2].map(chained));
function closed(g) {
	var a = 1, f = function () { return a; }, a = 2;
	return g(f) + g(f);
}
console.log([function (f) { return f(); }, function (f) { return f() + 1; }].map(closed));

```
