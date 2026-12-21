## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] string[12,19|13,18]="outer" ;[19,20] function[21,29] name[30,38] ([38,39] )[39,40] {[41,42] name[44,51] .[51,52] name[52,55] ([55,56] string[56,63|57,62]="hoist" ,[63,64] name[65,70] ,[70,71] typeof[72,78] name[79,87] )[87,88] ;[88,89] ([91,92] num[92,96] )[96,97] .[97,98] name[98,105] ([105,106] +/-[106,107] num[107,108] )[108,109] ;[109,110] var[112,115] name[116,121] =[122,123] string[124,131|125,130]="inner" ;[131,132] function[134,142] name[143,151] ([151,152] )[152,153] {[154,155] return[156,162] string[163,181|164,180]="kept by hoisting" ;[181,182] }[183,184] name[186,193] .[193,194] name[194,197] ([197,198] string[198,215|199,214]="unreached-hoist" )[215,216] ;[216,217] }[218,219] try[220,223] {[224,225] name[226,234] ([234,235] )[235,236] ;[236,237] }[238,239] catch[240,245] ([246,247] name[247,252] )[252,253] {[254,255] name[256,263] .[263,264] name[264,267] ([267,268] string[268,281|269,280]="hoist-error" ,[281,282] name[283,288] .[288,289] name[289,293] )[293,294] ;[294,295] }[296,297] var[298,301] name[302,309] =[310,311] string[312,319|313,318]="outer" ;[319,320] function[321,329] name[330,333] ([333,334] )[334,335] {[336,337] name[339,346] .[346,347] name[347,350] ([350,351] string[351,372|352,371]="must-not-read-outer" ,[372,373] name[374,381] )[381,382] ;[382,383] ([385,386] num[386,390] )[390,391] .[391,392] name[392,399] ([399,400] +/-[400,401] num[401,402] )[402,403] ;[403,404] name[406,409] name[410,417] =[418,419] string[420,427|421,426]="inner" ;[427,428] }[429,430] try[431,434] {[435,436] name[437,440] ([440,441] )[441,442] ;[442,443] }[444,445] catch[446,451] ([452,453] name[453,458] )[458,459] {[460,461] name[462,469] .[469,470] name[470,473] ([473,474] string[474,479|475,478]="tdz" ,[479,480] name[481,486] .[486,487] name[487,491] )[491,492] ;[492,493] }[494,495] var[496,499] name[500,505] =[506,507] [[508,509] ][509,510] ;[510,511] function[512,520] name[521,527] ([527,528] )[528,529] {[530,531] name[532,537] .[537,538] name[538,542] ([542,543] string[543,551|544,550]="before" )[551,552] ;[552,553] return[554,560] num[561,562] ;[562,563] }[564,565] function[566,574] name[575,580] ([580,581] )[581,582] {[583,584] name[585,590] .[590,591] name[591,595] ([595,596] string[596,603|597,602]="after" )[603,604] ;[604,605] return[606,612] num[613,614] ;[614,615] }[616,617] try[618,621] {[622,623] name[625,632] .[632,633] name[633,636] ([636,637] name[637,643] ([643,644] )[644,645] ,[645,646] ([647,648] num[648,652] )[652,653] .[653,654] name[654,661] ([661,662] +/-[662,663] num[663,664] )[664,665] ,[665,666] name[667,672] ([672,673] )[673,674] )[674,675] ;[675,676] name[678,683] .[683,684] name[684,688] ([688,689] string[689,710|690,709]="unreached-arguments" )[710,711] ;[711,712] }[713,714] catch[715,720] ([721,722] name[722,727] )[727,728] {[729,730] name[731,736] .[736,737] name[737,741] ([741,742] name[742,747] .[747,748] name[748,752] )[752,753] ;[753,754] }[755,756] name[757,764] .[764,765] name[765,768] ([768,769] name[769,774] .[774,775] name[775,779] ([779,780] string[780,783|781,782]="," )[783,784] )[784,785] ;[785,786] try[787,790] {[791,792] try[794,797] {[798,799] ([802,803] num[803,807] )[807,808] .[808,809] name[809,820] ([820,821] +/-[821,822] num[822,823] )[823,824] ;[824,825] name[828,835] .[835,836] name[836,839] ([839,840] string[840,859|841,858]="unreached-finally" )[859,860] ;[860,861] }[863,864] finally[865,872] {[873,874] name[875,882] .[882,883] name[883,886] ([886,887] string[887,896|888,895]="finally" )[896,897] ;[897,898] }[899,900] }[901,902] catch[903,908] ([909,910] name[910,915] )[915,916] {[917,918] name[919,926] .[926,927] name[927,930] ([930,931] string[931,946|932,945]="finally-error" ,[946,947] name[948,953] .[953,954] name[954,958] )[958,959] ;[959,960] }[961,962] name[963,970] .[970,971] name[971,974] ([974,975] string[975,990|976,989]="after-finally" )[990,991] ;[991,992] end=993
```

## parses: tree

```
Program[0,993] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="var"
    declarations: VariableDeclarator[4,19]
      id: Identifier[4,9] name="local"
      init: Literal[12,19] value="outer" raw="\"outer\""
  body[1]: FunctionDeclaration[21,219]
    id: Identifier[30,38] name="hoisting"
    body: BlockStatement[41,219]
      body[0]: ExpressionStatement[44,89]
        expression: CallExpression[44,88]
          callee: MemberExpression[44,55]
            object: Identifier[44,51] name="console"
            property: Identifier[52,55] name="log"
          arguments[0]: Literal[56,63] value="hoist" raw="\"hoist\""
          arguments[1]: Identifier[65,70] name="local"
          arguments[2]: UnaryExpression[72,87] prefix operator="typeof"
            argument: Identifier[79,87] name="declared"
      body[1]: ExpressionStatement[91,110]
        expression: CallExpression[91,109]
          callee: MemberExpression[91,105]
            object: Literal[92,96] value=1.23 raw="1.23"
            property: Identifier[98,105] name="toFixed"
          arguments: UnaryExpression[106,108] prefix operator="-"
            argument: Literal[107,108] value=1 raw="1"
      body[2]: VariableDeclaration[112,132] kind="var"
        declarations: VariableDeclarator[116,131]
          id: Identifier[116,121] name="local"
          init: Literal[124,131] value="inner" raw="\"inner\""
      body[3]: FunctionDeclaration[134,184]
        id: Identifier[143,151] name="declared"
        body: BlockStatement[154,184]
          body: ReturnStatement[156,182]
            argument: Literal[163,181] value="kept by hoisting" raw="\"kept by hoisting\""
      body[4]: ExpressionStatement[186,217]
        expression: CallExpression[186,216]
          callee: MemberExpression[186,197]
            object: Identifier[186,193] name="console"
            property: Identifier[194,197] name="log"
          arguments: Literal[198,215] value="unreached-hoist" raw="\"unreached-hoist\""
  body[2]: TryStatement[220,297]
    block: BlockStatement[224,239]
      body: ExpressionStatement[226,237]
        expression: CallExpression[226,236]
          callee: Identifier[226,234] name="hoisting"
    handler: CatchClause[240,297]
      param: Identifier[247,252] name="error"
      body: BlockStatement[254,297]
        body: ExpressionStatement[256,295]
          expression: CallExpression[256,294]
            callee: MemberExpression[256,267]
              object: Identifier[256,263] name="console"
              property: Identifier[264,267] name="log"
            arguments[0]: Literal[268,281] value="hoist-error" raw="\"hoist-error\""
            arguments[1]: MemberExpression[283,293]
              object: Identifier[283,288] name="error"
              property: Identifier[289,293] name="name"
  body[3]: VariableDeclaration[298,320] kind="var"
    declarations: VariableDeclarator[302,319]
      id: Identifier[302,309] name="lexical"
      init: Literal[312,319] value="outer" raw="\"outer\""
  body[4]: FunctionDeclaration[321,430]
    id: Identifier[330,333] name="tdz"
    body: BlockStatement[336,430]
      body[0]: ExpressionStatement[339,383]
        expression: CallExpression[339,382]
          callee: MemberExpression[339,350]
            object: Identifier[339,346] name="console"
            property: Identifier[347,350] name="log"
          arguments[0]: Literal[351,372] value="must-not-read-outer" raw="\"must-not-read-outer\""
          arguments[1]: Identifier[374,381] name="lexical"
      body[1]: ExpressionStatement[385,404]
        expression: CallExpression[385,403]
          callee: MemberExpression[385,399]
            object: Literal[386,390] value=1.23 raw="1.23"
            property: Identifier[392,399] name="toFixed"
          arguments: UnaryExpression[400,402] prefix operator="-"
            argument: Literal[401,402] value=1 raw="1"
      body[2]: VariableDeclaration[406,428] kind="let"
        declarations: VariableDeclarator[410,427]
          id: Identifier[410,417] name="lexical"
          init: Literal[420,427] value="inner" raw="\"inner\""
  body[5]: TryStatement[431,495]
    block: BlockStatement[435,445]
      body: ExpressionStatement[437,443]
        expression: CallExpression[437,442]
          callee: Identifier[437,440] name="tdz"
    handler: CatchClause[446,495]
      param: Identifier[453,458] name="error"
      body: BlockStatement[460,495]
        body: ExpressionStatement[462,493]
          expression: CallExpression[462,492]
            callee: MemberExpression[462,473]
              object: Identifier[462,469] name="console"
              property: Identifier[470,473] name="log"
            arguments[0]: Literal[474,479] value="tdz" raw="\"tdz\""
            arguments[1]: MemberExpression[481,491]
              object: Identifier[481,486] name="error"
              property: Identifier[487,491] name="name"
  body[6]: VariableDeclaration[496,511] kind="var"
    declarations: VariableDeclarator[500,510]
      id: Identifier[500,505] name="trace"
      init: ArrayExpression[508,510]
  body[7]: FunctionDeclaration[512,565]
    id: Identifier[521,527] name="before"
    body: BlockStatement[530,565]
      body[0]: ExpressionStatement[532,553]
        expression: CallExpression[532,552]
          callee: MemberExpression[532,542]
            object: Identifier[532,537] name="trace"
            property: Identifier[538,542] name="push"
          arguments: Literal[543,551] value="before" raw="\"before\""
      body[1]: ReturnStatement[554,563]
        argument: Literal[561,562] value=1 raw="1"
  body[8]: FunctionDeclaration[566,617]
    id: Identifier[575,580] name="after"
    body: BlockStatement[583,617]
      body[0]: ExpressionStatement[585,605]
        expression: CallExpression[585,604]
          callee: MemberExpression[585,595]
            object: Identifier[585,590] name="trace"
            property: Identifier[591,595] name="push"
          arguments: Literal[596,603] value="after" raw="\"after\""
      body[1]: ReturnStatement[606,615]
        argument: Literal[613,614] value=2 raw="2"
  body[9]: TryStatement[618,756]
    block: BlockStatement[622,714]
      body[0]: ExpressionStatement[625,676]
        expression: CallExpression[625,675]
          callee: MemberExpression[625,636]
            object: Identifier[625,632] name="console"
            property: Identifier[633,636] name="log"
          arguments[0]: CallExpression[637,645]
            callee: Identifier[637,643] name="before"
          arguments[1]: CallExpression[647,665]
            callee: MemberExpression[647,661]
              object: Literal[648,652] value=1.23 raw="1.23"
              property: Identifier[654,661] name="toFixed"
            arguments: UnaryExpression[662,664] prefix operator="-"
              argument: Literal[663,664] value=1 raw="1"
          arguments[2]: CallExpression[667,674]
            callee: Identifier[667,672] name="after"
      body[1]: ExpressionStatement[678,712]
        expression: CallExpression[678,711]
          callee: MemberExpression[678,688]
            object: Identifier[678,683] name="trace"
            property: Identifier[684,688] name="push"
          arguments: Literal[689,710] value="unreached-arguments" raw="\"unreached-arguments\""
    handler: CatchClause[715,756]
      param: Identifier[722,727] name="error"
      body: BlockStatement[729,756]
        body: ExpressionStatement[731,754]
          expression: CallExpression[731,753]
            callee: MemberExpression[731,741]
              object: Identifier[731,736] name="trace"
              property: Identifier[737,741] name="push"
            arguments: MemberExpression[742,752]
              object: Identifier[742,747] name="error"
              property: Identifier[748,752] name="name"
  body[10]: ExpressionStatement[757,786]
    expression: CallExpression[757,785]
      callee: MemberExpression[757,768]
        object: Identifier[757,764] name="console"
        property: Identifier[765,768] name="log"
      arguments: CallExpression[769,784]
        callee: MemberExpression[769,779]
          object: Identifier[769,774] name="trace"
          property: Identifier[775,779] name="join"
        arguments: Literal[780,783] value="," raw="\",\""
  body[11]: TryStatement[787,962]
    block: BlockStatement[791,902]
      body: TryStatement[794,900]
        block: BlockStatement[798,864]
          body[0]: ExpressionStatement[802,825]
            expression: CallExpression[802,824]
              callee: MemberExpression[802,820]
                object: Literal[803,807] value=1.23 raw="1.23"
                property: Identifier[809,820] name="toPrecision"
              arguments: UnaryExpression[821,823] prefix operator="-"
                argument: Literal[822,823] value=1 raw="1"
          body[1]: ExpressionStatement[828,861]
            expression: CallExpression[828,860]
              callee: MemberExpression[828,839]
                object: Identifier[828,835] name="console"
                property: Identifier[836,839] name="log"
              arguments: Literal[840,859] value="unreached-finally" raw="\"unreached-finally\""
        finalizer: BlockStatement[873,900]
          body: ExpressionStatement[875,898]
            expression: CallExpression[875,897]
              callee: MemberExpression[875,886]
                object: Identifier[875,882] name="console"
                property: Identifier[883,886] name="log"
              arguments: Literal[887,896] value="finally" raw="\"finally\""
    handler: CatchClause[903,962]
      param: Identifier[910,915] name="error"
      body: BlockStatement[917,962]
        body: ExpressionStatement[919,960]
          expression: CallExpression[919,959]
            callee: MemberExpression[919,930]
              object: Identifier[919,926] name="console"
              property: Identifier[927,930] name="log"
            arguments[0]: Literal[931,946] value="finally-error" raw="\"finally-error\""
            arguments[1]: MemberExpression[948,958]
              object: Identifier[948,953] name="error"
              property: Identifier[954,958] name="name"
  body[12]: ExpressionStatement[963,992]
    expression: CallExpression[963,991]
      callee: MemberExpression[963,974]
        object: Identifier[963,970] name="console"
        property: Identifier[971,974] name="log"
      arguments: Literal[975,990] value="after-finally" raw="\"after-finally\""
