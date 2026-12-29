## tokenizes: tokens

```
comment[0,99|2,99|0,2]// function[100,108] name[109,116] ([116,117] name[117,118] )[118,119] {[120,121] string[122,147|123,146]="@babel/helpers - typeof" ;[147,148] return[149,155] name[156,163] =[164,165] string[166,176|167,175]="function" ==/!=/===/!==[177,179] typeof[180,186] name[187,193] &&[194,196] string[197,205|198,204]="symbol" ==/!=/===/!==[206,208] typeof[209,215] name[216,222] .[222,223] name[223,231] ?[232,233] function[234,242] ([243,244] name[244,245] )[245,246] {[247,248] return[249,255] typeof[256,262] name[263,264] ;[264,265] }[266,267] :[268,269] function[270,278] ([279,280] name[280,281] )[281,282] {[283,284] return[285,291] name[292,293] &&[294,296] string[297,307|298,306]="function" ==/!=/===/!==[308,310] typeof[311,317] name[318,324] &&[325,327] name[328,329] .[329,330] name[330,341] ==/!=/===/!==[342,345] name[346,352] &&[353,355] name[356,357] ==/!=/===/!==[358,361] name[362,368] .[368,369] name[369,378] ?[379,380] string[381,389|382,388]="symbol" :[390,391] typeof[392,398] name[399,400] ;[400,401] }[402,403] ,[403,404] name[405,412] ([412,413] name[413,414] )[414,415] ;[415,416] }[417,418] var[419,422] name[423,426] =[427,428] [[429,430] ][430,431] ;[431,432] var[433,436] name[437,444] =[445,446] function[447,455] name[456,463] ([463,464] name[464,467] )[467,468] {[469,470] try[473,476] {[477,478] return[483,489] name[490,493] ([493,494] )[494,495] ;[495,496] }[499,500] catch[501,506] ([507,508] name[508,515] )[515,516] {[517,518] return[523,529] string[530,538|531,537]="caught" ;[538,539] }[542,543] finally[544,551] {[552,553] name[558,561] .[561,562] name[562,566] ([566,567] string[567,570|568,569]="f" )[570,571] ;[571,572] }[575,576] }[577,578] ;[578,579] name[580,587] .[587,588] name[588,591] ([591,592] name[592,599] ([599,600] function[600,608] ([609,610] )[610,611] {[612,613] throw[616,621] num[622,623] ;[623,624] }[625,626] )[626,627] ,[627,628] name[629,636] ([636,637] function[637,645] ([646,647] )[647,648] {[649,650] return[653,659] num[660,661] ;[661,662] }[663,664] )[664,665] ,[665,666] num[667,668] ,[668,669] num[670,672] ,[672,673] num[674,678] ,[678,679] string[680,683|681,682]="a" ,[683,684] num[685,691]=65535 )[691,692] ;[692,693] var[694,697] name[698,699] =[700,701] num[702,703] ;[703,704] do[705,707] {[708,709] try[712,715] {[716,717] if[722,724] ([725,726] name[726,727] ==/!=/===/!==[728,731] num[732,733] )[733,734] continue[735,743] ;[743,744] name[749,752] .[752,753] name[753,757] ([757,758] name[758,759] )[759,760] ;[760,761] }[764,765] catch[766,771] ([772,773] name[773,781] )[781,782] {[783,784] }[784,785] }[786,787] while[788,793] ([794,795] ++/--[795,797] name[797,798] )[798,799] ;[799,800] name[801,808] .[808,809] name[809,812] ([812,813] name[813,816] .[816,817] name[817,821] ([821,822] )[822,823] )[823,824] ;[824,825] var[826,829] name[830,835] =[836,837] function[838,846] name[847,852] ([852,853] name[853,854] )[854,855] {[856,857] return[860,866] name[867,874] ([874,875] name[875,876] )[876,877] ==/!=/===/!==[878,881] string[882,890|883,889]="symbol" ?[891,892] string[893,901|894,900]="symbol" :[902,903] name[904,911] ([911,912] name[912,913] )[913,914] ;[914,915] }[916,917] ;[917,918] name[919,926] .[926,927] name[927,930] ([930,931] name[931,936] ([936,937] name[937,943] ([943,944] )[944,945] )[945,946] ,[946,947] name[948,953] ([953,954] null[954,958] )[958,959] )[959,960] ;[960,961] end=961
```

## parses: tree

