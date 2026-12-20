## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,31] ([31,32] )[32,33] {[34,35] var[40,43] name[44,50] =[51,52] [[53,54] ][54,55] ;[55,56] for[61,64] ([65,66] var[66,69] name[70,75] =[76,77] num[78,79] ;[79,80] name[81,86] </>/<=/>=[87,88] name[89,98] .[98,99] name[99,105] ;[105,106] name[107,112] ++/--[112,114] )[114,115] {[116,117] var[126,129] name[130,135] =[136,137] name[138,147] [[147,148] name[148,153] ][153,154] ;[154,155] name[164,170] .[170,171] name[171,175] ([175,176] typeof[176,182] name[183,188] ==/!=/===/!==[189,192] string[193,201|194,200]="object" ?[202,203] name[204,208] .[208,209] name[209,218] ([218,219] name[219,224] )[224,225] :[226,227] name[228,234] ([234,235] name[235,240] )[240,241] )[241,242] ;[242,243] }[248,249] name[254,259] .[259,260] name[260,264] ([264,265] name[265,271] .[271,272] name[272,276] ([276,277] string[277,280|278,279]="|" )[280,281] )[281,282] ;[282,283] }[284,285] function[286,294] name[295,301] ([301,302] )[302,303] {[304,305] name[310,315] .[315,316] name[316,320] ([320,321] string[321,329|322,328]="header" )[329,330] ;[330,331] throw[336,341] name[342,347] ([347,348] string[348,354|349,353]="head" )[354,355] ;[355,356] }[357,358] function[359,367] name[368,369] ([369,370] )[370,371] {[371,372] try[372,375] {[375,376] for[376,379] ([379,380] var[380,383] name[384,386] =[386,387] name[387,393] ([393,394] )[394,395] ;[395,396] false[396,401] ;[401,402] )[402,403] {[403,404] var[404,407] name[408,409] =[409,410] num[410,411] }[411,412] }[412,413] finally[413,420] {[420,421] name[421,427] ([427,428] name[428,429] ,[429,430] name[430,432] )[432,433] }[433,434] }[434,435] var[436,439] name[440,453] ;[453,454] try[455,458] {[459,460] name[461,462] ([462,463] )[463,464] ;[464,465] }[466,467] catch[468,473] ([474,475] name[475,480] )[480,481] {[482,483] name[488,501] =[502,503] name[504,509] .[509,510] name[510,514] +/-[515,516] string[517,520|518,519]=":" +/-[521,522] name[523,528] .[528,529] name[529,536] ;[536,537] }[538,539] var[540,543] name[544,555] =[556,557] {[558,559] name[560,565] :[565,566] name[567,572] }[573,574] ;[574,575] if[576,578] ([579,580] name[580,593] ==/!=/===/!==[594,597] name[598,607] )[607,608] name[609,620] .[620,621] name[621,626] =[627,628] name[629,642] ;[642,643] name[644,651] .[651,652] name[652,655] ([655,656] name[656,660] .[660,661] name[661,670] ([670,671] name[671,682] )[682,683] )[683,684] ;[684,685] end=686
```

## parses: tree

```
Program[0,686] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,9] name="trace"
      init: ArrayExpression[12,14]
  body[1]: FunctionDeclaration[16,285]
    id: Identifier[25,31] name="record"
    body: BlockStatement[34,285]
      body[0]: VariableDeclaration[40,56] kind="var"
        declarations: VariableDeclarator[44,55]
          id: Identifier[44,50] name="values"
          init: ArrayExpression[53,55]
      body[1]: ForStatement[61,249]
        init: VariableDeclaration[66,79] kind="var"
          declarations: VariableDeclarator[70,79]
            id: Identifier[70,75] name="index"
            init: Literal[78,79] value=0 raw="0"
        test: BinaryExpression[81,105] operator="<"
          left: Identifier[81,86] name="index"
          right: MemberExpression[89,105]
            object: Identifier[89,98] name="arguments"
            property: Identifier[99,105] name="length"
        update: UpdateExpression[107,114] operator="++"
          argument: Identifier[107,112] name="index"
        body: BlockStatement[116,249]
          body[0]: VariableDeclaration[126,155] kind="var"
            declarations: VariableDeclarator[130,154]
              id: Identifier[130,135] name="value"
              init: MemberExpression[138,154] computed
                object: Identifier[138,147] name="arguments"
                property: Identifier[148,153] name="index"
          body[1]: ExpressionStatement[164,243]
            expression: CallExpression[164,242]
              callee: MemberExpression[164,175]
                object: Identifier[164,170] name="values"
                property: Identifier[171,175] name="push"
              arguments: ConditionalExpression[176,241]
                test: BinaryExpression[176,201] operator="==="
                  left: UnaryExpression[176,188] prefix operator="typeof"
                    argument: Identifier[183,188] name="value"
                  right: Literal[193,201] value="object" raw="\"object\""
                consequent: CallExpression[204,225]
                  callee: MemberExpression[204,218]
                    object: Identifier[204,208] name="JSON"
                    property: Identifier[209,218] name="stringify"
                  arguments: Identifier[219,224] name="value"
                alternate: CallExpression[228,241]
                  callee: Identifier[228,234] name="String"
                  arguments: Identifier[235,240] name="value"
      body[2]: ExpressionStatement[254,283]
        expression: CallExpression[254,282]
          callee: MemberExpression[254,264]
            object: Identifier[254,259] name="trace"
            property: Identifier[260,264] name="push"
          arguments: CallExpression[265,281]
            callee: MemberExpression[265,276]
              object: Identifier[265,271] name="values"
              property: Identifier[272,276] name="join"
            arguments: Literal[277,280] value="|" raw="\"|\""
  body[2]: FunctionDeclaration[286,358]
    id: Identifier[295,301] name="header"
    body: BlockStatement[304,358]
      body[0]: ExpressionStatement[310,331]
        expression: CallExpression[310,330]
          callee: MemberExpression[310,320]
            object: Identifier[310,315] name="trace"
            property: Identifier[316,320] name="push"
          arguments: Literal[321,329] value="header" raw="\"header\""
      body[1]: ThrowStatement[336,356]
        argument: CallExpression[342,355]
          callee: Identifier[342,347] name="Error"
          arguments: Literal[348,354] value="head" raw="\"head\""
  body[3]: FunctionDeclaration[359,435]
    id: Identifier[368,369] name="f"
    body: BlockStatement[371,435]
      body: TryStatement[372,434]
        block: BlockStatement[375,413]
          body: ForStatement[376,412]
            init: VariableDeclaration[380,395] kind="var"
              declarations: VariableDeclarator[384,395]
                id: Identifier[384,386] name="se"
                init: CallExpression[387,395]
                  callee: Identifier[387,393] name="header"
            test: Literal[396,401] value=false raw="false"
            body: BlockStatement[403,412]
              body: VariableDeclaration[404,411] kind="var"
                declarations: VariableDeclarator[408,411]
                  id: Identifier[408,409] name="a"
                  init: Literal[410,411] value=0 raw="0"
        finalizer: BlockStatement[420,434]
          body: ExpressionStatement[421,433]
            expression: CallExpression[421,433]
              callee: Identifier[421,427] name="record"
              arguments[0]: Identifier[428,429] name="a"
              arguments[1]: Identifier[430,432] name="se"
  body[4]: VariableDeclaration[436,454] kind="var"
    declarations: VariableDeclarator[440,453]
      id: Identifier[440,453] name="observedError"
  body[5]: TryStatement[455,539]
    block: BlockStatement[459,467]
      body: ExpressionStatement[461,465]
        expression: CallExpression[461,464]
          callee: Identifier[461,462] name="f"
    handler: CatchClause[468,539]
      param: Identifier[475,480] name="error"
      body: BlockStatement[482,539]
        body: ExpressionStatement[488,537]
          expression: AssignmentExpression[488,536] operator="="
            left: Identifier[488,501] name="observedError"
            right: BinaryExpression[504,536] operator="+"
              left: BinaryExpression[504,520] operator="+"
                left: MemberExpression[504,514]
                  object: Identifier[504,509] name="error"
                  property: Identifier[510,514] name="name"
                right: Literal[517,520] value=":" raw="\":\""
              right: MemberExpression[523,536]
                object: Identifier[523,528] name="error"
                property: Identifier[529,536] name="message"
  body[6]: VariableDeclaration[540,575] kind="var"
    declarations: VariableDeclarator[544,574]
      id: Identifier[544,555] name="observation"
      init: ObjectExpression[558,574]
        properties: Property[560,572] kind="init"
          key: Identifier[560,565] name="trace"
          value: Identifier[567,572] name="trace"
  body[7]: IfStatement[576,643]
    test: BinaryExpression[580,607] operator="!=="
      left: Identifier[580,593] name="observedError"
      right: Identifier[598,607] name="undefined"
    consequent: ExpressionStatement[609,643]
      expression: AssignmentExpression[609,642] operator="="
        left: MemberExpression[609,626]
          object: Identifier[609,620] name="observation"
          property: Identifier[621,626] name="error"
        right: Identifier[629,642] name="observedError"
  body[8]: ExpressionStatement[644,685]
    expression: CallExpression[644,684]
      callee: MemberExpression[644,655]
        object: Identifier[644,651] name="console"
        property: Identifier[652,655] name="log"
      arguments: CallExpression[656,683]
        callee: MemberExpression[656,670]
          object: Identifier[656,660] name="JSON"
          property: Identifier[661,670] name="stringify"
        arguments: Identifier[671,682] name="observation"
