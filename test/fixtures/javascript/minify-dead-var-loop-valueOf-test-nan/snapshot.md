## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,31] ([31,32] )[32,33] {[34,35] var[40,43] name[44,50] =[51,52] [[53,54] ][54,55] ;[55,56] for[61,64] ([65,66] var[66,69] name[70,75] =[76,77] num[78,79] ;[79,80] name[81,86] </>/<=/>=[87,88] name[89,98] .[98,99] name[99,105] ;[105,106] name[107,112] ++/--[112,114] )[114,115] {[116,117] var[126,129] name[130,135] =[136,137] name[138,147] [[147,148] name[148,153] ][153,154] ;[154,155] name[164,170] .[170,171] name[171,175] ([175,176] typeof[176,182] name[183,188] ==/!=/===/!==[189,192] string[193,201|194,200]="object" ?[202,203] name[204,208] .[208,209] name[209,218] ([218,219] name[219,224] )[224,225] :[226,227] name[228,234] ([234,235] name[235,240] )[240,241] )[241,242] ;[242,243] }[248,249] name[254,259] .[259,260] name[260,264] ([264,265] name[265,271] .[271,272] name[272,276] ([276,277] string[277,280|278,279]="|" )[280,281] )[281,282] ;[282,283] }[284,285] var[286,289] name[290,295] =[296,297] {[298,299] name[304,311] :[311,312] function[313,321] ([322,323] )[323,324] {[325,326] name[335,340] .[340,341] name[341,345] ([345,346] string[346,355|347,354]="valueOf" )[355,356] ;[356,357] return[366,372] num[373,374] /[375,376] num[377,378] ;[378,379] }[384,385] }[386,387] ;[387,388] var[390,393] name[394,407] ;[407,408] try[409,412] {[413,414] for[415,418] ([418,419] var[419,422] name[423,425] =[425,426] num[426,427] ;[427,428] ([428,429] name[429,434] </>/<=/>=[434,435] num[435,436] )[436,437] &&[437,439] false[439,444] ;[444,445] )[445,446] {[446,447] var[447,450] name[451,452] =[452,453] num[453,454] }[454,455] name[455,461] ([461,462] typeof[462,468] name[469,470] ,[470,471] name[471,473] )[473,474] ;[474,475] }[476,477] catch[478,483] ([484,485] name[485,490] )[490,491] {[492,493] name[498,511] =[512,513] name[514,519] .[519,520] name[520,524] +/-[525,526] string[527,530|528,529]=":" +/-[531,532] name[533,538] .[538,539] name[539,546] ;[546,547] }[548,549] var[550,553] name[554,565] =[566,567] {[568,569] name[570,575] :[575,576] name[577,582] }[583,584] ;[584,585] if[586,588] ([589,590] name[590,603] ==/!=/===/!==[604,607] name[608,617] )[617,618] name[619,630] .[630,631] name[631,636] =[637,638] name[639,652] ;[652,653] name[654,661] .[661,662] name[662,665] ([665,666] name[666,670] .[670,671] name[671,680] ([680,681] name[681,692] )[692,693] )[693,694] ;[694,695] end=696
```

## parses: tree

```
Program[0,696] sourceType="module"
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
  body[2]: VariableDeclaration[286,388] kind="var"
    declarations: VariableDeclarator[290,387]
      id: Identifier[290,295] name="probe"
      init: ObjectExpression[298,387]
        properties: Property[304,385] kind="init"
          key: Identifier[304,311] name="valueOf"
          value: FunctionExpression[313,385]
            body: BlockStatement[325,385]
              body[0]: ExpressionStatement[335,357]
                expression: CallExpression[335,356]
                  callee: MemberExpression[335,345]
                    object: Identifier[335,340] name="trace"
                    property: Identifier[341,345] name="push"
                  arguments: Literal[346,355] value="valueOf" raw="\"valueOf\""
              body[1]: ReturnStatement[366,379]
                argument: BinaryExpression[373,378] operator="/"
                  left: Literal[373,374] value=0 raw="0"
                  right: Literal[377,378] value=0 raw="0"
  body[3]: VariableDeclaration[390,408] kind="var"
    declarations: VariableDeclarator[394,407]
      id: Identifier[394,407] name="observedError"
  body[4]: TryStatement[409,549]
    block: BlockStatement[413,477]
      body[0]: ForStatement[415,455]
        init: VariableDeclaration[419,427] kind="var"
          declarations: VariableDeclarator[423,427]
            id: Identifier[423,425] name="se"
            init: Literal[426,427] value=1 raw="1"
        test: LogicalExpression[428,444] operator="&&"
          left: BinaryExpression[429,436] operator="<"
            left: Identifier[429,434] name="probe"
            right: Literal[435,436] value=0 raw="0"
          right: Literal[439,444] value=false raw="false"
        body: BlockStatement[446,455]
          body: VariableDeclaration[447,454] kind="var"
            declarations: VariableDeclarator[451,454]
              id: Identifier[451,452] name="a"
              init: Literal[453,454] value=0 raw="0"
      body[1]: ExpressionStatement[455,475]
        expression: CallExpression[455,474]
          callee: Identifier[455,461] name="record"
          arguments[0]: UnaryExpression[462,470] prefix operator="typeof"
            argument: Identifier[469,470] name="a"
          arguments[1]: Identifier[471,473] name="se"
    handler: CatchClause[478,549]
      param: Identifier[485,490] name="error"
      body: BlockStatement[492,549]
        body: ExpressionStatement[498,547]
          expression: AssignmentExpression[498,546] operator="="
            left: Identifier[498,511] name="observedError"
            right: BinaryExpression[514,546] operator="+"
              left: BinaryExpression[514,530] operator="+"
                left: MemberExpression[514,524]
                  object: Identifier[514,519] name="error"
                  property: Identifier[520,524] name="name"
                right: Literal[527,530] value=":" raw="\":\""
              right: MemberExpression[533,546]
                object: Identifier[533,538] name="error"
                property: Identifier[539,546] name="message"
  body[5]: VariableDeclaration[550,585] kind="var"
    declarations: VariableDeclarator[554,584]
      id: Identifier[554,565] name="observation"
      init: ObjectExpression[568,584]
        properties: Property[570,582] kind="init"
          key: Identifier[570,575] name="trace"
          value: Identifier[577,582] name="trace"
  body[6]: IfStatement[586,653]
    test: BinaryExpression[590,617] operator="!=="
      left: Identifier[590,603] name="observedError"
      right: Identifier[608,617] name="undefined"
    consequent: ExpressionStatement[619,653]
      expression: AssignmentExpression[619,652] operator="="
        left: MemberExpression[619,636]
          object: Identifier[619,630] name="observation"
          property: Identifier[631,636] name="error"
        right: Identifier[639,652] name="observedError"
  body[7]: ExpressionStatement[654,695]
    expression: CallExpression[654,694]
      callee: MemberExpression[654,665]
        object: Identifier[654,661] name="console"
        property: Identifier[662,665] name="log"
      arguments: CallExpression[666,693]
        callee: MemberExpression[666,680]
          object: Identifier[666,670] name="JSON"
          property: Identifier[671,680] name="stringify"
        arguments: Identifier[681,692] name="observation"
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
var probe = {
  valueOf: function () {
    trace.push("valueOf");
    return 0 / 0;
  },
};

