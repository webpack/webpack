## tokenizes: tokens

```
comment[0,79|2,79|0,2]// function[80,88] name[89,97] ([97,98] name[98,101] )[101,102] {[103,104] string[109,132|110,131]="@swc/helpers - typeof" ;[132,133] return[138,144] name[145,148] &&[149,151] typeof[152,158] name[159,165] ==/!=/===/!==[166,169] string[170,181|171,180]="undefined" &&[182,184] name[185,188] .[188,189] name[189,200] ==/!=/===/!==[201,204] name[205,211] ?[212,213] string[214,222|215,221]="symbol" :[223,224] typeof[225,231] name[232,235] ;[235,236] }[237,238] var[239,242] name[243,246] =[247,248] [[249,250] ][250,251] ;[251,252] var[253,256] name[257,264] =[265,266] function[267,275] name[276,283] ([283,284] name[284,287] )[287,288] {[289,290] try[295,298] {[299,300] return[309,315] name[316,319] ([319,320] )[320,321] ;[321,322] }[327,328] catch[329,334] ([335,336] name[336,342] )[342,343] {[344,345] return[354,360] string[361,369|362,368]="caught" ;[369,370] }[375,376] finally[377,384] {[384,385] name[394,397] .[397,398] name[398,402] ([402,403] string[403,406|404,405]="f" )[406,407] ;[407,408] }[413,414] }[415,416] ;[416,417] name[418,425] .[425,426] name[426,429] ([429,430] name[430,437] ([437,438] function[438,446] ([446,447] )[447,448] {[449,450] throw[455,460] num[461,462] ;[462,463] }[464,465] )[465,466] ,[466,467] name[468,475] ([475,476] function[476,484] ([484,485] )[485,486] {[487,488] return[493,499] num[500,501] ;[501,502] }[503,504] )[504,505] ,[505,506] num[507,508] ,[508,509] num[510,512] ,[512,513] num[514,518] ,[518,519] string[520,523|521,522]="a" ,[523,524] num[525,531]=65535 )[531,532] ;[532,533] var[534,537] name[538,539] =[540,541] num[542,543] ;[543,544] do[545,547] {[548,549] try[554,557] {[558,559] if[568,570] ([571,572] name[572,573] ==/!=/===/!==[574,577] num[578,579] )[579,580] continue[581,589] ;[589,590] name[599,602] .[602,603] name[603,607] ([607,608] name[608,609] )[609,610] ;[610,611] }[616,617] catch[618,623] ([624,625] name[625,631] )[631,632] {[633,634] }[634,635] }[636,637] while[637,642] ([643,644] ++/--[644,646] name[646,647] )[647,648] ;[648,649] name[650,657] .[657,658] name[658,661] ([661,662] name[662,665] .[665,666] name[666,670] ([670,671] )[671,672] )[672,673] ;[673,674] var[675,678] name[679,684] =[685,686] function[687,695] name[696,701] ([701,702] name[702,703] )[703,704] {[705,706] return[711,717] ([718,719] typeof[719,725] name[726,727] ==/!=/===/!==[728,731] string[732,743|733,742]="undefined" ?[744,745] string[746,757|747,756]="undefined" :[758,759] name[760,768] ([768,769] name[769,770] )[770,771] )[771,772] ==/!=/===/!==[773,776] string[777,785|778,784]="symbol" ?[786,787] string[788,796|789,795]="symbol" :[797,798] typeof[799,805] name[806,807] ==/!=/===/!==[808,811] string[812,823|813,822]="undefined" ?[824,825] string[826,837|827,836]="undefined" :[838,839] name[840,848] ([848,849] name[849,850] )[850,851] ;[851,852] }[853,854] ;[854,855] name[856,863] .[863,864] name[864,867] ([867,868] name[868,873] ([873,874] name[874,880] ([880,881] )[881,882] )[882,883] ,[883,884] name[885,890] ([890,891] null[891,895] )[895,896] )[896,897] ;[897,898] end=899
```

## parses: tree

