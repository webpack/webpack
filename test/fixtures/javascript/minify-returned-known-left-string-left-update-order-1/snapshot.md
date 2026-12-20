## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ,[14,15] name[16,19] =[20,21] {[22,23] }[23,24] ;[24,25] function[26,34] name[35,41] ([41,42] name[42,47] )[47,48] {[49,50] return[51,57] typeof[58,64] name[65,70] +/-[71,72] string[73,76|74,75]=":" +/-[77,78] name[79,85] ([85,86] name[86,91] )[91,92] ;[92,93] }[94,95] var[96,99] name[100,105] =[106,107] {[108,109] }[109,110] ;[110,111] name[112,118] .[118,119] name[119,133] ([133,134] name[134,139] ,[139,140] string[141,150|142,149]="valueOf" ,[150,151] {[152,153] name[158,161] :[161,162] function[163,171] ([172,173] )[173,174] {[175,176] name[185,190] .[190,191] name[191,195] ([195,196] string[196,209|197,208]="get:valueOf" )[209,210] ;[210,211] return[221,227] function[228,236] ([237,238] )[238,239] {[240,241] name[254,259] .[259,260] name[260,264] ([264,265] string[265,279|266,278]="call:valueOf" )[279,280] ;[280,281] return[294,300] num[301,302] ;[302,303] }[312,313] ;[313,314] }[319,320] }[321,322] )[322,323] ;[323,324] name[325,331] .[331,332] name[332,346] ([346,347] name[347,357] ,[357,358] string[359,366|360,365]="right" ,[366,367] {[368,369] name[374,386] :[386,387] true[388,392] ,[392,393] name[398,401] :[401,402] function[403,411] ([412,413] )[413,414] {[415,416] name[425,430] .[430,431] name[431,435] ([435,436] string[436,447|437,446]="get:right" )[447,448] ;[448,449] return[458,464] name[465,470] ;[470,471] }[476,477] }[478,479] )[479,480] ;[480,481] function[482,490] name[491,492] ([492,493] )[493,494] {[494,495] var[495,498] name[499,500] =[500,501] string[501,507|502,506]="left" ,[507,508] name[508,509] =[509,510] name[510,515] ;[515,516] return[516,522] name[523,524] _=[524,526] ++/--[526,528] name[528,529] }[529,530] name[530,533] .[533,534] name[534,535] =[535,536] name[536,537] ;[537,538] var[539,542] name[543,549] ,[549,550] name[551,556] ;[556,557] try[558,561] {[562,563] name[564,570] =[571,572] name[573,576] [[576,577] string[577,580|578,579]="f" ][580,581] ([581,582] name[582,587] )[587,588] ;[588,589] }[590,591] catch[592,597] ([598,599] name[599,605] )[605,606] {[607,608] name[609,614] =[615,616] name[617,623] .[623,624] name[624,628] +/-[629,630] string[631,634|632,633]=":" +/-[635,636] name[637,643] .[643,644] name[644,651] ;[651,652] }[653,654] var[655,658] name[659,670] =[671,672] {[673,674] name[675,680] :[680,681] name[682,687] ,[687,688] name[689,695] :[695,696] name[697,703] ([703,704] name[704,710] )[710,711] }[712,713] ;[713,714] if[715,717] ([718,719] name[719,724] ==/!=/===/!==[725,728] name[729,738] )[738,739] name[740,751] .[751,752] name[752,757] =[758,759] name[760,765] ;[765,766] if[767,769] ([770,771] name[771,774] .[774,775] name[775,782] )[782,783] name[784,795] .[795,796] name[796,804] =[805,806] name[807,813] ([813,814] name[814,817] .[817,818] name[818,825] ([825,826] )[826,827] )[827,828] ;[828,829] if[830,832] ([833,834] string[834,840|835,839]="seen" in[841,843] name[844,847] )[847,848] name[849,860] .[860,861] name[861,865] =[866,867] name[868,874] ([874,875] name[875,878] .[878,879] name[879,883] )[883,884] ;[884,885] if[886,888] ([889,890] name[890,893] .[893,894] name[894,899] ==/!=/===/!==[900,903] name[904,913] )[913,914] name[915,926] .[926,927] name[927,935] =[936,937] name[938,941] .[941,942] name[942,947] ;[947,948] name[949,956] .[956,957] name[957,960] ([960,961] name[961,965] .[965,966] name[966,975] ([975,976] name[976,987] )[987,988] )[988,989] ;[989,990] end=991
```

## parses: tree

```
Program[0,991] sourceType="module"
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
  body[5]: FunctionDeclaration[482,530]
    id: Identifier[491,492] name="f"
    body: BlockStatement[494,530]
      body[0]: VariableDeclaration[495,516] kind="var"
        declarations[0]: VariableDeclarator[499,507]
          id: Identifier[499,500] name="a"
          init: Literal[501,507] value="left" raw="\"left\""
        declarations[1]: VariableDeclarator[508,515]
          id: Identifier[508,509] name="b"
          init: Identifier[510,515] name="right"
      body[1]: ReturnStatement[516,529]
        argument: AssignmentExpression[523,529] operator="+="
          left: Identifier[523,524] name="a"
          right: UpdateExpression[526,529] prefix operator="--"
            argument: Identifier[528,529] name="b"
  body[6]: ExpressionStatement[530,538]
    expression: AssignmentExpression[530,537] operator="="
      left: MemberExpression[530,535]
        object: Identifier[530,533] name="out"
        property: Identifier[534,535] name="f"
      right: Identifier[536,537] name="f"
  body[7]: VariableDeclaration[539,557] kind="var"
    declarations[0]: VariableDeclarator[543,549]
      id: Identifier[543,549] name="result"
    declarations[1]: VariableDeclarator[551,556]
      id: Identifier[551,556] name="error"
  body[8]: TryStatement[558,654]
    block: BlockStatement[562,591]
      body: ExpressionStatement[564,589]
        expression: AssignmentExpression[564,588] operator="="
          left: Identifier[564,570] name="result"
          right: CallExpression[573,588]
            callee: MemberExpression[573,581] computed
              object: Identifier[573,576] name="out"
              property: Literal[577,580] value="f" raw="\"f\""
            arguments: Identifier[582,587] name="value"
    handler: CatchClause[592,654]
      param: Identifier[599,605] name="caught"
      body: BlockStatement[607,654]
        body: ExpressionStatement[609,652]
          expression: AssignmentExpression[609,651] operator="="
            left: Identifier[609,614] name="error"
            right: BinaryExpression[617,651] operator="+"
              left: BinaryExpression[617,634] operator="+"
                left: MemberExpression[617,628]
                  object: Identifier[617,623] name="caught"
                  property: Identifier[624,628] name="name"
                right: Literal[631,634] value=":" raw="\":\""
              right: MemberExpression[637,651]
                object: Identifier[637,643] name="caught"
                property: Identifier[644,651] name="message"
  body[9]: VariableDeclaration[655,714] kind="var"
    declarations: VariableDeclarator[659,713]
      id: Identifier[659,670] name="observation"
      init: ObjectExpression[673,713]
        properties[0]: Property[675,687] kind="init"
          key: Identifier[675,680] name="trace"
          value: Identifier[682,687] name="trace"
        properties[1]: Property[689,711] kind="init"
          key: Identifier[689,695] name="result"
          value: CallExpression[697,711]
            callee: Identifier[697,703] name="serial"
            arguments: Identifier[704,710] name="result"
  body[10]: IfStatement[715,766]
    test: BinaryExpression[719,738] operator="!=="
      left: Identifier[719,724] name="error"
      right: Identifier[729,738] name="undefined"
    consequent: ExpressionStatement[740,766]
      expression: AssignmentExpression[740,765] operator="="
        left: MemberExpression[740,757]
          object: Identifier[740,751] name="observation"
          property: Identifier[752,757] name="error"
        right: Identifier[760,765] name="error"
  body[11]: IfStatement[767,829]
    test: MemberExpression[771,782]
      object: Identifier[771,774] name="out"
      property: Identifier[775,782] name="capture"
    consequent: ExpressionStatement[784,829]
      expression: AssignmentExpression[784,828] operator="="
        left: MemberExpression[784,804]
          object: Identifier[784,795] name="observation"
          property: Identifier[796,804] name="captured"
        right: CallExpression[807,828]
          callee: Identifier[807,813] name="serial"
          arguments: CallExpression[814,827]
            callee: MemberExpression[814,825]
              object: Identifier[814,817] name="out"
              property: Identifier[818,825] name="capture"
  body[12]: IfStatement[830,885]
    test: BinaryExpression[834,847] operator="in"
      left: Literal[834,840] value="seen" raw="\"seen\""
      right: Identifier[844,847] name="out"
    consequent: ExpressionStatement[849,885]
      expression: AssignmentExpression[849,884] operator="="
        left: MemberExpression[849,865]
          object: Identifier[849,860] name="observation"
          property: Identifier[861,865] name="seen"
        right: CallExpression[868,884]
          callee: Identifier[868,874] name="serial"
          arguments: MemberExpression[875,883]
            object: Identifier[875,878] name="out"
            property: Identifier[879,883] name="seen"
  body[13]: IfStatement[886,948]
    test: BinaryExpression[890,913] operator="!=="
      left: MemberExpression[890,899]
        object: Identifier[890,893] name="out"
        property: Identifier[894,899] name="error"
      right: Identifier[904,913] name="undefined"
    consequent: ExpressionStatement[915,948]
      expression: AssignmentExpression[915,947] operator="="
        left: MemberExpression[915,935]
          object: Identifier[915,926] name="observation"
          property: Identifier[927,935] name="tdzError"
        right: MemberExpression[938,947]
          object: Identifier[938,941] name="out"
          property: Identifier[942,947] name="error"
  body[14]: ExpressionStatement[949,990]
    expression: CallExpression[949,989]
      callee: MemberExpression[949,960]
        object: Identifier[949,956] name="console"
        property: Identifier[957,960] name="log"
      arguments: CallExpression[961,988]
        callee: MemberExpression[961,975]
          object: Identifier[961,965] name="JSON"
          property: Identifier[966,975] name="stringify"
        arguments: Identifier[976,987] name="observation"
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
  var a = "left", b = right;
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
var trace=[],out={};function serial(value){return typeof value+":"+String(value)}var value={};Object.defineProperty(value,"valueOf",{get:function(){trace.push("get:valueOf");return function(){trace.push("call:valueOf");return 3}}});Object.defineProperty(globalThis,"right",{configurable:true,get:function(){trace.push("get:right");return value}});function f(){var a="left",b=right;return a+=--b}out.f=f;var result,error;try{result=out["f"](value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==undefined)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==undefined)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":true},"mangle":false}: code

```
var trace=[],out={},result,error;function serial(value){return typeof value+":"+String(value)}var value={};Object.defineProperty(value,"valueOf",{get:function(){trace.push("get:valueOf");return function(){trace.push("call:valueOf");return 3}}});Object.defineProperty(globalThis,"right",{configurable:!0,get:function(){trace.push("get:right");return value}});function f(){var b=right;return"left"+--b}out.f=f;try{result=out.f(value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==void 0)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==void 0)observation.tdzError=out.error;console.log(JSON.stringify(observation));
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
function f(){var a="left",b=right;return a+=--b}out.f=f;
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
