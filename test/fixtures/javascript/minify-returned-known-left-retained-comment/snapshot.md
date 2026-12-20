## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ,[14,15] name[16,19] =[20,21] {[22,23] }[23,24] ;[24,25] function[26,34] name[35,41] ([41,42] name[42,47] )[47,48] {[49,50] return[51,57] typeof[58,64] name[65,70] +/-[71,72] string[73,76|74,75]=":" +/-[77,78] name[79,85] ([85,86] name[86,91] )[91,92] ;[92,93] }[94,95] var[96,99] name[100,105] =[106,107] num[108,109] ;[109,110] name[111,117] .[117,118] name[118,132] ([132,133] name[133,143] ,[143,144] string[145,152|146,151]="right" ,[152,153] {[154,155] name[160,172] :[172,173] true[174,178] ,[178,179] name[184,187] :[187,188] function[189,197] ([198,199] )[199,200] {[201,202] name[211,216] .[216,217] name[217,221] ([221,222] string[222,233|223,232]="get:right" )[233,234] ;[234,235] return[244,250] name[251,256] ;[256,257] }[262,263] }[264,265] )[265,266] ;[266,267] function[268,276] name[277,278] ([278,279] name[279,280] )[280,281] {[281,282] var[282,285] name[286,287] =[287,288] comment[288,298|290,296|288,290]/* num[298,299] ;[299,300] return[300,306] name[307,308] _=[308,310] name[310,311] }[311,312] name[312,315] .[315,316] name[316,317] =[317,318] name[318,319] ;[319,320] var[321,324] name[325,331] ,[331,332] name[333,338] ;[338,339] try[340,343] {[344,345] name[346,352] =[353,354] name[355,358] [[358,359] string[359,362|360,361]="f" ][362,363] ([363,364] name[364,369] )[369,370] ;[370,371] }[372,373] catch[374,379] ([380,381] name[381,387] )[387,388] {[389,390] name[391,396] =[397,398] name[399,405] .[405,406] name[406,410] +/-[411,412] string[413,416|414,415]=":" +/-[417,418] name[419,425] .[425,426] name[426,433] ;[433,434] }[435,436] var[437,440] name[441,452] =[453,454] {[455,456] name[457,462] :[462,463] name[464,469] ,[469,470] name[471,477] :[477,478] name[479,485] ([485,486] name[486,492] )[492,493] }[494,495] ;[495,496] if[497,499] ([500,501] name[501,506] ==/!=/===/!==[507,510] name[511,520] )[520,521] name[522,533] .[533,534] name[534,539] =[540,541] name[542,547] ;[547,548] if[549,551] ([552,553] name[553,556] .[556,557] name[557,564] )[564,565] name[566,577] .[577,578] name[578,586] =[587,588] name[589,595] ([595,596] name[596,599] .[599,600] name[600,607] ([607,608] )[608,609] )[609,610] ;[610,611] if[612,614] ([615,616] string[616,622|617,621]="seen" in[623,625] name[626,629] )[629,630] name[631,642] .[642,643] name[643,647] =[648,649] name[650,656] ([656,657] name[657,660] .[660,661] name[661,665] )[665,666] ;[666,667] if[668,670] ([671,672] name[672,675] .[675,676] name[676,681] ==/!=/===/!==[682,685] name[686,695] )[695,696] name[697,708] .[708,709] name[709,717] =[718,719] name[720,723] .[723,724] name[724,729] ;[729,730] name[731,738] .[738,739] name[739,742] ([742,743] name[743,747] .[747,748] name[748,757] ([757,758] name[758,769] )[769,770] )[770,771] ;[771,772] end=773
```

## parses: tree

```
Program[0,773] sourceType="module"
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
  body[4]: FunctionDeclaration[268,312]
    id: Identifier[277,278] name="f"
    params: Identifier[279,280] name="b"
    body: BlockStatement[281,312]
      body[0]: VariableDeclaration[282,300] kind="var"
        declarations: VariableDeclarator[286,299]
          id: Identifier[286,287] name="a"
          init: Literal[298,299] value=5 raw="5"
      body[1]: ReturnStatement[300,311]
        argument: AssignmentExpression[307,311] operator="+="
          left: Identifier[307,308] name="a"
          right: Identifier[310,311] name="b"
  body[5]: ExpressionStatement[312,320]
    expression: AssignmentExpression[312,319] operator="="
      left: MemberExpression[312,317]
        object: Identifier[312,315] name="out"
        property: Identifier[316,317] name="f"
      right: Identifier[318,319] name="f"
  body[6]: VariableDeclaration[321,339] kind="var"
    declarations[0]: VariableDeclarator[325,331]
      id: Identifier[325,331] name="result"
    declarations[1]: VariableDeclarator[333,338]
      id: Identifier[333,338] name="error"
  body[7]: TryStatement[340,436]
    block: BlockStatement[344,373]
      body: ExpressionStatement[346,371]
        expression: AssignmentExpression[346,370] operator="="
          left: Identifier[346,352] name="result"
          right: CallExpression[355,370]
            callee: MemberExpression[355,363] computed
              object: Identifier[355,358] name="out"
              property: Literal[359,362] value="f" raw="\"f\""
            arguments: Identifier[364,369] name="value"
    handler: CatchClause[374,436]
      param: Identifier[381,387] name="caught"
      body: BlockStatement[389,436]
        body: ExpressionStatement[391,434]
          expression: AssignmentExpression[391,433] operator="="
            left: Identifier[391,396] name="error"
            right: BinaryExpression[399,433] operator="+"
              left: BinaryExpression[399,416] operator="+"
                left: MemberExpression[399,410]
                  object: Identifier[399,405] name="caught"
                  property: Identifier[406,410] name="name"
                right: Literal[413,416] value=":" raw="\":\""
              right: MemberExpression[419,433]
                object: Identifier[419,425] name="caught"
                property: Identifier[426,433] name="message"
  body[8]: VariableDeclaration[437,496] kind="var"
    declarations: VariableDeclarator[441,495]
      id: Identifier[441,452] name="observation"
      init: ObjectExpression[455,495]
        properties[0]: Property[457,469] kind="init"
          key: Identifier[457,462] name="trace"
          value: Identifier[464,469] name="trace"
        properties[1]: Property[471,493] kind="init"
          key: Identifier[471,477] name="result"
          value: CallExpression[479,493]
            callee: Identifier[479,485] name="serial"
            arguments: Identifier[486,492] name="result"
  body[9]: IfStatement[497,548]
    test: BinaryExpression[501,520] operator="!=="
      left: Identifier[501,506] name="error"
      right: Identifier[511,520] name="undefined"
    consequent: ExpressionStatement[522,548]
      expression: AssignmentExpression[522,547] operator="="
        left: MemberExpression[522,539]
          object: Identifier[522,533] name="observation"
          property: Identifier[534,539] name="error"
        right: Identifier[542,547] name="error"
  body[10]: IfStatement[549,611]
    test: MemberExpression[553,564]
      object: Identifier[553,556] name="out"
      property: Identifier[557,564] name="capture"
    consequent: ExpressionStatement[566,611]
      expression: AssignmentExpression[566,610] operator="="
        left: MemberExpression[566,586]
          object: Identifier[566,577] name="observation"
          property: Identifier[578,586] name="captured"
        right: CallExpression[589,610]
          callee: Identifier[589,595] name="serial"
          arguments: CallExpression[596,609]
            callee: MemberExpression[596,607]
              object: Identifier[596,599] name="out"
              property: Identifier[600,607] name="capture"
  body[11]: IfStatement[612,667]
    test: BinaryExpression[616,629] operator="in"
      left: Literal[616,622] value="seen" raw="\"seen\""
      right: Identifier[626,629] name="out"
    consequent: ExpressionStatement[631,667]
      expression: AssignmentExpression[631,666] operator="="
        left: MemberExpression[631,647]
          object: Identifier[631,642] name="observation"
          property: Identifier[643,647] name="seen"
        right: CallExpression[650,666]
          callee: Identifier[650,656] name="serial"
          arguments: MemberExpression[657,665]
            object: Identifier[657,660] name="out"
            property: Identifier[661,665] name="seen"
  body[12]: IfStatement[668,730]
    test: BinaryExpression[672,695] operator="!=="
      left: MemberExpression[672,681]
        object: Identifier[672,675] name="out"
        property: Identifier[676,681] name="error"
      right: Identifier[686,695] name="undefined"
    consequent: ExpressionStatement[697,730]
      expression: AssignmentExpression[697,729] operator="="
        left: MemberExpression[697,717]
          object: Identifier[697,708] name="observation"
          property: Identifier[709,717] name="tdzError"
        right: MemberExpression[720,729]
          object: Identifier[720,723] name="out"
          property: Identifier[724,729] name="error"
  body[13]: ExpressionStatement[731,772]
    expression: CallExpression[731,771]
      callee: MemberExpression[731,742]
        object: Identifier[731,738] name="console"
        property: Identifier[739,742] name="log"
      arguments: CallExpression[743,770]
        callee: MemberExpression[743,757]
          object: Identifier[743,747] name="JSON"
          property: Identifier[748,757] name="stringify"
        arguments: Identifier[758,769] name="observation"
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
var trace=[],out={};function serial(value){return typeof value+":"+String(value)}var value=2;Object.defineProperty(globalThis,"right",{configurable:true,get:function(){trace.push("get:right");return value}});function f(b){var a=5;return a+=b}out.f=f;var result,error;try{result=out["f"](value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==undefined)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==undefined)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","sourceType":"script","module":false,"format":{"comments":true},"compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":true},"mangle":false}: code

```
var trace=[],out={},result,error;function serial(value){return typeof value+":"+String(value)}var value=2;Object.defineProperty(globalThis,"right",{configurable:!0,get:function(){trace.push("get:right");return value}});function f(b){var a=/* KEEP */5;return a+b}out.f=f;try{result=out.f(value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==void 0)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==void 0)observation.tdzError=out.error;console.log(JSON.stringify(observation));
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
function f(b){var a=/* KEEP */5;return a+=b}out.f=f;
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
