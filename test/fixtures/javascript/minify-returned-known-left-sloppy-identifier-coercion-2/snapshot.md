## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ,[14,15] name[16,19] =[20,21] {[22,23] }[23,24] ;[24,25] function[26,34] name[35,41] ([41,42] name[42,47] )[47,48] {[49,50] return[51,57] typeof[58,64] name[65,70] +/-[71,72] string[73,76|74,75]=":" +/-[77,78] name[79,85] ([85,86] name[86,91] )[91,92] ;[92,93] }[94,95] var[96,99] name[100,105] =[106,107] string[108,111|109,110]="x" ;[111,112] name[113,119] .[119,120] name[120,134] ([134,135] name[135,145] ,[145,146] string[147,154|148,153]="right" ,[154,155] {[156,157] name[162,174] :[174,175] true[176,180] ,[180,181] name[186,189] :[189,190] function[191,199] ([200,201] )[201,202] {[203,204] name[213,218] .[218,219] name[219,223] ([223,224] string[224,235|225,234]="get:right" )[235,236] ;[236,237] return[246,252] name[253,258] ;[258,259] }[264,265] }[266,267] )[267,268] ;[268,269] function[270,278] name[279,280] ([280,281] name[281,282] )[282,283] {[283,284] var[284,287] name[288,289] =[289,290] num[290,291] ;[291,292] return[292,298] name[299,300] _=[300,302] name[302,303] }[303,304] name[304,307] .[307,308] name[308,309] =[309,310] name[310,311] ;[311,312] var[313,316] name[317,323] ,[323,324] name[325,330] ;[330,331] try[332,335] {[336,337] name[338,344] =[345,346] name[347,350] [[350,351] string[351,354|352,353]="f" ][354,355] ([355,356] name[356,361] )[361,362] ;[362,363] }[364,365] catch[366,371] ([372,373] name[373,379] )[379,380] {[381,382] name[383,388] =[389,390] name[391,397] .[397,398] name[398,402] +/-[403,404] string[405,408|406,407]=":" +/-[409,410] name[411,417] .[417,418] name[418,425] ;[425,426] }[427,428] var[429,432] name[433,444] =[445,446] {[447,448] name[449,454] :[454,455] name[456,461] ,[461,462] name[463,469] :[469,470] name[471,477] ([477,478] name[478,484] )[484,485] }[486,487] ;[487,488] if[489,491] ([492,493] name[493,498] ==/!=/===/!==[499,502] name[503,512] )[512,513] name[514,525] .[525,526] name[526,531] =[532,533] name[534,539] ;[539,540] if[541,543] ([544,545] name[545,548] .[548,549] name[549,556] )[556,557] name[558,569] .[569,570] name[570,578] =[579,580] name[581,587] ([587,588] name[588,591] .[591,592] name[592,599] ([599,600] )[600,601] )[601,602] ;[602,603] if[604,606] ([607,608] string[608,614|609,613]="seen" in[615,617] name[618,621] )[621,622] name[623,634] .[634,635] name[635,639] =[640,641] name[642,648] ([648,649] name[649,652] .[652,653] name[653,657] )[657,658] ;[658,659] if[660,662] ([663,664] name[664,667] .[667,668] name[668,673] ==/!=/===/!==[674,677] name[678,687] )[687,688] name[689,700] .[700,701] name[701,709] =[710,711] name[712,715] .[715,716] name[716,721] ;[721,722] name[723,730] .[730,731] name[731,734] ([734,735] name[735,739] .[739,740] name[740,749] ([749,750] name[750,761] )[761,762] )[762,763] ;[763,764] end=765
```

## parses: tree

```
Program[0,765] sourceType="module"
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
  body[2]: VariableDeclaration[96,112] kind="var"
    declarations: VariableDeclarator[100,111]
      id: Identifier[100,105] name="value"
      init: Literal[108,111] value="x" raw="\"x\""
  body[3]: ExpressionStatement[113,269]
    expression: CallExpression[113,268]
      callee: MemberExpression[113,134]
        object: Identifier[113,119] name="Object"
        property: Identifier[120,134] name="defineProperty"
      arguments[0]: Identifier[135,145] name="globalThis"
      arguments[1]: Literal[147,154] value="right" raw="\"right\""
      arguments[2]: ObjectExpression[156,267]
        properties[0]: Property[162,180] kind="init"
          key: Identifier[162,174] name="configurable"
          value: Literal[176,180] value=true raw="true"
        properties[1]: Property[186,265] kind="init"
          key: Identifier[186,189] name="get"
          value: FunctionExpression[191,265]
            body: BlockStatement[203,265]
              body[0]: ExpressionStatement[213,237]
                expression: CallExpression[213,236]
                  callee: MemberExpression[213,223]
                    object: Identifier[213,218] name="trace"
                    property: Identifier[219,223] name="push"
                  arguments: Literal[224,235] value="get:right" raw="\"get:right\""
              body[1]: ReturnStatement[246,259]
                argument: Identifier[253,258] name="value"
  body[4]: FunctionDeclaration[270,304]
    id: Identifier[279,280] name="f"
    params: Identifier[281,282] name="b"
    body: BlockStatement[283,304]
      body[0]: VariableDeclaration[284,292] kind="var"
        declarations: VariableDeclarator[288,291]
          id: Identifier[288,289] name="a"
          init: Literal[290,291] value=5 raw="5"
      body[1]: ReturnStatement[292,303]
        argument: AssignmentExpression[299,303] operator="+="
          left: Identifier[299,300] name="a"
          right: Identifier[302,303] name="b"
  body[5]: ExpressionStatement[304,312]
    expression: AssignmentExpression[304,311] operator="="
      left: MemberExpression[304,309]
        object: Identifier[304,307] name="out"
        property: Identifier[308,309] name="f"
      right: Identifier[310,311] name="f"
  body[6]: VariableDeclaration[313,331] kind="var"
    declarations[0]: VariableDeclarator[317,323]
      id: Identifier[317,323] name="result"
    declarations[1]: VariableDeclarator[325,330]
      id: Identifier[325,330] name="error"
  body[7]: TryStatement[332,428]
    block: BlockStatement[336,365]
      body: ExpressionStatement[338,363]
        expression: AssignmentExpression[338,362] operator="="
          left: Identifier[338,344] name="result"
          right: CallExpression[347,362]
            callee: MemberExpression[347,355] computed
              object: Identifier[347,350] name="out"
              property: Literal[351,354] value="f" raw="\"f\""
            arguments: Identifier[356,361] name="value"
    handler: CatchClause[366,428]
      param: Identifier[373,379] name="caught"
      body: BlockStatement[381,428]
        body: ExpressionStatement[383,426]
          expression: AssignmentExpression[383,425] operator="="
            left: Identifier[383,388] name="error"
            right: BinaryExpression[391,425] operator="+"
              left: BinaryExpression[391,408] operator="+"
                left: MemberExpression[391,402]
                  object: Identifier[391,397] name="caught"
                  property: Identifier[398,402] name="name"
                right: Literal[405,408] value=":" raw="\":\""
              right: MemberExpression[411,425]
                object: Identifier[411,417] name="caught"
                property: Identifier[418,425] name="message"
  body[8]: VariableDeclaration[429,488] kind="var"
    declarations: VariableDeclarator[433,487]
      id: Identifier[433,444] name="observation"
      init: ObjectExpression[447,487]
        properties[0]: Property[449,461] kind="init"
          key: Identifier[449,454] name="trace"
          value: Identifier[456,461] name="trace"
        properties[1]: Property[463,485] kind="init"
          key: Identifier[463,469] name="result"
          value: CallExpression[471,485]
            callee: Identifier[471,477] name="serial"
            arguments: Identifier[478,484] name="result"
  body[9]: IfStatement[489,540]
    test: BinaryExpression[493,512] operator="!=="
      left: Identifier[493,498] name="error"
      right: Identifier[503,512] name="undefined"
    consequent: ExpressionStatement[514,540]
      expression: AssignmentExpression[514,539] operator="="
        left: MemberExpression[514,531]
          object: Identifier[514,525] name="observation"
          property: Identifier[526,531] name="error"
        right: Identifier[534,539] name="error"
  body[10]: IfStatement[541,603]
    test: MemberExpression[545,556]
      object: Identifier[545,548] name="out"
      property: Identifier[549,556] name="capture"
    consequent: ExpressionStatement[558,603]
      expression: AssignmentExpression[558,602] operator="="
        left: MemberExpression[558,578]
          object: Identifier[558,569] name="observation"
          property: Identifier[570,578] name="captured"
        right: CallExpression[581,602]
          callee: Identifier[581,587] name="serial"
          arguments: CallExpression[588,601]
            callee: MemberExpression[588,599]
              object: Identifier[588,591] name="out"
              property: Identifier[592,599] name="capture"
  body[11]: IfStatement[604,659]
    test: BinaryExpression[608,621] operator="in"
      left: Literal[608,614] value="seen" raw="\"seen\""
      right: Identifier[618,621] name="out"
    consequent: ExpressionStatement[623,659]
      expression: AssignmentExpression[623,658] operator="="
        left: MemberExpression[623,639]
          object: Identifier[623,634] name="observation"
          property: Identifier[635,639] name="seen"
        right: CallExpression[642,658]
          callee: Identifier[642,648] name="serial"
          arguments: MemberExpression[649,657]
            object: Identifier[649,652] name="out"
            property: Identifier[653,657] name="seen"
  body[12]: IfStatement[660,722]
    test: BinaryExpression[664,687] operator="!=="
      left: MemberExpression[664,673]
        object: Identifier[664,667] name="out"
        property: Identifier[668,673] name="error"
      right: Identifier[678,687] name="undefined"
    consequent: ExpressionStatement[689,722]
      expression: AssignmentExpression[689,721] operator="="
        left: MemberExpression[689,709]
          object: Identifier[689,700] name="observation"
          property: Identifier[701,709] name="tdzError"
        right: MemberExpression[712,721]
          object: Identifier[712,715] name="out"
          property: Identifier[716,721] name="error"
  body[13]: ExpressionStatement[723,764]
    expression: CallExpression[723,763]
      callee: MemberExpression[723,734]
        object: Identifier[723,730] name="console"
        property: Identifier[731,734] name="log"
      arguments: CallExpression[735,762]
        callee: MemberExpression[735,749]
          object: Identifier[735,739] name="JSON"
          property: Identifier[740,749] name="stringify"
        arguments: Identifier[750,761] name="observation"
```

## prints {"mode":"beautify"}: code

```
var trace = [], out = {};
function serial(value) {
  return typeof value + ":" + String(value);
}
var value = "x";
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
var trace=[],out={};function serial(value){return typeof value+":"+String(value)}var value="x";Object.defineProperty(globalThis,"right",{configurable:true,get:function(){trace.push("get:right");return value}});function f(b){var a=5;return a+=b}out.f=f;var result,error;try{result=out["f"](value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==undefined)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==undefined)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":true},"mangle":false}: code

```
var trace=[],out={},result,error;function serial(value){return typeof value+":"+String(value)}var value="x";Object.defineProperty(globalThis,"right",{configurable:!0,get:function(){trace.push("get:right");return value}});function f(b){return 5+b}out.f=f;try{result=out.f(value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==void 0)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==void 0)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"copy"}: code

```
var trace = [], out = {};
function serial(value) { return typeof value + ":" + String(value); }
var value = "x";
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
