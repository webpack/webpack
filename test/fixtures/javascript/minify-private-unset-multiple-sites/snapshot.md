## tokenizes: tokens

```
name[0,3] name[4,13] ;[13,14] name[15,25] .[25,26] name[26,33] =[34,35] ([36,37] name[37,42] )[42,43] =>[44,46] name[51,60] ?[61,62] name[63,72] ([72,73] name[73,78] )[78,79] +/-[80,81] string[82,111|83,110]=":UNREACHABLE_FEATURE_BRANCH" :[112,113] name[114,119] ;[119,120] comment[122,159|124,159|122,124]// name[160,163] name[164,173] ;[173,174] export[175,181] function[182,190] name[191,198] ([198,199] name[199,203] )[203,204] {[205,206] name[211,220] =[221,222] name[223,227] ;[227,228] }[229,230] name[231,241] .[241,242] name[242,245] =[246,247] ([248,249] name[249,254] )[254,255] =>[256,258] ([259,260] name[260,269] ?[270,271] name[272,281] ([281,282] name[282,287] )[287,288] :[289,290] name[291,296] )[296,297] ;[297,298] comment[300,348|302,348|300,302]// name[349,359] .[359,360] name[360,368] =[369,370] function[371,379] ([380,381] name[381,386] )[386,387] {[388,389] var[394,397] name[398,402] ;[402,403] return[408,414] ([415,416] )[416,417] =>[418,420] ([421,422] name[422,426] ?[427,428] name[429,433] ([433,434] name[434,439] )[439,440] :[441,442] name[443,448] )[448,449] ;[449,450] }[451,452] ;[452,453] comment[455,515|457,515|455,457]// name[516,519] name[520,527] ;[527,528] name[529,539] .[539,540] name[540,545] =[546,547] ([548,549] )[549,550] =>[551,553] ([554,555] name[555,562] ++/--[562,564] ,[564,565] name[566,573] )[573,574] ;[574,575] comment[577,651|579,651|577,579]// name[652,655] name[656,660] ;[660,661] export[662,668] function[669,677] name[678,683] ([683,684] name[684,689] )[689,690] {[691,692] if[697,699] ([700,701] name[701,705] )[705,706] name[707,711] ([711,712] name[712,717] )[717,718] ;[718,719] if[724,726] ([727,728] !/~[728,729] name[729,733] )[733,734] name[735,742] .[742,743] name[743,746] ([746,747] string[747,756|748,755]="no hook" )[756,757] ;[757,758] name[763,770] .[770,771] name[771,774] ([774,775] typeof[775,781] name[782,786] ==/!=/===/!==[787,790] string[791,801|792,800]="function" ?[802,803] name[804,808] ([808,809] name[809,814] )[814,815] :[816,817] name[818,823] )[823,824] ;[824,825] name[830,837] .[837,838] name[838,841] ([841,842] name[842,846] ==/!=/===/!==[847,850] name[851,860] ,[860,861] name[862,866] ==/!=/===/!==[867,869] null[870,874] )[874,875] ;[875,876] name[881,888] .[888,889] name[889,892] ([892,893] name[893,897] ??[898,900] name[901,906] ,[906,907] name[908,912] ||[913,915] name[916,921] ,[921,922] name[923,927] &&[928,930] name[931,935] ([935,936] name[936,941] )[941,942] )[942,943] ;[943,944] name[949,953] ?.[953,955] ([955,956] name[956,961] )[961,962] ;[962,963] name[968,975] .[975,976] name[976,979] ([979,980] name[980,984] ?.[984,986] name[986,990] )[990,991] ;[991,992] }[993,994] comment[996,1056|998,1056|996,998]// name[1057,1060] name[1061,1069] ;[1069,1070] export[1071,1077] function[1078,1086] name[1087,1091] ([1091,1092] name[1092,1097] )[1097,1098] {[1099,1100] return[1105,1111] name[1112,1117] ==/!=/===/!==[1118,1121] name[1122,1130] ;[1130,1131] }[1132,1133] end=1134
```

## parses: tree

