## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ,[14,15] name[16,19] =[20,21] {[22,23] }[23,24] ;[24,25] function[26,34] name[35,41] ([41,42] name[42,47] )[47,48] {[49,50] return[51,57] typeof[58,64] name[65,70] +/-[71,72] string[73,76|74,75]=":" +/-[77,78] name[79,85] ([85,86] name[86,91] )[91,92] ;[92,93] }[94,95] var[96,99] name[100,105] =[106,107] num[108,109] ;[109,110] name[111,117] .[117,118] name[118,132] ([132,133] name[133,143] ,[143,144] string[145,152|146,151]="right" ,[152,153] {[154,155] name[160,172] :[172,173] true[174,178] ,[178,179] name[184,187] :[187,188] function[189,197] ([198,199] )[199,200] {[201,202] name[211,216] .[216,217] name[217,221] ([221,222] string[222,233|223,232]="get:right" )[233,234] ;[234,235] return[244,250] name[251,256] ;[256,257] }[262,263] }[264,265] )[265,266] ;[266,267] function[268,276] name[277,278] ([278,279] name[279,280] )[280,281] {[281,282] var[282,285] name[286,287] =[287,288] num[288,289] ;[289,290] name[290,294] ([294,295] string[295,300|296,299]="a=7" )[300,301] ;[301,302] return[302,308] name[309,310] _=[310,312] name[312,313] }[313,314] name[314,317] .[317,318] name[318,319] =[319,320] name[320,321] ;[321,322] var[323,326] name[327,333] ,[333,334] name[335,340] ;[340,341] try[342,345] {[346,347] name[348,354] =[355,356] name[357,360] [[360,361] string[361,364|362,363]="f" ][364,365] ([365,366] name[366,371] )[371,372] ;[372,373] }[374,375] catch[376,381] ([382,383] name[383,389] )[389,390] {[391,392] name[393,398] =[399,400] name[401,407] .[407,408] name[408,412] +/-[413,414] string[415,418|416,417]=":" +/-[419,420] name[421,427] .[427,428] name[428,435] ;[435,436] }[437,438] var[439,442] name[443,454] =[455,456] {[457,458] name[459,464] :[464,465] name[466,471] ,[471,472] name[473,479] :[479,480] name[481,487] ([487,488] name[488,494] )[494,495] }[496,497] ;[497,498] if[499,501] ([502,503] name[503,508] ==/!=/===/!==[509,512] name[513,522] )[522,523] name[524,535] .[535,536] name[536,541] =[542,543] name[544,549] ;[549,550] if[551,553] ([554,555] name[555,558] .[558,559] name[559,566] )[566,567] name[568,579] .[579,580] name[580,588] =[589,590] name[591,597] ([597,598] name[598,601] .[601,602] name[602,609] ([609,610] )[610,611] )[611,612] ;[612,613] if[614,616] ([617,618] string[618,624|619,623]="seen" in[625,627] name[628,631] )[631,632] name[633,644] .[644,645] name[645,649] =[650,651] name[652,658] ([658,659] name[659,662] .[662,663] name[663,667] )[667,668] ;[668,669] if[670,672] ([673,674] name[674,677] .[677,678] name[678,683] ==/!=/===/!==[684,687] name[688,697] )[697,698] name[699,710] .[710,711] name[711,719] =[720,721] name[722,725] .[725,726] name[726,731] ;[731,732] name[733,740] .[740,741] name[741,744] ([744,745] name[745,749] .[749,750] name[750,759] ([759,760] name[760,771] )[771,772] )[772,773] ;[773,774] end=775
```

## parses: tree

```
Program[0,775] sourceType="module"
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
  body[4]: FunctionDeclaration[268,314]
    id: Identifier[277,278] name="f"
    params: Identifier[279,280] name="b"
    body: BlockStatement[281,314]
      body[0]: VariableDeclaration[282,290] kind="var"
        declarations: VariableDeclarator[286,289]
          id: Identifier[286,287] name="a"
          init: Literal[288,289] value=5 raw="5"
      body[1]: ExpressionStatement[290,302]
        expression: CallExpression[290,301]
          callee: Identifier[290,294] name="eval"
          arguments: Literal[295,300] value="a=7" raw="\"a=7\""
      body[2]: ReturnStatement[302,313]
        argument: AssignmentExpression[309,313] operator="+="
          left: Identifier[309,310] name="a"
          right: Identifier[312,313] name="b"
  body[5]: ExpressionStatement[314,322]
    expression: AssignmentExpression[314,321] operator="="
      left: MemberExpression[314,319]
        object: Identifier[314,317] name="out"
        property: Identifier[318,319] name="f"
      right: Identifier[320,321] name="f"
  body[6]: VariableDeclaration[323,341] kind="var"
    declarations[0]: VariableDeclarator[327,333]
      id: Identifier[327,333] name="result"
    declarations[1]: VariableDeclarator[335,340]
      id: Identifier[335,340] name="error"
  body[7]: TryStatement[342,438]
    block: BlockStatement[346,375]
      body: ExpressionStatement[348,373]
        expression: AssignmentExpression[348,372] operator="="
          left: Identifier[348,354] name="result"
          right: CallExpression[357,372]
            callee: MemberExpression[357,365] computed
              object: Identifier[357,360] name="out"
              property: Literal[361,364] value="f" raw="\"f\""
            arguments: Identifier[366,371] name="value"
    handler: CatchClause[376,438]
      param: Identifier[383,389] name="caught"
      body: BlockStatement[391,438]
        body: ExpressionStatement[393,436]
          expression: AssignmentExpression[393,435] operator="="
            left: Identifier[393,398] name="error"
            right: BinaryExpression[401,435] operator="+"
              left: BinaryExpression[401,418] operator="+"
                left: MemberExpression[401,412]
                  object: Identifier[401,407] name="caught"
                  property: Identifier[408,412] name="name"
                right: Literal[415,418] value=":" raw="\":\""
              right: MemberExpression[421,435]
                object: Identifier[421,427] name="caught"
                property: Identifier[428,435] name="message"
  body[8]: VariableDeclaration[439,498] kind="var"
    declarations: VariableDeclarator[443,497]
      id: Identifier[443,454] name="observation"
      init: ObjectExpression[457,497]
        properties[0]: Property[459,471] kind="init"
          key: Identifier[459,464] name="trace"
          value: Identifier[466,471] name="trace"
        properties[1]: Property[473,495] kind="init"
          key: Identifier[473,479] name="result"
          value: CallExpression[481,495]
            callee: Identifier[481,487] name="serial"
            arguments: Identifier[488,494] name="result"
  body[9]: IfStatement[499,550]
    test: BinaryExpression[503,522] operator="!=="
      left: Identifier[503,508] name="error"
      right: Identifier[513,522] name="undefined"
    consequent: ExpressionStatement[524,550]
      expression: AssignmentExpression[524,549] operator="="
        left: MemberExpression[524,541]
          object: Identifier[524,535] name="observation"
          property: Identifier[536,541] name="error"
        right: Identifier[544,549] name="error"
  body[10]: IfStatement[551,613]
    test: MemberExpression[555,566]
      object: Identifier[555,558] name="out"
      property: Identifier[559,566] name="capture"
    consequent: ExpressionStatement[568,613]
      expression: AssignmentExpression[568,612] operator="="
        left: MemberExpression[568,588]
          object: Identifier[568,579] name="observation"
          property: Identifier[580,588] name="captured"
        right: CallExpression[591,612]
          callee: Identifier[591,597] name="serial"
          arguments: CallExpression[598,611]
            callee: MemberExpression[598,609]
              object: Identifier[598,601] name="out"
              property: Identifier[602,609] name="capture"
  body[11]: IfStatement[614,669]
    test: BinaryExpression[618,631] operator="in"
      left: Literal[618,624] value="seen" raw="\"seen\""
      right: Identifier[628,631] name="out"
    consequent: ExpressionStatement[633,669]
      expression: AssignmentExpression[633,668] operator="="
        left: MemberExpression[633,649]
          object: Identifier[633,644] name="observation"
          property: Identifier[645,649] name="seen"
        right: CallExpression[652,668]
          callee: Identifier[652,658] name="serial"
          arguments: MemberExpression[659,667]
            object: Identifier[659,662] name="out"
            property: Identifier[663,667] name="seen"
  body[12]: IfStatement[670,732]
    test: BinaryExpression[674,697] operator="!=="
      left: MemberExpression[674,683]
        object: Identifier[674,677] name="out"
        property: Identifier[678,683] name="error"
      right: Identifier[688,697] name="undefined"
    consequent: ExpressionStatement[699,732]
      expression: AssignmentExpression[699,731] operator="="
        left: MemberExpression[699,719]
          object: Identifier[699,710] name="observation"
          property: Identifier[711,719] name="tdzError"
        right: MemberExpression[722,731]
          object: Identifier[722,725] name="out"
          property: Identifier[726,731] name="error"
  body[13]: ExpressionStatement[733,774]
    expression: CallExpression[733,773]
      callee: MemberExpression[733,744]
        object: Identifier[733,740] name="console"
        property: Identifier[741,744] name="log"
      arguments: CallExpression[745,772]
        callee: MemberExpression[745,759]
          object: Identifier[745,749] name="JSON"
          property: Identifier[750,759] name="stringify"
        arguments: Identifier[760,771] name="observation"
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
  eval("a=7");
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
var trace=[],out={};function serial(value){return typeof value+":"+String(value)}var value=2;Object.defineProperty(globalThis,"right",{configurable:true,get:function(){trace.push("get:right");return value}});function f(b){var a=5;eval("a=7");return a+=b}out.f=f;var result,error;try{result=out["f"](value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==undefined)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==undefined)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":true},"mangle":false}: code

```
var trace=[],out={},result,error;function serial(value){return typeof value+":"+String(value)}var value=2;Object.defineProperty(globalThis,"right",{configurable:!0,get:function(){trace.push("get:right");return value}});function f(b){var a=5;eval("a=7");return a+=b}out.f=f;try{result=out.f(value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==void 0)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==void 0)observation.tdzError=out.error;console.log(JSON.stringify(observation));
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
function f(b){var a=5;eval("a=7");return a+=b}out.f=f;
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
