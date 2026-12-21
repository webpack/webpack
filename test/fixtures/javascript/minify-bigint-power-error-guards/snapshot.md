## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,21] )[21,22] {[23,24] try[26,29] {[30,31] name[32,39] .[39,40] name[40,43] ([43,44] name[44,50] ([50,51] )[51,52] )[52,53] ;[53,54] }[55,56] catch[57,62] ([63,64] name[64,69] )[69,70] {[71,72] name[73,80] .[80,81] name[81,84] ([84,85] name[85,90] .[90,91] name[91,95] ,[95,96] name[97,102] .[102,103] name[103,110] )[110,111] ;[111,112] }[113,114] }[115,116] name[117,122] ([122,123] function[123,131] ([132,133] )[133,134] {[135,136] return[137,143] name[144,148] .[148,149] name[149,152] ([152,153] num[153,155]=2n ,[155,156] num[157,159]=3n )[159,160] ;[160,161] }[162,163] )[163,164] ;[164,165] name[166,171] ([171,172] function[172,180] ([181,182] )[182,183] {[184,185] return[186,192] +/-[193,194] name[194,198] .[198,199] name[199,202] ([202,203] num[203,205]=2n ,[205,206] num[207,209]=3n )[209,210] ;[210,211] }[212,213] )[213,214] ;[214,215] name[216,221] ([221,222] function[222,230] ([231,232] )[232,233] {[234,235] return[236,242] num[243,244] +/-[245,246] name[247,251] .[251,252] name[252,255] ([255,256] num[256,258]=2n ,[258,259] num[260,262]=3n )[262,263] ;[263,264] }[265,266] )[266,267] ;[267,268] name[269,274] ([274,275] function[275,283] ([284,285] )[285,286] {[287,288] return[289,295] class[296,301] extends[302,309] name[310,314] .[314,315] name[315,318] ([318,319] num[319,321]=2n ,[321,322] num[323,325]=3n )[325,326] {[327,328] }[328,329] ;[329,330] }[331,332] )[332,333] ;[333,334] name[335,340] ([340,341] function[341,349] ([350,351] )[351,352] {[353,354] return[355,361] class[362,367] {[368,369] name[370,376] [[377,378] name[378,382] .[382,383] name[383,386] ([386,387] num[387,389]=2n ,[389,390] num[391,393]=3n )[393,394] ][394,395] ([395,396] )[396,397] {[398,399] }[399,400] }[401,402] ;[402,403] }[404,405] )[405,406] ;[406,407] name[408,413] ([413,414] function[414,422] ([423,424] )[424,425] {[426,427] return[428,434] name[435,439] .[439,440] name[440,443] ([443,444] num[444,446]=2n ,[446,447] ([448,449] name[449,456] .[456,457] name[457,460] ([460,461] string[461,471|462,470]="argument" )[471,472] ,[472,473] num[474,476]=3n )[476,477] )[477,478] ;[478,479] }[480,481] )[481,482] ;[482,483] ([484,485] function[485,493] ([494,495] name[495,499] )[499,500] {[501,502] name[503,510] .[510,511] name[511,514] ([514,515] name[515,519] .[519,520] name[520,523] ([523,524] num[524,526]=2n ,[526,527] num[528,530]=3n )[530,531] )[531,532] ;[532,533] }[534,535] )[535,536] ([536,537] {[537,538] name[538,541] :[541,542] function[543,551] ([552,553] name[553,554] ,[554,555] name[556,557] )[557,558] {[559,560] return[561,567] name[568,569] +/-[570,571] name[572,573] ;[573,574] }[575,576] }[576,577] )[577,578] ;[578,579] const[580,585] name[586,594] =[595,596] name[597,601] .[601,602] name[602,605] ;[605,606] try[607,610] {[611,612] name[614,618] .[618,619] name[619,622] =[623,624] function[625,633] ([634,635] name[635,636] ,[636,637] name[638,639] )[639,640] {[641,642] name[643,650] .[650,651] name[651,654] ([654,655] string[655,668|656,667]="replacement" )[668,669] ;[669,670] return[671,677] name[678,679] +/-[680,681] name[682,683] ;[683,684] }[685,686] ;[686,687] name[689,696] .[696,697] name[697,700] ([700,701] name[701,705] .[705,706] name[706,709] ([709,710] num[710,712]=2n ,[712,713] num[714,716]=3n )[716,717] )[717,718] ;[718,719] }[720,721] finally[722,729] {[730,731] name[732,736] .[736,737] name[737,740] =[741,742] name[743,751] ;[751,752] }[753,754] end=755
```

## parses: tree

```
Program[0,755] sourceType="module"
  body[0]: FunctionDeclaration[0,116]
    id: Identifier[9,14] name="check"
    params: Identifier[15,21] name="action"
    body: BlockStatement[23,116]
      body: TryStatement[26,114]
        block: BlockStatement[30,56]
          body: ExpressionStatement[32,54]
            expression: CallExpression[32,53]
              callee: MemberExpression[32,43]
                object: Identifier[32,39] name="console"
                property: Identifier[40,43] name="log"
              arguments: CallExpression[44,52]
                callee: Identifier[44,50] name="action"
        handler: CatchClause[57,114]
          param: Identifier[64,69] name="error"
          body: BlockStatement[71,114]
            body: ExpressionStatement[73,112]
              expression: CallExpression[73,111]
                callee: MemberExpression[73,84]
                  object: Identifier[73,80] name="console"
                  property: Identifier[81,84] name="log"
                arguments[0]: MemberExpression[85,95]
                  object: Identifier[85,90] name="error"
                  property: Identifier[91,95] name="name"
                arguments[1]: MemberExpression[97,110]
                  object: Identifier[97,102] name="error"
                  property: Identifier[103,110] name="message"
  body[1]: ExpressionStatement[117,165]
    expression: CallExpression[117,164]
      callee: Identifier[117,122] name="check"
      arguments: FunctionExpression[123,163]
        body: BlockStatement[135,163]
          body: ReturnStatement[137,161]
            argument: CallExpression[144,160]
              callee: MemberExpression[144,152]
                object: Identifier[144,148] name="Math"
                property: Identifier[149,152] name="pow"
              arguments[0]: Literal[153,155] value=2n raw="2n"
              arguments[1]: Literal[157,159] value=3n raw="3n"
  body[2]: ExpressionStatement[166,215]
    expression: CallExpression[166,214]
      callee: Identifier[166,171] name="check"
      arguments: FunctionExpression[172,213]
        body: BlockStatement[184,213]
          body: ReturnStatement[186,211]
            argument: UnaryExpression[193,210] prefix operator="+"
              argument: CallExpression[194,210]
                callee: MemberExpression[194,202]
                  object: Identifier[194,198] name="Math"
                  property: Identifier[199,202] name="pow"
                arguments[0]: Literal[203,205] value=2n raw="2n"
                arguments[1]: Literal[207,209] value=3n raw="3n"
  body[3]: ExpressionStatement[216,268]
    expression: CallExpression[216,267]
      callee: Identifier[216,221] name="check"
      arguments: FunctionExpression[222,266]
        body: BlockStatement[234,266]
          body: ReturnStatement[236,264]
            argument: BinaryExpression[243,263] operator="+"
              left: Literal[243,244] value=1 raw="1"
              right: CallExpression[247,263]
                callee: MemberExpression[247,255]
                  object: Identifier[247,251] name="Math"
                  property: Identifier[252,255] name="pow"
                arguments[0]: Literal[256,258] value=2n raw="2n"
                arguments[1]: Literal[260,262] value=3n raw="3n"
  body[4]: ExpressionStatement[269,334]
    expression: CallExpression[269,333]
      callee: Identifier[269,274] name="check"
      arguments: FunctionExpression[275,332]
        body: BlockStatement[287,332]
          body: ReturnStatement[289,330]
            argument: ClassExpression[296,329]
              superClass: CallExpression[310,326]
                callee: MemberExpression[310,318]
                  object: Identifier[310,314] name="Math"
                  property: Identifier[315,318] name="pow"
                arguments[0]: Literal[319,321] value=2n raw="2n"
                arguments[1]: Literal[323,325] value=3n raw="3n"
              body: ClassBody[327,329]
  body[5]: ExpressionStatement[335,407]
    expression: CallExpression[335,406]
      callee: Identifier[335,340] name="check"
      arguments: FunctionExpression[341,405]
        body: BlockStatement[353,405]
          body: ReturnStatement[355,403]
            argument: ClassExpression[362,402]
              body: ClassBody[368,402]
                body: MethodDefinition[370,400] computed static kind="method"
                  key: CallExpression[378,394]
                    callee: MemberExpression[378,386]
                      object: Identifier[378,382] name="Math"
                      property: Identifier[383,386] name="pow"
                    arguments[0]: Literal[387,389] value=2n raw="2n"
                    arguments[1]: Literal[391,393] value=3n raw="3n"
                  value: FunctionExpression[395,400]
                    body: BlockStatement[398,400]
  body[6]: ExpressionStatement[408,483]
    expression: CallExpression[408,482]
      callee: Identifier[408,413] name="check"
      arguments: FunctionExpression[414,481]
        body: BlockStatement[426,481]
          body: ReturnStatement[428,479]
            argument: CallExpression[435,478]
              callee: MemberExpression[435,443]
                object: Identifier[435,439] name="Math"
                property: Identifier[440,443] name="pow"
              arguments[0]: Literal[444,446] value=2n raw="2n"
              arguments[1]: SequenceExpression[449,476]
                expressions[0]: CallExpression[449,472]
                  callee: MemberExpression[449,460]
                    object: Identifier[449,456] name="console"
                    property: Identifier[457,460] name="log"
                  arguments: Literal[461,471] value="argument" raw="'argument'"
                expressions[1]: Literal[474,476] value=3n raw="3n"
  body[7]: ExpressionStatement[484,579]
    expression: CallExpression[484,578]
      callee: FunctionExpression[485,535]
        params: Identifier[495,499] name="Math"
        body: BlockStatement[501,535]
          body: ExpressionStatement[503,533]
            expression: CallExpression[503,532]
              callee: MemberExpression[503,514]
                object: Identifier[503,510] name="console"
                property: Identifier[511,514] name="log"
              arguments: CallExpression[515,531]
                callee: MemberExpression[515,523]
                  object: Identifier[515,519] name="Math"
                  property: Identifier[520,523] name="pow"
                arguments[0]: Literal[524,526] value=2n raw="2n"
                arguments[1]: Literal[528,530] value=3n raw="3n"
      arguments: ObjectExpression[537,577]
        properties: Property[538,576] kind="init"
          key: Identifier[538,541] name="pow"
          value: FunctionExpression[543,576]
            params[0]: Identifier[553,554] name="a"
            params[1]: Identifier[556,557] name="b"
            body: BlockStatement[559,576]
              body: ReturnStatement[561,574]
                argument: BinaryExpression[568,573] operator="+"
                  left: Identifier[568,569] name="a"
                  right: Identifier[572,573] name="b"
  body[8]: VariableDeclaration[580,606] kind="const"
    declarations: VariableDeclarator[586,605]
      id: Identifier[586,594] name="original"
      init: MemberExpression[597,605]
        object: Identifier[597,601] name="Math"
        property: Identifier[602,605] name="pow"
  body[9]: TryStatement[607,754]
    block: BlockStatement[611,721]
      body[0]: ExpressionStatement[614,687]
        expression: AssignmentExpression[614,686] operator="="
          left: MemberExpression[614,622]
            object: Identifier[614,618] name="Math"
            property: Identifier[619,622] name="pow"
          right: FunctionExpression[625,686]
            params[0]: Identifier[635,636] name="a"
            params[1]: Identifier[638,639] name="b"
            body: BlockStatement[641,686]
              body[0]: ExpressionStatement[643,670]
                expression: CallExpression[643,669]
                  callee: MemberExpression[643,654]
                    object: Identifier[643,650] name="console"
                    property: Identifier[651,654] name="log"
                  arguments: Literal[655,668] value="replacement" raw="'replacement'"
              body[1]: ReturnStatement[671,684]
                argument: BinaryExpression[678,683] operator="+"
                  left: Identifier[678,679] name="a"
                  right: Identifier[682,683] name="b"
      body[1]: ExpressionStatement[689,719]
        expression: CallExpression[689,718]
          callee: MemberExpression[689,700]
            object: Identifier[689,696] name="console"
            property: Identifier[697,700] name="log"
          arguments: CallExpression[701,717]
            callee: MemberExpression[701,709]
              object: Identifier[701,705] name="Math"
              property: Identifier[706,709] name="pow"
            arguments[0]: Literal[710,712] value=2n raw="2n"
            arguments[1]: Literal[714,716] value=3n raw="3n"
    finalizer: BlockStatement[730,754]
      body: ExpressionStatement[732,752]
        expression: AssignmentExpression[732,751] operator="="
          left: MemberExpression[732,740]
            object: Identifier[732,736] name="Math"
            property: Identifier[737,740] name="pow"
          right: Identifier[743,751] name="original"