```
Program[0,899] sourceType="module"
  body[0]: FunctionDeclaration[80,238]
    id: Identifier[89,97] name="_type_of"
    params: Identifier[98,101] name="obj"
    body: BlockStatement[103,238]
      body[0]: ExpressionStatement[109,133] directive="@swc/helpers - typeof"
        expression: Literal[109,132] value="@swc/helpers - typeof" raw="\"@swc/helpers - typeof\""
      body[1]: ReturnStatement[138,236]
        argument: ConditionalExpression[145,235]
          test: LogicalExpression[145,211] operator="&&"
            left: LogicalExpression[145,181] operator="&&"
              left: Identifier[145,148] name="obj"
              right: BinaryExpression[152,181] operator="!=="
                left: UnaryExpression[152,165] prefix operator="typeof"
                  argument: Identifier[159,165] name="Symbol"
                right: Literal[170,181] value="undefined" raw="\"undefined\""
            right: BinaryExpression[185,211] operator="==="
              left: MemberExpression[185,200]
                object: Identifier[185,188] name="obj"
                property: Identifier[189,200] name="constructor"
              right: Identifier[205,211] name="Symbol"
          consequent: Literal[214,222] value="symbol" raw="\"symbol\""
          alternate: UnaryExpression[225,235] prefix operator="typeof"
            argument: Identifier[232,235] name="obj"
  body[1]: VariableDeclaration[239,252] kind="var"
    declarations: VariableDeclarator[243,251]
      id: Identifier[243,246] name="log"
      init: ArrayExpression[249,251]
  body[2]: VariableDeclaration[253,417] kind="var"
    declarations: VariableDeclarator[257,416]
      id: Identifier[257,264] name="attempt"
      init: FunctionExpression[267,416]
        id: Identifier[276,283] name="attempt"
        params: Identifier[284,287] name="run"
        body: BlockStatement[289,416]
          body: TryStatement[295,414]
            block: BlockStatement[299,328]
              body: ReturnStatement[309,322]
                argument: CallExpression[316,321]
                  callee: Identifier[316,319] name="run"
            handler: CatchClause[329,376]
              param: Identifier[336,342] name="unused"
              body: BlockStatement[344,376]
                body: ReturnStatement[354,370]
                  argument: Literal[361,369] value="caught" raw="\"caught\""
            finalizer: BlockStatement[384,414]
              body: ExpressionStatement[394,408]
                expression: CallExpression[394,407]
                  callee: MemberExpression[394,402]
                    object: Identifier[394,397] name="log"
                    property: Identifier[398,402] name="push"
                  arguments: Literal[403,406] value="f" raw="\"f\""
  body[3]: ExpressionStatement[418,533]
    expression: CallExpression[418,532]
      callee: MemberExpression[418,429]
        object: Identifier[418,425] name="console"
        property: Identifier[426,429] name="log"
      arguments[0]: CallExpression[430,466]
        callee: Identifier[430,437] name="attempt"
        arguments: FunctionExpression[438,465]
          body: BlockStatement[449,465]
            body: ThrowStatement[455,463]
              argument: Literal[461,462] value=1 raw="1"
      arguments[1]: CallExpression[468,505]
        callee: Identifier[468,475] name="attempt"
        arguments: FunctionExpression[476,504]
          body: BlockStatement[487,504]
            body: ReturnStatement[493,502]
              argument: Literal[500,501] value=2 raw="2"
      arguments[2]: Literal[507,508] value=5 raw="5"
      arguments[3]: Literal[510,512] value=15 raw="15"
      arguments[4]: Literal[514,518] value=1000 raw="1000"
      arguments[5]: Literal[520,523] value="a" raw="\"a\""
      arguments[6]: Literal[525,531] value=65535 raw="0xffff"
  body[4]: VariableDeclaration[534,544] kind="var"
    declarations: VariableDeclarator[538,543]
      id: Identifier[538,539] name="i"
      init: Literal[542,543] value=3 raw="3"
  body[5]: DoWhileStatement[545,649]
    body: BlockStatement[548,637]
      body: TryStatement[554,635]
        block: BlockStatement[558,617]
          body[0]: IfStatement[568,590]
            test: BinaryExpression[572,579] operator="==="
              left: Identifier[572,573] name="i"
              right: Literal[578,579] value=2 raw="2"
            consequent: ContinueStatement[581,590]
          body[1]: ExpressionStatement[599,611]
            expression: CallExpression[599,610]
              callee: MemberExpression[599,607]
                object: Identifier[599,602] name="log"
                property: Identifier[603,607] name="push"
              arguments: Identifier[608,609] name="i"
        handler: CatchClause[618,635]
          param: Identifier[625,631] name="unused"
          body: BlockStatement[633,635]
    test: UpdateExpression[644,647] prefix operator="--"
      argument: Identifier[646,647] name="i"
  body[6]: ExpressionStatement[650,674]
    expression: CallExpression[650,673]
      callee: MemberExpression[650,661]
        object: Identifier[650,657] name="console"
        property: Identifier[658,661] name="log"
      arguments: CallExpression[662,672]
        callee: MemberExpression[662,670]
          object: Identifier[662,665] name="log"
          property: Identifier[666,670] name="join"
  body[7]: VariableDeclaration[675,855] kind="var"
    declarations: VariableDeclarator[679,854]
      id: Identifier[679,684] name="typed"
      init: FunctionExpression[687,854]
        id: Identifier[696,701] name="typed"
        params: Identifier[702,703] name="x"
        body: BlockStatement[705,854]
          body: ReturnStatement[711,852]
            argument: ConditionalExpression[718,851]
              test: BinaryExpression[718,785] operator="==="
                left: ConditionalExpression[719,771]
                  test: BinaryExpression[719,743] operator="==="
                    left: UnaryExpression[719,727] prefix operator="typeof"
                      argument: Identifier[726,727] name="x"
                    right: Literal[732,743] value="undefined" raw="\"undefined\""
                  consequent: Literal[746,757] value="undefined" raw="\"undefined\""
                  alternate: CallExpression[760,771]
                    callee: Identifier[760,768] name="_type_of"
                    arguments: Identifier[769,770] name="x"
                right: Literal[777,785] value="symbol" raw="\"symbol\""
              consequent: Literal[788,796] value="symbol" raw="\"symbol\""
              alternate: ConditionalExpression[799,851]
                test: BinaryExpression[799,823] operator="==="
                  left: UnaryExpression[799,807] prefix operator="typeof"
                    argument: Identifier[806,807] name="x"
                  right: Literal[812,823] value="undefined" raw="\"undefined\""
                consequent: Literal[826,837] value="undefined" raw="\"undefined\""
                alternate: CallExpression[840,851]
                  callee: Identifier[840,848] name="_type_of"
                  arguments: Identifier[849,850] name="x"
  body[8]: ExpressionStatement[856,898]
    expression: CallExpression[856,897]
      callee: MemberExpression[856,867]
        object: Identifier[856,863] name="console"
        property: Identifier[864,867] name="log"
      arguments[0]: CallExpression[868,883]
        callee: Identifier[868,873] name="typed"
        arguments: CallExpression[874,882]
          callee: Identifier[874,880] name="Symbol"
      arguments[1]: CallExpression[885,896]
        callee: Identifier[885,890] name="typed"
        arguments: Literal[891,895] raw="null"
```