var observedError;
try {
  for (var se = 1; probe < 0 && false;) {
    var a = 0;
  }
  record(typeof a, se);
} catch (error) {
  observedError = error.name + ":" + error.message;
}
var observation = { trace: trace };
if (observedError !== undefined) observation.error = observedError;
console.log(JSON.stringify(observation));
```

## prints {"mode":"minify"}: code

```
var trace=[];function record(){var values=[];for(var index=0;index<arguments.length;index++){var value=arguments[index];values.push(typeof value==="object"?JSON.stringify(value):String(value))}trace.push(values.join("|"))}var probe={valueOf:function(){trace.push("valueOf");return 0/0}};var observedError;try{for(var se=1;probe<0&&false;){var a=0}record(typeof a,se)}catch(error){observedError=error.name+":"+error.message}var observation={trace:trace};if(observedError!==undefined)observation.error=observedError;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","ecma":2020,"sourceType":"script","module":false,"compress":{"pure_conversions":false},"mangle":false}: code

```
var trace=[];function record(){for(var values=[],index=0;index<arguments.length;index++){var value=arguments[index];values.push(typeof value==`object`?JSON.stringify(value):String(value))}trace.push(values.join(`|`))}var probe={valueOf:function(){return trace.push(`valueOf`),NaN}},observedError;try{var se=1,a;probe<0,record(typeof a,se)}catch(error){observedError=error.name+`:`+error.message}var observation={trace};if(observedError!==void 0)observation.error=observedError;console.log(JSON.stringify(observation));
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
var probe = {
    valueOf: function () {
        trace.push("valueOf");
        return 0 / 0;
    }
};

var observedError;
try {
for(var se=1;(probe<0)&&false;){var a=0}record(typeof a,se);
} catch (error) {
    observedError = error.name + ":" + error.message;
}
var observation = { trace: trace };
if (observedError !== undefined) observation.error = observedError;
console.log(JSON.stringify(observation));

```
