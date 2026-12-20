## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,23] =[24,25] [[26,27] ][27,28] ,[28,29] name[30,33] =[34,35] {[36,37] }[37,38] ;[38,39] function[40,48] name[49,55] ([55,56] name[56,61] )[61,62] {[63,64] return[65,71] typeof[72,78] name[79,84] +/-[85,86] string[87,90|88,89]=":" +/-[91,92] name[93,99] ([99,100] name[100,105] )[105,106] ;[106,107] }[108,109] var[110,113] name[114,119] =[120,121] {[122,123] }[123,124] ;[124,125] name[126,132] .[132,133] name[133,147] ([147,148] name[148,153] ,[153,154] string[155,164|156,163]="valueOf" ,[164,165] {[166,167] name[172,175] :[175,176] function[177,185] ([186,187] )[187,188] {[189,190] name[199,204] .[204,205] name[205,209] ([209,210] string[210,223|211,222]="get:valueOf" )[223,224] ;[224,225] return[235,241] function[242,250] ([251,252] )[252,253] {[254,255] name[268,273] .[273,274] name[274,278] ([278,279] string[279,293|280,292]="call:valueOf" )[293,294] ;[294,295] return[308,314] num[315,316] ;[316,317] }[326,327] ;[327,328] }[333,334] }[335,336] )[336,337] ;[337,338] name[339,345] .[345,346] name[346,360] ([360,361] name[361,371] ,[371,372] string[373,380|374,379]="right" ,[380,381] {[382,383] name[388,400] :[400,401] true[402,406] ,[406,407] name[412,415] :[415,416] function[417,425] ([426,427] )[427,428] {[429,430] name[439,444] .[444,445] name[445,449] ([449,450] string[450,461|451,460]="get:right" )[461,462] ;[462,463] return[472,478] name[479,484] ;[484,485] }[490,491] }[492,493] )[493,494] ;[494,495] function[496,504] name[505,506] ([506,507] name[507,508] )[508,509] {[509,510] var[510,513] name[514,515] =[515,516] num[516,517] ;[517,518] return[518,524] name[525,526] _=[526,528] ++/--[528,530] name[530,531] }[531,532] name[532,535] .[535,536] name[536,537] =[537,538] name[538,539] ;[539,540] var[541,544] name[545,551] ,[551,552] name[553,558] ;[558,559] try[560,563] {[564,565] name[566,572] =[573,574] name[575,578] [[578,579] string[579,582|580,581]="f" ][582,583] ([583,584] name[584,589] )[589,590] ;[590,591] }[592,593] catch[594,599] ([600,601] name[601,607] )[607,608] {[609,610] name[611,616] =[617,618] name[619,625] .[625,626] name[626,630] +/-[631,632] string[633,636|634,635]=":" +/-[637,638] name[639,645] .[645,646] name[646,653] ;[653,654] }[655,656] var[657,660] name[661,672] =[673,674] {[675,676] name[677,682] :[682,683] name[684,689] ,[689,690] name[691,697] :[697,698] name[699,705] ([705,706] name[706,712] )[712,713] }[714,715] ;[715,716] if[717,719] ([720,721] name[721,726] ==/!=/===/!==[727,730] name[731,740] )[740,741] name[742,753] .[753,754] name[754,759] =[760,761] name[762,767] ;[767,768] if[769,771] ([772,773] name[773,776] .[776,777] name[777,784] )[784,785] name[786,797] .[797,798] name[798,806] =[807,808] name[809,815] ([815,816] name[816,819] .[819,820] name[820,827] ([827,828] )[828,829] )[829,830] ;[830,831] if[832,834] ([835,836] string[836,842|837,841]="seen" in[843,845] name[846,849] )[849,850] name[851,862] .[862,863] name[863,867] =[868,869] name[870,876] ([876,877] name[877,880] .[880,881] name[881,885] )[885,886] ;[886,887] if[888,890] ([891,892] name[892,895] .[895,896] name[896,901] ==/!=/===/!==[902,905] name[906,915] )[915,916] name[917,928] .[928,929] name[929,937] =[938,939] name[940,943] .[943,944] name[944,949] ;[949,950] name[951,958] .[958,959] name[959,962] ([962,963] name[963,967] .[967,968] name[968,977] ([977,978] name[978,989] )[989,990] )[990,991] ;[991,992] end=993
```

## parses: tree

```
Program[0,993] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,39] kind="var"
    declarations[0]: VariableDeclarator[18,28]
      id: Identifier[18,23] name="trace"
      init: ArrayExpression[26,28]
    declarations[1]: VariableDeclarator[30,38]
      id: Identifier[30,33] name="out"
      init: ObjectExpression[36,38]
  body[2]: FunctionDeclaration[40,109]
    id: Identifier[49,55] name="serial"
    params: Identifier[56,61] name="value"
    body: BlockStatement[63,109]
      body: ReturnStatement[65,107]
        argument: BinaryExpression[72,106] operator="+"
          left: BinaryExpression[72,90] operator="+"
            left: UnaryExpression[72,84] prefix operator="typeof"
              argument: Identifier[79,84] name="value"
            right: Literal[87,90] value=":" raw="\":\""
          right: CallExpression[93,106]
            callee: Identifier[93,99] name="String"
            arguments: Identifier[100,105] name="value"
  body[3]: VariableDeclaration[110,125] kind="var"
    declarations: VariableDeclarator[114,124]
      id: Identifier[114,119] name="value"
      init: ObjectExpression[122,124]
  body[4]: ExpressionStatement[126,338]
    expression: CallExpression[126,337]
      callee: MemberExpression[126,147]
        object: Identifier[126,132] name="Object"
        property: Identifier[133,147] name="defineProperty"
      arguments[0]: Identifier[148,153] name="value"
      arguments[1]: Literal[155,164] value="valueOf" raw="\"valueOf\""
      arguments[2]: ObjectExpression[166,336]
        properties: Property[172,334] kind="init"
          key: Identifier[172,175] name="get"
          value: FunctionExpression[177,334]
            body: BlockStatement[189,334]
              body[0]: ExpressionStatement[199,225]
                expression: CallExpression[199,224]
                  callee: MemberExpression[199,209]
                    object: Identifier[199,204] name="trace"
                    property: Identifier[205,209] name="push"
                  arguments: Literal[210,223] value="get:valueOf" raw="\"get:valueOf\""
              body[1]: ReturnStatement[235,328]
                argument: FunctionExpression[242,327]
                  body: BlockStatement[254,327]
                    body[0]: ExpressionStatement[268,295]
                      expression: CallExpression[268,294]
                        callee: MemberExpression[268,278]
                          object: Identifier[268,273] name="trace"
                          property: Identifier[274,278] name="push"
                        arguments: Literal[279,293] value="call:valueOf" raw="\"call:valueOf\""
                    body[1]: ReturnStatement[308,317]
                      argument: Literal[315,316] value=3 raw="3"
  body[5]: ExpressionStatement[339,495]
    expression: CallExpression[339,494]
      callee: MemberExpression[339,360]
        object: Identifier[339,345] name="Object"
        property: Identifier[346,360] name="defineProperty"
      arguments[0]: Identifier[361,371] name="globalThis"
      arguments[1]: Literal[373,380] value="right" raw="\"right\""
      arguments[2]: ObjectExpression[382,493]
        properties[0]: Property[388,406] kind="init"
          key: Identifier[388,400] name="configurable"
          value: Literal[402,406] value=true raw="true"
        properties[1]: Property[412,491] kind="init"
          key: Identifier[412,415] name="get"
          value: FunctionExpression[417,491]
            body: BlockStatement[429,491]
              body[0]: ExpressionStatement[439,463]
                expression: CallExpression[439,462]
                  callee: MemberExpression[439,449]
                    object: Identifier[439,444] name="trace"
                    property: Identifier[445,449] name="push"
                  arguments: Literal[450,461] value="get:right" raw="\"get:right\""
              body[1]: ReturnStatement[472,485]
                argument: Identifier[479,484] name="value"
  body[6]: FunctionDeclaration[496,532]
    id: Identifier[505,506] name="f"
    params: Identifier[507,508] name="b"
    body: BlockStatement[509,532]
      body[0]: VariableDeclaration[510,518] kind="var"
        declarations: VariableDeclarator[514,517]
          id: Identifier[514,515] name="a"
          init: Literal[516,517] value=5 raw="5"
      body[1]: ReturnStatement[518,531]
        argument: AssignmentExpression[525,531] operator="+="
          left: Identifier[525,526] name="a"
          right: UpdateExpression[528,531] prefix operator="--"
            argument: Identifier[530,531] name="b"
  body[7]: ExpressionStatement[532,540]
    expression: AssignmentExpression[532,539] operator="="
      left: MemberExpression[532,537]
        object: Identifier[532,535] name="out"
        property: Identifier[536,537] name="f"
      right: Identifier[538,539] name="f"
  body[8]: VariableDeclaration[541,559] kind="var"
    declarations[0]: VariableDeclarator[545,551]
      id: Identifier[545,551] name="result"
    declarations[1]: VariableDeclarator[553,558]
      id: Identifier[553,558] name="error"
  body[9]: TryStatement[560,656]
    block: BlockStatement[564,593]
      body: ExpressionStatement[566,591]
        expression: AssignmentExpression[566,590] operator="="
          left: Identifier[566,572] name="result"
          right: CallExpression[575,590]
            callee: MemberExpression[575,583] computed
              object: Identifier[575,578] name="out"
              property: Literal[579,582] value="f" raw="\"f\""
            arguments: Identifier[584,589] name="value"
    handler: CatchClause[594,656]
      param: Identifier[601,607] name="caught"
      body: BlockStatement[609,656]
        body: ExpressionStatement[611,654]
          expression: AssignmentExpression[611,653] operator="="
            left: Identifier[611,616] name="error"
            right: BinaryExpression[619,653] operator="+"
              left: BinaryExpression[619,636] operator="+"
                left: MemberExpression[619,630]
                  object: Identifier[619,625] name="caught"
                  property: Identifier[626,630] name="name"
                right: Literal[633,636] value=":" raw="\":\""
              right: MemberExpression[639,653]
                object: Identifier[639,645] name="caught"
                property: Identifier[646,653] name="message"
  body[10]: VariableDeclaration[657,716] kind="var"
    declarations: VariableDeclarator[661,715]
      id: Identifier[661,672] name="observation"
      init: ObjectExpression[675,715]
        properties[0]: Property[677,689] kind="init"
          key: Identifier[677,682] name="trace"
          value: Identifier[684,689] name="trace"
        properties[1]: Property[691,713] kind="init"
          key: Identifier[691,697] name="result"
          value: CallExpression[699,713]
            callee: Identifier[699,705] name="serial"
            arguments: Identifier[706,712] name="result"
  body[11]: IfStatement[717,768]
    test: BinaryExpression[721,740] operator="!=="
      left: Identifier[721,726] name="error"
      right: Identifier[731,740] name="undefined"
    consequent: ExpressionStatement[742,768]
      expression: AssignmentExpression[742,767] operator="="
        left: MemberExpression[742,759]
          object: Identifier[742,753] name="observation"
          property: Identifier[754,759] name="error"
        right: Identifier[762,767] name="error"
  body[12]: IfStatement[769,831]
    test: MemberExpression[773,784]
      object: Identifier[773,776] name="out"
      property: Identifier[777,784] name="capture"
    consequent: ExpressionStatement[786,831]
      expression: AssignmentExpression[786,830] operator="="
        left: MemberExpression[786,806]
          object: Identifier[786,797] name="observation"
          property: Identifier[798,806] name="captured"
        right: CallExpression[809,830]
          callee: Identifier[809,815] name="serial"
          arguments: CallExpression[816,829]
            callee: MemberExpression[816,827]
              object: Identifier[816,819] name="out"
              property: Identifier[820,827] name="capture"
  body[13]: IfStatement[832,887]
    test: BinaryExpression[836,849] operator="in"
      left: Literal[836,842] value="seen" raw="\"seen\""
      right: Identifier[846,849] name="out"
    consequent: ExpressionStatement[851,887]
      expression: AssignmentExpression[851,886] operator="="
        left: MemberExpression[851,867]
          object: Identifier[851,862] name="observation"
          property: Identifier[863,867] name="seen"
        right: CallExpression[870,886]
          callee: Identifier[870,876] name="serial"
          arguments: MemberExpression[877,885]
            object: Identifier[877,880] name="out"
            property: Identifier[881,885] name="seen"
  body[14]: IfStatement[888,950]
    test: BinaryExpression[892,915] operator="!=="
      left: MemberExpression[892,901]
        object: Identifier[892,895] name="out"
        property: Identifier[896,901] name="error"
      right: Identifier[906,915] name="undefined"
    consequent: ExpressionStatement[917,950]
      expression: AssignmentExpression[917,949] operator="="
        left: MemberExpression[917,937]
          object: Identifier[917,928] name="observation"
          property: Identifier[929,937] name="tdzError"
        right: MemberExpression[940,949]
          object: Identifier[940,943] name="out"
          property: Identifier[944,949] name="error"
  body[15]: ExpressionStatement[951,992]
    expression: CallExpression[951,991]
      callee: MemberExpression[951,962]
        object: Identifier[951,958] name="console"
        property: Identifier[959,962] name="log"
      arguments: CallExpression[963,990]
        callee: MemberExpression[963,977]
          object: Identifier[963,967] name="JSON"
          property: Identifier[968,977] name="stringify"
        arguments: Identifier[978,989] name="observation"