```

## prints {"mode":"beautify"}: code

```
var trace = [];
function record() {
  var values = [];
  for (var index = 0; index < arguments.length; index++) {
    var value = arguments[index];
    values.push(
      typeof value === "object" ? JSON.stringify(value) : String(value)
    );
  }
  trace.push(values.join("|"));
}
function header() {
  trace.push("header");
  throw Error("head");
}
function f() {
  try {
    for (var se = header(); false;) {
      var a = 0;
    }
  } finally {
    record(a, se);
  }
}
var observedError;
try {
  f();
} catch (error) {
  observedError = error.name + ":" + error.message;
}
var observation = { trace: trace };
if (observedError !== undefined) observation.error = observedError;
console.log(JSON.stringify(observation));
```

## prints {"mode":"minify"}: code

```
var trace=[];function record(){var values=[];for(var index=0;index<arguments.length;index++){var value=arguments[index];values.push(typeof value==="object"?JSON.stringify(value):String(value))}trace.push(values.join("|"))}function header(){trace.push("header");throw Error("head")}function f(){try{for(var se=header();false;){var a=0}}finally{record(a,se)}}var observedError;try{f()}catch(error){observedError=error.name+":"+error.message}var observation={trace:trace};if(observedError!==undefined)observation.error=observedError;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","ecma":2020,"sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
var trace=[],observedError;function record(){for(var values=[],index=0;index<arguments.length;index++){var value=arguments[index];values.push(`object`==typeof value?JSON.stringify(value):String(value))}trace.push(values.join(`|`))}function header(){trace.push(`header`);throw Error(`head`)}function f(){try{var se=header(),a}finally{record(a,se)}}try{f()}catch(error){observedError=error.name+`:`+error.message}var observation={trace};if(observedError!==void 0)observation.error=observedError;console.log(JSON.stringify(observation));
```

## prints {"mode":"copy"}: code

```
var trace = [];
function record() {
    var values = [];
    for (var index = 0; index < arguments.length; index++) {
        var value = arguments[index];
        values.push(typeof value === "object" ? JSON.stringify(value) : String(value));
    }
    trace.push(values.join("|"));
}
function header() {
    trace.push("header");
    throw Error("head");
}
function f(){try{for(var se=header();false;){var a=0}}finally{record(a,se)}}
var observedError;
try {
f();
} catch (error) {
    observedError = error.name + ":" + error.message;
}
var observation = { trace: trace };
if (observedError !== undefined) observation.error = observedError;
console.log(JSON.stringify(observation));

```