```
Program[0,961] sourceType="module"
  body[0]: FunctionDeclaration[100,418]
    id: Identifier[109,116] name="_typeof"
    params: Identifier[117,118] name="o"
    body: BlockStatement[120,418]
      body[0]: ExpressionStatement[122,148] directive="@babel/helpers - typeof"
        expression: Literal[122,147] value="@babel/helpers - typeof" raw="\"@babel/helpers - typeof\""
      body[1]: ReturnStatement[149,416]
        argument: SequenceExpression[156,415]
          expressions[0]: AssignmentExpression[156,403] operator="="
            left: Identifier[156,163] name="_typeof"
            right: ConditionalExpression[166,403]
              test: LogicalExpression[166,231] operator="&&"
                left: BinaryExpression[166,193] operator="=="
                  left: Literal[166,176] value="function" raw="\"function\""
                  right: UnaryExpression[180,193] prefix operator="typeof"
                    argument: Identifier[187,193] name="Symbol"
                right: BinaryExpression[197,231] operator="=="
                  left: Literal[197,205] value="symbol" raw="\"symbol\""
                  right: UnaryExpression[209,231] prefix operator="typeof"
                    argument: MemberExpression[216,231]
                      object: Identifier[216,222] name="Symbol"
                      property: Identifier[223,231] name="iterator"
              consequent: FunctionExpression[234,267]
                params: Identifier[244,245] name="o"
                body: BlockStatement[247,267]
                  body: ReturnStatement[249,265]
                    argument: UnaryExpression[256,264] prefix operator="typeof"
                      argument: Identifier[263,264] name="o"
              alternate: FunctionExpression[270,403]
                params: Identifier[280,281] name="o"
                body: BlockStatement[283,403]
                  body: ReturnStatement[285,401]
                    argument: ConditionalExpression[292,400]
                      test: LogicalExpression[292,378] operator="&&"
                        left: LogicalExpression[292,352] operator="&&"
                          left: LogicalExpression[292,324] operator="&&"
                            left: Identifier[292,293] name="o"
                            right: BinaryExpression[297,324] operator="=="
                              left: Literal[297,307] value="function" raw="\"function\""
                              right: UnaryExpression[311,324] prefix operator="typeof"
                                argument: Identifier[318,324] name="Symbol"
                          right: BinaryExpression[328,352] operator="==="
                            left: MemberExpression[328,341]
                              object: Identifier[328,329] name="o"
                              property: Identifier[330,341] name="constructor"
                            right: Identifier[346,352] name="Symbol"
                        right: BinaryExpression[356,378] operator="!=="
                          left: Identifier[356,357] name="o"
                          right: MemberExpression[362,378]
                            object: Identifier[362,368] name="Symbol"
                            property: Identifier[369,378] name="prototype"
                      consequent: Literal[381,389] value="symbol" raw="\"symbol\""
                      alternate: UnaryExpression[392,400] prefix operator="typeof"
                        argument: Identifier[399,400] name="o"
          expressions[1]: CallExpression[405,415]
            callee: Identifier[405,412] name="_typeof"
            arguments: Identifier[413,414] name="o"
  body[1]: VariableDeclaration[419,432] kind="var"
    declarations: VariableDeclarator[423,431]
      id: Identifier[423,426] name="log"
      init: ArrayExpression[429,431]
  body[2]: VariableDeclaration[433,579] kind="var"
    declarations: VariableDeclarator[437,578]
      id: Identifier[437,444] name="attempt"
      init: FunctionExpression[447,578]
        id: Identifier[456,463] name="attempt"
        params: Identifier[464,467] name="run"
        body: BlockStatement[469,578]
          body: TryStatement[473,576]
            block: BlockStatement[477,500]
              body: ReturnStatement[483,496]
                argument: CallExpression[490,495]
                  callee: Identifier[490,493] name="run"
            handler: CatchClause[501,543]
              param: Identifier[508,515] name="_unused"
              body: BlockStatement[517,543]
                body: ReturnStatement[523,539]
                  argument: Literal[530,538] value="caught" raw="\"caught\""
            finalizer: BlockStatement[552,576]
              body: ExpressionStatement[558,572]
                expression: CallExpression[558,571]
                  callee: MemberExpression[558,566]
                    object: Identifier[558,561] name="log"
                    property: Identifier[562,566] name="push"
                  arguments: Literal[567,570] value="f" raw="\"f\""
  body[3]: ExpressionStatement[580,693]
    expression: CallExpression[580,692]
      callee: MemberExpression[580,591]
        object: Identifier[580,587] name="console"
        property: Identifier[588,591] name="log"
      arguments[0]: CallExpression[592,627]
        callee: Identifier[592,599] name="attempt"
        arguments: FunctionExpression[600,626]
          body: BlockStatement[612,626]
            body: ThrowStatement[616,624]
              argument: Literal[622,623] value=1 raw="1"
      arguments[1]: CallExpression[629,665]
        callee: Identifier[629,636] name="attempt"
        arguments: FunctionExpression[637,664]
          body: BlockStatement[649,664]
            body: ReturnStatement[653,662]
              argument: Literal[660,661] value=2 raw="2"
      arguments[2]: Literal[667,668] value=5 raw="5"
      arguments[3]: Literal[670,672] value=15 raw="15"
      arguments[4]: Literal[674,678] value=1000 raw="1000"
      arguments[5]: Literal[680,683] value="a" raw="\"a\""
      arguments[6]: Literal[685,691] value=65535 raw="0xffff"
  body[4]: VariableDeclaration[694,704] kind="var"
    declarations: VariableDeclarator[698,703]
      id: Identifier[698,699] name="i"
      init: Literal[702,703] value=3 raw="3"
  body[5]: DoWhileStatement[705,800]
    body: BlockStatement[708,787]
      body: TryStatement[712,785]
        block: BlockStatement[716,765]
          body[0]: IfStatement[722,744]
            test: BinaryExpression[726,733] operator="==="
              left: Identifier[726,727] name="i"
              right: Literal[732,733] value=2 raw="2"
            consequent: ContinueStatement[735,744]
          body[1]: ExpressionStatement[749,761]
            expression: CallExpression[749,760]
              callee: MemberExpression[749,757]
                object: Identifier[749,752] name="log"
                property: Identifier[753,757] name="push"
              arguments: Identifier[758,759] name="i"
        handler: CatchClause[766,785]
          param: Identifier[773,781] name="_unused2"
          body: BlockStatement[783,785]
    test: UpdateExpression[795,798] prefix operator="--"
      argument: Identifier[797,798] name="i"
  body[6]: ExpressionStatement[801,825]
    expression: CallExpression[801,824]
      callee: MemberExpression[801,812]
        object: Identifier[801,808] name="console"
        property: Identifier[809,812] name="log"
      arguments: CallExpression[813,823]
        callee: MemberExpression[813,821]
          object: Identifier[813,816] name="log"
          property: Identifier[817,821] name="join"
  body[7]: VariableDeclaration[826,918] kind="var"
    declarations: VariableDeclarator[830,917]
      id: Identifier[830,835] name="typed"
      init: FunctionExpression[838,917]
        id: Identifier[847,852] name="typed"
        params: Identifier[853,854] name="x"
        body: BlockStatement[856,917]
          body: ReturnStatement[860,915]
            argument: ConditionalExpression[867,914]
              test: BinaryExpression[867,890] operator="==="
                left: CallExpression[867,877]
                  callee: Identifier[867,874] name="_typeof"
                  arguments: Identifier[875,876] name="x"
                right: Literal[882,890] value="symbol" raw="\"symbol\""
              consequent: Literal[893,901] value="symbol" raw="\"symbol\""
              alternate: CallExpression[904,914]
                callee: Identifier[904,911] name="_typeof"
                arguments: Identifier[912,913] name="x"
  body[8]: ExpressionStatement[919,961]
    expression: CallExpression[919,960]
      callee: MemberExpression[919,930]
        object: Identifier[919,926] name="console"
        property: Identifier[927,930] name="log"
      arguments[0]: CallExpression[931,946]
        callee: Identifier[931,936] name="typed"
        arguments: CallExpression[937,945]
          callee: Identifier[937,943] name="Symbol"
      arguments[1]: CallExpression[948,959]
        callee: Identifier[948,953] name="typed"
        arguments: Literal[954,958] raw="null"
```

