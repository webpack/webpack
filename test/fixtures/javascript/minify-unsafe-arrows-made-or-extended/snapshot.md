## tokenizes: tokens

```
comment[0,78|2,78|0,2]// comment[79,154|81,154|79,81]// name[155,158] ([158,159] typeof[159,165] new[166,169] ([170,171] class[171,176] extends[177,184] function[185,193] ([194,195] )[195,196] {[197,198] }[198,199] {[200,201] }[201,202] )[202,203] ([203,204] )[204,205] )[205,206] ;[206,207] name[208,211] ([211,212] typeof[212,218] new[219,222] ([223,224] class[224,229] extends[230,237] ([238,239] num[239,240] ,[240,241] function[242,250] ([251,252] )[252,253] {[254,255] }[255,256] )[256,257] {[258,259] }[259,260] )[260,261] ([261,262] )[262,263] )[263,264] ;[264,265] name[266,269] ([269,270] typeof[270,276] new[277,280] ([281,282] class[282,287] extends[288,295] ([296,297] function[297,305] ([306,307] )[307,308] {[309,310] return[311,317] function[318,326] ([327,328] )[328,329] {[330,331] }[331,332] ;[332,333] }[334,335] )[335,336] ([336,337] )[337,338] {[339,340] }[340,341] )[341,342] ([342,343] )[343,344] )[344,345] ;[345,346] var[347,350] name[351,355] =[356,357] function[358,366] ([367,368] )[368,369] {[370,371] }[371,372] ;[372,373] name[374,377] ([377,378] typeof[378,384] new[385,388] name[389,393] ([393,394] )[394,395] ,[395,396] new[397,400] name[401,405] ([405,406] )[406,407] instanceof[408,418] name[419,423] )[423,424] ;[424,425] var[426,429] name[430,434] =[435,436] function[437,445] ([446,447] )[447,448] {[449,450] }[450,451] ,[451,452] name[453,457] =[458,459] name[460,464] ;[464,465] class[466,471] name[472,477] extends[478,485] name[486,490] {[491,492] }[492,493] name[494,497] ([497,498] typeof[498,504] new[505,508] name[509,514] ([514,515] )[515,516] )[516,517] ;[517,518] var[519,522] name[523,526] ;[526,527] name[528,531] =[532,533] function[534,542] ([543,544] )[544,545] {[546,547] }[547,548] ;[548,549] name[550,553] ([553,554] typeof[554,560] new[561,564] name[565,568] ([568,569] )[569,570] )[570,571] ;[571,572] var[573,576] name[577,581] =[582,583] function[584,592] ([593,594] )[594,595] {[596,597] return[598,604] num[605,606] ;[606,607] }[608,609] ;[609,610] name[611,614] ([614,615] typeof[615,621] name[622,626] .[626,627] name[627,636] ,[636,637] typeof[638,644] function[645,653] ([654,655] )[655,656] {[657,658] }[658,659] [[659,660] string[660,671|661,670]="prototype" ][671,672] )[672,673] ;[673,674] name[675,678] ([678,679] {[679,680] }[680,681] instanceof[682,692] function[693,701] ([702,703] )[703,704] {[705,706] }[706,707] )[707,708] ;[708,709] name[710,713] ([713,714] typeof[714,720] name[721,728] .[728,729] name[729,738] ([738,739] function[739,747] ([748,749] )[749,750] {[751,752] }[752,753] ,[753,754] [[755,756] ][756,757] )[757,758] ,[758,759] typeof[760,766] name[767,774] .[774,775] name[775,784] ([784,785] name[785,791] ,[791,792] [[793,794] ][794,795] ,[795,796] function[797,805] ([806,807] )[807,808] {[809,810] }[810,811] )[811,812] )[812,813] ;[813,814] comment[815,891|817,891|815,817]// comment[892,950|894,950|892,894]// var[951,954] name[955,961] =[962,963] function[964,972] ([973,974] name[974,979] )[979,980] {[981,982] return[983,989] name[990,995] +/-[996,997] num[998,999] ;[999,1000] }[1001,1002] ;[1002,1003] name[1004,1007] ([1007,1008] name[1008,1014] ([1014,1015] num[1015,1016] )[1016,1017] ,[1017,1018] name[1019,1025] ([1025,1026] num[1026,1027] )[1027,1028] ,[1028,1029] [[1030,1031] num[1031,1032] ,[1032,1033] num[1034,1035] ][1035,1036] .[1036,1037] name[1037,1040] ([1040,1041] function[1041,1049] ([1050,1051] name[1051,1056] )[1056,1057] {[1058,1059] return[1060,1066] name[1067,1072] *[1073,1074] num[1075,1076] ;[1076,1077] }[1078,1079] )[1079,1080] .[1080,1081] name[1081,1085] ([1085,1086] )[1086,1087] )[1087,1088] ;[1088,1089] end=1090
```