```

## prints {"mode":"beautify"}: code

```
var local = "outer";
function hoisting() {
  console.log("hoist", local, typeof declared);
  1.23.toFixed(-1);
  var local = "inner";
  function declared() {
    return "kept by hoisting";
  }
  console.log("unreached-hoist");
}
try {
  hoisting();
} catch (error) {
  console.log("hoist-error", error.name);
}
var lexical = "outer";
function tdz() {
  console.log("must-not-read-outer", lexical);
  1.23.toFixed(-1);
  let lexical = "inner";
}
try {
  tdz();
} catch (error) {
  console.log("tdz", error.name);
}
var trace = [];
function before() {
  trace.push("before");
  return 1;
}
function after() {
  trace.push("after");
  return 2;
}
try {
  console.log(before(), 1.23.toFixed(-1), after());
  trace.push("unreached-arguments");
} catch (error) {
  trace.push(error.name);
}
console.log(trace.join(","));
try {
  try {
    1.23.toPrecision(-1);
    console.log("unreached-finally");
  } finally {
    console.log("finally");
  }
} catch (error) {
  console.log("finally-error", error.name);
}
console.log("after-finally");
```

## prints {"mode":"minify"}: code

```
var local="outer";function hoisting(){console.log("hoist",local,typeof declared);1.23.toFixed(-1);var local="inner";function declared(){return"kept by hoisting"}console.log("unreached-hoist")}try{hoisting()}catch(error){console.log("hoist-error",error.name)}var lexical="outer";function tdz(){console.log("must-not-read-outer",lexical);1.23.toFixed(-1);let lexical="inner"}try{tdz()}catch(error){console.log("tdz",error.name)}var trace=[];function before(){trace.push("before");return 1}function after(){trace.push("after");return 2}try{console.log(before(),1.23.toFixed(-1),after());trace.push("unreached-arguments")}catch(error){trace.push(error.name)}console.log(trace.join(","));try{try{1.23.toPrecision(-1);console.log("unreached-finally")}finally{console.log("finally")}}catch(error){console.log("finally-error",error.name)}console.log("after-finally");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"ecma":2020}: code