## prints {"mode":"beautify"}: code

```
function _typeof(o) {
  "@babel/helpers - typeof";
  return _typeof =
    "function" == typeof Symbol &&
      "symbol" == typeof Symbol.iterator ? function (o) {
      return typeof o;
    } : function (o) {
      return o && "function" == typeof Symbol && o.constructor === Symbol &&
        o !== Symbol.prototype ? "symbol" : typeof o;
    },
  _typeof(o);
}
var log = [];
var attempt = function attempt(run) {
  try {
    return run();
  } catch (_unused) {
    return "caught";
  } finally {
    log.push("f");
  }
};
console.log(
  attempt(function () {
    throw 1;
  }),
  attempt(function () {
    return 2;
  }),
  5,
  15,
  1e3,
  "a",
  65535
);
var i = 3;
do {
  try {
    if (i === 2) continue;
    log.push(i);
  } catch (_unused2) {}
} while (--i);
console.log(log.join());
var typed = function typed(x) {
  return _typeof(x) === "symbol" ? "symbol" : _typeof(x);
};
console.log(typed(Symbol()), typed(null));
```

## prints {"mode":"minify"}: code

```
function _typeof(o){"@babel/helpers - typeof";return _typeof="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(o){return typeof o}:function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},_typeof(o)}var log=[];var attempt=function attempt(run){try{return run()}catch(_unused){return"caught"}finally{log.push("f")}};console.log(attempt(function(){throw 1}),attempt(function(){return 2}),5,15,1e3,"a",65535);var i=3;do{try{if(i===2)continue;log.push(i)}catch(_unused2){}}while(--i);console.log(log.join());var typed=function typed(x){return _typeof(x)==="symbol"?"symbol":_typeof(x)};console.log(typed(Symbol()),typed(null));
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"ecma":2020}}: code

```
function _typeof(o){return _typeof=`symbol`==typeof Symbol.iterator?function(o){return typeof o}:function(o){return o&&o.constructor===Symbol&&o!==Symbol.prototype?`symbol`:typeof o},_typeof(o)}var log=[],attempt=function(o){try{return o()}catch{return`caught`}finally{log.push(`f`)}};console.log(attempt(function(){throw 1}),attempt(function(){return 2}),5,15,1e3,`a`,65535);var i=3;do{try{if(i===2)continue;log.push(i)}catch{}}while(--i);console.log(log.join());var typed=function(o){return _typeof(o)===`symbol`?`symbol`:_typeof(o)};console.log(typed(Symbol()),typed(null));
```

## prints {"mode":"minify","module":false,"ecma":2020,"toplevel":true,"compress":{"ecma":2020,"passes":2}}: code

```
function o(t){return o=`symbol`==typeof Symbol.iterator?function(o){return typeof o}:function(o){return o&&o.constructor===Symbol&&o!==Symbol.prototype?`symbol`:typeof o},o(t)}var t=[],n=function(o){try{return o()}catch{return`caught`}finally{t.push(`f`)}};console.log(n(function(){throw 1}),n(function(){return 2}),5,15,1e3,`a`,65535);var r=3;do{try{if(r===2)continue;t.push(r)}catch{}}while(--r);console.log(t.join());var e=function(t){return o(t)===`symbol`?`symbol`:o(t)};console.log(e(Symbol()),e(null));
```

## prints {"mode":"minify","module":false,"ecma":5,"mangle":false,"compress":{"ecma":5,"pure_getters":false,"pure_conversions":false}}: code

```
function _typeof(o){return _typeof="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(o){return typeof o}:function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},_typeof(o)}var log=[],attempt=function(run){try{return run()}catch(_unused){return"caught"}finally{log.push("f")}};console.log(attempt(function(){throw 1}),attempt(function(){return 2}),5,15,1e3,"a",65535);var i=3;do{try{if(i===2)continue;log.push(i)}catch(_unused2){}}while(--i);console.log(log.join());var typed=function(x){return _typeof(x)==="symbol"?"symbol":_typeof(x)};console.log(typed(Symbol()),typed(null));
```

## prints {"mode":"copy"}: code

```
// _shared/downlevel/catch-and-literals.js compiled by Babel 7.29.21, preset-env 7.29.20 for ie 11.
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var log = [];
var attempt = function attempt(run) {
  try {
    return run();
  } catch (_unused) {
    return "caught";
  } finally {
    log.push("f");
  }
};
console.log(attempt(function () {
  throw 1;
}), attempt(function () {
  return 2;
}), 5, 15, 1000, "a", 0xffff);
var i = 3;
do {
  try {
    if (i === 2) continue;
    log.push(i);
  } catch (_unused2) {}
} while (--i);
console.log(log.join());
var typed = function typed(x) {
  return _typeof(x) === "symbol" ? "symbol" : _typeof(x);
};
console.log(typed(Symbol()), typed(null));
```
