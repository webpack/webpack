## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] name[29,30] ,[30,31] name[32,33] )[33,34] {[35,36] for[37,40] ([41,42] ;[42,43] ;[43,44] )[44,45] {[46,47] var[48,51] name[52,53] =[54,55] name[56,57] .[57,58] name[58,59] ([59,60] )[60,61] ;[61,62] var[63,66] name[67,68] =[69,70] name[71,72] .[72,73] name[73,74] ;[74,75] if[76,78] ([79,80] name[80,81] ||[82,84] name[85,86] )[86,87] break[88,93] ;[93,94] }[95,96] return[97,103] string[104,111|105,110]="first" ;[111,112] }[113,114] function[115,123] name[124,128] ([128,129] name[129,130] ,[130,131] name[132,133] )[133,134] {[135,136] var[137,140] name[141,142] =[143,144] name[145,146] .[146,147] name[147,148] ([148,149] )[149,150] ;[150,151] var[152,155] name[156,157] =[158,159] name[160,161] .[161,162] name[162,163] ;[163,164] return[165,171] name[172,173] ||[174,176] name[177,178] ;[178,179] }[180,181] function[182,190] name[191,194] ([194,195] name[195,196] ,[196,197] name[198,199] )[199,200] {[201,202] var[203,206] name[207,208] =[209,210] name[211,212] .[212,213] name[213,214] ;[214,215] return[216,222] name[223,224] &&[225,227] name[228,229] ;[229,230] }[231,232] function[233,241] name[242,246] ([246,247] name[247,248] )[248,249] {[250,251] var[252,255] name[256,257] =[258,259] typeof[260,266] name[267,268] ;[268,269] return[270,276] name[277,278] ||[279,281] name[282,283] ;[283,284] }[285,286] function[287,295] name[296,302] ([302,303] name[303,304] ,[304,305] name[306,307] )[307,308] {[309,310] var[311,314] name[315,316] =[317,318] name[319,320] .[320,321] name[321,322] ;[322,323] return[324,330] name[331,332] .[332,333] name[333,334] ([334,335] )[335,336] ||[337,339] name[340,341] ;[341,342] }[343,344] name[345,348] .[348,349] name[349,353] ([353,354] name[354,359] ([359,360] {[360,361] name[362,363] :[363,364] function[365,373] ([374,375] )[375,376] {[377,378] name[379,382] .[382,383] name[383,387] ([387,388] string[388,391|389,390]="g" )[391,392] ;[392,393] return[394,400] num[401,402] ;[402,403] }[404,405] }[406,407] ,[407,408] {[409,410] name[411,412] :[412,413] string[414,417|415,416]="p" }[418,419] )[419,420] ,[420,421] name[422,426] ([426,427] {[427,428] name[429,430] :[430,431] function[432,440] ([441,442] )[442,443] {[444,445] return[446,452] num[453,454] ;[454,455] }[456,457] }[458,459] ,[459,460] {[461,462] name[463,464] :[464,465] string[466,469|467,468]="q" }[470,471] )[471,472] ,[472,473] name[474,477] ([477,478] num[478,479] ,[479,480] {[481,482] name[483,484] :[484,485] string[486,489|487,488]="r" }[490,491] )[491,492] ,[492,493] name[494,498] ([498,499] num[499,500] )[500,501] ,[501,502] name[503,509] ([509,510] {[510,511] name[512,513] :[513,514] function[515,523] ([524,525] )[525,526] {[527,528] name[529,532] .[532,533] name[533,537] ([537,538] string[538,546|539,545]="called" )[546,547] ;[547,548] return[549,555] num[556,557] ;[557,558] }[559,560] }[561,562] ,[562,563] {[564,565] name[566,567] :[567,568] string[569,572|570,571]="s" }[573,574] )[574,575] )[575,576] ;[576,577] name[578,585] .[585,586] name[586,589] ([589,590] name[590,593] .[593,594] name[594,598] ([598,599] )[599,600] )[600,601] ;[601,602] end=603
```

## parses: tree

```
Program[0,603] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,114]
    id: Identifier[23,28] name="first"
    params[0]: Identifier[29,30] name="a"
    params[1]: Identifier[32,33] name="b"
    body: BlockStatement[35,114]
      body[0]: ForStatement[37,96]
        body: BlockStatement[46,96]
          body[0]: VariableDeclaration[48,62] kind="var"
            declarations: VariableDeclarator[52,61]
              id: Identifier[52,53] name="c"
              init: CallExpression[56,61]
                callee: MemberExpression[56,59]
                  object: Identifier[56,57] name="a"
                  property: Identifier[58,59] name="g"
          body[1]: VariableDeclaration[63,75] kind="var"
            declarations: VariableDeclarator[67,74]
              id: Identifier[67,68] name="d"
              init: MemberExpression[71,74]
                object: Identifier[71,72] name="b"
                property: Identifier[73,74] name="p"
          body[2]: IfStatement[76,94]
            test: LogicalExpression[80,86] operator="||"
              left: Identifier[80,81] name="c"
              right: Identifier[85,86] name="d"
            consequent: BreakStatement[88,94]
      body[1]: ReturnStatement[97,112]
        argument: Literal[104,111] value="first" raw="\"first\""
  body[2]: FunctionDeclaration[115,181]
    id: Identifier[124,128] name="both"
    params[0]: Identifier[129,130] name="a"
    params[1]: Identifier[132,133] name="b"
    body: BlockStatement[135,181]
      body[0]: VariableDeclaration[137,151] kind="var"
        declarations: VariableDeclarator[141,150]
          id: Identifier[141,142] name="c"
          init: CallExpression[145,150]
            callee: MemberExpression[145,148]
              object: Identifier[145,146] name="a"
              property: Identifier[147,148] name="g"
      body[1]: VariableDeclaration[152,164] kind="var"
        declarations: VariableDeclarator[156,163]
          id: Identifier[156,157] name="d"
          init: MemberExpression[160,163]
            object: Identifier[160,161] name="b"
            property: Identifier[162,163] name="p"
      body[2]: ReturnStatement[165,179]
        argument: LogicalExpression[172,178] operator="||"
          left: Identifier[172,173] name="c"
          right: Identifier[177,178] name="d"
  body[3]: FunctionDeclaration[182,232]
    id: Identifier[191,194] name="and"
    params[0]: Identifier[195,196] name="a"
    params[1]: Identifier[198,199] name="b"
    body: BlockStatement[201,232]
      body[0]: VariableDeclaration[203,215] kind="var"
        declarations: VariableDeclarator[207,214]
          id: Identifier[207,208] name="d"
          init: MemberExpression[211,214]
            object: Identifier[211,212] name="b"
            property: Identifier[213,214] name="p"
      body[1]: ReturnStatement[216,230]
        argument: LogicalExpression[223,229] operator="&&"
          left: Identifier[223,224] name="a"
          right: Identifier[228,229] name="d"
  body[4]: FunctionDeclaration[233,286]
    id: Identifier[242,246] name="kind"
    params: Identifier[247,248] name="a"
    body: BlockStatement[250,286]
      body[0]: VariableDeclaration[252,269] kind="var"
        declarations: VariableDeclarator[256,268]
          id: Identifier[256,257] name="d"
          init: UnaryExpression[260,268] prefix operator="typeof"
            argument: Identifier[267,268] name="a"
      body[1]: ReturnStatement[270,284]
        argument: LogicalExpression[277,283] operator="||"
          left: Identifier[277,278] name="a"
          right: Identifier[282,283] name="d"
  body[5]: FunctionDeclaration[287,344]
    id: Identifier[296,302] name="called"
    params[0]: Identifier[303,304] name="a"
    params[1]: Identifier[306,307] name="b"
    body: BlockStatement[309,344]
      body[0]: VariableDeclaration[311,323] kind="var"
        declarations: VariableDeclarator[315,322]
          id: Identifier[315,316] name="d"
          init: MemberExpression[319,322]
            object: Identifier[319,320] name="b"
            property: Identifier[321,322] name="p"
      body[1]: ReturnStatement[324,342]
        argument: LogicalExpression[331,341] operator="||"
          left: CallExpression[331,336]
            callee: MemberExpression[331,334]
              object: Identifier[331,332] name="a"
              property: Identifier[333,334] name="g"
          right: Identifier[340,341] name="d"
  body[6]: ExpressionStatement[345,577]
    expression: CallExpression[345,576]
      callee: MemberExpression[345,353]
        object: Identifier[345,348] name="log"
        property: Identifier[349,353] name="push"
      arguments[0]: CallExpression[354,420]
        callee: Identifier[354,359] name="first"
        arguments[0]: ObjectExpression[360,407]
          properties: Property[362,405] kind="init"
            key: Identifier[362,363] name="g"
            value: FunctionExpression[365,405]
              body: BlockStatement[377,405]
                body[0]: ExpressionStatement[379,393]
                  expression: CallExpression[379,392]
                    callee: MemberExpression[379,387]
                      object: Identifier[379,382] name="log"
                      property: Identifier[383,387] name="push"
                    arguments: Literal[388,391] value="g" raw="\"g\""
                body[1]: ReturnStatement[394,403]
                  argument: Literal[401,402] value=0 raw="0"
        arguments[1]: ObjectExpression[409,419]
          properties: Property[411,417] kind="init"
            key: Identifier[411,412] name="p"
            value: Literal[414,417] value="p" raw="\"p\""
      arguments[1]: CallExpression[422,472]
        callee: Identifier[422,426] name="both"
        arguments[0]: ObjectExpression[427,459]
          properties: Property[429,457] kind="init"
            key: Identifier[429,430] name="g"
            value: FunctionExpression[432,457]
              body: BlockStatement[444,457]
                body: ReturnStatement[446,455]
                  argument: Literal[453,454] value=0 raw="0"
        arguments[1]: ObjectExpression[461,471]
          properties: Property[463,469] kind="init"
            key: Identifier[463,464] name="p"
            value: Literal[466,469] value="q" raw="\"q\""
      arguments[2]: CallExpression[474,492]
        callee: Identifier[474,477] name="and"
        arguments[0]: Literal[478,479] value=1 raw="1"
        arguments[1]: ObjectExpression[481,491]
          properties: Property[483,489] kind="init"
            key: Identifier[483,484] name="p"
            value: Literal[486,489] value="r" raw="\"r\""
      arguments[3]: CallExpression[494,501]
        callee: Identifier[494,498] name="kind"
        arguments: Literal[499,500] value=0 raw="0"
      arguments[4]: CallExpression[503,575]
        callee: Identifier[503,509] name="called"
        arguments[0]: ObjectExpression[510,562]
          properties: Property[512,560] kind="init"
            key: Identifier[512,513] name="g"
            value: FunctionExpression[515,560]
              body: BlockStatement[527,560]
                body[0]: ExpressionStatement[529,548]
                  expression: CallExpression[529,547]
                    callee: MemberExpression[529,537]
                      object: Identifier[529,532] name="log"
                      property: Identifier[533,537] name="push"
                    arguments: Literal[538,546] value="called" raw="\"called\""
                body[1]: ReturnStatement[549,558]
                  argument: Literal[556,557] value=0 raw="0"
        arguments[1]: ObjectExpression[564,574]
          properties: Property[566,572] kind="init"
            key: Identifier[566,567] name="p"
            value: Literal[569,572] value="s" raw="\"s\""
  body[7]: ExpressionStatement[578,602]
    expression: CallExpression[578,601]
      callee: MemberExpression[578,589]
        object: Identifier[578,585] name="console"
        property: Identifier[586,589] name="log"
      arguments: CallExpression[590,600]
        callee: MemberExpression[590,598]
          object: Identifier[590,593] name="log"
          property: Identifier[594,598] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function first(a, b) {
  for (;;) {
    var c = a.g();
    var d = b.p;
    if (c || d) break;
  }
  return "first";
}
function both(a, b) {
  var c = a.g();
  var d = b.p;
  return c || d;
}
function and(a, b) {
  var d = b.p;
  return a && d;
}
function kind(a) {
  var d = typeof a;
  return a || d;
}
function called(a, b) {
  var d = b.p;
  return a.g() || d;
}
log.push(
  first(
    {
      g: function () {
        log.push("g");
        return 0;
      },
    },
    { p: "p" }
  ),
  both(
    {
      g: function () {
        return 0;
      },
    },
    { p: "q" }
  ),
  and(1, { p: "r" }),
  kind(0),
  called(
    {
      g: function () {
        log.push("called");
        return 0;
      },
    },
    { p: "s" }
  )
);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function first(a,b){for(;;){var c=a.g();var d=b.p;if(c||d)break}return"first"}function both(a,b){var c=a.g();var d=b.p;return c||d}function and(a,b){var d=b.p;return a&&d}function kind(a){var d=typeof a;return a||d}function called(a,b){var d=b.p;return a.g()||d}log.push(first({g:function(){log.push("g");return 0}},{p:"p"}),both({g:function(){return 0}},{p:"q"}),and(1,{p:"r"}),kind(0),called({g:function(){log.push("called");return 0}},{p:"s"}));console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function first(a,b){for(;;){var c=a.g(),d=b.p;if(c||d)break}return"first"}function both(a,b){var c=a.g(),d=b.p;return c||d}function and(a,b){var d=b.p;return a&&d}function kind(a){return a||typeof a}function called(a,b){var d=b.p;return a.g()||d}log.push(first({g:function(){return log.push("g"),0}},{p:"p"}),both({g:function(){return 0}},{p:"q"}),and(1,{p:"r"}),kind(0),called({g:function(){return log.push("called"),0}},{p:"s"})),console.log(log.join());
```

## prints {"mode":"minify","compress":{"pure_getters":true},"mangle":false}: code

```
var log=[];function first(a,b){for(;!(a.g()||b.p););return"first"}function both(a,b){return a.g()||b.p}function and(a,b){return a&&b.p}function kind(a){return a||typeof a}function called(a,b){var d=b.p;return a.g()||d}log.push(first({g:function(){return log.push("g"),0}},{p:"p"}),both({g:function(){return 0}},{p:"q"}),and(1,{p:"r"}),kind(0),called({g:function(){return log.push("called"),0}},{p:"s"})),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = []; function first(a, b) { for (;;) { var c = a.g(); var d = b.p; if (c || d) break; } return "first"; } function both(a, b) { var c = a.g(); var d = b.p; return c || d; } function and(a, b) { var d = b.p; return a && d; } function kind(a) { var d = typeof a; return a || d; } function called(a, b) { var d = b.p; return a.g() || d; } log.push(first({ g: function () { log.push("g"); return 0; } }, { p: "p" }), both({ g: function () { return 0; } }, { p: "q" }), and(1, { p: "r" }), kind(0), called({ g: function () { log.push("called"); return 0; } }, { p: "s" })); console.log(log.join());

```
