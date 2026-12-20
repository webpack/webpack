## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ,[14,15] name[16,19] =[20,21] {[22,23] }[23,24] ;[24,25] function[26,34] name[35,41] ([41,42] name[42,47] )[47,48] {[49,50] return[51,57] typeof[58,64] name[65,70] +/-[71,72] string[73,76|74,75]=":" +/-[77,78] name[79,85] ([85,86] name[86,91] )[91,92] ;[92,93] }[94,95] var[96,99] name[100,105] =[106,107] {[108,109] }[109,110] ;[110,111] name[112,118] .[118,119] name[119,133] ([133,134] name[134,139] ,[139,140] string[141,150|142,149]="valueOf" ,[150,151] {[152,153] name[158,161] :[161,162] function[163,171] ([172,173] )[173,174] {[175,176] name[185,190] .[190,191] name[191,195] ([195,196] string[196,209|197,208]="get:valueOf" )[209,210] ;[210,211] return[221,227] function[228,236] ([237,238] )[238,239] {[240,241] name[254,259] .[259,260] name[260,264] ([264,265] string[265,279|266,278]="call:valueOf" )[279,280] ;[280,281] throw[294,299] name[300,305] ([305,306] string[306,314|307,313]="coerce" )[314,315] ;[315,316] }[325,326] ;[326,327] }[332,333] }[334,335] )[335,336] ;[336,337] name[338,344] .[344,345] name[345,359] ([359,360] name[360,370] ,[370,371] string[372,379|373,378]="right" ,[379,380] {[381,382] name[387,399] :[399,400] true[401,405] ,[405,406] name[411,414] :[414,415] function[416,424] ([425,426] )[426,427] {[428,429] name[438,443] .[443,444] name[444,448] ([448,449] string[449,460|450,459]="get:right" )[460,461] ;[461,462] return[471,477] name[478,483] ;[483,484] }[489,490] }[491,492] )[492,493] ;[493,494] function[495,503] name[504,505] ([505,506] name[506,507] )[507,508] {[508,509] var[509,512] name[513,514] =[514,515] num[515,516] ;[516,517] return[517,523] name[524,525] _=[525,527] name[527,528] }[528,529] name[529,532] .[532,533] name[533,534] =[534,535] name[535,536] ;[536,537] var[538,541] name[542,548] ,[548,549] name[550,555] ;[555,556] try[557,560] {[561,562] name[563,569] =[570,571] name[572,575] [[575,576] string[576,579|577,578]="f" ][579,580] ([580,581] name[581,586] )[586,587] ;[587,588] }[589,590] catch[591,596] ([597,598] name[598,604] )[604,605] {[606,607] name[608,613] =[614,615] name[616,622] .[622,623] name[623,627] +/-[628,629] string[630,633|631,632]=":" +/-[634,635] name[636,642] .[642,643] name[643,650] ;[650,651] }[652,653] var[654,657] name[658,669] =[670,671] {[672,673] name[674,679] :[679,680] name[681,686] ,[686,687] name[688,694] :[694,695] name[696,702] ([702,703] name[703,709] )[709,710] }[711,712] ;[712,713] if[714,716] ([717,718] name[718,723] ==/!=/===/!==[724,727] name[728,737] )[737,738] name[739,750] .[750,751] name[751,756] =[757,758] name[759,764] ;[764,765] if[766,768] ([769,770] name[770,773] .[773,774] name[774,781] )[781,782] name[783,794] .[794,795] name[795,803] =[804,805] name[806,812] ([812,813] name[813,816] .[816,817] name[817,824] ([824,825] )[825,826] )[826,827] ;[827,828] if[829,831] ([832,833] string[833,839|834,838]="seen" in[840,842] name[843,846] )[846,847] name[848,859] .[859,860] name[860,864] =[865,866] name[867,873] ([873,874] name[874,877] .[877,878] name[878,882] )[882,883] ;[883,884] if[885,887] ([888,889] name[889,892] .[892,893] name[893,898] ==/!=/===/!==[899,902] name[903,912] )[912,913] name[914,925] .[925,926] name[926,934] =[935,936] name[937,940] .[940,941] name[941,946] ;[946,947] name[948,955] .[955,956] name[956,959] ([959,960] name[960,964] .[964,965] name[965,974] ([974,975] name[975,986] )[986,987] )[987,988] ;[988,989] end=990
```

## parses: tree

```
Program[0,990] sourceType="module"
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
  body[3]: ExpressionStatement[112,337]
    expression: CallExpression[112,336]
      callee: MemberExpression[112,133]
        object: Identifier[112,118] name="Object"
        property: Identifier[119,133] name="defineProperty"
      arguments[0]: Identifier[134,139] name="value"
      arguments[1]: Literal[141,150] value="valueOf" raw="\"valueOf\""
      arguments[2]: ObjectExpression[152,335]
        properties: Property[158,333] kind="init"
          key: Identifier[158,161] name="get"
          value: FunctionExpression[163,333]
            body: BlockStatement[175,333]
              body[0]: ExpressionStatement[185,211]
                expression: CallExpression[185,210]
                  callee: MemberExpression[185,195]
                    object: Identifier[185,190] name="trace"
                    property: Identifier[191,195] name="push"
                  arguments: Literal[196,209] value="get:valueOf" raw="\"get:valueOf\""
              body[1]: ReturnStatement[221,327]
                argument: FunctionExpression[228,326]
                  body: BlockStatement[240,326]
                    body[0]: ExpressionStatement[254,281]
                      expression: CallExpression[254,280]
                        callee: MemberExpression[254,264]
                          object: Identifier[254,259] name="trace"
                          property: Identifier[260,264] name="push"
                        arguments: Literal[265,279] value="call:valueOf" raw="\"call:valueOf\""
                    body[1]: ThrowStatement[294,316]
                      argument: CallExpression[300,315]
                        callee: Identifier[300,305] name="Error"
                        arguments: Literal[306,314] value="coerce" raw="\"coerce\""
  body[4]: ExpressionStatement[338,494]
    expression: CallExpression[338,493]
      callee: MemberExpression[338,359]
        object: Identifier[338,344] name="Object"
        property: Identifier[345,359] name="defineProperty"
      arguments[0]: Identifier[360,370] name="globalThis"
      arguments[1]: Literal[372,379] value="right" raw="\"right\""
      arguments[2]: ObjectExpression[381,492]
        properties[0]: Property[387,405] kind="init"
          key: Identifier[387,399] name="configurable"
          value: Literal[401,405] value=true raw="true"
        properties[1]: Property[411,490] kind="init"
          key: Identifier[411,414] name="get"
          value: FunctionExpression[416,490]
            body: BlockStatement[428,490]
              body[0]: ExpressionStatement[438,462]
                expression: CallExpression[438,461]
                  callee: MemberExpression[438,448]
                    object: Identifier[438,443] name="trace"
                    property: Identifier[444,448] name="push"
                  arguments: Literal[449,460] value="get:right" raw="\"get:right\""
              body[1]: ReturnStatement[471,484]
                argument: Identifier[478,483] name="value"
  body[5]: FunctionDeclaration[495,529]
    id: Identifier[504,505] name="f"
    params: Identifier[506,507] name="b"
    body: BlockStatement[508,529]
      body[0]: VariableDeclaration[509,517] kind="var"
        declarations: VariableDeclarator[513,516]
          id: Identifier[513,514] name="a"
          init: Literal[515,516] value=5 raw="5"
      body[1]: ReturnStatement[517,528]
        argument: AssignmentExpression[524,528] operator="+="
          left: Identifier[524,525] name="a"
          right: Identifier[527,528] name="b"
  body[6]: ExpressionStatement[529,537]
    expression: AssignmentExpression[529,536] operator="="
      left: MemberExpression[529,534]
        object: Identifier[529,532] name="out"
        property: Identifier[533,534] name="f"
      right: Identifier[535,536] name="f"
  body[7]: VariableDeclaration[538,556] kind="var"
    declarations[0]: VariableDeclarator[542,548]
      id: Identifier[542,548] name="result"
    declarations[1]: VariableDeclarator[550,555]
      id: Identifier[550,555] name="error"
  body[8]: TryStatement[557,653]
    block: BlockStatement[561,590]
      body: ExpressionStatement[563,588]
        expression: AssignmentExpression[563,587] operator="="
          left: Identifier[563,569] name="result"
          right: CallExpression[572,587]
            callee: MemberExpression[572,580] computed
              object: Identifier[572,575] name="out"
              property: Literal[576,579] value="f" raw="\"f\""
            arguments: Identifier[581,586] name="value"
    handler: CatchClause[591,653]
      param: Identifier[598,604] name="caught"
      body: BlockStatement[606,653]
        body: ExpressionStatement[608,651]
          expression: AssignmentExpression[608,650] operator="="
            left: Identifier[608,613] name="error"
            right: BinaryExpression[616,650] operator="+"
              left: BinaryExpression[616,633] operator="+"
                left: MemberExpression[616,627]
                  object: Identifier[616,622] name="caught"
                  property: Identifier[623,627] name="name"
                right: Literal[630,633] value=":" raw="\":\""
              right: MemberExpression[636,650]
                object: Identifier[636,642] name="caught"
                property: Identifier[643,650] name="message"
  body[9]: VariableDeclaration[654,713] kind="var"
    declarations: VariableDeclarator[658,712]
      id: Identifier[658,669] name="observation"
      init: ObjectExpression[672,712]
        properties[0]: Property[674,686] kind="init"
          key: Identifier[674,679] name="trace"
          value: Identifier[681,686] name="trace"
        properties[1]: Property[688,710] kind="init"
          key: Identifier[688,694] name="result"
          value: CallExpression[696,710]
            callee: Identifier[696,702] name="serial"
            arguments: Identifier[703,709] name="result"
  body[10]: IfStatement[714,765]
    test: BinaryExpression[718,737] operator="!=="
      left: Identifier[718,723] name="error"
      right: Identifier[728,737] name="undefined"
    consequent: ExpressionStatement[739,765]
      expression: AssignmentExpression[739,764] operator="="
        left: MemberExpression[739,756]
          object: Identifier[739,750] name="observation"
          property: Identifier[751,756] name="error"
        right: Identifier[759,764] name="error"
  body[11]: IfStatement[766,828]
    test: MemberExpression[770,781]
      object: Identifier[770,773] name="out"
      property: Identifier[774,781] name="capture"
    consequent: ExpressionStatement[783,828]
      expression: AssignmentExpression[783,827] operator="="
        left: MemberExpression[783,803]
          object: Identifier[783,794] name="observation"
          property: Identifier[795,803] name="captured"
        right: CallExpression[806,827]
          callee: Identifier[806,812] name="serial"
          arguments: CallExpression[813,826]
            callee: MemberExpression[813,824]
              object: Identifier[813,816] name="out"
              property: Identifier[817,824] name="capture"
  body[12]: IfStatement[829,884]
    test: BinaryExpression[833,846] operator="in"
      left: Literal[833,839] value="seen" raw="\"seen\""
      right: Identifier[843,846] name="out"
    consequent: ExpressionStatement[848,884]
      expression: AssignmentExpression[848,883] operator="="
        left: MemberExpression[848,864]
          object: Identifier[848,859] name="observation"
          property: Identifier[860,864] name="seen"
        right: CallExpression[867,883]
          callee: Identifier[867,873] name="serial"
          arguments: MemberExpression[874,882]
            object: Identifier[874,877] name="out"
            property: Identifier[878,882] name="seen"
  body[13]: IfStatement[885,947]
    test: BinaryExpression[889,912] operator="!=="
      left: MemberExpression[889,898]
        object: Identifier[889,892] name="out"
        property: Identifier[893,898] name="error"
      right: Identifier[903,912] name="undefined"
    consequent: ExpressionStatement[914,947]
      expression: AssignmentExpression[914,946] operator="="
        left: MemberExpression[914,934]
          object: Identifier[914,925] name="observation"
          property: Identifier[926,934] name="tdzError"
        right: MemberExpression[937,946]
          object: Identifier[937,940] name="out"
          property: Identifier[941,946] name="error"
  body[14]: ExpressionStatement[948,989]
    expression: CallExpression[948,988]
      callee: MemberExpression[948,959]
        object: Identifier[948,955] name="console"
        property: Identifier[956,959] name="log"
      arguments: CallExpression[960,987]
        callee: MemberExpression[960,974]
          object: Identifier[960,964] name="JSON"
          property: Identifier[965,974] name="stringify"
        arguments: Identifier[975,986] name="observation"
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
        throw Error("coerce");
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
  return a += b;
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
var trace=[],out={};function serial(value){return typeof value+":"+String(value)}var value={};Object.defineProperty(value,"valueOf",{get:function(){trace.push("get:valueOf");return function(){trace.push("call:valueOf");throw Error("coerce")}}});Object.defineProperty(globalThis,"right",{configurable:true,get:function(){trace.push("get:right");return value}});function f(b){var a=5;return a+=b}out.f=f;var result,error;try{result=out["f"](value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==undefined)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==undefined)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":true},"mangle":false}: code

```
var trace=[],out={},result,error;function serial(value){return typeof value+":"+String(value)}var value={};Object.defineProperty(value,"valueOf",{get:function(){trace.push("get:valueOf");return function(){trace.push("call:valueOf");throw Error("coerce")}}});Object.defineProperty(globalThis,"right",{configurable:!0,get:function(){trace.push("get:right");return value}});function f(b){return 5+b}out.f=f;try{result=out.f(value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==void 0)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==void 0)observation.tdzError=out.error;console.log(JSON.stringify(observation));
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
            throw Error("coerce");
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
function f(b){var a=5;return a+=b}out.f=f;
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
