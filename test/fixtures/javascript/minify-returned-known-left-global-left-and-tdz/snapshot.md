## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ,[14,15] name[16,19] =[20,21] {[22,23] }[23,24] ;[24,25] function[26,34] name[35,41] ([41,42] name[42,47] )[47,48] {[49,50] return[51,57] typeof[58,64] name[65,70] +/-[71,72] string[73,76|74,75]=":" +/-[77,78] name[79,85] ([85,86] name[86,91] )[91,92] ;[92,93] }[94,95] var[96,99] name[100,105] =[106,107] num[108,109] ;[109,110] name[111,117] .[117,118] name[118,132] ([132,133] name[133,143] ,[143,144] string[145,152|146,151]="right" ,[152,153] {[154,155] name[160,172] :[172,173] true[174,178] ,[178,179] name[184,187] :[187,188] function[189,197] ([198,199] )[199,200] {[201,202] name[211,216] .[216,217] name[217,221] ([221,222] string[222,233|223,232]="get:right" )[233,234] ;[234,235] return[244,250] name[251,256] ;[256,257] }[262,263] }[264,265] )[265,266] ;[266,267] var[268,271] name[272,273] =[273,274] num[274,275] ;[275,276] function[276,284] name[285,295] ([295,296] name[296,297] )[297,298] {[298,299] return[299,305] name[306,307] _=[307,309] name[309,310] }[310,311] function[311,319] name[320,328] ([328,329] )[329,330] {[330,331] var[331,334] name[335,339] =[339,340] num[340,341] ;[341,342] return[342,348] name[349,353] _=[353,355] name[355,360] }[360,361] name[361,364] .[364,365] name[365,366] =[366,367] name[367,377] ;[377,378] name[378,381] .[381,382] name[382,383] ([383,384] num[384,385] )[385,386] ;[386,387] try[387,390] {[390,391] name[391,394] .[394,395] name[395,398] =[398,399] name[399,407] ([407,408] )[408,409] }[409,410] catch[410,415] ([415,416] name[416,421] )[421,422] {[422,423] name[423,426] .[426,427] name[427,432] =[432,433] name[433,438] .[438,439] name[439,443] }[443,444] name[444,447] name[448,453] =[453,454] num[454,455] ;[455,456] var[457,460] name[461,467] ,[467,468] name[469,474] ;[474,475] try[476,479] {[480,481] name[482,488] =[489,490] name[491,494] [[494,495] string[495,498|496,497]="f" ][498,499] ([499,500] name[500,505] )[505,506] ;[506,507] }[508,509] catch[510,515] ([516,517] name[517,523] )[523,524] {[525,526] name[527,532] =[533,534] name[535,541] .[541,542] name[542,546] +/-[547,548] string[549,552|550,551]=":" +/-[553,554] name[555,561] .[561,562] name[562,569] ;[569,570] }[571,572] var[573,576] name[577,588] =[589,590] {[591,592] name[593,598] :[598,599] name[600,605] ,[605,606] name[607,613] :[613,614] name[615,621] ([621,622] name[622,628] )[628,629] }[630,631] ;[631,632] if[633,635] ([636,637] name[637,642] ==/!=/===/!==[643,646] name[647,656] )[656,657] name[658,669] .[669,670] name[670,675] =[676,677] name[678,683] ;[683,684] if[685,687] ([688,689] name[689,692] .[692,693] name[693,700] )[700,701] name[702,713] .[713,714] name[714,722] =[723,724] name[725,731] ([731,732] name[732,735] .[735,736] name[736,743] ([743,744] )[744,745] )[745,746] ;[746,747] if[748,750] ([751,752] string[752,758|753,757]="seen" in[759,761] name[762,765] )[765,766] name[767,778] .[778,779] name[779,783] =[784,785] name[786,792] ([792,793] name[793,796] .[796,797] name[797,801] )[801,802] ;[802,803] if[804,806] ([807,808] name[808,811] .[811,812] name[812,817] ==/!=/===/!==[818,821] name[822,831] )[831,832] name[833,844] .[844,845] name[845,853] =[854,855] name[856,859] .[859,860] name[860,865] ;[865,866] name[867,874] .[874,875] name[875,878] ([878,879] name[879,883] .[883,884] name[884,893] ([893,894] name[894,905] )[905,906] )[906,907] ;[907,908] end=909
```

## parses: tree

```
Program[0,909] sourceType="module"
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
  body[4]: VariableDeclaration[268,276] kind="var"
    declarations: VariableDeclarator[272,275]
      id: Identifier[272,273] name="a"
      init: Literal[274,275] value=5 raw="5"
  body[5]: FunctionDeclaration[276,311]
    id: Identifier[285,295] name="globalLeft"
    params: Identifier[296,297] name="b"
    body: BlockStatement[298,311]
      body: ReturnStatement[299,310]
        argument: AssignmentExpression[306,310] operator="+="
          left: Identifier[306,307] name="a"
          right: Identifier[309,310] name="b"
  body[6]: FunctionDeclaration[311,361]
    id: Identifier[320,328] name="localTdz"
    body: BlockStatement[330,361]
      body[0]: VariableDeclaration[331,342] kind="var"
        declarations: VariableDeclarator[335,341]
          id: Identifier[335,339] name="held"
          init: Literal[340,341] value=5 raw="5"
      body[1]: ReturnStatement[342,360]
        argument: AssignmentExpression[349,360] operator="+="
          left: Identifier[349,353] name="held"
          right: Identifier[355,360] name="later"
  body[7]: ExpressionStatement[361,378]
    expression: AssignmentExpression[361,377] operator="="
      left: MemberExpression[361,366]
        object: Identifier[361,364] name="out"
        property: Identifier[365,366] name="f"
      right: Identifier[367,377] name="globalLeft"
  body[8]: ExpressionStatement[378,387]
    expression: CallExpression[378,386]
      callee: MemberExpression[378,383]
        object: Identifier[378,381] name="out"
        property: Identifier[382,383] name="f"
      arguments: Literal[384,385] value=1 raw="1"
  body[9]: TryStatement[387,444]
    block: BlockStatement[390,410]
      body: ExpressionStatement[391,409]
        expression: AssignmentExpression[391,409] operator="="
          left: MemberExpression[391,398]
            object: Identifier[391,394] name="out"
            property: Identifier[395,398] name="tdz"
          right: CallExpression[399,409]
            callee: Identifier[399,407] name="localTdz"
    handler: CatchClause[410,444]
      param: Identifier[416,421] name="error"
      body: BlockStatement[422,444]
        body: ExpressionStatement[423,443]
          expression: AssignmentExpression[423,443] operator="="
            left: MemberExpression[423,432]
              object: Identifier[423,426] name="out"
              property: Identifier[427,432] name="error"
            right: MemberExpression[433,443]
              object: Identifier[433,438] name="error"
              property: Identifier[439,443] name="name"
  body[10]: VariableDeclaration[444,456] kind="let"
    declarations: VariableDeclarator[448,455]
      id: Identifier[448,453] name="later"
      init: Literal[454,455] value=3 raw="3"
  body[11]: VariableDeclaration[457,475] kind="var"
    declarations[0]: VariableDeclarator[461,467]
      id: Identifier[461,467] name="result"
    declarations[1]: VariableDeclarator[469,474]
      id: Identifier[469,474] name="error"
  body[12]: TryStatement[476,572]
    block: BlockStatement[480,509]
      body: ExpressionStatement[482,507]
        expression: AssignmentExpression[482,506] operator="="
          left: Identifier[482,488] name="result"
          right: CallExpression[491,506]
            callee: MemberExpression[491,499] computed
              object: Identifier[491,494] name="out"
              property: Literal[495,498] value="f" raw="\"f\""
            arguments: Identifier[500,505] name="value"
    handler: CatchClause[510,572]
      param: Identifier[517,523] name="caught"
      body: BlockStatement[525,572]
        body: ExpressionStatement[527,570]
          expression: AssignmentExpression[527,569] operator="="
            left: Identifier[527,532] name="error"
            right: BinaryExpression[535,569] operator="+"
              left: BinaryExpression[535,552] operator="+"
                left: MemberExpression[535,546]
                  object: Identifier[535,541] name="caught"
                  property: Identifier[542,546] name="name"
                right: Literal[549,552] value=":" raw="\":\""
              right: MemberExpression[555,569]
                object: Identifier[555,561] name="caught"
                property: Identifier[562,569] name="message"
  body[13]: VariableDeclaration[573,632] kind="var"
    declarations: VariableDeclarator[577,631]
      id: Identifier[577,588] name="observation"
      init: ObjectExpression[591,631]
        properties[0]: Property[593,605] kind="init"
          key: Identifier[593,598] name="trace"
          value: Identifier[600,605] name="trace"
        properties[1]: Property[607,629] kind="init"
          key: Identifier[607,613] name="result"
          value: CallExpression[615,629]
            callee: Identifier[615,621] name="serial"
            arguments: Identifier[622,628] name="result"
  body[14]: IfStatement[633,684]
    test: BinaryExpression[637,656] operator="!=="
      left: Identifier[637,642] name="error"
      right: Identifier[647,656] name="undefined"
    consequent: ExpressionStatement[658,684]
      expression: AssignmentExpression[658,683] operator="="
        left: MemberExpression[658,675]
          object: Identifier[658,669] name="observation"
          property: Identifier[670,675] name="error"
        right: Identifier[678,683] name="error"
  body[15]: IfStatement[685,747]
    test: MemberExpression[689,700]
      object: Identifier[689,692] name="out"
      property: Identifier[693,700] name="capture"
    consequent: ExpressionStatement[702,747]
      expression: AssignmentExpression[702,746] operator="="
        left: MemberExpression[702,722]
          object: Identifier[702,713] name="observation"
          property: Identifier[714,722] name="captured"
        right: CallExpression[725,746]
          callee: Identifier[725,731] name="serial"
          arguments: CallExpression[732,745]
            callee: MemberExpression[732,743]
              object: Identifier[732,735] name="out"
              property: Identifier[736,743] name="capture"
  body[16]: IfStatement[748,803]
    test: BinaryExpression[752,765] operator="in"
      left: Literal[752,758] value="seen" raw="\"seen\""
      right: Identifier[762,765] name="out"
    consequent: ExpressionStatement[767,803]
      expression: AssignmentExpression[767,802] operator="="
        left: MemberExpression[767,783]
          object: Identifier[767,778] name="observation"
          property: Identifier[779,783] name="seen"
        right: CallExpression[786,802]
          callee: Identifier[786,792] name="serial"
          arguments: MemberExpression[793,801]
            object: Identifier[793,796] name="out"
            property: Identifier[797,801] name="seen"
  body[17]: IfStatement[804,866]
    test: BinaryExpression[808,831] operator="!=="
      left: MemberExpression[808,817]
        object: Identifier[808,811] name="out"
        property: Identifier[812,817] name="error"
      right: Identifier[822,831] name="undefined"
    consequent: ExpressionStatement[833,866]
      expression: AssignmentExpression[833,865] operator="="
        left: MemberExpression[833,853]
          object: Identifier[833,844] name="observation"
          property: Identifier[845,853] name="tdzError"
        right: MemberExpression[856,865]
          object: Identifier[856,859] name="out"
          property: Identifier[860,865] name="error"
  body[18]: ExpressionStatement[867,908]
    expression: CallExpression[867,907]
      callee: MemberExpression[867,878]
        object: Identifier[867,874] name="console"
        property: Identifier[875,878] name="log"
      arguments: CallExpression[879,906]
        callee: MemberExpression[879,893]
          object: Identifier[879,883] name="JSON"
          property: Identifier[884,893] name="stringify"
        arguments: Identifier[894,905] name="observation"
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
var a = 5;
function globalLeft(b) {
  return a += b;
}
function localTdz() {
  var held = 5;
  return held += later;
}
out.f = globalLeft;
out.f(1);
try {
  out.tdz = localTdz();
} catch (error) {
  out.error = error.name;
}
let later = 3;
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
var trace=[],out={};function serial(value){return typeof value+":"+String(value)}var value=2;Object.defineProperty(globalThis,"right",{configurable:true,get:function(){trace.push("get:right");return value}});var a=5;function globalLeft(b){return a+=b}function localTdz(){var held=5;return held+=later}out.f=globalLeft;out.f(1);try{out.tdz=localTdz()}catch(error){out.error=error.name}let later=3;var result,error;try{result=out["f"](value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==undefined)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==undefined)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":true},"mangle":false}: code

```
var trace=[],out={},result,error;function serial(value){return typeof value+":"+String(value)}var value=2;Object.defineProperty(globalThis,"right",{configurable:!0,get:function(){trace.push("get:right");return value}});var a=5;function globalLeft(b){return a+=b}function localTdz(){return 5+later}out.f=globalLeft;out.f(1);try{out.tdz=localTdz()}catch(error){out.error=error.name}let later=3;try{result=out.f(value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==void 0)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==void 0)observation.tdzError=out.error;console.log(JSON.stringify(observation));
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
var a=5;function globalLeft(b){return a+=b}function localTdz(){var held=5;return held+=later}out.f=globalLeft;out.f(1);try{out.tdz=localTdz()}catch(error){out.error=error.name}let later=3;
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
