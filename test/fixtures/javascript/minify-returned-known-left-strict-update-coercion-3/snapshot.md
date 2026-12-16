## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,23] =[24,25] [[26,27] ][27,28] ,[28,29] name[30,33] =[34,35] {[36,37] }[37,38] ;[38,39] function[40,48] name[49,55] ([55,56] name[56,61] )[61,62] {[63,64] return[65,71] typeof[72,78] name[79,84] +/-[85,86] string[87,90|88,89]=":" +/-[91,92] name[93,99] ([99,100] name[100,105] )[105,106] ;[106,107] }[108,109] var[110,113] name[114,119] =[120,121] {[122,123] }[123,124] ;[124,125] name[126,132] .[132,133] name[133,147] ([147,148] name[148,153] ,[153,154] string[155,164|156,163]="valueOf" ,[164,165] {[166,167] name[172,175] :[175,176] function[177,185] ([186,187] )[187,188] {[189,190] name[199,204] .[204,205] name[205,209] ([209,210] string[210,223|211,222]="get:valueOf" )[223,224] ;[224,225] throw[234,239] name[240,245] ([245,246] string[246,254|247,253]="getter" )[254,255] ;[255,256] return[265,271] function[272,280] ([281,282] )[282,283] {[284,285] name[298,303] .[303,304] name[304,308] ([308,309] string[309,323|310,322]="call:valueOf" )[323,324] ;[324,325] return[338,344] num[345,346] ;[346,347] }[356,357] ;[357,358] }[363,364] }[365,366] )[366,367] ;[367,368] name[369,375] .[375,376] name[376,390] ([390,391] name[391,401] ,[401,402] string[403,410|404,409]="right" ,[410,411] {[412,413] name[418,430] :[430,431] true[432,436] ,[436,437] name[442,445] :[445,446] function[447,455] ([456,457] )[457,458] {[459,460] name[469,474] .[474,475] name[475,479] ([479,480] string[480,491|481,490]="get:right" )[491,492] ;[492,493] return[502,508] name[509,514] ;[514,515] }[520,521] }[522,523] )[523,524] ;[524,525] function[526,534] name[535,536] ([536,537] name[537,538] )[538,539] {[539,540] var[540,543] name[544,545] =[545,546] num[546,547] ;[547,548] return[548,554] name[555,556] _=[556,558] ++/--[558,560] name[560,561] }[561,562] name[562,565] .[565,566] name[566,567] =[567,568] name[568,569] ;[569,570] var[571,574] name[575,581] ,[581,582] name[583,588] ;[588,589] try[590,593] {[594,595] name[596,602] =[603,604] name[605,608] [[608,609] string[609,612|610,611]="f" ][612,613] ([613,614] name[614,619] )[619,620] ;[620,621] }[622,623] catch[624,629] ([630,631] name[631,637] )[637,638] {[639,640] name[641,646] =[647,648] name[649,655] .[655,656] name[656,660] +/-[661,662] string[663,666|664,665]=":" +/-[667,668] name[669,675] .[675,676] name[676,683] ;[683,684] }[685,686] var[687,690] name[691,702] =[703,704] {[705,706] name[707,712] :[712,713] name[714,719] ,[719,720] name[721,727] :[727,728] name[729,735] ([735,736] name[736,742] )[742,743] }[744,745] ;[745,746] if[747,749] ([750,751] name[751,756] ==/!=/===/!==[757,760] name[761,770] )[770,771] name[772,783] .[783,784] name[784,789] =[790,791] name[792,797] ;[797,798] if[799,801] ([802,803] name[803,806] .[806,807] name[807,814] )[814,815] name[816,827] .[827,828] name[828,836] =[837,838] name[839,845] ([845,846] name[846,849] .[849,850] name[850,857] ([857,858] )[858,859] )[859,860] ;[860,861] if[862,864] ([865,866] string[866,872|867,871]="seen" in[873,875] name[876,879] )[879,880] name[881,892] .[892,893] name[893,897] =[898,899] name[900,906] ([906,907] name[907,910] .[910,911] name[911,915] )[915,916] ;[916,917] if[918,920] ([921,922] name[922,925] .[925,926] name[926,931] ==/!=/===/!==[932,935] name[936,945] )[945,946] name[947,958] .[958,959] name[959,967] =[968,969] name[970,973] .[973,974] name[974,979] ;[979,980] name[981,988] .[988,989] name[989,992] ([992,993] name[993,997] .[997,998] name[998,1007] ([1007,1008] name[1008,1019] )[1019,1020] )[1020,1021] ;[1021,1022] end=1023
```

## parses: tree

```
Program[0,1023] sourceType="module"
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
  body[4]: ExpressionStatement[126,368]
    expression: CallExpression[126,367]
      callee: MemberExpression[126,147]
        object: Identifier[126,132] name="Object"
        property: Identifier[133,147] name="defineProperty"
      arguments[0]: Identifier[148,153] name="value"
      arguments[1]: Literal[155,164] value="valueOf" raw="\"valueOf\""
      arguments[2]: ObjectExpression[166,366]
        properties: Property[172,364] kind="init"
          key: Identifier[172,175] name="get"
          value: FunctionExpression[177,364]
            body: BlockStatement[189,364]
              body[0]: ExpressionStatement[199,225]
                expression: CallExpression[199,224]
                  callee: MemberExpression[199,209]
                    object: Identifier[199,204] name="trace"
                    property: Identifier[205,209] name="push"
                  arguments: Literal[210,223] value="get:valueOf" raw="\"get:valueOf\""
              body[1]: ThrowStatement[234,256]
                argument: CallExpression[240,255]
                  callee: Identifier[240,245] name="Error"
                  arguments: Literal[246,254] value="getter" raw="\"getter\""
              body[2]: ReturnStatement[265,358]
                argument: FunctionExpression[272,357]
                  body: BlockStatement[284,357]
                    body[0]: ExpressionStatement[298,325]
                      expression: CallExpression[298,324]
                        callee: MemberExpression[298,308]
                          object: Identifier[298,303] name="trace"
                          property: Identifier[304,308] name="push"
                        arguments: Literal[309,323] value="call:valueOf" raw="\"call:valueOf\""
                    body[1]: ReturnStatement[338,347]
                      argument: Literal[345,346] value=3 raw="3"
  body[5]: ExpressionStatement[369,525]
    expression: CallExpression[369,524]
      callee: MemberExpression[369,390]
        object: Identifier[369,375] name="Object"
        property: Identifier[376,390] name="defineProperty"
      arguments[0]: Identifier[391,401] name="globalThis"
      arguments[1]: Literal[403,410] value="right" raw="\"right\""
      arguments[2]: ObjectExpression[412,523]
        properties[0]: Property[418,436] kind="init"
          key: Identifier[418,430] name="configurable"
          value: Literal[432,436] value=true raw="true"
        properties[1]: Property[442,521] kind="init"
          key: Identifier[442,445] name="get"
          value: FunctionExpression[447,521]
            body: BlockStatement[459,521]
              body[0]: ExpressionStatement[469,493]
                expression: CallExpression[469,492]
                  callee: MemberExpression[469,479]
                    object: Identifier[469,474] name="trace"
                    property: Identifier[475,479] name="push"
                  arguments: Literal[480,491] value="get:right" raw="\"get:right\""
              body[1]: ReturnStatement[502,515]
                argument: Identifier[509,514] name="value"
  body[6]: FunctionDeclaration[526,562]
    id: Identifier[535,536] name="f"
    params: Identifier[537,538] name="b"
    body: BlockStatement[539,562]
      body[0]: VariableDeclaration[540,548] kind="var"
        declarations: VariableDeclarator[544,547]
          id: Identifier[544,545] name="a"
          init: Literal[546,547] value=5 raw="5"
      body[1]: ReturnStatement[548,561]
        argument: AssignmentExpression[555,561] operator="+="
          left: Identifier[555,556] name="a"
          right: UpdateExpression[558,561] prefix operator="--"
            argument: Identifier[560,561] name="b"
  body[7]: ExpressionStatement[562,570]
    expression: AssignmentExpression[562,569] operator="="
      left: MemberExpression[562,567]
        object: Identifier[562,565] name="out"
        property: Identifier[566,567] name="f"
      right: Identifier[568,569] name="f"
  body[8]: VariableDeclaration[571,589] kind="var"
    declarations[0]: VariableDeclarator[575,581]
      id: Identifier[575,581] name="result"
    declarations[1]: VariableDeclarator[583,588]
      id: Identifier[583,588] name="error"
  body[9]: TryStatement[590,686]
    block: BlockStatement[594,623]
      body: ExpressionStatement[596,621]
        expression: AssignmentExpression[596,620] operator="="
          left: Identifier[596,602] name="result"
          right: CallExpression[605,620]
            callee: MemberExpression[605,613] computed
              object: Identifier[605,608] name="out"
              property: Literal[609,612] value="f" raw="\"f\""
            arguments: Identifier[614,619] name="value"
    handler: CatchClause[624,686]
      param: Identifier[631,637] name="caught"
      body: BlockStatement[639,686]
        body: ExpressionStatement[641,684]
          expression: AssignmentExpression[641,683] operator="="
            left: Identifier[641,646] name="error"
            right: BinaryExpression[649,683] operator="+"
              left: BinaryExpression[649,666] operator="+"
                left: MemberExpression[649,660]
                  object: Identifier[649,655] name="caught"
                  property: Identifier[656,660] name="name"
                right: Literal[663,666] value=":" raw="\":\""
              right: MemberExpression[669,683]
                object: Identifier[669,675] name="caught"
                property: Identifier[676,683] name="message"
  body[10]: VariableDeclaration[687,746] kind="var"
    declarations: VariableDeclarator[691,745]
      id: Identifier[691,702] name="observation"
      init: ObjectExpression[705,745]
        properties[0]: Property[707,719] kind="init"
          key: Identifier[707,712] name="trace"
          value: Identifier[714,719] name="trace"
        properties[1]: Property[721,743] kind="init"
          key: Identifier[721,727] name="result"
          value: CallExpression[729,743]
            callee: Identifier[729,735] name="serial"
            arguments: Identifier[736,742] name="result"
  body[11]: IfStatement[747,798]
    test: BinaryExpression[751,770] operator="!=="
      left: Identifier[751,756] name="error"
      right: Identifier[761,770] name="undefined"
    consequent: ExpressionStatement[772,798]
      expression: AssignmentExpression[772,797] operator="="
        left: MemberExpression[772,789]
          object: Identifier[772,783] name="observation"
          property: Identifier[784,789] name="error"
        right: Identifier[792,797] name="error"
  body[12]: IfStatement[799,861]
    test: MemberExpression[803,814]
      object: Identifier[803,806] name="out"
      property: Identifier[807,814] name="capture"
    consequent: ExpressionStatement[816,861]
      expression: AssignmentExpression[816,860] operator="="
        left: MemberExpression[816,836]
          object: Identifier[816,827] name="observation"
          property: Identifier[828,836] name="captured"
        right: CallExpression[839,860]
          callee: Identifier[839,845] name="serial"
          arguments: CallExpression[846,859]
            callee: MemberExpression[846,857]
              object: Identifier[846,849] name="out"
              property: Identifier[850,857] name="capture"
  body[13]: IfStatement[862,917]
    test: BinaryExpression[866,879] operator="in"
      left: Literal[866,872] value="seen" raw="\"seen\""
      right: Identifier[876,879] name="out"
    consequent: ExpressionStatement[881,917]
      expression: AssignmentExpression[881,916] operator="="
        left: MemberExpression[881,897]
          object: Identifier[881,892] name="observation"
          property: Identifier[893,897] name="seen"
        right: CallExpression[900,916]
          callee: Identifier[900,906] name="serial"
          arguments: MemberExpression[907,915]
            object: Identifier[907,910] name="out"
            property: Identifier[911,915] name="seen"
  body[14]: IfStatement[918,980]
    test: BinaryExpression[922,945] operator="!=="
      left: MemberExpression[922,931]
        object: Identifier[922,925] name="out"
        property: Identifier[926,931] name="error"
      right: Identifier[936,945] name="undefined"
    consequent: ExpressionStatement[947,980]
      expression: AssignmentExpression[947,979] operator="="
        left: MemberExpression[947,967]
          object: Identifier[947,958] name="observation"
          property: Identifier[959,967] name="tdzError"
        right: MemberExpression[970,979]
          object: Identifier[970,973] name="out"
          property: Identifier[974,979] name="error"
  body[15]: ExpressionStatement[981,1022]
    expression: CallExpression[981,1021]
      callee: MemberExpression[981,992]
        object: Identifier[981,988] name="console"
        property: Identifier[989,992] name="log"
      arguments: CallExpression[993,1020]
        callee: MemberExpression[993,1007]
          object: Identifier[993,997] name="JSON"
          property: Identifier[998,1007] name="stringify"
        arguments: Identifier[1008,1019] name="observation"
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
      throw Error("getter");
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
"use strict";var trace=[],out={};function serial(value){return typeof value+":"+String(value)}var value={};Object.defineProperty(value,"valueOf",{get:function(){trace.push("get:valueOf");throw Error("getter");return function(){trace.push("call:valueOf");return 3}}});Object.defineProperty(globalThis,"right",{configurable:true,get:function(){trace.push("get:right");return value}});function f(b){var a=5;return a+=--b}out.f=f;var result,error;try{result=out["f"](value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==undefined)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==undefined)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":true},"mangle":false}: code

```
"use strict";var trace=[],out={},result,error;function serial(value){return typeof value+":"+String(value)}var value={};Object.defineProperty(value,"valueOf",{get:function(){trace.push("get:valueOf");throw Error("getter")}});Object.defineProperty(globalThis,"right",{configurable:!0,get:function(){trace.push("get:right");return value}});function f(b){return 5+--b}out.f=f;try{result=out.f(value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==void 0)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==void 0)observation.tdzError=out.error;console.log(JSON.stringify(observation));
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
        throw Error("getter");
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