```

## prints {"mode":"beautify"}: code

```
"use strict";
var trace = [], out = {};
function serial(value) {
  return typeof value + ":" + String(value);
}
var value = {};
Object.defineProperty(
  value,
  "valueOf",
  {
    get: function () {
      trace.push("get:valueOf");

      return function () {
        trace.push("call:valueOf");
        return 3;
      };
    },
  }
);
Object.defineProperty(
  globalThis,
  "right",
  {
    configurable: true,
    get: function () {
      trace.push("get:right");
      return value;
    },
  }
);
function f(b) {
  var a = 5;
  return a += --b;
}
out.f = f;
var result, error;
try {
  result = out["f"](value);
} catch (caught) {
  error = caught.name + ":" + caught.message;
}
var observation = { trace: trace, result: serial(result) };
if (error !== undefined) observation.error = error;
if (out.capture) observation.captured = serial(out.capture());
if ("seen" in out) observation.seen = serial(out.seen);
if (out.error !== undefined) observation.tdzError = out.error;
console.log(JSON.stringify(observation));
```

## prints {"mode":"minify"}: code

```
"use strict";var trace=[],out={};function serial(value){return typeof value+":"+String(value)}var value={};Object.defineProperty(value,"valueOf",{get:function(){trace.push("get:valueOf");return function(){trace.push("call:valueOf");return 3}}});Object.defineProperty(globalThis,"right",{configurable:true,get:function(){trace.push("get:right");return value}});function f(b){var a=5;return a+=--b}out.f=f;var result,error;try{result=out["f"](value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==undefined)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==undefined)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":true},"mangle":false}: code

