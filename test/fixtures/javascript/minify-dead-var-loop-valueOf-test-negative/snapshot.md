## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,31] ([31,32] )[32,33] {[34,35] var[40,43] name[44,50] =[51,52] [[53,54] ][54,55] ;[55,56] for[61,64] ([65,66] var[66,69] name[70,75] =[76,77] num[78,79] ;[79,80] name[81,86] </>/<=/>=[87,88] name[89,98] .[98,99] name[99,105] ;[105,106] name[107,112] ++/--[112,114] )[114,115] {[116,117] var[126,129] name[130,135] =[136,137] name[138,147] [[147,148] name[148,153] ][153,154] ;[154,155] name[164,170] .[170,171] name[171,175] ([175,176] typeof[176,182] name[183,188] ==/!=/===/!==[189,192] string[193,201|194,200]="object" ?[202,203] name[204,208] .[208,209] name[209,218] ([218,219] name[219,224] )[224,225] :[226,227] name[228,234] ([234,235] name[235,240] )[240,241] )[241,242] ;[242,243] }[248,249] name[254,259] .[259,260] name[260,264] ([264,265] name[265,271] .[271,272] name[272,276] ([276,277] string[277,280|278,279]="|" )[280,281] )[281,282] ;[282,283] }[284,285] var[286,289] name[290,295] =[296,297] {[298,299] name[304,311] :[311,312] function[313,321] ([322,323] )[323,324] {[325,326] name[335,340] .[340,341] name[341,345] ([345,346] string[346,355|347,354]="valueOf" )[355,356] ;[356,357] return[366,372] +/-[373,374] num[374,375] ;[375,376] }[381,382] }[383,384] ;[384,385] var[387,390] name[391,404] ;[404,405] try[406,409] {[410,411] for[412,415] ([415,416] var[416,419] name[420,422] =[422,423] num[423,424] ;[424,425] ([425,426] name[426,431] </>/<=/>=[431,432] num[432,433] )[433,434] &&[434,436] false[436,441] ;[441,442] )[442,443] {[443,444] var[444,447] name[448,449] =[449,450] num[450,451] }[451,452] name[452,458] ([458,459] typeof[459,465] name[466,467] ,[467,468] name[468,470] )[470,471] ;[471,472] }[473,474] catch[475,480] ([481,482] name[482,487] )[487,488] {[489,490] name[495,508] =[509,510] name[511,516] .[516,517] name[517,521] +/-[522,523] string[524,527|525,526]=":" +/-[528,529] name[530,535] .[535,536] name[536,543] ;[543,544] }[545,546] var[547,550] name[551,562] =[563,564] {[565,566] name[567,572] :[572,573] name[574,579] }[580,581] ;[581,582] if[583,585] ([586,587] name[587,600] ==/!=/===/!==[601,604] name[605,614] )[614,615] name[616,627] .[627,628] name[628,633] =[634,635] name[636,649] ;[649,650] name[651,658] .[658,659] name[659,662] ([662,663] name[663,667] .[667,668] name[668,677] ([677,678] name[678,689] )[689,690] )[690,691] ;[691,692] end=693
```

## parses: tree

```
Program[0,693] sourceType="module"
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
  body[2]: VariableDeclaration[286,385] kind="var"
    declarations: VariableDeclarator[290,384]
      id: Identifier[290,295] name="probe"
      init: ObjectExpression[298,384]
        properties: Property[304,382] kind="init"
          key: Identifier[304,311] name="valueOf"
          value: FunctionExpression[313,382]
            body: BlockStatement[325,382]
              body[0]: ExpressionStatement[335,357]
                expression: CallExpression[335,356]
                  callee: MemberExpression[335,345]
                    object: Identifier[335,340] name="trace"
                    property: Identifier[341,345] name="push"
                  arguments: Literal[346,355] value="valueOf" raw="\"valueOf\""
              body[1]: ReturnStatement[366,376]
                argument: UnaryExpression[373,375] prefix operator="-"
                  argument: Literal[374,375] value=1 raw="1"
  body[3]: VariableDeclaration[387,405] kind="var"
    declarations: VariableDeclarator[391,404]
      id: Identifier[391,404] name="observedError"
  body[4]: TryStatement[406,546]
    block: BlockStatement[410,474]
      body[0]: ForStatement[412,452]
        init: VariableDeclaration[416,424] kind="var"
          declarations: VariableDeclarator[420,424]
            id: Identifier[420,422] name="se"
            init: Literal[423,424] value=1 raw="1"
        test: LogicalExpression[425,441] operator="&&"
          left: BinaryExpression[426,433] operator="<"
            left: Identifier[426,431] name="probe"
            right: Literal[432,433] value=0 raw="0"
          right: Literal[436,441] value=false raw="false"
        body: BlockStatement[443,452]
          body: VariableDeclaration[444,451] kind="var"
            declarations: VariableDeclarator[448,451]
              id: Identifier[448,449] name="a"
              init: Literal[450,451] value=0 raw="0"
      body[1]: ExpressionStatement[452,472]
        expression: CallExpression[452,471]
          callee: Identifier[452,458] name="record"
          arguments[0]: UnaryExpression[459,467] prefix operator="typeof"
            argument: Identifier[466,467] name="a"
          arguments[1]: Identifier[468,470] name="se"
    handler: CatchClause[475,546]
      param: Identifier[482,487] name="error"
      body: BlockStatement[489,546]
        body: ExpressionStatement[495,544]
          expression: AssignmentExpression[495,543] operator="="
            left: Identifier[495,508] name="observedError"
            right: BinaryExpression[511,543] operator="+"
              left: BinaryExpression[511,527] operator="+"
                left: MemberExpression[511,521]
                  object: Identifier[511,516] name="error"
                  property: Identifier[517,521] name="name"
                right: Literal[524,527] value=":" raw="\":\""
              right: MemberExpression[530,543]
                object: Identifier[530,535] name="error"
                property: Identifier[536,543] name="message"
  body[5]: VariableDeclaration[547,582] kind="var"
    declarations: VariableDeclarator[551,581]
      id: Identifier[551,562] name="observation"
      init: ObjectExpression[565,581]
        properties: Property[567,579] kind="init"
          key: Identifier[567,572] name="trace"
          value: Identifier[574,579] name="trace"
  body[6]: IfStatement[583,650]
    test: BinaryExpression[587,614] operator="!=="
      left: Identifier[587,600] name="observedError"
      right: Identifier[605,614] name="undefined"
    consequent: ExpressionStatement[616,650]
      expression: AssignmentExpression[616,649] operator="="
        left: MemberExpression[616,633]
          object: Identifier[616,627] name="observation"
          property: Identifier[628,633] name="error"
        right: Identifier[636,649] name="observedError"
  body[7]: ExpressionStatement[651,692]
    expression: CallExpression[651,691]
      callee: MemberExpression[651,662]
        object: Identifier[651,658] name="console"
        property: Identifier[659,662] name="log"
      arguments: CallExpression[663,690]
        callee: MemberExpression[663,677]
          object: Identifier[663,667] name="JSON"
          property: Identifier[668,677] name="stringify"
        arguments: Identifier[678,689] name="observation"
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
    return -1;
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
var trace=[];function record(){var values=[];for(var index=0;index<arguments.length;index++){var value=arguments[index];values.push(typeof value==="object"?JSON.stringify(value):String(value))}trace.push(values.join("|"))}var probe={valueOf:function(){trace.push("valueOf");return-1}};var observedError;try{for(var se=1;probe<0&&false;){var a=0}record(typeof a,se)}catch(error){observedError=error.name+":"+error.message}var observation={trace:trace};if(observedError!==undefined)observation.error=observedError;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","ecma":2020,"sourceType":"script","module":false,"compress":{"pure_conversions":false},"mangle":false}: code

```
var trace=[];function record(){for(var values=[],index=0;index<arguments.length;index++){var value=arguments[index];values.push(`object`==typeof value?JSON.stringify(value):String(value))}trace.push(values.join(`|`))}var probe={valueOf:function(){return trace.push(`valueOf`),-1}},observedError;try{var se=1,a;probe<0,record(typeof a,se)}catch(error){observedError=error.name+`:`+error.message}var observation={trace};if(observedError!==void 0)observation.error=observedError;console.log(JSON.stringify(observation));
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
        return -1;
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
