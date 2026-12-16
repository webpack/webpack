## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,31] ([31,32] )[32,33] {[34,35] var[40,43] name[44,50] =[51,52] [[53,54] ][54,55] ;[55,56] for[61,64] ([65,66] var[66,69] name[70,75] =[76,77] num[78,79] ;[79,80] name[81,86] </>/<=/>=[87,88] name[89,98] .[98,99] name[99,105] ;[105,106] name[107,112] ++/--[112,114] )[114,115] {[116,117] var[126,129] name[130,135] =[136,137] name[138,147] [[147,148] name[148,153] ][153,154] ;[154,155] name[164,170] .[170,171] name[171,175] ([175,176] typeof[176,182] name[183,188] ==/!=/===/!==[189,192] string[193,201|194,200]="object" ?[202,203] name[204,208] .[208,209] name[209,218] ([218,219] name[219,224] )[224,225] :[226,227] name[228,234] ([234,235] name[235,240] )[240,241] )[241,242] ;[242,243] }[248,249] name[254,259] .[259,260] name[260,264] ([264,265] name[265,271] .[271,272] name[272,276] ([276,277] string[277,280|278,279]="|" )[280,281] )[281,282] ;[282,283] }[284,285] var[287,290] name[291,304] ;[304,305] try[306,309] {[310,311] for[312,315] ([315,316] var[316,319] name[320,322] =[322,323] [[323,324] num[324,325] ,[325,326] num[326,327] ][327,328] ;[328,329] false[329,334] ;[334,335] )[335,336] {[336,337] var[337,340] name[341,342] =[342,343] num[343,344] }[344,345] name[345,351] ([351,352] name[352,358] .[358,359] name[359,368] .[368,369] name[369,383] .[383,384] name[384,388] ([388,389] name[389,399] ,[399,400] string[400,403|401,402]="a" )[403,404] ,[404,405] typeof[405,411] name[412,413] ,[413,414] name[414,416] .[416,417] name[417,421] ([421,422] string[422,425|423,424]="," )[425,426] )[426,427] ;[427,428] }[429,430] catch[431,436] ([437,438] name[438,443] )[443,444] {[445,446] name[451,464] =[465,466] name[467,472] .[472,473] name[473,477] +/-[478,479] string[480,483|481,482]=":" +/-[484,485] name[486,491] .[491,492] name[492,499] ;[499,500] }[501,502] var[503,506] name[507,518] =[519,520] {[521,522] name[523,528] :[528,529] name[530,535] }[536,537] ;[537,538] if[539,541] ([542,543] name[543,556] ==/!=/===/!==[557,560] name[561,570] )[570,571] name[572,583] .[583,584] name[584,589] =[590,591] name[592,605] ;[605,606] name[607,614] .[614,615] name[615,618] ([618,619] name[619,623] .[623,624] name[624,633] ([633,634] name[634,645] )[645,646] )[646,647] ;[647,648] end=649
```

## parses: tree

```
Program[0,649] sourceType="module"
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
  body[2]: VariableDeclaration[287,305] kind="var"
    declarations: VariableDeclarator[291,304]
      id: Identifier[291,304] name="observedError"
  body[3]: TryStatement[306,502]
    block: BlockStatement[310,430]
      body[0]: ForStatement[312,345]
        init: VariableDeclaration[316,328] kind="var"
          declarations: VariableDeclarator[320,328]
            id: Identifier[320,322] name="se"
            init: ArrayExpression[323,328]
              elements[0]: Literal[324,325] value=1 raw="1"
              elements[1]: Literal[326,327] value=2 raw="2"
        test: Literal[329,334] value=false raw="false"
        body: BlockStatement[336,345]
          body: VariableDeclaration[337,344] kind="var"
            declarations: VariableDeclarator[341,344]
              id: Identifier[341,342] name="a"
              init: Literal[343,344] value=0 raw="0"
      body[1]: ExpressionStatement[345,428]
        expression: CallExpression[345,427]
          callee: Identifier[345,351] name="record"
          arguments[0]: CallExpression[352,404]
            callee: MemberExpression[352,388]
              object: MemberExpression[352,383]
                object: MemberExpression[352,368]
                  object: Identifier[352,358] name="Object"
                  property: Identifier[359,368] name="prototype"
                property: Identifier[369,383] name="hasOwnProperty"
              property: Identifier[384,388] name="call"
            arguments[0]: Identifier[389,399] name="globalThis"
            arguments[1]: Literal[400,403] value="a" raw="\"a\""
          arguments[1]: UnaryExpression[405,413] prefix operator="typeof"
            argument: Identifier[412,413] name="a"
          arguments[2]: CallExpression[414,426]
            callee: MemberExpression[414,421]
              object: Identifier[414,416] name="se"
              property: Identifier[417,421] name="join"
            arguments: Literal[422,425] value="," raw="\",\""
    handler: CatchClause[431,502]
      param: Identifier[438,443] name="error"
      body: BlockStatement[445,502]
        body: ExpressionStatement[451,500]
          expression: AssignmentExpression[451,499] operator="="
            left: Identifier[451,464] name="observedError"
            right: BinaryExpression[467,499] operator="+"
              left: BinaryExpression[467,483] operator="+"
                left: MemberExpression[467,477]
                  object: Identifier[467,472] name="error"
                  property: Identifier[473,477] name="name"
                right: Literal[480,483] value=":" raw="\":\""
              right: MemberExpression[486,499]
                object: Identifier[486,491] name="error"
                property: Identifier[492,499] name="message"
  body[4]: VariableDeclaration[503,538] kind="var"
    declarations: VariableDeclarator[507,537]
      id: Identifier[507,518] name="observation"
      init: ObjectExpression[521,537]
        properties: Property[523,535] kind="init"
          key: Identifier[523,528] name="trace"
          value: Identifier[530,535] name="trace"
  body[5]: IfStatement[539,606]
    test: BinaryExpression[543,570] operator="!=="
      left: Identifier[543,556] name="observedError"
      right: Identifier[561,570] name="undefined"
    consequent: ExpressionStatement[572,606]
      expression: AssignmentExpression[572,605] operator="="
        left: MemberExpression[572,589]
          object: Identifier[572,583] name="observation"
          property: Identifier[584,589] name="error"
        right: Identifier[592,605] name="observedError"
  body[6]: ExpressionStatement[607,648]
    expression: CallExpression[607,647]
      callee: MemberExpression[607,618]
        object: Identifier[607,614] name="console"
        property: Identifier[615,618] name="log"
      arguments: CallExpression[619,646]
        callee: MemberExpression[619,633]
          object: Identifier[619,623] name="JSON"
          property: Identifier[624,633] name="stringify"
        arguments: Identifier[634,645] name="observation"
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