```

## prints {"mode":"beautify"}: code

```
function check(action) {
  try {
    console.log(action());
  } catch (error) {
    console.log(error.name, error.message);
  }
}
check(function () {
  return Math.pow(2n, 3n);
});
check(function () {
  return +Math.pow(2n, 3n);
});
check(function () {
  return 1 + Math.pow(2n, 3n);
});
check(function () {
  return class extends(Math.pow(2n, 3n)){};
});
check(function () {
  return class {
    static [Math.pow(2n, 3n)]() {}
  };
});
check(function () {
  return Math.pow(2n, (console.log("argument"), 3n));
});
(
  function (Math) {
    console.log(Math.pow(2n, 3n));
  }
)({
  pow: function (a, b) {
    return a + b;
  },
});
const original = Math.pow;
try {
  Math.pow = function (a, b) {
    console.log("replacement");
    return a + b;
  };
  console.log(Math.pow(2n, 3n));
} finally {
  Math.pow = original;
}
```

## prints {"mode":"minify"}: code

```
function check(action){try{console.log(action())}catch(error){console.log(error.name,error.message)}}check(function(){return Math.pow(2n,3n)});check(function(){return+Math.pow(2n,3n)});check(function(){return 1+Math.pow(2n,3n)});check(function(){return class extends(Math.pow(2n,3n)){}});check(function(){return class{static[Math.pow(2n,3n)](){}}});check(function(){return Math.pow(2n,(console.log("argument"),3n))});(function(Math){console.log(Math.pow(2n,3n))})({pow:function(a,b){return a+b}});const original=Math.pow;try{Math.pow=function(a,b){console.log("replacement");return a+b};console.log(Math.pow(2n,3n))}finally{Math.pow=original}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify"}: code

