## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,31] ([31,32] )[32,33] {[34,35] var[40,43] name[44,50] =[51,52] [[53,54] ][54,55] ;[55,56] for[61,64] ([65,66] var[66,69] name[70,75] =[76,77] num[78,79] ;[79,80] name[81,86] </>/<=/>=[87,88] name[89,98] .[98,99] name[99,105] ;[105,106] name[107,112] ++/--[112,114] )[114,115] {[116,117] var[126,129] name[130,135] =[136,137] name[138,147] [[147,148] name[148,153] ][153,154] ;[154,155] name[164,170] .[170,171] name[171,175] ([175,176] typeof[176,182] name[183,188] ==/!=/===/!==[189,192] string[193,201|194,200]="object" ?[202,203] name[204,208] .[208,209] name[209,218] ([218,219] name[219,224] )[224,225] :[226,227] name[228,234] ([234,235] name[235,240] )[240,241] )[241,242] ;[242,243] }[248,249] name[254,259] .[259,260] name[260,264] ([264,265] name[265,271] .[271,272] name[272,276] ([276,277] string[277,280|278,279]="|" )[280,281] )[281,282] ;[282,283] }[284,285] function[286,294] name[295,301] ([301,302] )[302,303] {[304,305] name[310,315] .[315,316] name[316,320] ([320,321] string[321,329|322,328]="header" )[329,330] ;[330,331] throw[336,341] name[342,347] ([347,348] string[348,354|349,353]="head" )[354,355] ;[355,356] }[357,358] function[359,367] name[368,372] ([372,373] )[373,374] {[375,376] name[377,382] .[382,383] name[383,387] ([387,388] string[388,394|389,393]="test" )[394,395] ;[395,396] }[397,398] function[399,407] name[408,414] ([414,415] )[415,416] {[417,418] name[419,424] .[424,425] name[425,429] ([429,430] string[430,438|431,437]="UPDATE" )[438,439] ;[439,440] }[441,442] function[443,451] name[452,456] ([456,457] )[457,458] {[459,460] name[461,466] .[466,467] name[467,471] ([471,472] string[472,478|473,477]="BODY" )[478,479] ;[479,480] }[481,482] var[484,487] name[488,501] ;[501,502] try[503,506] {[507,508] for[509,512] ([512,513] var[513,516] name[517,519] =[519,520] name[520,526] ([526,527] )[527,528] ;[528,529] ([529,530] name[530,534] ([534,535] )[535,536] ,[536,537] false[537,542] )[542,543] ;[543,544] name[544,550] ([550,551] )[551,552] )[552,553] {[553,554] var[554,557] name[558,559] =[559,560] name[560,564] ([564,565] )[565,566] }[566,567] name[567,573] ([573,574] typeof[574,580] name[581,582] ,[582,583] name[583,585] .[585,586] name[586,590] ([590,591] string[591,594|592,593]="," )[594,595] )[595,596] ;[596,597] }[598,599] catch[600,605] ([606,607] name[607,612] )[612,613] {[614,615] name[620,633] =[634,635] name[636,641] .[641,642] name[642,646] +/-[647,648] string[649,652|650,651]=":" +/-[653,654] name[655,660] .[660,661] name[661,668] ;[668,669] }[670,671] var[672,675] name[676,687] =[688,689] {[690,691] name[692,697] :[697,698] name[699,704] }[705,706] ;[706,707] if[708,710] ([711,712] name[712,725] ==/!=/===/!==[726,729] name[730,739] )[739,740] name[741,752] .[752,753] name[753,758] =[759,760] name[761,774] ;[774,775] name[776,783] .[783,784] name[784,787] ([787,788] name[788,792] .[792,793] name[793,802] ([802,803] name[803,814] )[814,815] )[815,816] ;[816,817] end=818
```

## parses: tree

```
Program[0,818] sourceType="module"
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
  body[3]: FunctionDeclaration[359,398]
    id: Identifier[368,372] name="test"
    body: BlockStatement[375,398]
      body: ExpressionStatement[377,396]
        expression: CallExpression[377,395]
          callee: MemberExpression[377,387]
            object: Identifier[377,382] name="trace"
            property: Identifier[383,387] name="push"
          arguments: Literal[388,394] value="test" raw="\"test\""
  body[4]: FunctionDeclaration[399,442]
    id: Identifier[408,414] name="update"
    body: BlockStatement[417,442]
      body: ExpressionStatement[419,440]
        expression: CallExpression[419,439]
          callee: MemberExpression[419,429]
            object: Identifier[419,424] name="trace"
            property: Identifier[425,429] name="push"
          arguments: Literal[430,438] value="UPDATE" raw="\"UPDATE\""
  body[5]: FunctionDeclaration[443,482]
    id: Identifier[452,456] name="body"
    body: BlockStatement[459,482]
      body: ExpressionStatement[461,480]
        expression: CallExpression[461,479]
          callee: MemberExpression[461,471]
            object: Identifier[461,466] name="trace"
            property: Identifier[467,471] name="push"
          arguments: Literal[472,478] value="BODY" raw="\"BODY\""
  body[6]: VariableDeclaration[484,502] kind="var"
    declarations: VariableDeclarator[488,501]
      id: Identifier[488,501] name="observedError"
  body[7]: TryStatement[503,671]
    block: BlockStatement[507,599]
      body[0]: ForStatement[509,567]
        init: VariableDeclaration[513,528] kind="var"
          declarations: VariableDeclarator[517,528]
            id: Identifier[517,519] name="se"
            init: CallExpression[520,528]
              callee: Identifier[520,526] name="header"
        test: SequenceExpression[530,542]
          expressions[0]: CallExpression[530,536]
            callee: Identifier[530,534] name="test"
          expressions[1]: Literal[537,542] value=false raw="false"
        update: CallExpression[544,552]
          callee: Identifier[544,550] name="update"
        body: BlockStatement[553,567]
          body: VariableDeclaration[554,566] kind="var"
            declarations: VariableDeclarator[558,566]
              id: Identifier[558,559] name="a"
              init: CallExpression[560,566]
                callee: Identifier[560,564] name="body"
      body[1]: ExpressionStatement[567,597]
        expression: CallExpression[567,596]
          callee: Identifier[567,573] name="record"
          arguments[0]: UnaryExpression[574,582] prefix operator="typeof"
            argument: Identifier[581,582] name="a"
          arguments[1]: CallExpression[583,595]
            callee: MemberExpression[583,590]
              object: Identifier[583,585] name="se"
              property: Identifier[586,590] name="join"
            arguments: Literal[591,594] value="," raw="\",\""
    handler: CatchClause[600,671]
      param: Identifier[607,612] name="error"
      body: BlockStatement[614,671]
        body: ExpressionStatement[620,669]
          expression: AssignmentExpression[620,668] operator="="
            left: Identifier[620,633] name="observedError"
            right: BinaryExpression[636,668] operator="+"
              left: BinaryExpression[636,652] operator="+"
                left: MemberExpression[636,646]
                  object: Identifier[636,641] name="error"
                  property: Identifier[642,646] name="name"
                right: Literal[649,652] value=":" raw="\":\""
              right: MemberExpression[655,668]
                object: Identifier[655,660] name="error"
                property: Identifier[661,668] name="message"
  body[8]: VariableDeclaration[672,707] kind="var"
    declarations: VariableDeclarator[676,706]
      id: Identifier[676,687] name="observation"
      init: ObjectExpression[690,706]
        properties: Property[692,704] kind="init"
          key: Identifier[692,697] name="trace"
          value: Identifier[699,704] name="trace"
  body[9]: IfStatement[708,775]
    test: BinaryExpression[712,739] operator="!=="
      left: Identifier[712,725] name="observedError"
      right: Identifier[730,739] name="undefined"
    consequent: ExpressionStatement[741,775]
      expression: AssignmentExpression[741,774] operator="="
        left: MemberExpression[741,758]
          object: Identifier[741,752] name="observation"
          property: Identifier[753,758] name="error"
        right: Identifier[761,774] name="observedError"
  body[10]: ExpressionStatement[776,817]
    expression: CallExpression[776,816]
      callee: MemberExpression[776,787]
        object: Identifier[776,783] name="console"
        property: Identifier[784,787] name="log"
      arguments: CallExpression[788,815]
        callee: MemberExpression[788,802]
          object: Identifier[788,792] name="JSON"
          property: Identifier[793,802] name="stringify"
        arguments: Identifier[803,814] name="observation"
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
var trace=[];function record(){var values=[];for(var index=0;index<arguments.length;index++){var value=arguments[index];values.push(typeof value==="object"?JSON.stringify(value):String(value))}trace.push(values.join("|"))}function header(){trace.push("header");throw Error("head")}function test(){trace.push("test")}function update(){trace.push("UPDATE")}function body(){trace.push("BODY")}var observedError;try{for(var se=header();test(),false;update()){var a=body()}record(typeof a,se.join(","))}catch(error){observedError=error.name+":"+error.message}var observation={trace:trace};if(observedError!==undefined)observation.error=observedError;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","ecma":2020,"sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
var trace=[],observedError;function record(){for(var values=[],index=0;index<arguments.length;index++){var value=arguments[index];values.push(`object`==typeof value?JSON.stringify(value):String(value))}trace.push(values.join(`|`))}function header(){trace.push(`header`);throw Error(`head`)}function test(){trace.push(`test`)}function update(){trace.push(`UPDATE`)}function body(){trace.push(`BODY`)}try{var se=header(),a;test(),record(typeof a,se.join(`,`))}catch(error){observedError=error.name+`:`+error.message}var observation={trace};if(observedError!==void 0)observation.error=observedError;console.log(JSON.stringify(observation));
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
