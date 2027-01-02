## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,31] ([31,32] )[32,33] {[34,35] var[40,43] name[44,50] =[51,52] [[53,54] ][54,55] ;[55,56] for[61,64] ([65,66] var[66,69] name[70,75] =[76,77] num[78,79] ;[79,80] name[81,86] </>/<=/>=[87,88] name[89,98] .[98,99] name[99,105] ;[105,106] name[107,112] ++/--[112,114] )[114,115] {[116,117] var[126,129] name[130,135] =[136,137] name[138,147] [[147,148] name[148,153] ][153,154] ;[154,155] name[164,170] .[170,171] name[171,175] ([175,176] typeof[176,182] name[183,188] ==/!=/===/!==[189,192] string[193,201|194,200]="object" ?[202,203] name[204,208] .[208,209] name[209,218] ([218,219] name[219,224] )[224,225] :[226,227] name[228,234] ([234,235] name[235,240] )[240,241] )[241,242] ;[242,243] }[248,249] name[254,259] .[259,260] name[260,264] ([264,265] name[265,271] .[271,272] name[272,276] ([276,277] string[277,280|278,279]="|" )[280,281] )[281,282] ;[282,283] }[284,285] var[286,289] name[290,295] =[296,297] {[298,299] name[304,311] :[311,312] function[313,321] ([322,323] )[323,324] {[325,326] name[335,340] .[340,341] name[341,345] ([345,346] string[346,355|347,354]="valueOf" )[355,356] ;[356,357] throw[366,371] name[372,377] ([377,378] string[378,386|379,385]="coerce" )[386,387] ;[387,388] }[393,394] }[395,396] ;[396,397] var[399,402] name[403,416] ;[416,417] try[418,421] {[422,423] for[424,427] ([427,428] var[428,431] name[432,434] =[434,435] num[435,436] ;[436,437] ([437,438] name[438,443] </>/<=/>=[443,444] num[444,445] )[445,446] &&[446,448] false[448,453] ;[453,454] )[454,455] {[455,456] var[456,459] name[460,461] =[461,462] num[462,463] }[463,464] name[464,470] ([470,471] typeof[471,477] name[478,479] ,[479,480] name[480,482] )[482,483] ;[483,484] }[485,486] catch[487,492] ([493,494] name[494,499] )[499,500] {[501,502] name[507,520] =[521,522] name[523,528] .[528,529] name[529,533] +/-[534,535] string[536,539|537,538]=":" +/-[540,541] name[542,547] .[547,548] name[548,555] ;[555,556] }[557,558] var[559,562] name[563,574] =[575,576] {[577,578] name[579,584] :[584,585] name[586,591] }[592,593] ;[593,594] if[595,597] ([598,599] name[599,612] ==/!=/===/!==[613,616] name[617,626] )[626,627] name[628,639] .[639,640] name[640,645] =[646,647] name[648,661] ;[661,662] name[663,670] .[670,671] name[671,674] ([674,675] name[675,679] .[679,680] name[680,689] ([689,690] name[690,701] )[701,702] )[702,703] ;[703,704] end=705
```

## parses: tree

```
Program[0,705] sourceType="module"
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
  body[2]: VariableDeclaration[286,397] kind="var"
    declarations: VariableDeclarator[290,396]
      id: Identifier[290,295] name="probe"
      init: ObjectExpression[298,396]
        properties: Property[304,394] kind="init"
          key: Identifier[304,311] name="valueOf"
          value: FunctionExpression[313,394]
            body: BlockStatement[325,394]
              body[0]: ExpressionStatement[335,357]
                expression: CallExpression[335,356]
                  callee: MemberExpression[335,345]
                    object: Identifier[335,340] name="trace"
                    property: Identifier[341,345] name="push"
                  arguments: Literal[346,355] value="valueOf" raw="\"valueOf\""
              body[1]: ThrowStatement[366,388]
                argument: CallExpression[372,387]
                  callee: Identifier[372,377] name="Error"
                  arguments: Literal[378,386] value="coerce" raw="\"coerce\""
  body[3]: VariableDeclaration[399,417] kind="var"
    declarations: VariableDeclarator[403,416]
      id: Identifier[403,416] name="observedError"
  body[4]: TryStatement[418,558]
    block: BlockStatement[422,486]
      body[0]: ForStatement[424,464]
        init: VariableDeclaration[428,436] kind="var"
          declarations: VariableDeclarator[432,436]
            id: Identifier[432,434] name="se"
            init: Literal[435,436] value=1 raw="1"
        test: LogicalExpression[437,453] operator="&&"
          left: BinaryExpression[438,445] operator="<"
            left: Identifier[438,443] name="probe"
            right: Literal[444,445] value=0 raw="0"
          right: Literal[448,453] value=false raw="false"
        body: BlockStatement[455,464]
          body: VariableDeclaration[456,463] kind="var"
            declarations: VariableDeclarator[460,463]
              id: Identifier[460,461] name="a"
              init: Literal[462,463] value=0 raw="0"
      body[1]: ExpressionStatement[464,484]
        expression: CallExpression[464,483]
          callee: Identifier[464,470] name="record"
          arguments[0]: UnaryExpression[471,479] prefix operator="typeof"
            argument: Identifier[478,479] name="a"
          arguments[1]: Identifier[480,482] name="se"
    handler: CatchClause[487,558]
      param: Identifier[494,499] name="error"
      body: BlockStatement[501,558]
        body: ExpressionStatement[507,556]
          expression: AssignmentExpression[507,555] operator="="
            left: Identifier[507,520] name="observedError"
            right: BinaryExpression[523,555] operator="+"
              left: BinaryExpression[523,539] operator="+"
                left: MemberExpression[523,533]
                  object: Identifier[523,528] name="error"
                  property: Identifier[529,533] name="name"
                right: Literal[536,539] value=":" raw="\":\""
              right: MemberExpression[542,555]
                object: Identifier[542,547] name="error"
                property: Identifier[548,555] name="message"
  body[5]: VariableDeclaration[559,594] kind="var"
    declarations: VariableDeclarator[563,593]
      id: Identifier[563,574] name="observation"
      init: ObjectExpression[577,593]
        properties: Property[579,591] kind="init"
          key: Identifier[579,584] name="trace"
          value: Identifier[586,591] name="trace"
  body[6]: IfStatement[595,662]
    test: BinaryExpression[599,626] operator="!=="
      left: Identifier[599,612] name="observedError"
      right: Identifier[617,626] name="undefined"
    consequent: ExpressionStatement[628,662]
      expression: AssignmentExpression[628,661] operator="="
        left: MemberExpression[628,645]
          object: Identifier[628,639] name="observation"
          property: Identifier[640,645] name="error"
        right: Identifier[648,661] name="observedError"
  body[7]: ExpressionStatement[663,704]
    expression: CallExpression[663,703]
      callee: MemberExpression[663,674]
        object: Identifier[663,670] name="console"
        property: Identifier[671,674] name="log"
      arguments: CallExpression[675,702]
        callee: MemberExpression[675,689]
          object: Identifier[675,679] name="JSON"
          property: Identifier[680,689] name="stringify"
        arguments: Identifier[690,701] name="observation"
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
    throw Error("coerce");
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
var trace=[];function record(){var values=[];for(var index=0;index<arguments.length;index++){var value=arguments[index];values.push(typeof value==="object"?JSON.stringify(value):String(value))}trace.push(values.join("|"))}var probe={valueOf:function(){trace.push("valueOf");throw Error("coerce")}};var observedError;try{for(var se=1;probe<0&&false;){var a=0}record(typeof a,se)}catch(error){observedError=error.name+":"+error.message}var observation={trace:trace};if(observedError!==undefined)observation.error=observedError;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","ecma":2020,"sourceType":"script","module":false,"compress":{"pure_conversions":false},"mangle":false}: code

```
var trace=[];function record(){for(var values=[],index=0;index<arguments.length;index++){var value=arguments[index];values.push(typeof value==`object`?JSON.stringify(value):String(value))}trace.push(values.join(`|`))}var probe={valueOf:function(){trace.push(`valueOf`);throw Error(`coerce`)}},observedError;try{var se=1,a;probe<0,record(typeof a,se)}catch(error){observedError=error.name+`:`+error.message}var observation={trace};if(void 0!==observedError)observation.error=observedError;console.log(JSON.stringify(observation));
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
        throw Error("coerce");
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