```
function check(n){try{console.log(n())}catch(n){console.log(n.name,n.message)}}check(function(){return Math.pow(2n,3n)}),check(function(){return+Math.pow(2n,3n)}),check(function(){return 1+Math.pow(2n,3n)}),check(function(){return class extends(Math.pow(2n,3n)){}}),check(function(){return class{static[Math.pow(2n,3n)](){}}}),check(function(){return Math.pow(2n,(console.log(`argument`),3n))}),console.log({pow:function(n,o){return n+o}}.pow(2n,3n));const original=Math.pow;try{Math.pow=function(n,o){return console.log(`replacement`),n+o},console.log(Math.pow(2n,3n))}finally{Math.pow=original}
```

## prints {"mode":"copy"}: code

```
function check(action) {
 try { console.log(action()); } catch (error) { console.log(error.name, error.message); }
}
check(function () { return Math.pow(2n, 3n); });
check(function () { return +Math.pow(2n, 3n); });
check(function () { return 1 + Math.pow(2n, 3n); });
check(function () { return class extends Math.pow(2n, 3n) {}; });
check(function () { return class { static [Math.pow(2n, 3n)]() {} }; });
check(function () { return Math.pow(2n, (console.log('argument'), 3n)); });
(function (Math) { console.log(Math.pow(2n, 3n)); })({pow: function (a, b) { return a + b; }});
const original = Math.pow;
try {
 Math.pow = function (a, b) { console.log('replacement'); return a + b; };
 console.log(Math.pow(2n, 3n));
} finally { Math.pow = original; }

```