```
try{console.log(`hoist`,void 0,`function`),1.23.toFixed(-1)}catch(error){console.log(`hoist-error`,error.name)}try{console.log(`must-not-read-outer`,lexical),1.23.toFixed(-1);let lexical=`inner`}catch(error){console.log(`tdz`,error.name)}var trace=[];try{console.log((trace.push(`before`),1),1.23.toFixed(-1),(trace.push(`after`),2))}catch(error){trace.push(error.name)}console.log(trace.join(`,`));try{try{1.23.toPrecision(-1)}finally{console.log(`finally`)}}catch(error){console.log(`finally-error`,error.name)}console.log(`after-finally`);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"ecma":2020}: code

```
try{console.log(`hoist`,void 0,`function`),1.23.toFixed(-1)}catch(o){console.log(`hoist-error`,o.name)}try{console.log(`must-not-read-outer`,o),1.23.toFixed(-1);let o=`inner`}catch(o){console.log(`tdz`,o.name)}var trace=[];try{console.log((trace.push(`before`),1),1.23.toFixed(-1),(trace.push(`after`),2))}catch(o){trace.push(o.name)}console.log(trace.join(`,`));try{try{1.23.toPrecision(-1)}finally{console.log(`finally`)}}catch(o){console.log(`finally-error`,o.name)}console.log(`after-finally`);
```

## prints {"mode":"copy"}: code

```
var local = "outer";
function hoisting() {
 console.log("hoist", local, typeof declared);
 (1.23).toFixed(-1);
 var local = "inner";
 function declared() { return "kept by hoisting"; }
 console.log("unreached-hoist");
}
try { hoisting(); } catch (error) { console.log("hoist-error", error.name); }
var lexical = "outer";
function tdz() {
 console.log("must-not-read-outer", lexical);
 (1.23).toFixed(-1);
 let lexical = "inner";
}
try { tdz(); } catch (error) { console.log("tdz", error.name); }
var trace = [];
function before() { trace.push("before"); return 1; }
function after() { trace.push("after"); return 2; }
try {
 console.log(before(), (1.23).toFixed(-1), after());
 trace.push("unreached-arguments");
} catch (error) { trace.push(error.name); }
console.log(trace.join(","));
try {
 try {
  (1.23).toPrecision(-1);
  console.log("unreached-finally");
 } finally { console.log("finally"); }
} catch (error) { console.log("finally-error", error.name); }
console.log("after-finally");

```
