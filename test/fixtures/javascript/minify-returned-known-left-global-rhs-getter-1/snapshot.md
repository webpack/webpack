## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ,[14,15] name[16,19] =[20,21] {[22,23] }[23,24] ;[24,25] function[26,34] name[35,41] ([41,42] name[42,47] )[47,48] {[49,50] return[51,57] typeof[58,64] name[65,70] +/-[71,72] string[73,76|74,75]=":" +/-[77,78] name[79,85] ([85,86] name[86,91] )[91,92] ;[92,93] }[94,95] var[96,99] name[100,105] =[106,107] {[108,109] }[109,110] ;[110,111] name[112,118] .[118,119] name[119,133] ([133,134] name[134,139] ,[139,140] string[141,150|142,149]="valueOf" ,[150,151] {[152,153] name[158,161] :[161,162] function[163,171] ([172,173] )[173,174] {[175,176] name[185,190] .[190,191] name[191,195] ([195,196] string[196,209|197,208]="get:valueOf" )[209,210] ;[210,211] return[221,227] function[228,236] ([237,238] )[238,239] {[240,241] name[254,259] .[259,260] name[260,264] ([264,265] string[265,279|266,278]="call:valueOf" )[279,280] ;[280,281] return[294,300] num[301,302] ;[302,303] }[312,313] ;[313,314] }[319,320] }[321,322] )[322,323] ;[323,324] name[325,331] .[331,332] name[332,346] ([346,347] name[347,357] ,[357,358] string[359,366|360,365]="right" ,[366,367] {[368,369] name[374,386] :[386,387] true[388,392] ,[392,393] name[398,401] :[401,402] function[403,411] ([412,413] )[413,414] {[415,416] name[425,430] .[430,431] name[431,435] ([435,436] string[436,447|437,446]="get:right" )[447,448] ;[448,449] return[458,464] name[465,470] ;[470,471] }[476,477] }[478,479] )[479,480] ;[480,481] function[482,490] name[491,492] ([492,493] )[493,494] {[494,495] var[495,498] name[499,500] =[500,501] num[501,502] ;[502,503] return[503,509] name[510,511] _=[511,513] name[513,518] }[518,519] name[519,522] .[522,523] name[523,524] =[524,525] name[525,526] ;[526,527] var[528,531] name[532,538] ,[538,539] name[540,545] ;[545,546] try[547,550] {[551,552] name[553,559] =[560,561] name[562,565] [[565,566] string[566,569|567,568]="f" ][569,570] ([570,571] name[571,576] )[576,577] ;[577,578] }[579,580] catch[581,586] ([587,588] name[588,594] )[594,595] {[596,597] name[598,603] =[604,605] name[606,612] .[612,613] name[613,617] +/-[618,619] string[620,623|621,622]=":" +/-[624,625] name[626,632] .[632,633] name[633,640] ;[640,641] }[642,643] var[644,647] name[648,659] =[660,661] {[662,663] name[664,669] :[669,670] name[671,676] ,[676,677] name[678,684] :[684,685] name[686,692] ([692,693] name[693,699] )[699,700] }[701,702] ;[702,703] if[704,706] ([707,708] name[708,713] ==/!=/===/!==[714,717] name[718,727] )[727,728] name[729,740] .[740,741] name[741,746] =[747,748] name[749,754] ;[754,755] if[756,758] ([759,760] name[760,763] .[763,764] name[764,771] )[771,772] name[773,784] .[784,785] name[785,793] =[794,795] name[796,802] ([802,803] name[803,806] .[806,807] name[807,814] ([814,815] )[815,816] )[816,817] ;[817,818] if[819,821] ([822,823] string[823,829|824,828]="seen" in[830,832] name[833,836] )[836,837] name[838,849] .[849,850] name[850,854] =[855,856] name[857,863] ([863,864] name[864,867] .[867,868] name[868,872] )[872,873] ;[873,874] if[875,877] ([878,879] name[879,882] .[882,883] name[883,888] ==/!=/===/!==[889,892] name[893,902] )[902,903] name[904,915] .[915,916] name[916,924] =[925,926] name[927,930] .[930,931] name[931,936] ;[936,937] name[938,945] .[945,946] name[946,949] ([949,950] name[950,954] .[954,955] name[955,964] ([964,965] name[965,976] )[976,977] )[977,978] ;[978,979] end=980
```

## parses: tree

```
Program[0,980] sourceType="module"
  body[0]: VariableDeclaration[0,25] kind="var"
    declarations[0]: VariableDeclarator[4,14]
      id: Identifier[4,9] name="trace"
      init: ArrayExpression[12,14]
    declarations[1]: VariableDeclarator[16,24]
      id: Identifier[16,19] name="out"
      init: ObjectExpression[22,24]
  body[1]: FunctionDeclaration[26,95]
    id: Identifier[35,41] name="serial"
    params: Identifier[42,47] name="value"
    body: BlockStatement[49,95]
      body: ReturnStatement[51,93]
        argument: BinaryExpression[58,92] operator="+"
          left: BinaryExpression[58,76] operator="+"
            left: UnaryExpression[58,70] prefix operator="typeof"
              argument: Identifier[65,70] name="value"
            right: Literal[73,76] value=":" raw="\":\""
          right: CallExpression[79,92]
            callee: Identifier[79,85] name="String"
            arguments: Identifier[86,91] name="value"
  body[2]: VariableDeclaration[96,111] kind="var"
    declarations: VariableDeclarator[100,110]
      id: Identifier[100,105] name="value"
      init: ObjectExpression[108,110]
  body[3]: ExpressionStatement[112,324]
    expression: CallExpression[112,323]
      callee: MemberExpression[112,133]
        object: Identifier[112,118] name="Object"
        property: Identifier[119,133] name="defineProperty"
      arguments[0]: Identifier[134,139] name="value"
      arguments[1]: Literal[141,150] value="valueOf" raw="\"valueOf\""
      arguments[2]: ObjectExpression[152,322]
        properties: Property[158,320] kind="init"
          key: Identifier[158,161] name="get"
          value: FunctionExpression[163,320]
            body: BlockStatement[175,320]
              body[0]: ExpressionStatement[185,211]
                expression: CallExpression[185,210]
                  callee: MemberExpression[185,195]
                    object: Identifier[185,190] name="trace"
                    property: Identifier[191,195] name="push"
                  arguments: Literal[196,209] value="get:valueOf" raw="\"get:valueOf\""
              body[1]: ReturnStatement[221,314]
                argument: FunctionExpression[228,313]
                  body: BlockStatement[240,313]
                    body[0]: ExpressionStatement[254,281]
                      expression: CallExpression[254,280]
                        callee: MemberExpression[254,264]
                          object: Identifier[254,259] name="trace"
                          property: Identifier[260,264] name="push"
                        arguments: Literal[265,279] value="call:valueOf" raw="\"call:valueOf\""
                    body[1]: ReturnStatement[294,303]
                      argument: Literal[301,302] value=3 raw="3"
  body[4]: ExpressionStatement[325,481]
    expression: CallExpression[325,480]
      callee: MemberExpression[325,346]
        object: Identifier[325,331] name="Object"
        property: Identifier[332,346] name="defineProperty"
      arguments[0]: Identifier[347,357] name="globalThis"
      arguments[1]: Literal[359,366] value="right" raw="\"right\""
      arguments[2]: ObjectExpression[368,479]
        properties[0]: Property[374,392] kind="init"
          key: Identifier[374,386] name="configurable"
          value: Literal[388,392] value=true raw="true"
        properties[1]: Property[398,477] kind="init"
          key: Identifier[398,401] name="get"
          value: FunctionExpression[403,477]
            body: BlockStatement[415,477]
              body[0]: ExpressionStatement[425,449]
                expression: CallExpression[425,448]
                  callee: MemberExpression[425,435]
                    object: Identifier[425,430] name="trace"
                    property: Identifier[431,435] name="push"
                  arguments: Literal[436,447] value="get:right" raw="\"get:right\""
              body[1]: ReturnStatement[458,471]
                argument: Identifier[465,470] name="value"
  body[5]: FunctionDeclaration[482,519]
    id: Identifier[491,492] name="f"
    body: BlockStatement[494,519]
      body[0]: VariableDeclaration[495,503] kind="var"
        declarations: VariableDeclarator[499,502]
          id: Identifier[499,500] name="a"
          init: Literal[501,502] value=5 raw="5"
      body[1]: ReturnStatement[503,518]
        argument: AssignmentExpression[510,518] operator="+="
          left: Identifier[510,511] name="a"
          right: Identifier[513,518] name="right"
  body[6]: ExpressionStatement[519,527]
    expression: AssignmentExpression[519,526] operator="="
      left: MemberExpression[519,524]
        object: Identifier[519,522] name="out"
        property: Identifier[523,524] name="f"
      right: Identifier[525,526] name="f"
  body[7]: VariableDeclaration[528,546] kind="var"
    declarations[0]: VariableDeclarator[532,538]
      id: Identifier[532,538] name="result"
    declarations[1]: VariableDeclarator[540,545]
      id: Identifier[540,545] name="error"
  body[8]: TryStatement[547,643]
    block: BlockStatement[551,580]
      body: ExpressionStatement[553,578]
        expression: AssignmentExpression[553,577] operator="="
          left: Identifier[553,559] name="result"
          right: CallExpression[562,577]
            callee: MemberExpression[562,570] computed
              object: Identifier[562,565] name="out"
              property: Literal[566,569] value="f" raw="\"f\""
            arguments: Identifier[571,576] name="value"
    handler: CatchClause[581,643]
      param: Identifier[588,594] name="caught"
      body: BlockStatement[596,643]
        body: ExpressionStatement[598,641]
          expression: AssignmentExpression[598,640] operator="="
            left: Identifier[598,603] name="error"
            right: BinaryExpression[606,640] operator="+"
              left: BinaryExpression[606,623] operator="+"
                left: MemberExpression[606,617]
                  object: Identifier[606,612] name="caught"
                  property: Identifier[613,617] name="name"
                right: Literal[620,623] value=":" raw="\":\""
              right: MemberExpression[626,640]
                object: Identifier[626,632] name="caught"
                property: Identifier[633,640] name="message"
  body[9]: VariableDeclaration[644,703] kind="var"
    declarations: VariableDeclarator[648,702]
      id: Identifier[648,659] name="observation"
      init: ObjectExpression[662,702]
        properties[0]: Property[664,676] kind="init"
          key: Identifier[664,669] name="trace"
          value: Identifier[671,676] name="trace"
        properties[1]: Property[678,700] kind="init"
          key: Identifier[678,684] name="result"
          value: CallExpression[686,700]
            callee: Identifier[686,692] name="serial"
            arguments: Identifier[693,699] name="result"
  body[10]: IfStatement[704,755]
    test: BinaryExpression[708,727] operator="!=="
      left: Identifier[708,713] name="error"
      right: Identifier[718,727] name="undefined"
    consequent: ExpressionStatement[729,755]
      expression: AssignmentExpression[729,754] operator="="
        left: MemberExpression[729,746]
          object: Identifier[729,740] name="observation"
          property: Identifier[741,746] name="error"
        right: Identifier[749,754] name="error"
  body[11]: IfStatement[756,818]
    test: MemberExpression[760,771]
      object: Identifier[760,763] name="out"
      property: Identifier[764,771] name="capture"
    consequent: ExpressionStatement[773,818]
      expression: AssignmentExpression[773,817] operator="="
        left: MemberExpression[773,793]
          object: Identifier[773,784] name="observation"
          property: Identifier[785,793] name="captured"
        right: CallExpression[796,817]
          callee: Identifier[796,802] name="serial"
          arguments: CallExpression[803,816]
            callee: MemberExpression[803,814]
              object: Identifier[803,806] name="out"
              property: Identifier[807,814] name="capture"
  body[12]: IfStatement[819,874]
    test: BinaryExpression[823,836] operator="in"
      left: Literal[823,829] value="seen" raw="\"seen\""
      right: Identifier[833,836] name="out"
    consequent: ExpressionStatement[838,874]
      expression: AssignmentExpression[838,873] operator="="
        left: MemberExpression[838,854]
          object: Identifier[838,849] name="observation"
          property: Identifier[850,854] name="seen"
        right: CallExpression[857,873]
          callee: Identifier[857,863] name="serial"
          arguments: MemberExpression[864,872]
            object: Identifier[864,867] name="out"
            property: Identifier[868,872] name="seen"
  body[13]: IfStatement[875,937]
    test: BinaryExpression[879,902] operator="!=="
      left: MemberExpression[879,888]
        object: Identifier[879,882] name="out"
        property: Identifier[883,888] name="error"
      right: Identifier[893,902] name="undefined"
    consequent: ExpressionStatement[904,937]
      expression: AssignmentExpression[904,936] operator="="
        left: MemberExpression[904,924]
          object: Identifier[904,915] name="observation"
          property: Identifier[916,924] name="tdzError"
        right: MemberExpression[927,936]
          object: Identifier[927,930] name="out"
          property: Identifier[931,936] name="error"
  body[14]: ExpressionStatement[938,979]
    expression: CallExpression[938,978]
      callee: MemberExpression[938,949]
        object: Identifier[938,945] name="console"
        property: Identifier[946,949] name="log"
      arguments: CallExpression[950,977]
        callee: MemberExpression[950,964]
          object: Identifier[950,954] name="JSON"
          property: Identifier[955,964] name="stringify"
        arguments: Identifier[965,976] name="observation"
```

## prints {"mode":"beautify"}: code

```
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
function f() {
  var a = 5;
  return a += right;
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
var trace=[],out={};function serial(value){return typeof value+":"+String(value)}var value={};Object.defineProperty(value,"valueOf",{get:function(){trace.push("get:valueOf");return function(){trace.push("call:valueOf");return 3}}});Object.defineProperty(globalThis,"right",{configurable:true,get:function(){trace.push("get:right");return value}});function f(){var a=5;return a+=right}out.f=f;var result,error;try{result=out["f"](value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==undefined)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==undefined)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":true},"mangle":false}: code

```
var trace=[],out={},result,error;function serial(value){return typeof value+":"+String(value)}var value={};Object.defineProperty(value,"valueOf",{get:function(){trace.push("get:valueOf");return function(){trace.push("call:valueOf");return 3}}});Object.defineProperty(globalThis,"right",{configurable:!0,get:function(){trace.push("get:right");return value}});function f(){return 5+right}out.f=f;try{result=out.f(value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==void 0)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==void 0)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"copy"}: code

```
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
function f(){var a=5;return a+=right}out.f=f;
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
