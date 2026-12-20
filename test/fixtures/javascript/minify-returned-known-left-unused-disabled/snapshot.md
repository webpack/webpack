## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ,[14,15] name[16,19] =[20,21] {[22,23] }[23,24] ;[24,25] function[26,34] name[35,41] ([41,42] name[42,47] )[47,48] {[49,50] return[51,57] typeof[58,64] name[65,70] +/-[71,72] string[73,76|74,75]=":" +/-[77,78] name[79,85] ([85,86] name[86,91] )[91,92] ;[92,93] }[94,95] var[96,99] name[100,105] =[106,107] num[108,109] ;[109,110] name[111,117] .[117,118] name[118,132] ([132,133] name[133,143] ,[143,144] string[145,152|146,151]="right" ,[152,153] {[154,155] name[160,172] :[172,173] true[174,178] ,[178,179] name[184,187] :[187,188] function[189,197] ([198,199] )[199,200] {[201,202] name[211,216] .[216,217] name[217,221] ([221,222] string[222,233|223,232]="get:right" )[233,234] ;[234,235] return[244,250] name[251,256] ;[256,257] }[262,263] }[264,265] )[265,266] ;[266,267] function[268,276] name[277,278] ([278,279] name[279,280] )[280,281] {[281,282] var[282,285] name[286,287] =[287,288] num[288,289] ;[289,290] return[290,296] name[297,298] _=[298,300] name[300,301] }[301,302] name[302,305] .[305,306] name[306,307] =[307,308] name[308,309] ;[309,310] var[311,314] name[315,321] ,[321,322] name[323,328] ;[328,329] try[330,333] {[334,335] name[336,342] =[343,344] name[345,348] [[348,349] string[349,352|350,351]="f" ][352,353] ([353,354] name[354,359] )[359,360] ;[360,361] }[362,363] catch[364,369] ([370,371] name[371,377] )[377,378] {[379,380] name[381,386] =[387,388] name[389,395] .[395,396] name[396,400] +/-[401,402] string[403,406|404,405]=":" +/-[407,408] name[409,415] .[415,416] name[416,423] ;[423,424] }[425,426] var[427,430] name[431,442] =[443,444] {[445,446] name[447,452] :[452,453] name[454,459] ,[459,460] name[461,467] :[467,468] name[469,475] ([475,476] name[476,482] )[482,483] }[484,485] ;[485,486] if[487,489] ([490,491] name[491,496] ==/!=/===/!==[497,500] name[501,510] )[510,511] name[512,523] .[523,524] name[524,529] =[530,531] name[532,537] ;[537,538] if[539,541] ([542,543] name[543,546] .[546,547] name[547,554] )[554,555] name[556,567] .[567,568] name[568,576] =[577,578] name[579,585] ([585,586] name[586,589] .[589,590] name[590,597] ([597,598] )[598,599] )[599,600] ;[600,601] if[602,604] ([605,606] string[606,612|607,611]="seen" in[613,615] name[616,619] )[619,620] name[621,632] .[632,633] name[633,637] =[638,639] name[640,646] ([646,647] name[647,650] .[650,651] name[651,655] )[655,656] ;[656,657] if[658,660] ([661,662] name[662,665] .[665,666] name[666,671] ==/!=/===/!==[672,675] name[676,685] )[685,686] name[687,698] .[698,699] name[699,707] =[708,709] name[710,713] .[713,714] name[714,719] ;[719,720] name[721,728] .[728,729] name[729,732] ([732,733] name[733,737] .[737,738] name[738,747] ([747,748] name[748,759] )[759,760] )[760,761] ;[761,762] end=763
```

## parses: tree

```
Program[0,763] sourceType="module"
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
  body[4]: FunctionDeclaration[268,302]
    id: Identifier[277,278] name="f"
    params: Identifier[279,280] name="b"
    body: BlockStatement[281,302]
      body[0]: VariableDeclaration[282,290] kind="var"
        declarations: VariableDeclarator[286,289]
          id: Identifier[286,287] name="a"
          init: Literal[288,289] value=5 raw="5"
      body[1]: ReturnStatement[290,301]
        argument: AssignmentExpression[297,301] operator="+="
          left: Identifier[297,298] name="a"
          right: Identifier[300,301] name="b"
  body[5]: ExpressionStatement[302,310]
    expression: AssignmentExpression[302,309] operator="="
      left: MemberExpression[302,307]
        object: Identifier[302,305] name="out"
        property: Identifier[306,307] name="f"
      right: Identifier[308,309] name="f"
  body[6]: VariableDeclaration[311,329] kind="var"
    declarations[0]: VariableDeclarator[315,321]
      id: Identifier[315,321] name="result"
    declarations[1]: VariableDeclarator[323,328]
      id: Identifier[323,328] name="error"
  body[7]: TryStatement[330,426]
    block: BlockStatement[334,363]
      body: ExpressionStatement[336,361]
        expression: AssignmentExpression[336,360] operator="="
          left: Identifier[336,342] name="result"
          right: CallExpression[345,360]
            callee: MemberExpression[345,353] computed
              object: Identifier[345,348] name="out"
              property: Literal[349,352] value="f" raw="\"f\""
            arguments: Identifier[354,359] name="value"
    handler: CatchClause[364,426]
      param: Identifier[371,377] name="caught"
      body: BlockStatement[379,426]
        body: ExpressionStatement[381,424]
          expression: AssignmentExpression[381,423] operator="="
            left: Identifier[381,386] name="error"
            right: BinaryExpression[389,423] operator="+"
              left: BinaryExpression[389,406] operator="+"
                left: MemberExpression[389,400]
                  object: Identifier[389,395] name="caught"
                  property: Identifier[396,400] name="name"
                right: Literal[403,406] value=":" raw="\":\""
              right: MemberExpression[409,423]
                object: Identifier[409,415] name="caught"
                property: Identifier[416,423] name="message"
  body[8]: VariableDeclaration[427,486] kind="var"
    declarations: VariableDeclarator[431,485]
      id: Identifier[431,442] name="observation"
      init: ObjectExpression[445,485]
        properties[0]: Property[447,459] kind="init"
          key: Identifier[447,452] name="trace"
          value: Identifier[454,459] name="trace"
        properties[1]: Property[461,483] kind="init"
          key: Identifier[461,467] name="result"
          value: CallExpression[469,483]
            callee: Identifier[469,475] name="serial"
            arguments: Identifier[476,482] name="result"
  body[9]: IfStatement[487,538]
    test: BinaryExpression[491,510] operator="!=="
      left: Identifier[491,496] name="error"
      right: Identifier[501,510] name="undefined"
    consequent: ExpressionStatement[512,538]
      expression: AssignmentExpression[512,537] operator="="
        left: MemberExpression[512,529]
          object: Identifier[512,523] name="observation"
          property: Identifier[524,529] name="error"
        right: Identifier[532,537] name="error"
  body[10]: IfStatement[539,601]
    test: MemberExpression[543,554]
      object: Identifier[543,546] name="out"
      property: Identifier[547,554] name="capture"
    consequent: ExpressionStatement[556,601]
      expression: AssignmentExpression[556,600] operator="="
        left: MemberExpression[556,576]
          object: Identifier[556,567] name="observation"
          property: Identifier[568,576] name="captured"
        right: CallExpression[579,600]
          callee: Identifier[579,585] name="serial"
          arguments: CallExpression[586,599]
            callee: MemberExpression[586,597]
              object: Identifier[586,589] name="out"
              property: Identifier[590,597] name="capture"
  body[11]: IfStatement[602,657]
    test: BinaryExpression[606,619] operator="in"
      left: Literal[606,612] value="seen" raw="\"seen\""
      right: Identifier[616,619] name="out"
    consequent: ExpressionStatement[621,657]
      expression: AssignmentExpression[621,656] operator="="
        left: MemberExpression[621,637]
          object: Identifier[621,632] name="observation"
          property: Identifier[633,637] name="seen"
        right: CallExpression[640,656]
          callee: Identifier[640,646] name="serial"
          arguments: MemberExpression[647,655]
            object: Identifier[647,650] name="out"
            property: Identifier[651,655] name="seen"
  body[12]: IfStatement[658,720]
    test: BinaryExpression[662,685] operator="!=="
      left: MemberExpression[662,671]
        object: Identifier[662,665] name="out"
        property: Identifier[666,671] name="error"
      right: Identifier[676,685] name="undefined"
    consequent: ExpressionStatement[687,720]
      expression: AssignmentExpression[687,719] operator="="
        left: MemberExpression[687,707]
          object: Identifier[687,698] name="observation"
          property: Identifier[699,707] name="tdzError"
        right: MemberExpression[710,719]
          object: Identifier[710,713] name="out"
          property: Identifier[714,719] name="error"
  body[13]: ExpressionStatement[721,762]
    expression: CallExpression[721,761]
      callee: MemberExpression[721,732]
        object: Identifier[721,728] name="console"
        property: Identifier[729,732] name="log"
      arguments: CallExpression[733,760]
        callee: MemberExpression[733,747]
          object: Identifier[733,737] name="JSON"
          property: Identifier[738,747] name="stringify"
        arguments: Identifier[748,759] name="observation"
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

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":false},"mangle":false}: code

```
var trace=[],out={},result,error;function serial(value){return typeof value+":"+String(value)}var value=2;Object.defineProperty(globalThis,"right",{configurable:!0,get:function(){trace.push("get:right");return value}});function f(b){var a=5;return a+=b}out.f=f;try{result=out.f(value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==void 0)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==void 0)observation.tdzError=out.error;console.log(JSON.stringify(observation));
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