## parses: tree

```
Program[0,1090] sourceType="module"
  body[0]: ExpressionStatement[155,207]
    expression: CallExpression[155,206]
      callee: Identifier[155,158] name="say"
      arguments: UnaryExpression[159,205] prefix operator="typeof"
        argument: NewExpression[166,205]
          callee: ClassExpression[171,202]
            superClass: FunctionExpression[185,199]
              body: BlockStatement[197,199]
            body: ClassBody[200,202]
  body[1]: ExpressionStatement[208,265]
    expression: CallExpression[208,264]
      callee: Identifier[208,211] name="say"
      arguments: UnaryExpression[212,263] prefix operator="typeof"
        argument: NewExpression[219,263]
          callee: ClassExpression[224,260]
            superClass: SequenceExpression[239,256]
              expressions[0]: Literal[239,240] value=0 raw="0"
              expressions[1]: FunctionExpression[242,256]
                body: BlockStatement[254,256]
            body: ClassBody[258,260]
  body[2]: ExpressionStatement[266,346]
    expression: CallExpression[266,345]
      callee: Identifier[266,269] name="say"
      arguments: UnaryExpression[270,344] prefix operator="typeof"
        argument: NewExpression[277,344]
          callee: ClassExpression[282,341]
            superClass: CallExpression[296,338]
              callee: FunctionExpression[297,335]
                body: BlockStatement[309,335]
                  body: ReturnStatement[311,333]
                    argument: FunctionExpression[318,332]
                      body: BlockStatement[330,332]
            body: ClassBody[339,341]
  body[3]: VariableDeclaration[347,373] kind="var"
    declarations: VariableDeclarator[351,372]
      id: Identifier[351,355] name="Made"
      init: FunctionExpression[358,372]
        body: BlockStatement[370,372]
  body[4]: ExpressionStatement[374,425]
    expression: CallExpression[374,424]
      callee: Identifier[374,377] name="say"
      arguments[0]: UnaryExpression[378,395] prefix operator="typeof"
        argument: NewExpression[385,395]
          callee: Identifier[389,393] name="Made"
      arguments[1]: BinaryExpression[397,423] operator="instanceof"
        left: NewExpression[397,407]
          callee: Identifier[401,405] name="Made"
        right: Identifier[419,423] name="Made"
  body[5]: VariableDeclaration[426,465] kind="var"
    declarations[0]: VariableDeclarator[430,451]
      id: Identifier[430,434] name="Base"
      init: FunctionExpression[437,451]
        body: BlockStatement[449,451]
    declarations[1]: VariableDeclarator[453,464]
      id: Identifier[453,457] name="Same"
      init: Identifier[460,464] name="Base"
  body[6]: ClassDeclaration[466,493]
    id: Identifier[472,477] name="Named"
    superClass: Identifier[486,490] name="Same"
    body: ClassBody[491,493]
  body[7]: ExpressionStatement[494,518]
    expression: CallExpression[494,517]
      callee: Identifier[494,497] name="say"
      arguments: UnaryExpression[498,516] prefix operator="typeof"
        argument: NewExpression[505,516]
          callee: Identifier[509,514] name="Named"
  body[8]: VariableDeclaration[519,527] kind="var"
    declarations: VariableDeclarator[523,526]
      id: Identifier[523,526] name="Set"
  body[9]: ExpressionStatement[528,549]
    expression: AssignmentExpression[528,548] operator="="
      left: Identifier[528,531] name="Set"
      right: FunctionExpression[534,548]
        body: BlockStatement[546,548]
  body[10]: ExpressionStatement[550,572]
    expression: CallExpression[550,571]
      callee: Identifier[550,553] name="say"
      arguments: UnaryExpression[554,570] prefix operator="typeof"
        argument: NewExpression[561,570]
          callee: Identifier[565,568] name="Set"
  body[11]: VariableDeclaration[573,610] kind="var"
    declarations: VariableDeclarator[577,609]
      id: Identifier[577,581] name="read"
      init: FunctionExpression[584,609]
        body: BlockStatement[596,609]
          body: ReturnStatement[598,607]
            argument: Literal[605,606] value=1 raw="1"
  body[12]: ExpressionStatement[611,674]
    expression: CallExpression[611,673]
      callee: Identifier[611,614] name="say"
      arguments[0]: UnaryExpression[615,636] prefix operator="typeof"
        argument: MemberExpression[622,636]
          object: Identifier[622,626] name="read"
          property: Identifier[627,636] name="prototype"
      arguments[1]: UnaryExpression[638,672] prefix operator="typeof"
        argument: MemberExpression[645,672] computed
          object: FunctionExpression[645,659]
            body: BlockStatement[657,659]
          property: Literal[660,671] value="prototype" raw="\"prototype\""
  body[13]: ExpressionStatement[675,709]
    expression: CallExpression[675,708]
      callee: Identifier[675,678] name="say"
      arguments: BinaryExpression[679,707] operator="instanceof"
        left: ObjectExpression[679,681]
        right: FunctionExpression[693,707]
          body: BlockStatement[705,707]
  body[14]: ExpressionStatement[710,814]
    expression: CallExpression[710,813]
      callee: Identifier[710,713] name="say"
      arguments[0]: UnaryExpression[714,758] prefix operator="typeof"
        argument: CallExpression[721,758]
          callee: MemberExpression[721,738]
            object: Identifier[721,728] name="Reflect"
            property: Identifier[729,738] name="construct"
          arguments[0]: FunctionExpression[739,753]
            body: BlockStatement[751,753]
          arguments[1]: ArrayExpression[755,757]
      arguments[1]: UnaryExpression[760,812] prefix operator="typeof"
        argument: CallExpression[767,812]
          callee: MemberExpression[767,784]
            object: Identifier[767,774] name="Reflect"
            property: Identifier[775,784] name="construct"
          arguments[0]: Identifier[785,791] name="Object"
          arguments[1]: ArrayExpression[793,795]
          arguments[2]: FunctionExpression[797,811]
            body: BlockStatement[809,811]
  body[15]: VariableDeclaration[951,1003] kind="var"
    declarations: VariableDeclarator[955,1002]
      id: Identifier[955,961] name="called"
      init: FunctionExpression[964,1002]
        params: Identifier[974,979] name="value"
        body: BlockStatement[981,1002]
          body: ReturnStatement[983,1000]
            argument: BinaryExpression[990,999] operator="+"
              left: Identifier[990,995] name="value"
              right: Literal[998,999] value=1 raw="1"
  body[16]: ExpressionStatement[1004,1089]
    expression: CallExpression[1004,1088]
      callee: Identifier[1004,1007] name="say"
      arguments[0]: CallExpression[1008,1017]
        callee: Identifier[1008,1014] name="called"
        arguments: Literal[1015,1016] value=1 raw="1"
      arguments[1]: CallExpression[1019,1028]
        callee: Identifier[1019,1025] name="called"
        arguments: Literal[1026,1027] value=2 raw="2"
      arguments[2]: CallExpression[1030,1087]
        callee: MemberExpression[1030,1085]
          object: CallExpression[1030,1080]
            callee: MemberExpression[1030,1040]
              object: ArrayExpression[1030,1036]
                elements[0]: Literal[1031,1032] value=1 raw="1"
                elements[1]: Literal[1034,1035] value=2 raw="2"
              property: Identifier[1037,1040] name="map"
            arguments: FunctionExpression[1041,1079]
              params: Identifier[1051,1056] name="value"
              body: BlockStatement[1058,1079]
                body: ReturnStatement[1060,1077]
                  argument: BinaryExpression[1067,1076] operator="*"
                    left: Identifier[1067,1072] name="value"
                    right: Literal[1075,1076] value=2 raw="2"
          property: Identifier[1081,1085] name="join"
```

