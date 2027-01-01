## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,31] ([31,32] )[32,33] {[34,35] var[40,43] name[44,50] =[51,52] [[53,54] ][54,55] ;[55,56] for[61,64] ([65,66] var[66,69] name[70,75] =[76,77] num[78,79] ;[79,80] name[81,86] </>/<=/>=[87,88] name[89,98] .[98,99] name[99,105] ;[105,106] name[107,112] ++/--[112,114] )[114,115] {[116,117] var[126,129] name[130,135] =[136,137] name[138,147] [[147,148] name[148,153] ][153,154] ;[154,155] name[164,170] .[170,171] name[171,175] ([175,176] typeof[176,182] name[183,188] ==/!=/===/!==[189,192] string[193,201|194,200]="object" ?[202,203] name[204,208] .[208,209] name[209,218] ([218,219] name[219,224] )[224,225] :[226,227] name[228,234] ([234,235] name[235,240] )[240,241] )[241,242] ;[242,243] }[248,249] name[254,259] .[259,260] name[260,264] ([264,265] name[265,271] .[271,272] name[272,276] ([276,277] string[277,280|278,279]="|" )[280,281] )[281,282] ;[282,283] }[284,285] function[286,294] name[295,301] ([301,302] )[302,303] {[304,305] name[310,315] .[315,316] name[316,320] ([320,321] string[321,329|322,328]="header" )[329,330] ;[330,331] return[336,342] [[343,344] num[344,345] ,[345,346] num[347,348] ][348,349] ;[349,350] }[351,352] function[353,361] name[362,366] ([366,367] )[367,368] {[369,370] name[371,376] .[376,377] name[377,381] ([381,382] string[382,388|383,387]="test" )[388,389] ;[389,390] }[391,392] function[393,401] name[402,408] ([408,409] )[409,410] {[411,412] name[413,418] .[418,419] name[419,423] ([423,424] string[424,432|425,431]="UPDATE" )[432,433] ;[433,434] }[435,436] function[437,445] name[446,450] ([450,451] )[451,452] {[453,454] name[455,460] .[460,461] name[461,465] ([465,466] string[466,472|467,471]="BODY" )[472,473] ;[473,474] }[475,476] var[478,481] name[482,495] ;[495,496] try[497,500] {[501,502] for[503,506] ([506,507] var[507,510] name[511,513] =[513,514] name[514,520] ([520,521] )[521,522] ;[522,523] ([523,524] name[524,528] ([528,529] )[529,530] ,[530,531] false[531,536] )[536,537] ;[537,538] name[538,544] ([544,545] )[545,546] )[546,547] {[547,548] var[548,551] name[552,553] =[553,554] name[554,558] ([558,559] )[559,560] }[560,561] name[561,567] ([567,568] typeof[568,574] name[575,576] ,[576,577] name[577,579] .[579,580] name[580,584] ([584,585] string[585,588|586,587]="," )[588,589] )[589,590] ;[590,591] }[592,593] catch[594,599] ([600,601] name[601,606] )[606,607] {[608,609] name[614,627] =[628,629] name[630,635] .[635,636] name[636,640] +/-[641,642] string[643,646|644,645]=":" +/-[647,648] name[649,654] .[654,655] name[655,662] ;[662,663] }[664,665] var[666,669] name[670,681] =[682,683] {[684,685] name[686,691] :[691,692] name[693,698] }[699,700] ;[700,701] if[702,704] ([705,706] name[706,719] ==/!=/===/!==[720,723] name[724,733] )[733,734] name[735,746] .[746,747] name[747,752] =[753,754] name[755,768] ;[768,769] name[770,777] .[777,778] name[778,781] ([781,782] name[782,786] .[786,787] name[787,796] ([796,797] name[797,808] )[808,809] )[809,810] ;[810,811] end=812
```

## parses: tree

```
Program[0,812] sourceType="module"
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
  body[2]: FunctionDeclaration[286,352]
    id: Identifier[295,301] name="header"
    body: BlockStatement[304,352]
      body[0]: ExpressionStatement[310,331]
        expression: CallExpression[310,330]
          callee: MemberExpression[310,320]
            object: Identifier[310,315] name="trace"
            property: Identifier[316,320] name="push"
          arguments: Literal[321,329] value="header" raw="\"header\""
      body[1]: ReturnStatement[336,350]
        argument: ArrayExpression[343,349]
          elements[0]: Literal[344,345] value=1 raw="1"
          elements[1]: Literal[347,348] value=2 raw="2"
  body[3]: FunctionDeclaration[353,392]
    id: Identifier[362,366] name="test"
    body: BlockStatement[369,392]
      body: ExpressionStatement[371,390]
        expression: CallExpression[371,389]
          callee: MemberExpression[371,381]
            object: Identifier[371,376] name="trace"
            property: Identifier[377,381] name="push"
          arguments: Literal[382,388] value="test" raw="\"test\""
  body[4]: FunctionDeclaration[393,436]
    id: Identifier[402,408] name="update"
    body: BlockStatement[411,436]
      body: ExpressionStatement[413,434]
        expression: CallExpression[413,433]
          callee: MemberExpression[413,423]
            object: Identifier[413,418] name="trace"
            property: Identifier[419,423] name="push"
          arguments: Literal[424,432] value="UPDATE" raw="\"UPDATE\""
  body[5]: FunctionDeclaration[437,476]
    id: Identifier[446,450] name="body"
    body: BlockStatement[453,476]
      body: ExpressionStatement[455,474]
        expression: CallExpression[455,473]
          callee: MemberExpression[455,465]
            object: Identifier[455,460] name="trace"
            property: Identifier[461,465] name="push"
          arguments: Literal[466,472] value="BODY" raw="\"BODY\""
  body[6]: VariableDeclaration[478,496] kind="var"
    declarations: VariableDeclarator[482,495]
      id: Identifier[482,495] name="observedError"
  body[7]: TryStatement[497,665]
    block: BlockStatement[501,593]
      body[0]: ForStatement[503,561]
        init: VariableDeclaration[507,522] kind="var"
          declarations: VariableDeclarator[511,522]
            id: Identifier[511,513] name="se"
            init: CallExpression[514,522]
              callee: Identifier[514,520] name="header"
        test: SequenceExpression[524,536]
          expressions[0]: CallExpression[524,530]
            callee: Identifier[524,528] name="test"
          expressions[1]: Literal[531,536] value=false raw="false"
        update: CallExpression[538,546]
          callee: Identifier[538,544] name="update"
        body: BlockStatement[547,561]
          body: VariableDeclaration[548,560] kind="var"
            declarations: VariableDeclarator[552,560]
              id: Identifier[552,553] name="a"
              init: CallExpression[554,560]
                callee: Identifier[554,558] name="body"
      body[1]: ExpressionStatement[561,591]
        expression: CallExpression[561,590]
          callee: Identifier[561,567] name="record"
          arguments[0]: UnaryExpression[568,576] prefix operator="typeof"
            argument: Identifier[575,576] name="a"
          arguments[1]: CallExpression[577,589]
            callee: MemberExpression[577,584]
              object: Identifier[577,579] name="se"
              property: Identifier[580,584] name="join"
            arguments: Literal[585,588] value="," raw="\",\""
    handler: CatchClause[594,665]
      param: Identifier[601,606] name="error"
      body: BlockStatement[608,665]
        body: ExpressionStatement[614,663]
          expression: AssignmentExpression[614,662] operator="="
            left: Identifier[614,627] name="observedError"
            right: BinaryExpression[630,662] operator="+"
              left: BinaryExpression[630,646] operator="+"
                left: MemberExpression[630,640]
                  object: Identifier[630,635] name="error"
                  property: Identifier[636,640] name="name"
                right: Literal[643,646] value=":" raw="\":\""
              right: MemberExpression[649,662]
                object: Identifier[649,654] name="error"
                property: Identifier[655,662] name="message"
  body[8]: VariableDeclaration[666,701] kind="var"
    declarations: VariableDeclarator[670,700]
      id: Identifier[670,681] name="observation"
      init: ObjectExpression[684,700]
        properties: Property[686,698] kind="init"
          key: Identifier[686,691] name="trace"
          value: Identifier[693,698] name="trace"
  body[9]: IfStatement[702,769]
    test: BinaryExpression[706,733] operator="!=="
      left: Identifier[706,719] name="observedError"
      right: Identifier[724,733] name="undefined"
    consequent: ExpressionStatement[735,769]
      expression: AssignmentExpression[735,768] operator="="
        left: MemberExpression[735,752]
          object: Identifier[735,746] name="observation"
          property: Identifier[747,752] name="error"
        right: Identifier[755,768] name="observedError"
  body[10]: ExpressionStatement[770,811]
    expression: CallExpression[770,810]
      callee: MemberExpression[770,781]
        object: Identifier[770,777] name="console"
        property: Identifier[778,781] name="log"
      arguments: CallExpression[782,809]
        callee: MemberExpression[782,796]
          object: Identifier[782,786] name="JSON"
          property: Identifier[787,796] name="stringify"
        arguments: Identifier[797,808] name="observation"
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
  return [1, 2];
}
function test() {
  trace.push("test");
}
function update() {
  trace.push("UPDATE");
}
function body() {
  trace.push("BODY");
}

