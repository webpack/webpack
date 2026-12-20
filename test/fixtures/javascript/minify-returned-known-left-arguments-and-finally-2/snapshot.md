## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ,[14,15] name[16,19] =[20,21] {[22,23] }[23,24] ;[24,25] function[26,34] name[35,41] ([41,42] name[42,47] )[47,48] {[49,50] return[51,57] typeof[58,64] name[65,70] +/-[71,72] string[73,76|74,75]=":" +/-[77,78] name[79,85] ([85,86] name[86,91] )[91,92] ;[92,93] }[94,95] var[96,99] name[100,105] =[106,107] num[108,109] ;[109,110] name[111,117] .[117,118] name[118,132] ([132,133] name[133,143] ,[143,144] string[145,152|146,151]="right" ,[152,153] {[154,155] name[160,172] :[172,173] true[174,178] ,[178,179] name[184,187] :[187,188] function[189,197] ([198,199] )[199,200] {[201,202] name[211,216] .[216,217] name[217,221] ([221,222] string[222,233|223,232]="get:right" )[233,234] ;[234,235] return[244,250] name[251,256] ;[256,257] }[262,263] }[264,265] )[265,266] ;[266,267] function[268,276] name[277,281] ([281,282] name[282,283] )[283,284] {[284,285] var[285,288] name[289,290] =[290,291] num[291,292] ;[292,293] name[293,302] [[302,303] num[303,304] ][304,305] =[305,306] num[306,307] ;[307,308] return[308,314] name[315,316] _=[316,318] name[318,319] }[319,320] function[320,328] name[329,332] ([332,333] name[333,334] )[334,335] {[335,336] var[336,339] name[340,341] =[341,342] num[342,343] ;[343,344] try[344,347] {[347,348] return[348,354] name[355,356] _=[356,358] name[358,359] }[359,360] finally[360,367] {[367,368] name[368,371] .[371,372] name[372,376] =[376,377] name[377,378] }[378,379] }[379,380] name[380,383] .[383,384] name[384,388] =[388,389] name[389,393] ;[393,394] name[394,397] .[397,398] name[398,401] =[401,402] name[402,405] ;[405,406] var[407,410] name[411,417] ,[417,418] name[419,424] ;[424,425] try[426,429] {[430,431] name[432,438] =[439,440] name[441,444] [[444,445] string[445,450|446,449]="fin" ][450,451] ([451,452] name[452,457] )[457,458] ;[458,459] }[460,461] catch[462,467] ([468,469] name[469,475] )[475,476] {[477,478] name[479,484] =[485,486] name[487,493] .[493,494] name[494,498] +/-[499,500] string[501,504|502,503]=":" +/-[505,506] name[507,513] .[513,514] name[514,521] ;[521,522] }[523,524] var[525,528] name[529,540] =[541,542] {[543,544] name[545,550] :[550,551] name[552,557] ,[557,558] name[559,565] :[565,566] name[567,573] ([573,574] name[574,580] )[580,581] }[582,583] ;[583,584] if[585,587] ([588,589] name[589,594] ==/!=/===/!==[595,598] name[599,608] )[608,609] name[610,621] .[621,622] name[622,627] =[628,629] name[630,635] ;[635,636] if[637,639] ([640,641] name[641,644] .[644,645] name[645,652] )[652,653] name[654,665] .[665,666] name[666,674] =[675,676] name[677,683] ([683,684] name[684,687] .[687,688] name[688,695] ([695,696] )[696,697] )[697,698] ;[698,699] if[700,702] ([703,704] string[704,710|705,709]="seen" in[711,713] name[714,717] )[717,718] name[719,730] .[730,731] name[731,735] =[736,737] name[738,744] ([744,745] name[745,748] .[748,749] name[749,753] )[753,754] ;[754,755] if[756,758] ([759,760] name[760,763] .[763,764] name[764,769] ==/!=/===/!==[770,773] name[774,783] )[783,784] name[785,796] .[796,797] name[797,805] =[806,807] name[808,811] .[811,812] name[812,817] ;[817,818] name[819,826] .[826,827] name[827,830] ([830,831] name[831,835] .[835,836] name[836,845] ([845,846] name[846,857] )[857,858] )[858,859] ;[859,860] end=861
```

## parses: tree

```
Program[0,861] sourceType="module"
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
  body[2]: VariableDeclaration[96,110] kind="var"
    declarations: VariableDeclarator[100,109]
      id: Identifier[100,105] name="value"
      init: Literal[108,109] value=2 raw="2"
  body[3]: ExpressionStatement[111,267]
    expression: CallExpression[111,266]
      callee: MemberExpression[111,132]
        object: Identifier[111,117] name="Object"
        property: Identifier[118,132] name="defineProperty"
      arguments[0]: Identifier[133,143] name="globalThis"
      arguments[1]: Literal[145,152] value="right" raw="\"right\""
      arguments[2]: ObjectExpression[154,265]
        properties[0]: Property[160,178] kind="init"
          key: Identifier[160,172] name="configurable"
          value: Literal[174,178] value=true raw="true"
        properties[1]: Property[184,263] kind="init"
          key: Identifier[184,187] name="get"
          value: FunctionExpression[189,263]
            body: BlockStatement[201,263]
              body[0]: ExpressionStatement[211,235]
                expression: CallExpression[211,234]
                  callee: MemberExpression[211,221]
                    object: Identifier[211,216] name="trace"
                    property: Identifier[217,221] name="push"
                  arguments: Literal[222,233] value="get:right" raw="\"get:right\""
              body[1]: ReturnStatement[244,257]
                argument: Identifier[251,256] name="value"
  body[4]: FunctionDeclaration[268,320]
    id: Identifier[277,281] name="args"
    params: Identifier[282,283] name="b"
    body: BlockStatement[284,320]
      body[0]: VariableDeclaration[285,293] kind="var"
        declarations: VariableDeclarator[289,292]
          id: Identifier[289,290] name="a"
          init: Literal[291,292] value=5 raw="5"
      body[1]: ExpressionStatement[293,308]
        expression: AssignmentExpression[293,307] operator="="
          left: MemberExpression[293,305] computed
            object: Identifier[293,302] name="arguments"
            property: Literal[303,304] value=0 raw="0"
          right: Literal[306,307] value=3 raw="3"
      body[2]: ReturnStatement[308,319]
        argument: AssignmentExpression[315,319] operator="+="
          left: Identifier[315,316] name="a"
          right: Identifier[318,319] name="b"
  body[5]: FunctionDeclaration[320,380]
    id: Identifier[329,332] name="fin"
    params: Identifier[333,334] name="b"
    body: BlockStatement[335,380]
      body[0]: VariableDeclaration[336,344] kind="var"
        declarations: VariableDeclarator[340,343]
          id: Identifier[340,341] name="a"
          init: Literal[342,343] value=5 raw="5"
      body[1]: TryStatement[344,379]
        block: BlockStatement[347,360]
          body: ReturnStatement[348,359]
            argument: AssignmentExpression[355,359] operator="+="
              left: Identifier[355,356] name="a"
              right: Identifier[358,359] name="b"
        finalizer: BlockStatement[367,379]
          body: ExpressionStatement[368,378]
            expression: AssignmentExpression[368,378] operator="="
              left: MemberExpression[368,376]
                object: Identifier[368,371] name="out"
                property: Identifier[372,376] name="seen"
              right: Identifier[377,378] name="a"
  body[6]: ExpressionStatement[380,394]
    expression: AssignmentExpression[380,393] operator="="
      left: MemberExpression[380,388]
        object: Identifier[380,383] name="out"
        property: Identifier[384,388] name="args"
      right: Identifier[389,393] name="args"
  body[7]: ExpressionStatement[394,406]
    expression: AssignmentExpression[394,405] operator="="
      left: MemberExpression[394,401]
        object: Identifier[394,397] name="out"
        property: Identifier[398,401] name="fin"
      right: Identifier[402,405] name="fin"
  body[8]: VariableDeclaration[407,425] kind="var"
    declarations[0]: VariableDeclarator[411,417]
      id: Identifier[411,417] name="result"
    declarations[1]: VariableDeclarator[419,424]
      id: Identifier[419,424] name="error"
  body[9]: TryStatement[426,524]
    block: BlockStatement[430,461]
      body: ExpressionStatement[432,459]
        expression: AssignmentExpression[432,458] operator="="
          left: Identifier[432,438] name="result"
          right: CallExpression[441,458]
            callee: MemberExpression[441,451] computed
              object: Identifier[441,444] name="out"
              property: Literal[445,450] value="fin" raw="\"fin\""
            arguments: Identifier[452,457] name="value"
    handler: CatchClause[462,524]
      param: Identifier[469,475] name="caught"
      body: BlockStatement[477,524]
        body: ExpressionStatement[479,522]
          expression: AssignmentExpression[479,521] operator="="
            left: Identifier[479,484] name="error"
            right: BinaryExpression[487,521] operator="+"
              left: BinaryExpression[487,504] operator="+"
                left: MemberExpression[487,498]
                  object: Identifier[487,493] name="caught"
                  property: Identifier[494,498] name="name"
                right: Literal[501,504] value=":" raw="\":\""
              right: MemberExpression[507,521]
                object: Identifier[507,513] name="caught"
                property: Identifier[514,521] name="message"
  body[10]: VariableDeclaration[525,584] kind="var"
    declarations: VariableDeclarator[529,583]
      id: Identifier[529,540] name="observation"
      init: ObjectExpression[543,583]
        properties[0]: Property[545,557] kind="init"
          key: Identifier[545,550] name="trace"
          value: Identifier[552,557] name="trace"
        properties[1]: Property[559,581] kind="init"
          key: Identifier[559,565] name="result"
          value: CallExpression[567,581]
            callee: Identifier[567,573] name="serial"
            arguments: Identifier[574,580] name="result"
  body[11]: IfStatement[585,636]
    test: BinaryExpression[589,608] operator="!=="
      left: Identifier[589,594] name="error"
      right: Identifier[599,608] name="undefined"
    consequent: ExpressionStatement[610,636]
      expression: AssignmentExpression[610,635] operator="="
        left: MemberExpression[610,627]
          object: Identifier[610,621] name="observation"
          property: Identifier[622,627] name="error"
        right: Identifier[630,635] name="error"
  body[12]: IfStatement[637,699]
    test: MemberExpression[641,652]
      object: Identifier[641,644] name="out"
      property: Identifier[645,652] name="capture"
    consequent: ExpressionStatement[654,699]
      expression: AssignmentExpression[654,698] operator="="
        left: MemberExpression[654,674]
          object: Identifier[654,665] name="observation"
          property: Identifier[666,674] name="captured"
        right: CallExpression[677,698]
          callee: Identifier[677,683] name="serial"
          arguments: CallExpression[684,697]
            callee: MemberExpression[684,695]
              object: Identifier[684,687] name="out"
              property: Identifier[688,695] name="capture"
  body[13]: IfStatement[700,755]
    test: BinaryExpression[704,717] operator="in"
      left: Literal[704,710] value="seen" raw="\"seen\""
      right: Identifier[714,717] name="out"
    consequent: ExpressionStatement[719,755]
      expression: AssignmentExpression[719,754] operator="="
        left: MemberExpression[719,735]
          object: Identifier[719,730] name="observation"
          property: Identifier[731,735] name="seen"
        right: CallExpression[738,754]
          callee: Identifier[738,744] name="serial"
          arguments: MemberExpression[745,753]
            object: Identifier[745,748] name="out"
            property: Identifier[749,753] name="seen"
  body[14]: IfStatement[756,818]
    test: BinaryExpression[760,783] operator="!=="
      left: MemberExpression[760,769]
        object: Identifier[760,763] name="out"
        property: Identifier[764,769] name="error"
      right: Identifier[774,783] name="undefined"
    consequent: ExpressionStatement[785,818]
      expression: AssignmentExpression[785,817] operator="="
        left: MemberExpression[785,805]
          object: Identifier[785,796] name="observation"
          property: Identifier[797,805] name="tdzError"
        right: MemberExpression[808,817]
          object: Identifier[808,811] name="out"
          property: Identifier[812,817] name="error"
  body[15]: ExpressionStatement[819,860]
    expression: CallExpression[819,859]
      callee: MemberExpression[819,830]
        object: Identifier[819,826] name="console"
        property: Identifier[827,830] name="log"
      arguments: CallExpression[831,858]
        callee: MemberExpression[831,845]
          object: Identifier[831,835] name="JSON"
          property: Identifier[836,845] name="stringify"
        arguments: Identifier[846,857] name="observation"