```
"use strict";var trace=[],out={},result,error;function serial(value){return typeof value+":"+String(value)}var value={};Object.defineProperty(value,"valueOf",{get:function(){trace.push("get:valueOf");return function(){trace.push("call:valueOf");return 3}}});Object.defineProperty(globalThis,"right",{configurable:!0,get:function(){trace.push("get:right");return value}});function f(b){return 5+--b}out.f=f;try{result=out.f(value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==void 0)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==void 0)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"copy"}: code

```
"use strict";
var trace = [], out = {};
function serial(value) { return typeof value + ":" + String(value); }
var value = {};
Object.defineProperty(value, "valueOf", {
    get: function () {
        trace.push("get:valueOf");

        return function () {
            trace.push("call:valueOf");
            return 3;
        };
    }
});
Object.defineProperty(globalThis, "right", {
    configurable: true,
    get: function () {
        trace.push("get:right");
        return value;
    }
});
function f(b){var a=5;return a+=--b}out.f=f;
var result, error;
try { result = out["f"](value); }
catch (caught) { error = caught.name + ":" + caught.message; }
var observation = { trace: trace, result: serial(result) };
if (error !== undefined) observation.error = error;
if (out.capture) observation.captured = serial(out.capture());
if ("seen" in out) observation.seen = serial(out.seen);
if (out.error !== undefined) observation.tdzError = out.error;
console.log(JSON.stringify(observation));

```