## prints {"mode":"beautify"}: code

```
say(typeof new class extends function () {} {}());
say(typeof new class extends(0, function () {}){}());
say(
  typeof new class extends(
    function () {
      return function () {};
    }()
  ){}()
);
var Made = function () {};
say(typeof new Made(), new Made() instanceof Made);
var Base = function () {}, Same = Base;
class Named extends Same {}
say(typeof new Named());
var Set;
Set = function () {};
say(typeof new Set());
var read = function () {
  return 1;
};
say(typeof read.prototype, typeof function () {}["prototype"]);
say({} instanceof function () {});
say(
  typeof Reflect.construct(function () {}, []),
  typeof Reflect.construct(Object, [], function () {})
);
var called = function (value) {
  return value + 1;
};
say(
  called(1),
  called(2),
  [1, 2].map(function (value) {
    return value * 2;
  })
    .join()
);
```

## prints {"mode":"minify"}: code

```
say(typeof new class extends function(){}{});say(typeof new class extends(0,function(){}){});say(typeof new class extends(function(){return function(){}}()){});var Made=function(){};say(typeof new Made,new Made instanceof Made);var Base=function(){},Same=Base;class Named extends Same{}say(typeof new Named);var Set;Set=function(){};say(typeof new Set);var read=function(){return 1};say(typeof read.prototype,typeof function(){}["prototype"]);say({}instanceof function(){});say(typeof Reflect.construct(function(){},[]),typeof Reflect.construct(Object,[],function(){}));var called=function(value){return value+1};say(called(1),called(2),[1,2].map(function(value){return value*2}).join());
```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe_arrows":true,"ecma":2020},"ecma":2020,"mangle":false}: code

