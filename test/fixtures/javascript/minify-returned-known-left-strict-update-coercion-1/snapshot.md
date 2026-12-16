## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,23] =[24,25] [[26,27] ][27,28] ,[28,29] name[30,33] =[34,35] {[36,37] }[37,38] ;[38,39] function[40,48] name[49,55] ([55,56] name[56,61] )[61,62] {[63,64] return[65,71] typeof[72,78] name[79,84] +/-[85,86] string[87,90|88,89]=":" +/-[91,92] name[93,99] ([99,100] name[100,105] )[105,106] ;[106,107] }[108,109] var[110,113] name[114,119] =[120,121] num[122,123] ;[123,124] name[125,131] .[131,132] name[132,146] ([146,147] name[147,157] ,[157,158] string[159,166|160,165]="right" ,[166,167] {[168,169] name[174,186] :[186,187] true[188,192] ,[192,193] name[198,201] :[201,202] function[203,211] ([212,213] )[213,214] {[215,216] name[225,230] .[230,231] name[231,235] ([235,236] string[236,247|237,246]="get:right" )[247,248] ;[248,249] return[258,264] name[265,270] ;[270,271] }[276,277] }[278,279] )[279,280] ;[280,281] function[282,290] name[291,292] ([292,293] name[293,294] )[294,295] {[295,296] var[296,299] name[300,301] =[301,302] num[302,303] ;[303,304] return[304,310] name[311,312] _=[312,314] ++/--[314,316] name[316,317] }[317,318] name[318,321] .[321,322] name[322,323] =[323,324] name[324,325] ;[325,326] var[327,330] name[331,337] ,[337,338] name[339,344] ;[344,345] try[346,349] {[350,351] name[352,358] =[359,360] name[361,364] [[364,365] string[365,368|366,367]="f" ][368,369] ([369,370] name[370,375] )[375,376] ;[376,377] }[378,379] catch[380,385] ([386,387] name[387,393] )[393,394] {[395,396] name[397,402] =[403,404] name[405,411] .[411,412] name[412,416] +/-[417,418] string[419,422|420,421]=":" +/-[423,424] name[425,431] .[431,432] name[432,439] ;[439,440] }[441,442] var[443,446] name[447,458] =[459,460] {[461,462] name[463,468] :[468,469] name[470,475] ,[475,476] name[477,483] :[483,484] name[485,491] ([491,492] name[492,498] )[498,499] }[500,501] ;[501,502] if[503,505] ([506,507] name[507,512] ==/!=/===/!==[513,516] name[517,526] )[526,527] name[528,539] .[539,540] name[540,545] =[546,547] name[548,553] ;[553,554] if[555,557] ([558,559] name[559,562] .[562,563] name[563,570] )[570,571] name[572,583] .[583,584] name[584,592] =[593,594] name[595,601] ([601,602] name[602,605] .[605,606] name[606,613] ([613,614] )[614,615] )[615,616] ;[616,617] if[618,620] ([621,622] string[622,628|623,627]="seen" in[629,631] name[632,635] )[635,636] name[637,648] .[648,649] name[649,653] =[654,655] name[656,662] ([662,663] name[663,666] .[666,667] name[667,671] )[671,672] ;[672,673] if[674,676] ([677,678] name[678,681] .[681,682] name[682,687] ==/!=/===/!==[688,691] name[692,701] )[701,702] name[703,714] .[714,715] name[715,723] =[724,725] name[726,729] .[729,730] name[730,735] ;[735,736] name[737,744] .[744,745] name[745,748] ([748,749] name[749,753] .[753,754] name[754,763] ([763,764] name[764,775] )[775,776] )[776,777] ;[777,778] end=779
```

## parses: tree

```
Program[0,779] sourceType="module"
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
  body[3]: VariableDeclaration[110,124] kind="var"
    declarations: VariableDeclarator[114,123]
      id: Identifier[114,119] name="value"
      init: Literal[122,123] value=3 raw="3"
  body[4]: ExpressionStatement[125,281]
    expression: CallExpression[125,280]
      callee: MemberExpression[125,146]
        object: Identifier[125,131] name="Object"
        property: Identifier[132,146] name="defineProperty"
      arguments[0]: Identifier[147,157] name="globalThis"
      arguments[1]: Literal[159,166] value="right" raw="\"right\""
      arguments[2]: ObjectExpression[168,279]
        properties[0]: Property[174,192] kind="init"
          key: Identifier[174,186] name="configurable"
          value: Literal[188,192] value=true raw="true"
        properties[1]: Property[198,277] kind="init"
          key: Identifier[198,201] name="get"
          value: FunctionExpression[203,277]
            body: BlockStatement[215,277]
              body[0]: ExpressionStatement[225,249]
                expression: CallExpression[225,248]
                  callee: MemberExpression[225,235]
                    object: Identifier[225,230] name="trace"
                    property: Identifier[231,235] name="push"
                  arguments: Literal[236,247] value="get:right" raw="\"get:right\""
              body[1]: ReturnStatement[258,271]
                argument: Identifier[265,270] name="value"
  body[5]: FunctionDeclaration[282,318]
    id: Identifier[291,292] name="f"
    params: Identifier[293,294] name="b"
    body: BlockStatement[295,318]
      body[0]: VariableDeclaration[296,304] kind="var"
        declarations: VariableDeclarator[300,303]
          id: Identifier[300,301] name="a"
          init: Literal[302,303] value=5 raw="5"
      body[1]: ReturnStatement[304,317]
        argument: AssignmentExpression[311,317] operator="+="
          left: Identifier[311,312] name="a"
          right: UpdateExpression[314,317] prefix operator="--"
            argument: Identifier[316,317] name="b"
  body[6]: ExpressionStatement[318,326]
    expression: AssignmentExpression[318,325] operator="="
      left: MemberExpression[318,323]
        object: Identifier[318,321] name="out"
        property: Identifier[322,323] name="f"
      right: Identifier[324,325] name="f"
  body[7]: VariableDeclaration[327,345] kind="var"
    declarations[0]: VariableDeclarator[331,337]
      id: Identifier[331,337] name="result"
    declarations[1]: VariableDeclarator[339,344]
      id: Identifier[339,344] name="error"
  body[8]: TryStatement[346,442]
    block: BlockStatement[350,379]
      body: ExpressionStatement[352,377]
        expression: AssignmentExpression[352,376] operator="="
          left: Identifier[352,358] name="result"
          right: CallExpression[361,376]
            callee: MemberExpression[361,369] computed
              object: Identifier[361,364] name="out"
              property: Literal[365,368] value="f" raw="\"f\""
            arguments: Identifier[370,375] name="value"
    handler: CatchClause[380,442]
      param: Identifier[387,393] name="caught"
      body: BlockStatement[395,442]
        body: ExpressionStatement[397,440]
          expression: AssignmentExpression[397,439] operator="="
            left: Identifier[397,402] name="error"
            right: BinaryExpression[405,439] operator="+"
              left: BinaryExpression[405,422] operator="+"
                left: MemberExpression[405,416]
                  object: Identifier[405,411] name="caught"
                  property: Identifier[412,416] name="name"
                right: Literal[419,422] value=":" raw="\":\""
              right: MemberExpression[425,439]
                object: Identifier[425,431] name="caught"
                property: Identifier[432,439] name="message"
  body[9]: VariableDeclaration[443,502] kind="var"
    declarations: VariableDeclarator[447,501]
      id: Identifier[447,458] name="observation"
      init: ObjectExpression[461,501]
        properties[0]: Property[463,475] kind="init"
          key: Identifier[463,468] name="trace"
          value: Identifier[470,475] name="trace"
        properties[1]: Property[477,499] kind="init"
          key: Identifier[477,483] name="result"
          value: CallExpression[485,499]
            callee: Identifier[485,491] name="serial"
            arguments: Identifier[492,498] name="result"
  body[10]: IfStatement[503,554]
    test: BinaryExpression[507,526] operator="!=="
      left: Identifier[507,512] name="error"
      right: Identifier[517,526] name="undefined"
    consequent: ExpressionStatement[528,554]
      expression: AssignmentExpression[528,553] operator="="
        left: MemberExpression[528,545]
          object: Identifier[528,539] name="observation"
          property: Identifier[540,545] name="error"
        right: Identifier[548,553] name="error"
  body[11]: IfStatement[555,617]
    test: MemberExpression[559,570]
      object: Identifier[559,562] name="out"
      property: Identifier[563,570] name="capture"
    consequent: ExpressionStatement[572,617]
      expression: AssignmentExpression[572,616] operator="="
        left: MemberExpression[572,592]
          object: Identifier[572,583] name="observation"
          property: Identifier[584,592] name="captured"
        right: CallExpression[595,616]
          callee: Identifier[595,601] name="serial"
          arguments: CallExpression[602,615]
            callee: MemberExpression[602,613]
              object: Identifier[602,605] name="out"
              property: Identifier[606,613] name="capture"
  body[12]: IfStatement[618,673]
    test: BinaryExpression[622,635] operator="in"
      left: Literal[622,628] value="seen" raw="\"seen\""
      right: Identifier[632,635] name="out"
    consequent: ExpressionStatement[637,673]
      expression: AssignmentExpression[637,672] operator="="
        left: MemberExpression[637,653]
          object: Identifier[637,648] name="observation"
          property: Identifier[649,653] name="seen"
        right: CallExpression[656,672]
          callee: Identifier[656,662] name="serial"
          arguments: MemberExpression[663,671]
            object: Identifier[663,666] name="out"
            property: Identifier[667,671] name="seen"
  body[13]: IfStatement[674,736]
    test: BinaryExpression[678,701] operator="!=="
      left: MemberExpression[678,687]
        object: Identifier[678,681] name="out"
        property: Identifier[682,687] name="error"
      right: Identifier[692,701] name="undefined"
    consequent: ExpressionStatement[703,736]
      expression: AssignmentExpression[703,735] operator="="
        left: MemberExpression[703,723]
          object: Identifier[703,714] name="observation"
          property: Identifier[715,723] name="tdzError"
        right: MemberExpression[726,735]
          object: Identifier[726,729] name="out"
          property: Identifier[730,735] name="error"
  body[14]: ExpressionStatement[737,778]
    expression: CallExpression[737,777]
      callee: MemberExpression[737,748]
        object: Identifier[737,744] name="console"
        property: Identifier[745,748] name="log"
      arguments: CallExpression[749,776]
        callee: MemberExpression[749,763]
          object: Identifier[749,753] name="JSON"
          property: Identifier[754,763] name="stringify"
        arguments: Identifier[764,775] name="observation"
```

## prints {"mode":"beautify"}: code

```
"use strict";
var trace = [], out = {};
function serial(value) {
  return typeof value + ":" + String(value);
}
var value = 3;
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
"use strict";var trace=[],out={};function serial(value){return typeof value+":"+String(value)}var value=3;Object.defineProperty(globalThis,"right",{configurable:true,get:function(){trace.push("get:right");return value}});function f(b){var a=5;return a+=--b}out.f=f;var result,error;try{result=out["f"](value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==undefined)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==undefined)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":true},"mangle":false}: code

```
"use strict";var trace=[],out={},result,error;function serial(value){return typeof value+":"+String(value)}var value=3;Object.defineProperty(globalThis,"right",{configurable:!0,get:function(){trace.push("get:right");return value}});function f(b){return 5+--b}out.f=f;try{result=out.f(value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==void 0)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==void 0)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"copy"}: code

```
"use strict";
var trace = [], out = {};
function serial(value) { return typeof value + ":" + String(value); }
var value = 3;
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