var observedError;
try {
  for (var se = header(); test(), false; update()) {
    var a = body();
  }
  record(typeof a, se.join(","));
} catch (error) {
  observedError = error.name + ":" + error.message;
}
var observation = { trace: trace };
if (observedError !== undefined) observation.error = observedError;
console.log(JSON.stringify(observation));
```

## prints {"mode":"minify"}: code

```
var trace=[];function record(){var values=[];for(var index=0;index<arguments.length;index++){var value=arguments[index];values.push(typeof value==="object"?JSON.stringify(value):String(value))}trace.push(values.join("|"))}function header(){trace.push("header");return[1,2]}function test(){trace.push("test")}function update(){trace.push("UPDATE")}function body(){trace.push("BODY")}var observedError;try{for(var se=header();test(),false;update()){var a=body()}record(typeof a,se.join(","))}catch(error){observedError=error.name+":"+error.message}var observation={trace:trace};if(observedError!==undefined)observation.error=observedError;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","ecma":2020,"sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
var trace=[],observedError;function record(){for(var values=[],index=0;index<arguments.length;index++){var value=arguments[index];values.push(typeof value==`object`?JSON.stringify(value):String(value))}trace.push(values.join(`|`))}function header(){return trace.push(`header`),[1,2]}function test(){trace.push(`test`)}function update(){trace.push(`UPDATE`)}function body(){trace.push(`BODY`)}try{var se=header(),a;test(),record(typeof a,se.join(`,`))}catch(error){observedError=error.name+`:`+error.message}var observation={trace};if(void 0!==observedError)observation.error=observedError;console.log(JSON.stringify(observation));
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
    return [1, 2];
}
function test() { trace.push("test"); }
function update() { trace.push("UPDATE"); }
function body() { trace.push("BODY"); }

var observedError;
try {
for(var se=header();(test(),false);update()){var a=body()}record(typeof a,se.join(","));
} catch (error) {
    observedError = error.name + ":" + error.message;
}
var observation = { trace: trace };
if (observedError !== undefined) observation.error = observedError;
console.log(JSON.stringify(observation));

```