```
say(typeof new class extends function(){}{}),say(typeof new class extends function(){}{}),say(typeof new class extends function(){}{});var Made=function(){};say(typeof new Made,new Made instanceof Made);var Base=function(){},Same=Base;class Named extends Same{}say(typeof new Named);var Set=function(){};say(typeof new Set);var read=function(){return 1};say(typeof read.prototype,typeof function(){}.prototype),say({}instanceof function(){}),say(typeof Reflect.construct(function(){},[]),typeof Reflect.construct(Object,[],function(){}));var called=value=>value+1;say(called(1),called(2),[1,2].map(value=>value*2).join());
```

## prints {"mode":"copy"}: code

```
// A function made with `new`, extended or read for its `prototype` stays one,
// itself or by its variable: an arrow has no `prototype` and throws there.
say(typeof new (class extends function () {} {})());
say(typeof new (class extends (0, function () {}) {})());
say(typeof new (class extends (function () { return function () {}; })() {})());
var Made = function () {};
say(typeof new Made(), new Made() instanceof Made);
var Base = function () {}, Same = Base;
class Named extends Same {}
say(typeof new Named());
var Set;
Set = function () {};
say(typeof new Set());
var read = function () { return 1; };
say(typeof read.prototype, typeof function () {}["prototype"]);
say({} instanceof function () {});
say(typeof Reflect.construct(function () {}, []), typeof Reflect.construct(Object, [], function () {}));
// One only called is still an arrow. `unsafe_arrows` assumes, as in terser,
// that a function passed on is not made with `new` there.
var called = function (value) { return value + 1; };
say(called(1), called(2), [1, 2].map(function (value) { return value * 2; }).join());

```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe_arrows":true,"passes":2,"ecma":2020},"ecma":2020,"mangle":false,"toplevel":true}: code

```
say(typeof new class extends function(){}{}),say(typeof new class extends function(){}{}),say(typeof new class extends function(){}{});var Made=function(){};say(typeof new Made,new Made instanceof Made);var Same=function(){};class Named extends Same{}say(typeof new Named),say(typeof new function(){}),say(typeof function(){return 1}.prototype,typeof function(){}.prototype),say({}instanceof function(){}),say(typeof Reflect.construct(function(){},[]),typeof Reflect.construct(Object,[],function(){})),say(2,3,[1,2].map(value=>value*2).join());
```