## prints {"mode":"beautify"}: code

```
function _type_of(obj) {
  "@swc/helpers - typeof";
  return obj && typeof Symbol !== "undefined" &&
    obj.constructor === Symbol ? "symbol" : typeof obj;
}
var log = [];
var attempt = function attempt(run) {
  try {
    return run();
  } catch (unused) {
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
  } catch (unused) {}
} while (--i);
console.log(log.join());
var typed = function typed(x) {
  return (typeof x === "undefined" ? "undefined" : _type_of(x)) ===
    "symbol" ? "symbol" : typeof x === "undefined" ? "undefined" : _type_of(x);
};
console.log(typed(Symbol()), typed(null));
```

## prints {"mode":"minify"}: code

```
function _type_of(obj){"@swc/helpers - typeof";return obj&&typeof Symbol!=="undefined"&&obj.constructor===Symbol?"symbol":typeof obj}var log=[];var attempt=function attempt(run){try{return run()}catch(unused){return"caught"}finally{log.push("f")}};console.log(attempt(function(){throw 1}),attempt(function(){return 2}),5,15,1e3,"a",65535);var i=3;do{try{if(i===2)continue;log.push(i)}catch(unused){}}while(--i);console.log(log.join());var typed=function typed(x){return(typeof x==="undefined"?"undefined":_type_of(x))==="symbol"?"symbol":typeof x==="undefined"?"undefined":_type_of(x)};console.log(typed(Symbol()),typed(null));
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"ecma":2020}}: code

```
function _type_of(t){return t&&t.constructor===Symbol?`symbol`:typeof t}var log=[],attempt=function(t){try{return t()}catch{return`caught`}finally{log.push(`f`)}};console.log(attempt(function(){throw 1}),attempt(function(){return 2}),5,15,1e3,`a`,65535);var i=3;do{try{if(i===2)continue;log.push(i)}catch{}}while(--i);console.log(log.join());var typed=function(t){return(typeof t>`u`?`undefined`:_type_of(t))===`symbol`?`symbol`:typeof t>`u`?`undefined`:_type_of(t)};console.log(typed(Symbol()),typed(null));
```

## prints {"mode":"minify","module":false,"ecma":2020,"toplevel":true,"compress":{"ecma":2020,"passes":2}}: code

```
function n(n){return n&&n.constructor===Symbol?`symbol`:typeof n}var o=[],e=function(n){try{return n()}catch{return`caught`}finally{o.push(`f`)}};console.log(e(function(){throw 1}),e(function(){return 2}),5,15,1e3,`a`,65535);var t=3;do{try{if(t===2)continue;o.push(t)}catch{}}while(--t);console.log(o.join());var u=function(o){return(typeof o>`u`?`undefined`:n(o))===`symbol`?`symbol`:typeof o>`u`?`undefined`:n(o)};console.log(u(Symbol()),u(null));
```

## prints {"mode":"minify","module":false,"ecma":5,"mangle":false,"compress":{"ecma":5,"pure_getters":false,"pure_conversions":false}}: code

```
function _type_of(obj){return obj&&typeof Symbol<"u"&&obj.constructor===Symbol?"symbol":typeof obj}var log=[],attempt=function(run){try{return run()}catch(unused){return"caught"}finally{log.push("f")}};console.log(attempt(function(){throw 1}),attempt(function(){return 2}),5,15,1e3,"a",65535);var i=3;do{try{if(i===2)continue;log.push(i)}catch(unused){}}while(--i);console.log(log.join());var typed=function(x){return(typeof x>"u"?"undefined":_type_of(x))==="symbol"?"symbol":typeof x>"u"?"undefined":_type_of(x)};console.log(typed(Symbol()),typed(null));
```

## prints {"mode":"copy"}: code

```
// _shared/downlevel/catch-and-literals.js compiled by swc 1.15.47, target es5.
function _type_of(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
}
var log = [];
var attempt = function attempt(run) {
    try {
        return run();
    } catch (unused) {
        return "caught";
    } finally{
        log.push("f");
    }
};
console.log(attempt(function() {
    throw 1;
}), attempt(function() {
    return 2;
}), 5, 15, 1000, "a", 0xffff);
var i = 3;
do {
    try {
        if (i === 2) continue;
        log.push(i);
    } catch (unused) {}
}while (--i);
console.log(log.join());
var typed = function typed(x) {
    return (typeof x === "undefined" ? "undefined" : _type_of(x)) === "symbol" ? "symbol" : typeof x === "undefined" ? "undefined" : _type_of(x);
};
console.log(typed(Symbol()), typed(null));

```