```
Program[0,1134] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="let"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,13] name="transform"
  body[1]: ExpressionStatement[15,120]
    expression: AssignmentExpression[15,119] operator="="
      left: MemberExpression[15,33]
        object: Identifier[15,25] name="globalThis"
        property: Identifier[26,33] name="process"
      right: ArrowFunctionExpression[36,119] expression
        params: Identifier[37,42] name="value"
        body: ConditionalExpression[51,119]
          test: Identifier[51,60] name="transform"
          consequent: BinaryExpression[63,111] operator="+"
            left: CallExpression[63,79]
              callee: Identifier[63,72] name="transform"
              arguments: Identifier[73,78] name="value"
            right: Literal[82,111] value=":UNREACHABLE_FEATURE_BRANCH" raw="\":UNREACHABLE_FEATURE_BRANCH\""
          alternate: Identifier[114,119] name="value"
  body[2]: VariableDeclaration[160,174] kind="let"
    declarations: VariableDeclarator[164,173]
      id: Identifier[164,173] name="installed"
  body[3]: ExportNamedDeclaration[175,230]
    declaration: FunctionDeclaration[182,230]
      id: Identifier[191,198] name="install"
      params: Identifier[199,203] name="next"
      body: BlockStatement[205,230]
        body: ExpressionStatement[211,228]
          expression: AssignmentExpression[211,227] operator="="
            left: Identifier[211,220] name="installed"
            right: Identifier[223,227] name="next"
  body[4]: ExpressionStatement[231,298]
    expression: AssignmentExpression[231,297] operator="="
      left: MemberExpression[231,245]
        object: Identifier[231,241] name="globalThis"
        property: Identifier[242,245] name="run"
      right: ArrowFunctionExpression[248,297] expression
        params: Identifier[249,254] name="value"
        body: ConditionalExpression[260,296]
          test: Identifier[260,269] name="installed"
          consequent: CallExpression[272,288]
            callee: Identifier[272,281] name="installed"
            arguments: Identifier[282,287] name="value"
          alternate: Identifier[291,296] name="value"
  body[5]: ExpressionStatement[349,453]
    expression: AssignmentExpression[349,452] operator="="
      left: MemberExpression[349,368]
        object: Identifier[349,359] name="globalThis"
        property: Identifier[360,368] name="fnScoped"
      right: FunctionExpression[371,452]
        params: Identifier[381,386] name="value"
        body: BlockStatement[388,452]
          body[0]: VariableDeclaration[394,403] kind="var"
            declarations: VariableDeclarator[398,402]
              id: Identifier[398,402] name="hook"
          body[1]: ReturnStatement[408,450]
            argument: ArrowFunctionExpression[415,449] expression
              body: ConditionalExpression[422,448]
                test: Identifier[422,426] name="hook"
                consequent: CallExpression[429,440]
                  callee: Identifier[429,433] name="hook"
                  arguments: Identifier[434,439] name="value"
                alternate: Identifier[443,448] name="value"
  body[6]: VariableDeclaration[516,528] kind="let"
    declarations: VariableDeclarator[520,527]
      id: Identifier[520,527] name="counter"
  body[7]: ExpressionStatement[529,575]
    expression: AssignmentExpression[529,574] operator="="
      left: MemberExpression[529,545]
        object: Identifier[529,539] name="globalThis"
        property: Identifier[540,545] name="count"
      right: ArrowFunctionExpression[548,574] expression
        body: SequenceExpression[555,573]
          expressions[0]: UpdateExpression[555,564] operator="++"
            argument: Identifier[555,562] name="counter"
          expressions[1]: Identifier[566,573] name="counter"
  body[8]: VariableDeclaration[652,661] kind="let"
    declarations: VariableDeclarator[656,660]
      id: Identifier[656,660] name="hook"
  body[9]: ExportNamedDeclaration[662,994]
    declaration: FunctionDeclaration[669,994]
      id: Identifier[678,683] name="sites"
      params: Identifier[684,689] name="value"
      body: BlockStatement[691,994]
        body[0]: IfStatement[697,719]
          test: Identifier[701,705] name="hook"
          consequent: ExpressionStatement[707,719]
            expression: CallExpression[707,718]
              callee: Identifier[707,711] name="hook"
              arguments: Identifier[712,717] name="value"
        body[1]: IfStatement[724,758]
          test: UnaryExpression[728,733] prefix operator="!"
            argument: Identifier[729,733] name="hook"
          consequent: ExpressionStatement[735,758]
            expression: CallExpression[735,757]
              callee: MemberExpression[735,746]
                object: Identifier[735,742] name="console"
                property: Identifier[743,746] name="log"
              arguments: Literal[747,756] value="no hook" raw="\"no hook\""
        body[2]: ExpressionStatement[763,825]
          expression: CallExpression[763,824]
            callee: MemberExpression[763,774]
              object: Identifier[763,770] name="console"
              property: Identifier[771,774] name="log"
            arguments: ConditionalExpression[775,823]
              test: BinaryExpression[775,801] operator="==="
                left: UnaryExpression[775,786] prefix operator="typeof"
                  argument: Identifier[782,786] name="hook"
                right: Literal[791,801] value="function" raw="\"function\""
              consequent: CallExpression[804,815]
                callee: Identifier[804,808] name="hook"
                arguments: Identifier[809,814] name="value"
              alternate: Identifier[818,823] name="value"
        body[3]: ExpressionStatement[830,876]
          expression: CallExpression[830,875]
            callee: MemberExpression[830,841]
              object: Identifier[830,837] name="console"
              property: Identifier[838,841] name="log"
            arguments[0]: BinaryExpression[842,860] operator="==="
              left: Identifier[842,846] name="hook"
              right: Identifier[851,860] name="undefined"
            arguments[1]: BinaryExpression[862,874] operator="!="
              left: Identifier[862,866] name="hook"
              right: Literal[870,874] raw="null"
        body[4]: ExpressionStatement[881,944]
          expression: CallExpression[881,943]
            callee: MemberExpression[881,892]
              object: Identifier[881,888] name="console"
              property: Identifier[889,892] name="log"
            arguments[0]: LogicalExpression[893,906] operator="??"
              left: Identifier[893,897] name="hook"
              right: Identifier[901,906] name="value"
            arguments[1]: LogicalExpression[908,921] operator="||"
              left: Identifier[908,912] name="hook"
              right: Identifier[916,921] name="value"
            arguments[2]: LogicalExpression[923,942] operator="&&"
              left: Identifier[923,927] name="hook"
              right: CallExpression[931,942]
                callee: Identifier[931,935] name="hook"
                arguments: Identifier[936,941] name="value"
        body[5]: ExpressionStatement[949,963]
          expression: ChainExpression[949,962]
            expression: CallExpression[949,962] optional
              callee: Identifier[949,953] name="hook"
              arguments: Identifier[956,961] name="value"
        body[6]: ExpressionStatement[968,992]
          expression: CallExpression[968,991]
            callee: MemberExpression[968,979]
              object: Identifier[968,975] name="console"
              property: Identifier[976,979] name="log"
            arguments: ChainExpression[980,990]
              expression: MemberExpression[980,990] optional
                object: Identifier[980,984] name="hook"
                property: Identifier[986,990] name="name"
  body[10]: VariableDeclaration[1057,1070] kind="let"
    declarations: VariableDeclarator[1061,1069]
      id: Identifier[1061,1069] name="sentinel"
  body[11]: ExportNamedDeclaration[1071,1133]
    declaration: FunctionDeclaration[1078,1133]
      id: Identifier[1087,1091] name="read"
      params: Identifier[1092,1097] name="value"
      body: BlockStatement[1099,1133]
        body: ReturnStatement[1105,1131]
          argument: BinaryExpression[1112,1130] operator="==="
            left: Identifier[1112,1117] name="value"
            right: Identifier[1122,1130] name="sentinel"
```