```

## prints {"mode":"beautify"}: code

```
var trace = [], out = {};
function serial(value) {
  return typeof value + ":" + String(value);
}
var value = 2;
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
function args(b) {
  var a = 5;
  arguments[0] = 3;
  return a += b;
}
function fin(b) {
  var a = 5;
  try {
    return a += b;
  } finally {
    out.seen = a;
  }
}
out.args = args;
out.fin = fin;
var result, error;
try {
  result = out["fin"](value);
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
var trace=[],out={};function serial(value){return typeof value+":"+String(value)}var value=2;Object.defineProperty(globalThis,"right",{configurable:true,get:function(){trace.push("get:right");return value}});function args(b){var a=5;arguments[0]=3;return a+=b}function fin(b){var a=5;try{return a+=b}finally{out.seen=a}}out.args=args;out.fin=fin;var result,error;try{result=out["fin"](value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==undefined)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==undefined)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":true},"mangle":false}: code

```
var trace=[],out={},result,error;function serial(value){return typeof value+":"+String(value)}var value=2;Object.defineProperty(globalThis,"right",{configurable:!0,get:function(){trace.push("get:right");return value}});function args(b){var a=5;arguments[0]=3;return a+b}function fin(b){var a=5;try{return a+=b}finally{out.seen=a}}out.args=args;out.fin=fin;try{result=out.fin(value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==void 0)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==void 0)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"copy"}: code

```
var trace = [], out = {};
function serial(value) { return typeof value + ":" + String(value); }
var value = 2;
Object.defineProperty(globalThis, "right", {
    configurable: true,
    get: function () {
        trace.push("get:right");
        return value;
    }
});
function args(b){var a=5;arguments[0]=3;return a+=b}function fin(b){var a=5;try{return a+=b}finally{out.seen=a}}out.args=args;out.fin=fin;
var result, error;
try { result = out["fin"](value); }
catch (caught) { error = caught.name + ":" + caught.message; }
var observation = { trace: trace, result: serial(result) };
if (error !== undefined) observation.error = error;
if (out.capture) observation.captured = serial(out.capture());
if ("seen" in out) observation.seen = serial(out.seen);
if (out.error !== undefined) observation.tdzError = out.error;
console.log(JSON.stringify(observation));

```