var observedError;
try {
  for (var se = [1, 2]; false;) {
    var a = 0;
  }
  record(
    Object.prototype.hasOwnProperty.call(globalThis, "a"),
    typeof a,
    se.join(",")
  );
} catch (error) {
  observedError = error.name + ":" + error.message;
}
var observation = { trace: trace };
if (observedError !== undefined) observation.error = observedError;
console.log(JSON.stringify(observation));
```

## prints {"mode":"minify"}: code

```
var trace=[];function record(){var values=[];for(var index=0;index<arguments.length;index++){var value=arguments[index];values.push(typeof value==="object"?JSON.stringify(value):String(value))}trace.push(values.join("|"))}var observedError;try{for(var se=[1,2];false;){var a=0}record(Object.prototype.hasOwnProperty.call(globalThis,"a"),typeof a,se.join(","))}catch(error){observedError=error.name+":"+error.message}var observation={trace:trace};if(observedError!==undefined)observation.error=observedError;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","ecma":2020,"sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
var trace=[],observedError;function record(){for(var values=[],index=0;index<arguments.length;index++){var value=arguments[index];values.push(`object`==typeof value?JSON.stringify(value):String(value))}trace.push(values.join(`|`))}try{var se=[1,2],a;record(Object.prototype.hasOwnProperty.call(globalThis,`a`),typeof a,se.join(`,`))}catch(error){observedError=error.name+`:`+error.message}var observation={trace};if(observedError!==void 0)observation.error=observedError;console.log(JSON.stringify(observation));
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

var observedError;
try {
for(var se=[1,2];false;){var a=0}record(Object.prototype.hasOwnProperty.call(globalThis,"a"),typeof a,se.join(","));
} catch (error) {
    observedError = error.name + ":" + error.message;
}
var observation = { trace: trace };
if (observedError !== undefined) observation.error = observedError;
console.log(JSON.stringify(observation));

```
