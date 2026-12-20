## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ,[14,15] name[16,19] =[20,21] {[22,23] }[23,24] ;[24,25] function[26,34] name[35,41] ([41,42] name[42,47] )[47,48] {[49,50] return[51,57] typeof[58,64] name[65,70] +/-[71,72] string[73,76|74,75]=":" +/-[77,78] name[79,85] ([85,86] name[86,91] )[91,92] ;[92,93] }[94,95] var[96,99] name[100,105] =[106,107] num[108,109] ;[109,110] name[111,117] .[117,118] name[118,132] ([132,133] name[133,143] ,[143,144] string[145,152|146,151]="right" ,[152,153] {[154,155] name[160,172] :[172,173] true[174,178] ,[178,179] name[184,187] :[187,188] function[189,197] ([198,199] )[199,200] {[201,202] name[211,216] .[216,217] name[217,221] ([221,222] string[222,233|223,232]="get:right" )[233,234] ;[234,235] return[244,250] name[251,256] ;[256,257] }[262,263] }[264,265] )[265,266] ;[266,267] function[268,276] name[277,278] ([278,279] name[279,280] )[280,281] {[281,282] var[282,285] name[286,287] =[287,288] num[288,289] ;[289,290] function[290,298] name[299,306] ([306,307] )[307,308] {[308,309] return[309,315] name[316,317] }[317,318] name[318,321] .[321,322] name[322,329] =[329,330] name[330,337] ;[337,338] return[338,344] name[345,346] _=[346,348] name[348,349] }[349,350] name[350,353] .[353,354] name[354,355] =[355,356] name[356,357] ;[357,358] var[359,362] name[363,369] ,[369,370] name[371,376] ;[376,377] try[378,381] {[382,383] name[384,390] =[391,392] name[393,396] [[396,397] string[397,400|398,399]="f" ][400,401] ([401,402] name[402,407] )[407,408] ;[408,409] }[410,411] catch[412,417] ([418,419] name[419,425] )[425,426] {[427,428] name[429,434] =[435,436] name[437,443] .[443,444] name[444,448] +/-[449,450] string[451,454|452,453]=":" +/-[455,456] name[457,463] .[463,464] name[464,471] ;[471,472] }[473,474] var[475,478] name[479,490] =[491,492] {[493,494] name[495,500] :[500,501] name[502,507] ,[507,508] name[509,515] :[515,516] name[517,523] ([523,524] name[524,530] )[530,531] }[532,533] ;[533,534] if[535,537] ([538,539] name[539,544] ==/!=/===/!==[545,548] name[549,558] )[558,559] name[560,571] .[571,572] name[572,577] =[578,579] name[580,585] ;[585,586] if[587,589] ([590,591] name[591,594] .[594,595] name[595,602] )[602,603] name[604,615] .[615,616] name[616,624] =[625,626] name[627,633] ([633,634] name[634,637] .[637,638] name[638,645] ([645,646] )[646,647] )[647,648] ;[648,649] if[650,652] ([653,654] string[654,660|655,659]="seen" in[661,663] name[664,667] )[667,668] name[669,680] .[680,681] name[681,685] =[686,687] name[688,694] ([694,695] name[695,698] .[698,699] name[699,703] )[703,704] ;[704,705] if[706,708] ([709,710] name[710,713] .[713,714] name[714,719] ==/!=/===/!==[720,723] name[724,733] )[733,734] name[735,746] .[746,747] name[747,755] =[756,757] name[758,761] .[761,762] name[762,767] ;[767,768] name[769,776] .[776,777] name[777,780] ([780,781] name[781,785] .[785,786] name[786,795] ([795,796] name[796,807] )[807,808] )[808,809] ;[809,810] end=811
```

## parses: tree

```
Program[0,811] sourceType="module"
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
  body[4]: FunctionDeclaration[268,350]
    id: Identifier[277,278] name="f"
    params: Identifier[279,280] name="b"
    body: BlockStatement[281,350]
      body[0]: VariableDeclaration[282,290] kind="var"
        declarations: VariableDeclarator[286,289]
          id: Identifier[286,287] name="a"
          init: Literal[288,289] value=5 raw="5"
      body[1]: FunctionDeclaration[290,318]
        id: Identifier[299,306] name="capture"
        body: BlockStatement[308,318]
          body: ReturnStatement[309,317]
            argument: Identifier[316,317] name="a"
      body[2]: ExpressionStatement[318,338]
        expression: AssignmentExpression[318,337] operator="="
          left: MemberExpression[318,329]
            object: Identifier[318,321] name="out"
            property: Identifier[322,329] name="capture"
          right: Identifier[330,337] name="capture"
      body[3]: ReturnStatement[338,349]
        argument: AssignmentExpression[345,349] operator="+="
          left: Identifier[345,346] name="a"
          right: Identifier[348,349] name="b"
  body[5]: ExpressionStatement[350,358]
    expression: AssignmentExpression[350,357] operator="="
      left: MemberExpression[350,355]
        object: Identifier[350,353] name="out"
        property: Identifier[354,355] name="f"
      right: Identifier[356,357] name="f"
  body[6]: VariableDeclaration[359,377] kind="var"
    declarations[0]: VariableDeclarator[363,369]
      id: Identifier[363,369] name="result"
    declarations[1]: VariableDeclarator[371,376]
      id: Identifier[371,376] name="error"
  body[7]: TryStatement[378,474]
    block: BlockStatement[382,411]
      body: ExpressionStatement[384,409]
        expression: AssignmentExpression[384,408] operator="="
          left: Identifier[384,390] name="result"
          right: CallExpression[393,408]
            callee: MemberExpression[393,401] computed
              object: Identifier[393,396] name="out"
              property: Literal[397,400] value="f" raw="\"f\""
            arguments: Identifier[402,407] name="value"
    handler: CatchClause[412,474]
      param: Identifier[419,425] name="caught"
      body: BlockStatement[427,474]
        body: ExpressionStatement[429,472]
          expression: AssignmentExpression[429,471] operator="="
            left: Identifier[429,434] name="error"
            right: BinaryExpression[437,471] operator="+"
              left: BinaryExpression[437,454] operator="+"
                left: MemberExpression[437,448]
                  object: Identifier[437,443] name="caught"
                  property: Identifier[444,448] name="name"
                right: Literal[451,454] value=":" raw="\":\""
              right: MemberExpression[457,471]
                object: Identifier[457,463] name="caught"
                property: Identifier[464,471] name="message"
  body[8]: VariableDeclaration[475,534] kind="var"
    declarations: VariableDeclarator[479,533]
      id: Identifier[479,490] name="observation"
      init: ObjectExpression[493,533]
        properties[0]: Property[495,507] kind="init"
          key: Identifier[495,500] name="trace"
          value: Identifier[502,507] name="trace"
        properties[1]: Property[509,531] kind="init"
          key: Identifier[509,515] name="result"
          value: CallExpression[517,531]
            callee: Identifier[517,523] name="serial"
            arguments: Identifier[524,530] name="result"
  body[9]: IfStatement[535,586]
    test: BinaryExpression[539,558] operator="!=="
      left: Identifier[539,544] name="error"
      right: Identifier[549,558] name="undefined"
    consequent: ExpressionStatement[560,586]
      expression: AssignmentExpression[560,585] operator="="
        left: MemberExpression[560,577]
          object: Identifier[560,571] name="observation"
          property: Identifier[572,577] name="error"
        right: Identifier[580,585] name="error"
  body[10]: IfStatement[587,649]
    test: MemberExpression[591,602]
      object: Identifier[591,594] name="out"
      property: Identifier[595,602] name="capture"
    consequent: ExpressionStatement[604,649]
      expression: AssignmentExpression[604,648] operator="="
        left: MemberExpression[604,624]
          object: Identifier[604,615] name="observation"
          property: Identifier[616,624] name="captured"
        right: CallExpression[627,648]
          callee: Identifier[627,633] name="serial"
          arguments: CallExpression[634,647]
            callee: MemberExpression[634,645]
              object: Identifier[634,637] name="out"
              property: Identifier[638,645] name="capture"
  body[11]: IfStatement[650,705]
    test: BinaryExpression[654,667] operator="in"
      left: Literal[654,660] value="seen" raw="\"seen\""
      right: Identifier[664,667] name="out"
    consequent: ExpressionStatement[669,705]
      expression: AssignmentExpression[669,704] operator="="
        left: MemberExpression[669,685]
          object: Identifier[669,680] name="observation"
          property: Identifier[681,685] name="seen"
        right: CallExpression[688,704]
          callee: Identifier[688,694] name="serial"
          arguments: MemberExpression[695,703]
            object: Identifier[695,698] name="out"
            property: Identifier[699,703] name="seen"
  body[12]: IfStatement[706,768]
    test: BinaryExpression[710,733] operator="!=="
      left: MemberExpression[710,719]
        object: Identifier[710,713] name="out"
        property: Identifier[714,719] name="error"
      right: Identifier[724,733] name="undefined"
    consequent: ExpressionStatement[735,768]
      expression: AssignmentExpression[735,767] operator="="
        left: MemberExpression[735,755]
          object: Identifier[735,746] name="observation"
          property: Identifier[747,755] name="tdzError"
        right: MemberExpression[758,767]
          object: Identifier[758,761] name="out"
          property: Identifier[762,767] name="error"
  body[13]: ExpressionStatement[769,810]
    expression: CallExpression[769,809]
      callee: MemberExpression[769,780]
        object: Identifier[769,776] name="console"
        property: Identifier[777,780] name="log"
      arguments: CallExpression[781,808]
        callee: MemberExpression[781,795]
          object: Identifier[781,785] name="JSON"
          property: Identifier[786,795] name="stringify"
        arguments: Identifier[796,807] name="observation"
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
  function capture() {
    return a;
  }
  out.capture = capture;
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
var trace=[],out={};function serial(value){return typeof value+":"+String(value)}var value=2;Object.defineProperty(globalThis,"right",{configurable:true,get:function(){trace.push("get:right");return value}});function f(b){var a=5;function capture(){return a}out.capture=capture;return a+=b}out.f=f;var result,error;try{result=out["f"](value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==undefined)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==undefined)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":true},"mangle":false}: code

```
var trace=[],out={},result,error;function serial(value){return typeof value+":"+String(value)}var value=2;Object.defineProperty(globalThis,"right",{configurable:!0,get:function(){trace.push("get:right");return value}});function f(b){var a=5;out.capture=function(){return a};return a+=b}out.f=f;try{result=out.f(value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==void 0)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==void 0)observation.tdzError=out.error;console.log(JSON.stringify(observation));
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
function f(b){var a=5;function capture(){return a}out.capture=capture;return a+=b}out.f=f;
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
