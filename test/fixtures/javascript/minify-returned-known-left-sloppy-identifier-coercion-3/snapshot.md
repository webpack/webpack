## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ,[14,15] name[16,19] =[20,21] {[22,23] }[23,24] ;[24,25] function[26,34] name[35,41] ([41,42] name[42,47] )[47,48] {[49,50] return[51,57] typeof[58,64] name[65,70] +/-[71,72] string[73,76|74,75]=":" +/-[77,78] name[79,85] ([85,86] name[86,91] )[91,92] ;[92,93] }[94,95] var[96,99] name[100,105] =[106,107] {[108,109] }[109,110] ;[110,111] name[112,118] .[118,119] name[119,133] ([133,134] name[134,139] ,[139,140] string[141,150|142,149]="valueOf" ,[150,151] {[152,153] name[158,161] :[161,162] function[163,171] ([172,173] )[173,174] {[175,176] name[185,190] .[190,191] name[191,195] ([195,196] string[196,209|197,208]="get:valueOf" )[209,210] ;[210,211] return[221,227] function[228,236] ([237,238] )[238,239] {[240,241] name[254,259] .[259,260] name[260,264] ([264,265] string[265,279|266,278]="call:valueOf" )[279,280] ;[280,281] return[294,300] num[301,302] ;[302,303] }[312,313] ;[313,314] }[319,320] }[321,322] )[322,323] ;[323,324] name[325,331] .[331,332] name[332,346] ([346,347] name[347,357] ,[357,358] string[359,366|360,365]="right" ,[366,367] {[368,369] name[374,386] :[386,387] true[388,392] ,[392,393] name[398,401] :[401,402] function[403,411] ([412,413] )[413,414] {[415,416] name[425,430] .[430,431] name[431,435] ([435,436] string[436,447|437,446]="get:right" )[447,448] ;[448,449] return[458,464] name[465,470] ;[470,471] }[476,477] }[478,479] )[479,480] ;[480,481] function[482,490] name[491,492] ([492,493] name[493,494] )[494,495] {[495,496] var[496,499] name[500,501] =[501,502] num[502,503] ;[503,504] return[504,510] name[511,512] _=[512,514] name[514,515] }[515,516] name[516,519] .[519,520] name[520,521] =[521,522] name[522,523] ;[523,524] var[525,528] name[529,535] ,[535,536] name[537,542] ;[542,543] try[544,547] {[548,549] name[550,556] =[557,558] name[559,562] [[562,563] string[563,566|564,565]="f" ][566,567] ([567,568] name[568,573] )[573,574] ;[574,575] }[576,577] catch[578,583] ([584,585] name[585,591] )[591,592] {[593,594] name[595,600] =[601,602] name[603,609] .[609,610] name[610,614] +/-[615,616] string[617,620|618,619]=":" +/-[621,622] name[623,629] .[629,630] name[630,637] ;[637,638] }[639,640] var[641,644] name[645,656] =[657,658] {[659,660] name[661,666] :[666,667] name[668,673] ,[673,674] name[675,681] :[681,682] name[683,689] ([689,690] name[690,696] )[696,697] }[698,699] ;[699,700] if[701,703] ([704,705] name[705,710] ==/!=/===/!==[711,714] name[715,724] )[724,725] name[726,737] .[737,738] name[738,743] =[744,745] name[746,751] ;[751,752] if[753,755] ([756,757] name[757,760] .[760,761] name[761,768] )[768,769] name[770,781] .[781,782] name[782,790] =[791,792] name[793,799] ([799,800] name[800,803] .[803,804] name[804,811] ([811,812] )[812,813] )[813,814] ;[814,815] if[816,818] ([819,820] string[820,826|821,825]="seen" in[827,829] name[830,833] )[833,834] name[835,846] .[846,847] name[847,851] =[852,853] name[854,860] ([860,861] name[861,864] .[864,865] name[865,869] )[869,870] ;[870,871] if[872,874] ([875,876] name[876,879] .[879,880] name[880,885] ==/!=/===/!==[886,889] name[890,899] )[899,900] name[901,912] .[912,913] name[913,921] =[922,923] name[924,927] .[927,928] name[928,933] ;[933,934] name[935,942] .[942,943] name[943,946] ([946,947] name[947,951] .[951,952] name[952,961] ([961,962] name[962,973] )[973,974] )[974,975] ;[975,976] end=977
```

## parses: tree

```
Program[0,977] sourceType="module"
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
  body[5]: FunctionDeclaration[482,516]
    id: Identifier[491,492] name="f"
    params: Identifier[493,494] name="b"
    body: BlockStatement[495,516]
      body[0]: VariableDeclaration[496,504] kind="var"
        declarations: VariableDeclarator[500,503]
          id: Identifier[500,501] name="a"
          init: Literal[502,503] value=5 raw="5"
      body[1]: ReturnStatement[504,515]
        argument: AssignmentExpression[511,515] operator="+="
          left: Identifier[511,512] name="a"
          right: Identifier[514,515] name="b"
  body[6]: ExpressionStatement[516,524]
    expression: AssignmentExpression[516,523] operator="="
      left: MemberExpression[516,521]
        object: Identifier[516,519] name="out"
        property: Identifier[520,521] name="f"
      right: Identifier[522,523] name="f"
  body[7]: VariableDeclaration[525,543] kind="var"
    declarations[0]: VariableDeclarator[529,535]
      id: Identifier[529,535] name="result"
    declarations[1]: VariableDeclarator[537,542]
      id: Identifier[537,542] name="error"
  body[8]: TryStatement[544,640]
    block: BlockStatement[548,577]
      body: ExpressionStatement[550,575]
        expression: AssignmentExpression[550,574] operator="="
          left: Identifier[550,556] name="result"
          right: CallExpression[559,574]
            callee: MemberExpression[559,567] computed
              object: Identifier[559,562] name="out"
              property: Literal[563,566] value="f" raw="\"f\""
            arguments: Identifier[568,573] name="value"
    handler: CatchClause[578,640]
      param: Identifier[585,591] name="caught"
      body: BlockStatement[593,640]
        body: ExpressionStatement[595,638]
          expression: AssignmentExpression[595,637] operator="="
            left: Identifier[595,600] name="error"
            right: BinaryExpression[603,637] operator="+"
              left: BinaryExpression[603,620] operator="+"
                left: MemberExpression[603,614]
                  object: Identifier[603,609] name="caught"
                  property: Identifier[610,614] name="name"
                right: Literal[617,620] value=":" raw="\":\""
              right: MemberExpression[623,637]
                object: Identifier[623,629] name="caught"
                property: Identifier[630,637] name="message"
  body[9]: VariableDeclaration[641,700] kind="var"
    declarations: VariableDeclarator[645,699]
      id: Identifier[645,656] name="observation"
      init: ObjectExpression[659,699]
        properties[0]: Property[661,673] kind="init"
          key: Identifier[661,666] name="trace"
          value: Identifier[668,673] name="trace"
        properties[1]: Property[675,697] kind="init"
          key: Identifier[675,681] name="result"
          value: CallExpression[683,697]
            callee: Identifier[683,689] name="serial"
            arguments: Identifier[690,696] name="result"
  body[10]: IfStatement[701,752]
    test: BinaryExpression[705,724] operator="!=="
      left: Identifier[705,710] name="error"
      right: Identifier[715,724] name="undefined"
    consequent: ExpressionStatement[726,752]
      expression: AssignmentExpression[726,751] operator="="
        left: MemberExpression[726,743]
          object: Identifier[726,737] name="observation"
          property: Identifier[738,743] name="error"
        right: Identifier[746,751] name="error"
  body[11]: IfStatement[753,815]
    test: MemberExpression[757,768]
      object: Identifier[757,760] name="out"
      property: Identifier[761,768] name="capture"
    consequent: ExpressionStatement[770,815]
      expression: AssignmentExpression[770,814] operator="="
        left: MemberExpression[770,790]
          object: Identifier[770,781] name="observation"
          property: Identifier[782,790] name="captured"
        right: CallExpression[793,814]
          callee: Identifier[793,799] name="serial"
          arguments: CallExpression[800,813]
            callee: MemberExpression[800,811]
              object: Identifier[800,803] name="out"
              property: Identifier[804,811] name="capture"
  body[12]: IfStatement[816,871]
    test: BinaryExpression[820,833] operator="in"
      left: Literal[820,826] value="seen" raw="\"seen\""
      right: Identifier[830,833] name="out"
    consequent: ExpressionStatement[835,871]
      expression: AssignmentExpression[835,870] operator="="
        left: MemberExpression[835,851]
          object: Identifier[835,846] name="observation"
          property: Identifier[847,851] name="seen"
        right: CallExpression[854,870]
          callee: Identifier[854,860] name="serial"
          arguments: MemberExpression[861,869]
            object: Identifier[861,864] name="out"
            property: Identifier[865,869] name="seen"
  body[13]: IfStatement[872,934]
    test: BinaryExpression[876,899] operator="!=="
      left: MemberExpression[876,885]
        object: Identifier[876,879] name="out"
        property: Identifier[880,885] name="error"
      right: Identifier[890,899] name="undefined"
    consequent: ExpressionStatement[901,934]
      expression: AssignmentExpression[901,933] operator="="
        left: MemberExpression[901,921]
          object: Identifier[901,912] name="observation"
          property: Identifier[913,921] name="tdzError"
        right: MemberExpression[924,933]
          object: Identifier[924,927] name="out"
          property: Identifier[928,933] name="error"
  body[14]: ExpressionStatement[935,976]
    expression: CallExpression[935,975]
      callee: MemberExpression[935,946]
        object: Identifier[935,942] name="console"
        property: Identifier[943,946] name="log"
      arguments: CallExpression[947,974]
        callee: MemberExpression[947,961]
          object: Identifier[947,951] name="JSON"
          property: Identifier[952,961] name="stringify"
        arguments: Identifier[962,973] name="observation"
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
var trace=[],out={};function serial(value){return typeof value+":"+String(value)}var value={};Object.defineProperty(value,"valueOf",{get:function(){trace.push("get:valueOf");return function(){trace.push("call:valueOf");return 3}}});Object.defineProperty(globalThis,"right",{configurable:true,get:function(){trace.push("get:right");return value}});function f(b){var a=5;return a+=b}out.f=f;var result,error;try{result=out["f"](value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==undefined)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==undefined)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":true},"mangle":false}: code

```
var trace=[],out={},result,error;function serial(value){return typeof value+":"+String(value)}var value={};Object.defineProperty(value,"valueOf",{get:function(){trace.push("get:valueOf");return function(){trace.push("call:valueOf");return 3}}});Object.defineProperty(globalThis,"right",{configurable:!0,get:function(){trace.push("get:right");return value}});function f(b){return 5+b}out.f=f;try{result=out.f(value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==void 0)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==void 0)observation.tdzError=out.error;console.log(JSON.stringify(observation));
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
