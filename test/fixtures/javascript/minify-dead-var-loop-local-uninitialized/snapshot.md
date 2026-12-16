## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,31] ([31,32] )[32,33] {[34,35] var[40,43] name[44,50] =[51,52] [[53,54] ][54,55] ;[55,56] for[61,64] ([65,66] var[66,69] name[70,75] =[76,77] num[78,79] ;[79,80] name[81,86] </>/<=/>=[87,88] name[89,98] .[98,99] name[99,105] ;[105,106] name[107,112] ++/--[112,114] )[114,115] {[116,117] var[126,129] name[130,135] =[136,137] name[138,147] [[147,148] name[148,153] ][153,154] ;[154,155] name[164,170] .[170,171] name[171,175] ([175,176] typeof[176,182] name[183,188] ==/!=/===/!==[189,192] string[193,201|194,200]="object" ?[202,203] name[204,208] .[208,209] name[209,218] ([218,219] name[219,224] )[224,225] :[226,227] name[228,234] ([234,235] name[235,240] )[240,241] )[241,242] ;[242,243] }[248,249] name[254,259] .[259,260] name[260,264] ([264,265] name[265,271] .[271,272] name[272,276] ([276,277] string[277,280|278,279]="|" )[280,281] )[281,282] ;[282,283] }[284,285] function[286,294] name[295,296] ([296,297] )[297,298] {[298,299] for[299,302] ([302,303] var[303,306] name[307,309] =[309,310] [[310,311] num[311,312] ,[312,313] num[313,314] ][314,315] ;[315,316] false[316,321] ;[321,322] )[322,323] {[323,324] var[324,327] name[328,329] =[329,330] num[330,331] }[331,332] return[332,338] [[338,339] name[339,340] ,[340,341] name[341,343] ][343,344] }[344,345] var[346,349] name[350,363] ;[363,364] try[365,368] {[369,370] name[371,377] ([377,378] name[378,382] .[382,383] name[383,392] ([392,393] name[393,394] ([394,395] )[395,396] )[396,397] )[397,398] ;[398,399] }[400,401] catch[402,407] ([408,409] name[409,414] )[414,415] {[416,417] name[422,435] =[436,437] name[438,443] .[443,444] name[444,448] +/-[449,450] string[451,454|452,453]=":" +/-[455,456] name[457,462] .[462,463] name[463,470] ;[470,471] }[472,473] var[474,477] name[478,489] =[490,491] {[492,493] name[494,499] :[499,500] name[501,506] }[507,508] ;[508,509] if[510,512] ([513,514] name[514,527] ==/!=/===/!==[528,531] name[532,541] )[541,542] name[543,554] .[554,555] name[555,560] =[561,562] name[563,576] ;[576,577] name[578,585] .[585,586] name[586,589] ([589,590] name[590,594] .[594,595] name[595,604] ([604,605] name[605,616] )[616,617] )[617,618] ;[618,619] end=620
```

## parses: tree

```
Program[0,620] sourceType="module"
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
  body[2]: FunctionDeclaration[286,345]
    id: Identifier[295,296] name="f"
    body: BlockStatement[298,345]
      body[0]: ForStatement[299,332]
        init: VariableDeclaration[303,315] kind="var"
          declarations: VariableDeclarator[307,315]
            id: Identifier[307,309] name="se"
            init: ArrayExpression[310,315]
              elements[0]: Literal[311,312] value=1 raw="1"
              elements[1]: Literal[313,314] value=2 raw="2"
        test: Literal[316,321] value=false raw="false"
        body: BlockStatement[323,332]
          body: VariableDeclaration[324,331] kind="var"
            declarations: VariableDeclarator[328,331]
              id: Identifier[328,329] name="a"
              init: Literal[330,331] value=0 raw="0"
      body[1]: ReturnStatement[332,344]
        argument: ArrayExpression[338,344]
          elements[0]: Identifier[339,340] name="a"
          elements[1]: Identifier[341,343] name="se"
  body[3]: VariableDeclaration[346,364] kind="var"
    declarations: VariableDeclarator[350,363]
      id: Identifier[350,363] name="observedError"
  body[4]: TryStatement[365,473]
    block: BlockStatement[369,401]
      body: ExpressionStatement[371,399]
        expression: CallExpression[371,398]
          callee: Identifier[371,377] name="record"
          arguments: CallExpression[378,397]
            callee: MemberExpression[378,392]
              object: Identifier[378,382] name="JSON"
              property: Identifier[383,392] name="stringify"
            arguments: CallExpression[393,396]
              callee: Identifier[393,394] name="f"
    handler: CatchClause[402,473]
      param: Identifier[409,414] name="error"
      body: BlockStatement[416,473]
        body: ExpressionStatement[422,471]
          expression: AssignmentExpression[422,470] operator="="
            left: Identifier[422,435] name="observedError"
            right: BinaryExpression[438,470] operator="+"
              left: BinaryExpression[438,454] operator="+"
                left: MemberExpression[438,448]
                  object: Identifier[438,443] name="error"
                  property: Identifier[444,448] name="name"
                right: Literal[451,454] value=":" raw="\":\""
              right: MemberExpression[457,470]
                object: Identifier[457,462] name="error"
                property: Identifier[463,470] name="message"
  body[5]: VariableDeclaration[474,509] kind="var"
    declarations: VariableDeclarator[478,508]
      id: Identifier[478,489] name="observation"
      init: ObjectExpression[492,508]
        properties: Property[494,506] kind="init"
          key: Identifier[494,499] name="trace"
          value: Identifier[501,506] name="trace"
  body[6]: IfStatement[510,577]
    test: BinaryExpression[514,541] operator="!=="
      left: Identifier[514,527] name="observedError"
      right: Identifier[532,541] name="undefined"
    consequent: ExpressionStatement[543,577]
      expression: AssignmentExpression[543,576] operator="="
        left: MemberExpression[543,560]
          object: Identifier[543,554] name="observation"
          property: Identifier[555,560] name="error"
        right: Identifier[563,576] name="observedError"
  body[7]: ExpressionStatement[578,619]
    expression: CallExpression[578,618]
      callee: MemberExpression[578,589]
        object: Identifier[578,585] name="console"
        property: Identifier[586,589] name="log"
      arguments: CallExpression[590,617]
        callee: MemberExpression[590,604]
          object: Identifier[590,594] name="JSON"
          property: Identifier[595,604] name="stringify"
        arguments: Identifier[605,616] name="observation"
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
function f() {
  for (var se = [1, 2]; false;) {
    var a = 0;
  }
  return [a, se];
}
var observedError;
try {
  record(JSON.stringify(f()));
} catch (error) {
  observedError = error.name + ":" + error.message;
}
var observation = { trace: trace };
if (observedError !== undefined) observation.error = observedError;
console.log(JSON.stringify(observation));
```

## prints {"mode":"minify"}: code

```
var trace=[];function record(){var values=[];for(var index=0;index<arguments.length;index++){var value=arguments[index];values.push(typeof value==="object"?JSON.stringify(value):String(value))}trace.push(values.join("|"))}function f(){for(var se=[1,2];false;){var a=0}return[a,se]}var observedError;try{record(JSON.stringify(f()))}catch(error){observedError=error.name+":"+error.message}var observation={trace:trace};if(observedError!==undefined)observation.error=observedError;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","ecma":2020,"sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
var trace=[],observedError;function record(){for(var values=[],index=0;index<arguments.length;index++){var value=arguments[index];values.push(`object`==typeof value?JSON.stringify(value):String(value))}trace.push(values.join(`|`))}function f(){var se=[1,2],a;return[a,se]}try{record(JSON.stringify(f()))}catch(error){observedError=error.name+`:`+error.message}var observation={trace};if(observedError!==void 0)observation.error=observedError;console.log(JSON.stringify(observation));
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
function f(){for(var se=[1,2];false;){var a=0}return[a,se]}
var observedError;
try {
record(JSON.stringify(f()));
} catch (error) {
    observedError = error.name + ":" + error.message;
}
var observation = { trace: trace };
if (observedError !== undefined) observation.error = observedError;
console.log(JSON.stringify(observation));

```
