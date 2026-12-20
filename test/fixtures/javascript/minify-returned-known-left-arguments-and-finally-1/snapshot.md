## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ,[14,15] name[16,19] =[20,21] {[22,23] }[23,24] ;[24,25] function[26,34] name[35,41] ([41,42] name[42,47] )[47,48] {[49,50] return[51,57] typeof[58,64] name[65,70] +/-[71,72] string[73,76|74,75]=":" +/-[77,78] name[79,85] ([85,86] name[86,91] )[91,92] ;[92,93] }[94,95] var[96,99] name[100,105] =[106,107] num[108,109] ;[109,110] name[111,117] .[117,118] name[118,132] ([132,133] name[133,143] ,[143,144] string[145,152|146,151]="right" ,[152,153] {[154,155] name[160,172] :[172,173] true[174,178] ,[178,179] name[184,187] :[187,188] function[189,197] ([198,199] )[199,200] {[201,202] name[211,216] .[216,217] name[217,221] ([221,222] string[222,233|223,232]="get:right" )[233,234] ;[234,235] return[244,250] name[251,256] ;[256,257] }[262,263] }[264,265] )[265,266] ;[266,267] function[268,276] name[277,281] ([281,282] name[282,283] )[283,284] {[284,285] var[285,288] name[289,290] =[290,291] num[291,292] ;[292,293] name[293,302] [[302,303] num[303,304] ][304,305] =[305,306] num[306,307] ;[307,308] return[308,314] name[315,316] _=[316,318] name[318,319] }[319,320] function[320,328] name[329,332] ([332,333] name[333,334] )[334,335] {[335,336] var[336,339] name[340,341] =[341,342] num[342,343] ;[343,344] try[344,347] {[347,348] return[348,354] name[355,356] _=[356,358] name[358,359] }[359,360] finally[360,367] {[367,368] name[368,371] .[371,372] name[372,376] =[376,377] name[377,378] }[378,379] }[379,380] name[380,383] .[383,384] name[384,388] =[388,389] name[389,393] ;[393,394] name[394,397] .[397,398] name[398,401] =[401,402] name[402,405] ;[405,406] var[407,410] name[411,417] ,[417,418] name[419,424] ;[424,425] try[426,429] {[430,431] name[432,438] =[439,440] name[441,444] [[444,445] string[445,451|446,450]="args" ][451,452] ([452,453] name[453,458] )[458,459] ;[459,460] }[461,462] catch[463,468] ([469,470] name[470,476] )[476,477] {[478,479] name[480,485] =[486,487] name[488,494] .[494,495] name[495,499] +/-[500,501] string[502,505|503,504]=":" +/-[506,507] name[508,514] .[514,515] name[515,522] ;[522,523] }[524,525] var[526,529] name[530,541] =[542,543] {[544,545] name[546,551] :[551,552] name[553,558] ,[558,559] name[560,566] :[566,567] name[568,574] ([574,575] name[575,581] )[581,582] }[583,584] ;[584,585] if[586,588] ([589,590] name[590,595] ==/!=/===/!==[596,599] name[600,609] )[609,610] name[611,622] .[622,623] name[623,628] =[629,630] name[631,636] ;[636,637] if[638,640] ([641,642] name[642,645] .[645,646] name[646,653] )[653,654] name[655,666] .[666,667] name[667,675] =[676,677] name[678,684] ([684,685] name[685,688] .[688,689] name[689,696] ([696,697] )[697,698] )[698,699] ;[699,700] if[701,703] ([704,705] string[705,711|706,710]="seen" in[712,714] name[715,718] )[718,719] name[720,731] .[731,732] name[732,736] =[737,738] name[739,745] ([745,746] name[746,749] .[749,750] name[750,754] )[754,755] ;[755,756] if[757,759] ([760,761] name[761,764] .[764,765] name[765,770] ==/!=/===/!==[771,774] name[775,784] )[784,785] name[786,797] .[797,798] name[798,806] =[807,808] name[809,812] .[812,813] name[813,818] ;[818,819] name[820,827] .[827,828] name[828,831] ([831,832] name[832,836] .[836,837] name[837,846] ([846,847] name[847,858] )[858,859] )[859,860] ;[860,861] end=862
```

## parses: tree

```
Program[0,862] sourceType="module"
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
  body[9]: TryStatement[426,525]
    block: BlockStatement[430,462]
      body: ExpressionStatement[432,460]
        expression: AssignmentExpression[432,459] operator="="
          left: Identifier[432,438] name="result"
          right: CallExpression[441,459]
            callee: MemberExpression[441,452] computed
              object: Identifier[441,444] name="out"
              property: Literal[445,451] value="args" raw="\"args\""
            arguments: Identifier[453,458] name="value"
    handler: CatchClause[463,525]
      param: Identifier[470,476] name="caught"
      body: BlockStatement[478,525]
        body: ExpressionStatement[480,523]
          expression: AssignmentExpression[480,522] operator="="
            left: Identifier[480,485] name="error"
            right: BinaryExpression[488,522] operator="+"
              left: BinaryExpression[488,505] operator="+"
                left: MemberExpression[488,499]
                  object: Identifier[488,494] name="caught"
                  property: Identifier[495,499] name="name"
                right: Literal[502,505] value=":" raw="\":\""
              right: MemberExpression[508,522]
                object: Identifier[508,514] name="caught"
                property: Identifier[515,522] name="message"
  body[10]: VariableDeclaration[526,585] kind="var"
    declarations: VariableDeclarator[530,584]
      id: Identifier[530,541] name="observation"
      init: ObjectExpression[544,584]
        properties[0]: Property[546,558] kind="init"
          key: Identifier[546,551] name="trace"
          value: Identifier[553,558] name="trace"
        properties[1]: Property[560,582] kind="init"
          key: Identifier[560,566] name="result"
          value: CallExpression[568,582]
            callee: Identifier[568,574] name="serial"
            arguments: Identifier[575,581] name="result"
  body[11]: IfStatement[586,637]
    test: BinaryExpression[590,609] operator="!=="
      left: Identifier[590,595] name="error"
      right: Identifier[600,609] name="undefined"
    consequent: ExpressionStatement[611,637]
      expression: AssignmentExpression[611,636] operator="="
        left: MemberExpression[611,628]
          object: Identifier[611,622] name="observation"
          property: Identifier[623,628] name="error"
        right: Identifier[631,636] name="error"
  body[12]: IfStatement[638,700]
    test: MemberExpression[642,653]
      object: Identifier[642,645] name="out"
      property: Identifier[646,653] name="capture"
    consequent: ExpressionStatement[655,700]
      expression: AssignmentExpression[655,699] operator="="
        left: MemberExpression[655,675]
          object: Identifier[655,666] name="observation"
          property: Identifier[667,675] name="captured"
        right: CallExpression[678,699]
          callee: Identifier[678,684] name="serial"
          arguments: CallExpression[685,698]
            callee: MemberExpression[685,696]
              object: Identifier[685,688] name="out"
              property: Identifier[689,696] name="capture"
  body[13]: IfStatement[701,756]
    test: BinaryExpression[705,718] operator="in"
      left: Literal[705,711] value="seen" raw="\"seen\""
      right: Identifier[715,718] name="out"
    consequent: ExpressionStatement[720,756]
      expression: AssignmentExpression[720,755] operator="="
        left: MemberExpression[720,736]
          object: Identifier[720,731] name="observation"
          property: Identifier[732,736] name="seen"
        right: CallExpression[739,755]
          callee: Identifier[739,745] name="serial"
          arguments: MemberExpression[746,754]
            object: Identifier[746,749] name="out"
            property: Identifier[750,754] name="seen"
  body[14]: IfStatement[757,819]
    test: BinaryExpression[761,784] operator="!=="
      left: MemberExpression[761,770]
        object: Identifier[761,764] name="out"
        property: Identifier[765,770] name="error"
      right: Identifier[775,784] name="undefined"
    consequent: ExpressionStatement[786,819]
      expression: AssignmentExpression[786,818] operator="="
        left: MemberExpression[786,806]
          object: Identifier[786,797] name="observation"
          property: Identifier[798,806] name="tdzError"
        right: MemberExpression[809,818]
          object: Identifier[809,812] name="out"
          property: Identifier[813,818] name="error"
  body[15]: ExpressionStatement[820,861]
    expression: CallExpression[820,860]
      callee: MemberExpression[820,831]
        object: Identifier[820,827] name="console"
        property: Identifier[828,831] name="log"
      arguments: CallExpression[832,859]
        callee: MemberExpression[832,846]
          object: Identifier[832,836] name="JSON"
          property: Identifier[837,846] name="stringify"
        arguments: Identifier[847,858] name="observation"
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
  result = out["args"](value);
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
var trace=[],out={};function serial(value){return typeof value+":"+String(value)}var value=2;Object.defineProperty(globalThis,"right",{configurable:true,get:function(){trace.push("get:right");return value}});function args(b){var a=5;arguments[0]=3;return a+=b}function fin(b){var a=5;try{return a+=b}finally{out.seen=a}}out.args=args;out.fin=fin;var result,error;try{result=out["args"](value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==undefined)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==undefined)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":true},"mangle":false}: code

```
var trace=[],out={},result,error;function serial(value){return typeof value+":"+String(value)}var value=2;Object.defineProperty(globalThis,"right",{configurable:!0,get:function(){trace.push("get:right");return value}});function args(b){var a=5;arguments[0]=3;return a+b}function fin(b){var a=5;try{return a+=b}finally{out.seen=a}}out.args=args;out.fin=fin;try{result=out.args(value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==void 0)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==void 0)observation.tdzError=out.error;console.log(JSON.stringify(observation));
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
try { result = out["args"](value); }
catch (caught) { error = caught.name + ":" + caught.message; }
var observation = { trace: trace, result: serial(result) };
if (error !== undefined) observation.error = error;
if (out.capture) observation.captured = serial(out.capture());
if ("seen" in out) observation.seen = serial(out.seen);
if (out.error !== undefined) observation.tdzError = out.error;
console.log(JSON.stringify(observation));

```