## prints {"mode":"beautify"}: code

```
let transform;
globalThis.process = (value) => transform ? transform(value) +
  ":UNREACHABLE_FEATURE_BRANCH" : value;
let installed;
export function install(next) {
  installed = next;
}
globalThis.run = (value) => installed ? installed(value) : value;
globalThis.fnScoped = function (value) {
  var hook;
  return () => hook ? hook(value) : value;
};
let counter;
globalThis.count = () => (counter++, counter);
let hook;
export function sites(value) {
  if (hook) hook(value);
  if (!hook) console.log("no hook");
  console.log(typeof hook === "function" ? hook(value) : value);
  console.log(hook === undefined, hook != null);
  console.log(hook ?? value, hook || value, hook && hook(value));
  hook?.(value);
  console.log(hook?.name);
}
let sentinel;
export function read(value) {
  return value === sentinel;
}
```

## prints {"mode":"minify"}: code

```
let transform;globalThis.process=value=>transform?transform(value)+":UNREACHABLE_FEATURE_BRANCH":value;let installed;export function install(next){installed=next}globalThis.run=value=>installed?installed(value):value;globalThis.fnScoped=function(value){var hook;return()=>hook?hook(value):value};let counter;globalThis.count=()=>(counter++,counter);let hook;export function sites(value){if(hook)hook(value);if(!hook)console.log("no hook");console.log(typeof hook==="function"?hook(value):value);console.log(hook===undefined,hook!=null);console.log(hook??value,hook||value,hook&&hook(value));hook?.(value);console.log(hook?.name)}let sentinel;export function read(value){return value===sentinel}
```

## prints {"compress":{"defaults":true,"toplevel":true,"reduce_vars":true,"unused":true,"passes":10},"mangle":false,"mode":"minify"}: code

```
globalThis.process=value=>value;let installed;export function install(next){installed=next}globalThis.run=value=>installed?installed(value):value,globalThis.fnScoped=function(value){return()=>value};let counter;globalThis.count=()=>++counter;let hook;export function sites(value){console.log("no hook"),console.log(value),console.log(!0,!1),console.log(value,value,hook),console.log(void 0)}export function read(value){return value===void 0}
```

## prints {"mode":"copy"}: code

```
let transform;
globalThis.process = (value) =>
    transform ? transform(value) + ":UNREACHABLE_FEATURE_BRANCH" : value;

// Assigned later: must be preserved.
let installed;
export function install(next) {
    installed = next;
}
globalThis.run = (value) => (installed ? installed(value) : value);

// Function-scoped `var` that is never assigned.
globalThis.fnScoped = function (value) {
    var hook;
    return () => (hook ? hook(value) : value);
};

// Assigned through an update expression: must be preserved.
let counter;
globalThis.count = () => (counter++, counter);

// Each position below folds once the variable is known to be `undefined`.
let hook;
export function sites(value) {
    if (hook) hook(value);
    if (!hook) console.log("no hook");
    console.log(typeof hook === "function" ? hook(value) : value);
    console.log(hook === undefined, hook != null);
    console.log(hook ?? value, hook || value, hook && hook(value));
    hook?.(value);
    console.log(hook?.name);
}

// A plain read does not fold, so the variable is preserved.
let sentinel;
export function read(value) {
    return value === sentinel;
}

```
