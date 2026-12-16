## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,23] =[24,25] [[26,27] ][27,28] ,[28,29] name[30,33] =[34,35] {[36,37] }[37,38] ;[38,39] function[40,48] name[49,55] ([55,56] name[56,61] )[61,62] {[63,64] return[65,71] typeof[72,78] name[79,84] +/-[85,86] string[87,90|88,89]=":" +/-[91,92] name[93,99] ([99,100] name[100,105] )[105,106] ;[106,107] }[108,109] var[110,113] name[114,119] =[120,121] name[122,128] ([128,129] num[129,130] )[130,131] ;[131,132] name[133,139] .[139,140] name[140,154] ([154,155] name[155,165] ,[165,166] string[167,174|168,173]="right" ,[174,175] {[176,177] name[182,194] :[194,195] true[196,200] ,[200,201] name[206,209] :[209,210] function[211,219] ([220,221] )[221,222] {[223,224] name[233,238] .[238,239] name[239,243] ([243,244] string[244,255|245,254]="get:right" )[255,256] ;[256,257] return[266,272] name[273,278] ;[278,279] }[284,285] }[286,287] )[287,288] ;[288,289] function[290,298] name[299,300] ([300,301] name[301,302] )[302,303] {[303,304] var[304,307] name[308,309] =[309,310] num[310,311] ;[311,312] return[312,318] name[319,320] _=[320,322] ++/--[322,324] name[324,325] }[325,326] name[326,329] .[329,330] name[330,331] =[331,332] name[332,333] ;[333,334] var[335,338] name[339,345] ,[345,346] name[347,352] ;[352,353] try[354,357] {[358,359] name[360,366] =[367,368] name[369,372] [[372,373] string[373,376|374,375]="f" ][376,377] ([377,378] name[378,383] )[383,384] ;[384,385] }[386,387] catch[388,393] ([394,395] name[395,401] )[401,402] {[403,404] name[405,410] =[411,412] name[413,419] .[419,420] name[420,424] +/-[425,426] string[427,430|428,429]=":" +/-[431,432] name[433,439] .[439,440] name[440,447] ;[447,448] }[449,450] var[451,454] name[455,466] =[467,468] {[469,470] name[471,476] :[476,477] name[478,483] ,[483,484] name[485,491] :[491,492] name[493,499] ([499,500] name[500,506] )[506,507] }[508,509] ;[509,510] if[511,513] ([514,515] name[515,520] ==/!=/===/!==[521,524] name[525,534] )[534,535] name[536,547] .[547,548] name[548,553] =[554,555] name[556,561] ;[561,562] if[563,565] ([566,567] name[567,570] .[570,571] name[571,578] )[578,579] name[580,591] .[591,592] name[592,600] =[601,602] name[603,609] ([609,610] name[610,613] .[613,614] name[614,621] ([621,622] )[622,623] )[623,624] ;[624,625] if[626,628] ([629,630] string[630,636|631,635]="seen" in[637,639] name[640,643] )[643,644] name[645,656] .[656,657] name[657,661] =[662,663] name[664,670] ([670,671] name[671,674] .[674,675] name[675,679] )[679,680] ;[680,681] if[682,684] ([685,686] name[686,689] .[689,690] name[690,695] ==/!=/===/!==[696,699] name[700,709] )[709,710] name[711,722] .[722,723] name[723,731] =[732,733] name[734,737] .[737,738] name[738,743] ;[743,744] name[745,752] .[752,753] name[753,756] ([756,757] name[757,761] .[761,762] name[762,771] ([771,772] name[772,783] )[783,784] )[784,785] ;[785,786] end=787
```

## parses: tree

```
Program[0,787] sourceType="module"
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
  body[3]: VariableDeclaration[110,132] kind="var"
    declarations: VariableDeclarator[114,131]
      id: Identifier[114,119] name="value"
      init: CallExpression[122,131]
        callee: Identifier[122,128] name="BigInt"
        arguments: Literal[129,130] value=3 raw="3"
  body[4]: ExpressionStatement[133,289]
    expression: CallExpression[133,288]
      callee: MemberExpression[133,154]
        object: Identifier[133,139] name="Object"
        property: Identifier[140,154] name="defineProperty"
      arguments[0]: Identifier[155,165] name="globalThis"
      arguments[1]: Literal[167,174] value="right" raw="\"right\""
      arguments[2]: ObjectExpression[176,287]
        properties[0]: Property[182,200] kind="init"
          key: Identifier[182,194] name="configurable"
          value: Literal[196,200] value=true raw="true"
        properties[1]: Property[206,285] kind="init"
          key: Identifier[206,209] name="get"
          value: FunctionExpression[211,285]
            body: BlockStatement[223,285]
              body[0]: ExpressionStatement[233,257]
                expression: CallExpression[233,256]
                  callee: MemberExpression[233,243]
                    object: Identifier[233,238] name="trace"
                    property: Identifier[239,243] name="push"
                  arguments: Literal[244,255] value="get:right" raw="\"get:right\""
              body[1]: ReturnStatement[266,279]
                argument: Identifier[273,278] name="value"
  body[5]: FunctionDeclaration[290,326]
    id: Identifier[299,300] name="f"
    params: Identifier[301,302] name="b"
    body: BlockStatement[303,326]
      body[0]: VariableDeclaration[304,312] kind="var"
        declarations: VariableDeclarator[308,311]
          id: Identifier[308,309] name="a"
          init: Literal[310,311] value=5 raw="5"
      body[1]: ReturnStatement[312,325]
        argument: AssignmentExpression[319,325] operator="+="
          left: Identifier[319,320] name="a"
          right: UpdateExpression[322,325] prefix operator="--"
            argument: Identifier[324,325] name="b"
  body[6]: ExpressionStatement[326,334]
    expression: AssignmentExpression[326,333] operator="="
      left: MemberExpression[326,331]
        object: Identifier[326,329] name="out"
        property: Identifier[330,331] name="f"
      right: Identifier[332,333] name="f"
  body[7]: VariableDeclaration[335,353] kind="var"
    declarations[0]: VariableDeclarator[339,345]
      id: Identifier[339,345] name="result"
    declarations[1]: VariableDeclarator[347,352]
      id: Identifier[347,352] name="error"
  body[8]: TryStatement[354,450]
    block: BlockStatement[358,387]
      body: ExpressionStatement[360,385]
        expression: AssignmentExpression[360,384] operator="="
          left: Identifier[360,366] name="result"
          right: CallExpression[369,384]
            callee: MemberExpression[369,377] computed
              object: Identifier[369,372] name="out"
              property: Literal[373,376] value="f" raw="\"f\""
            arguments: Identifier[378,383] name="value"
    handler: CatchClause[388,450]
      param: Identifier[395,401] name="caught"
      body: BlockStatement[403,450]
        body: ExpressionStatement[405,448]
          expression: AssignmentExpression[405,447] operator="="
            left: Identifier[405,410] name="error"
            right: BinaryExpression[413,447] operator="+"
              left: BinaryExpression[413,430] operator="+"
                left: MemberExpression[413,424]
                  object: Identifier[413,419] name="caught"
                  property: Identifier[420,424] name="name"
                right: Literal[427,430] value=":" raw="\":\""
              right: MemberExpression[433,447]
                object: Identifier[433,439] name="caught"
                property: Identifier[440,447] name="message"
  body[9]: VariableDeclaration[451,510] kind="var"
    declarations: VariableDeclarator[455,509]
      id: Identifier[455,466] name="observation"
      init: ObjectExpression[469,509]
        properties[0]: Property[471,483] kind="init"
          key: Identifier[471,476] name="trace"
          value: Identifier[478,483] name="trace"
        properties[1]: Property[485,507] kind="init"
          key: Identifier[485,491] name="result"
          value: CallExpression[493,507]
            callee: Identifier[493,499] name="serial"
            arguments: Identifier[500,506] name="result"
  body[10]: IfStatement[511,562]
    test: BinaryExpression[515,534] operator="!=="
      left: Identifier[515,520] name="error"
      right: Identifier[525,534] name="undefined"
    consequent: ExpressionStatement[536,562]
      expression: AssignmentExpression[536,561] operator="="
        left: MemberExpression[536,553]
          object: Identifier[536,547] name="observation"
          property: Identifier[548,553] name="error"
        right: Identifier[556,561] name="error"
  body[11]: IfStatement[563,625]
    test: MemberExpression[567,578]
      object: Identifier[567,570] name="out"
      property: Identifier[571,578] name="capture"
    consequent: ExpressionStatement[580,625]
      expression: AssignmentExpression[580,624] operator="="
        left: MemberExpression[580,600]
          object: Identifier[580,591] name="observation"
          property: Identifier[592,600] name="captured"
        right: CallExpression[603,624]
          callee: Identifier[603,609] name="serial"
          arguments: CallExpression[610,623]
            callee: MemberExpression[610,621]
              object: Identifier[610,613] name="out"
              property: Identifier[614,621] name="capture"
  body[12]: IfStatement[626,681]
    test: BinaryExpression[630,643] operator="in"
      left: Literal[630,636] value="seen" raw="\"seen\""
      right: Identifier[640,643] name="out"
    consequent: ExpressionStatement[645,681]
      expression: AssignmentExpression[645,680] operator="="
        left: MemberExpression[645,661]
          object: Identifier[645,656] name="observation"
          property: Identifier[657,661] name="seen"
        right: CallExpression[664,680]
          callee: Identifier[664,670] name="serial"
          arguments: MemberExpression[671,679]
            object: Identifier[671,674] name="out"
            property: Identifier[675,679] name="seen"
  body[13]: IfStatement[682,744]
    test: BinaryExpression[686,709] operator="!=="
      left: MemberExpression[686,695]
        object: Identifier[686,689] name="out"
        property: Identifier[690,695] name="error"
      right: Identifier[700,709] name="undefined"
    consequent: ExpressionStatement[711,744]
      expression: AssignmentExpression[711,743] operator="="
        left: MemberExpression[711,731]
          object: Identifier[711,722] name="observation"
          property: Identifier[723,731] name="tdzError"
        right: MemberExpression[734,743]
          object: Identifier[734,737] name="out"
          property: Identifier[738,743] name="error"
  body[14]: ExpressionStatement[745,786]
    expression: CallExpression[745,785]
      callee: MemberExpression[745,756]
        object: Identifier[745,752] name="console"
        property: Identifier[753,756] name="log"
      arguments: CallExpression[757,784]
        callee: MemberExpression[757,771]
          object: Identifier[757,761] name="JSON"
          property: Identifier[762,771] name="stringify"
        arguments: Identifier[772,783] name="observation"
```

## prints {"mode":"beautify"}: code

```
"use strict";
var trace = [], out = {};
function serial(value) {
  return typeof value + ":" + String(value);
}
var value = BigInt(3);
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
"use strict";var trace=[],out={};function serial(value){return typeof value+":"+String(value)}var value=BigInt(3);Object.defineProperty(globalThis,"right",{configurable:true,get:function(){trace.push("get:right");return value}});function f(b){var a=5;return a+=--b}out.f=f;var result,error;try{result=out["f"](value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==undefined)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==undefined)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":true},"mangle":false}: code

```
"use strict";var trace=[],out={},result,error;function serial(value){return typeof value+":"+String(value)}var value=BigInt(3);Object.defineProperty(globalThis,"right",{configurable:!0,get:function(){trace.push("get:right");return value}});function f(b){return 5+--b}out.f=f;try{result=out.f(value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==void 0)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==void 0)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"copy"}: code

```
"use strict";
var trace = [], out = {};
function serial(value) { return typeof value + ":" + String(value); }
var value = BigInt(3);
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
