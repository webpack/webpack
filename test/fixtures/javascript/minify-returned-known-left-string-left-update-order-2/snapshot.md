## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ,[14,15] name[16,19] =[20,21] {[22,23] }[23,24] ;[24,25] function[26,34] name[35,41] ([41,42] name[42,47] )[47,48] {[49,50] return[51,57] typeof[58,64] name[65,70] +/-[71,72] string[73,76|74,75]=":" +/-[77,78] name[79,85] ([85,86] name[86,91] )[91,92] ;[92,93] }[94,95] var[96,99] name[100,105] =[106,107] {[108,109] }[109,110] ;[110,111] name[112,118] .[118,119] name[119,133] ([133,134] name[134,139] ,[139,140] string[141,150|142,149]="valueOf" ,[150,151] {[152,153] name[158,161] :[161,162] function[163,171] ([172,173] )[173,174] {[175,176] name[185,190] .[190,191] name[191,195] ([195,196] string[196,209|197,208]="get:valueOf" )[209,210] ;[210,211] return[221,227] function[228,236] ([237,238] )[238,239] {[240,241] name[254,259] .[259,260] name[260,264] ([264,265] string[265,279|266,278]="call:valueOf" )[279,280] ;[280,281] throw[294,299] name[300,305] ([305,306] string[306,314|307,313]="coerce" )[314,315] ;[315,316] }[325,326] ;[326,327] }[332,333] }[334,335] )[335,336] ;[336,337] name[338,344] .[344,345] name[345,359] ([359,360] name[360,370] ,[370,371] string[372,379|373,378]="right" ,[379,380] {[381,382] name[387,399] :[399,400] true[401,405] ,[405,406] name[411,414] :[414,415] function[416,424] ([425,426] )[426,427] {[428,429] name[438,443] .[443,444] name[444,448] ([448,449] string[449,460|450,459]="get:right" )[460,461] ;[461,462] return[471,477] name[478,483] ;[483,484] }[489,490] }[491,492] )[492,493] ;[493,494] function[495,503] name[504,505] ([505,506] )[506,507] {[507,508] var[508,511] name[512,513] =[513,514] string[514,520|515,519]="left" ,[520,521] name[521,522] =[522,523] name[523,528] ;[528,529] return[529,535] name[536,537] _=[537,539] ++/--[539,541] name[541,542] }[542,543] name[543,546] .[546,547] name[547,548] =[548,549] name[549,550] ;[550,551] var[552,555] name[556,562] ,[562,563] name[564,569] ;[569,570] try[571,574] {[575,576] name[577,583] =[584,585] name[586,589] [[589,590] string[590,593|591,592]="f" ][593,594] ([594,595] name[595,600] )[600,601] ;[601,602] }[603,604] catch[605,610] ([611,612] name[612,618] )[618,619] {[620,621] name[622,627] =[628,629] name[630,636] .[636,637] name[637,641] +/-[642,643] string[644,647|645,646]=":" +/-[648,649] name[650,656] .[656,657] name[657,664] ;[664,665] }[666,667] var[668,671] name[672,683] =[684,685] {[686,687] name[688,693] :[693,694] name[695,700] ,[700,701] name[702,708] :[708,709] name[710,716] ([716,717] name[717,723] )[723,724] }[725,726] ;[726,727] if[728,730] ([731,732] name[732,737] ==/!=/===/!==[738,741] name[742,751] )[751,752] name[753,764] .[764,765] name[765,770] =[771,772] name[773,778] ;[778,779] if[780,782] ([783,784] name[784,787] .[787,788] name[788,795] )[795,796] name[797,808] .[808,809] name[809,817] =[818,819] name[820,826] ([826,827] name[827,830] .[830,831] name[831,838] ([838,839] )[839,840] )[840,841] ;[841,842] if[843,845] ([846,847] string[847,853|848,852]="seen" in[854,856] name[857,860] )[860,861] name[862,873] .[873,874] name[874,878] =[879,880] name[881,887] ([887,888] name[888,891] .[891,892] name[892,896] )[896,897] ;[897,898] if[899,901] ([902,903] name[903,906] .[906,907] name[907,912] ==/!=/===/!==[913,916] name[917,926] )[926,927] name[928,939] .[939,940] name[940,948] =[949,950] name[951,954] .[954,955] name[955,960] ;[960,961] name[962,969] .[969,970] name[970,973] ([973,974] name[974,978] .[978,979] name[979,988] ([988,989] name[989,1000] )[1000,1001] )[1001,1002] ;[1002,1003] end=1004
```

## parses: tree

```
Program[0,1004] sourceType="module"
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
  body[5]: FunctionDeclaration[495,543]
    id: Identifier[504,505] name="f"
    body: BlockStatement[507,543]
      body[0]: VariableDeclaration[508,529] kind="var"
        declarations[0]: VariableDeclarator[512,520]
          id: Identifier[512,513] name="a"
          init: Literal[514,520] value="left" raw="\"left\""
        declarations[1]: VariableDeclarator[521,528]
          id: Identifier[521,522] name="b"
          init: Identifier[523,528] name="right"
      body[1]: ReturnStatement[529,542]
        argument: AssignmentExpression[536,542] operator="+="
          left: Identifier[536,537] name="a"
          right: UpdateExpression[539,542] prefix operator="--"
            argument: Identifier[541,542] name="b"
  body[6]: ExpressionStatement[543,551]
    expression: AssignmentExpression[543,550] operator="="
      left: MemberExpression[543,548]
        object: Identifier[543,546] name="out"
        property: Identifier[547,548] name="f"
      right: Identifier[549,550] name="f"
  body[7]: VariableDeclaration[552,570] kind="var"
    declarations[0]: VariableDeclarator[556,562]
      id: Identifier[556,562] name="result"
    declarations[1]: VariableDeclarator[564,569]
      id: Identifier[564,569] name="error"
  body[8]: TryStatement[571,667]
    block: BlockStatement[575,604]
      body: ExpressionStatement[577,602]
        expression: AssignmentExpression[577,601] operator="="
          left: Identifier[577,583] name="result"
          right: CallExpression[586,601]
            callee: MemberExpression[586,594] computed
              object: Identifier[586,589] name="out"
              property: Literal[590,593] value="f" raw="\"f\""
            arguments: Identifier[595,600] name="value"
    handler: CatchClause[605,667]
      param: Identifier[612,618] name="caught"
      body: BlockStatement[620,667]
        body: ExpressionStatement[622,665]
          expression: AssignmentExpression[622,664] operator="="
            left: Identifier[622,627] name="error"
            right: BinaryExpression[630,664] operator="+"
              left: BinaryExpression[630,647] operator="+"
                left: MemberExpression[630,641]
                  object: Identifier[630,636] name="caught"
                  property: Identifier[637,641] name="name"
                right: Literal[644,647] value=":" raw="\":\""
              right: MemberExpression[650,664]
                object: Identifier[650,656] name="caught"
                property: Identifier[657,664] name="message"
  body[9]: VariableDeclaration[668,727] kind="var"
    declarations: VariableDeclarator[672,726]
      id: Identifier[672,683] name="observation"
      init: ObjectExpression[686,726]
        properties[0]: Property[688,700] kind="init"
          key: Identifier[688,693] name="trace"
          value: Identifier[695,700] name="trace"
        properties[1]: Property[702,724] kind="init"
          key: Identifier[702,708] name="result"
          value: CallExpression[710,724]
            callee: Identifier[710,716] name="serial"
            arguments: Identifier[717,723] name="result"
  body[10]: IfStatement[728,779]
    test: BinaryExpression[732,751] operator="!=="
      left: Identifier[732,737] name="error"
      right: Identifier[742,751] name="undefined"
    consequent: ExpressionStatement[753,779]
      expression: AssignmentExpression[753,778] operator="="
        left: MemberExpression[753,770]
          object: Identifier[753,764] name="observation"
          property: Identifier[765,770] name="error"
        right: Identifier[773,778] name="error"
  body[11]: IfStatement[780,842]
    test: MemberExpression[784,795]
      object: Identifier[784,787] name="out"
      property: Identifier[788,795] name="capture"
    consequent: ExpressionStatement[797,842]
      expression: AssignmentExpression[797,841] operator="="
        left: MemberExpression[797,817]
          object: Identifier[797,808] name="observation"
          property: Identifier[809,817] name="captured"
        right: CallExpression[820,841]
          callee: Identifier[820,826] name="serial"
          arguments: CallExpression[827,840]
            callee: MemberExpression[827,838]
              object: Identifier[827,830] name="out"
              property: Identifier[831,838] name="capture"
  body[12]: IfStatement[843,898]
    test: BinaryExpression[847,860] operator="in"
      left: Literal[847,853] value="seen" raw="\"seen\""
      right: Identifier[857,860] name="out"
    consequent: ExpressionStatement[862,898]
      expression: AssignmentExpression[862,897] operator="="
        left: MemberExpression[862,878]
          object: Identifier[862,873] name="observation"
          property: Identifier[874,878] name="seen"
        right: CallExpression[881,897]
          callee: Identifier[881,887] name="serial"
          arguments: MemberExpression[888,896]
            object: Identifier[888,891] name="out"
            property: Identifier[892,896] name="seen"
  body[13]: IfStatement[899,961]
    test: BinaryExpression[903,926] operator="!=="
      left: MemberExpression[903,912]
        object: Identifier[903,906] name="out"
        property: Identifier[907,912] name="error"
      right: Identifier[917,926] name="undefined"
    consequent: ExpressionStatement[928,961]
      expression: AssignmentExpression[928,960] operator="="
        left: MemberExpression[928,948]
          object: Identifier[928,939] name="observation"
          property: Identifier[940,948] name="tdzError"
        right: MemberExpression[951,960]
          object: Identifier[951,954] name="out"
          property: Identifier[955,960] name="error"
  body[14]: ExpressionStatement[962,1003]
    expression: CallExpression[962,1002]
      callee: MemberExpression[962,973]
        object: Identifier[962,969] name="console"
        property: Identifier[970,973] name="log"
      arguments: CallExpression[974,1001]
        callee: MemberExpression[974,988]
          object: Identifier[974,978] name="JSON"
          property: Identifier[979,988] name="stringify"
        arguments: Identifier[989,1000] name="observation"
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
var trace=[],out={};function serial(value){return typeof value+":"+String(value)}var value={};Object.defineProperty(value,"valueOf",{get:function(){trace.push("get:valueOf");return function(){trace.push("call:valueOf");throw Error("coerce")}}});Object.defineProperty(globalThis,"right",{configurable:true,get:function(){trace.push("get:right");return value}});function f(){var a="left",b=right;return a+=--b}out.f=f;var result,error;try{result=out["f"](value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==undefined)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==undefined)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":true},"mangle":false}: code

```
var trace=[],out={},result,error;function serial(value){return typeof value+":"+String(value)}var value={};Object.defineProperty(value,"valueOf",{get:function(){trace.push("get:valueOf");return function(){trace.push("call:valueOf");throw Error("coerce")}}});Object.defineProperty(globalThis,"right",{configurable:!0,get:function(){trace.push("get:right");return value}});function f(){var b=right;return"left"+--b}out.f=f;try{result=out.f(value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==void 0)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==void 0)observation.tdzError=out.error;console.log(JSON.stringify(observation));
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
