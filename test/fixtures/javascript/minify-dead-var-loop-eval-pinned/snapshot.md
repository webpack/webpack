## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,31] ([31,32] )[32,33] {[34,35] var[40,43] name[44,50] =[51,52] [[53,54] ][54,55] ;[55,56] for[61,64] ([65,66] var[66,69] name[70,75] =[76,77] num[78,79] ;[79,80] name[81,86] </>/<=/>=[87,88] name[89,98] .[98,99] name[99,105] ;[105,106] name[107,112] ++/--[112,114] )[114,115] {[116,117] var[126,129] name[130,135] =[136,137] name[138,147] [[147,148] name[148,153] ][153,154] ;[154,155] name[164,170] .[170,171] name[171,175] ([175,176] typeof[176,182] name[183,188] ==/!=/===/!==[189,192] string[193,201|194,200]="object" ?[202,203] name[204,208] .[208,209] name[209,218] ([218,219] name[219,224] )[224,225] :[226,227] name[228,234] ([234,235] name[235,240] )[240,241] )[241,242] ;[242,243] }[248,249] name[254,259] .[259,260] name[260,264] ([264,265] name[265,271] .[271,272] name[272,276] ([276,277] string[277,280|278,279]="|" )[280,281] )[281,282] ;[282,283] }[284,285] function[286,294] name[295,301] ([301,302] )[302,303] {[304,305] name[310,315] .[315,316] name[316,320] ([320,321] string[321,329|322,328]="header" )[329,330] ;[330,331] return[336,342] [[343,344] num[344,345] ,[345,346] num[347,348] ][348,349] ;[349,350] }[351,352] function[353,361] name[362,363] ([363,364] )[364,365] {[365,366] name[366,370] ([370,371] string[371,373|372,372]="" )[373,374] ;[374,375] for[375,378] ([378,379] var[379,382] name[383,385] =[385,386] name[386,392] ([392,393] )[393,394] ;[394,395] false[395,400] ;[400,401] )[401,402] {[402,403] var[403,406] name[407,408] =[408,409] num[409,410] }[410,411] return[411,417] [[417,418] name[418,419] ,[419,420] name[420,422] ][422,423] }[423,424] var[425,428] name[429,442] ;[442,443] try[444,447] {[448,449] name[450,456] ([456,457] name[457,461] .[461,462] name[462,471] ([471,472] name[472,473] ([473,474] )[474,475] )[475,476] )[476,477] ;[477,478] }[479,480] catch[481,486] ([487,488] name[488,493] )[493,494] {[495,496] name[501,514] =[515,516] name[517,522] .[522,523] name[523,527] +/-[528,529] string[530,533|531,532]=":" +/-[534,535] name[536,541] .[541,542] name[542,549] ;[549,550] }[551,552] var[553,556] name[557,568] =[569,570] {[571,572] name[573,578] :[578,579] name[580,585] }[586,587] ;[587,588] if[589,591] ([592,593] name[593,606] ==/!=/===/!==[607,610] name[611,620] )[620,621] name[622,633] .[633,634] name[634,639] =[640,641] name[642,655] ;[655,656] name[657,664] .[664,665] name[665,668] ([668,669] name[669,673] .[673,674] name[674,683] ([683,684] name[684,695] )[695,696] )[696,697] ;[697,698] end=699
```

## parses: tree

```
Program[0,699] sourceType="module"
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
  body[3]: FunctionDeclaration[353,424]
    id: Identifier[362,363] name="f"
    body: BlockStatement[365,424]
      body[0]: ExpressionStatement[366,375]
        expression: CallExpression[366,374]
          callee: Identifier[366,370] name="eval"
          arguments: Literal[371,373] raw="\"\""
      body[1]: ForStatement[375,411]
        init: VariableDeclaration[379,394] kind="var"
          declarations: VariableDeclarator[383,394]
            id: Identifier[383,385] name="se"
            init: CallExpression[386,394]
              callee: Identifier[386,392] name="header"
        test: Literal[395,400] value=false raw="false"
        body: BlockStatement[402,411]
          body: VariableDeclaration[403,410] kind="var"
            declarations: VariableDeclarator[407,410]
              id: Identifier[407,408] name="a"
              init: Literal[409,410] value=0 raw="0"
      body[2]: ReturnStatement[411,423]
        argument: ArrayExpression[417,423]
          elements[0]: Identifier[418,419] name="a"
          elements[1]: Identifier[420,422] name="se"
  body[4]: VariableDeclaration[425,443] kind="var"
    declarations: VariableDeclarator[429,442]
      id: Identifier[429,442] name="observedError"
  body[5]: TryStatement[444,552]
    block: BlockStatement[448,480]
      body: ExpressionStatement[450,478]
        expression: CallExpression[450,477]
          callee: Identifier[450,456] name="record"
          arguments: CallExpression[457,476]
            callee: MemberExpression[457,471]
              object: Identifier[457,461] name="JSON"
              property: Identifier[462,471] name="stringify"
            arguments: CallExpression[472,475]
              callee: Identifier[472,473] name="f"
    handler: CatchClause[481,552]
      param: Identifier[488,493] name="error"
      body: BlockStatement[495,552]
        body: ExpressionStatement[501,550]
          expression: AssignmentExpression[501,549] operator="="
            left: Identifier[501,514] name="observedError"
            right: BinaryExpression[517,549] operator="+"
              left: BinaryExpression[517,533] operator="+"
                left: MemberExpression[517,527]
                  object: Identifier[517,522] name="error"
                  property: Identifier[523,527] name="name"
                right: Literal[530,533] value=":" raw="\":\""
              right: MemberExpression[536,549]
                object: Identifier[536,541] name="error"
                property: Identifier[542,549] name="message"
  body[6]: VariableDeclaration[553,588] kind="var"
    declarations: VariableDeclarator[557,587]
      id: Identifier[557,568] name="observation"
      init: ObjectExpression[571,587]
        properties: Property[573,585] kind="init"
          key: Identifier[573,578] name="trace"
          value: Identifier[580,585] name="trace"
  body[7]: IfStatement[589,656]
    test: BinaryExpression[593,620] operator="!=="
      left: Identifier[593,606] name="observedError"
      right: Identifier[611,620] name="undefined"
    consequent: ExpressionStatement[622,656]
      expression: AssignmentExpression[622,655] operator="="
        left: MemberExpression[622,639]
          object: Identifier[622,633] name="observation"
          property: Identifier[634,639] name="error"
        right: Identifier[642,655] name="observedError"
  body[8]: ExpressionStatement[657,698]
    expression: CallExpression[657,697]
      callee: MemberExpression[657,668]
        object: Identifier[657,664] name="console"
        property: Identifier[665,668] name="log"
      arguments: CallExpression[669,696]
        callee: MemberExpression[669,683]
          object: Identifier[669,673] name="JSON"
          property: Identifier[674,683] name="stringify"
        arguments: Identifier[684,695] name="observation"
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
function f() {
  eval("");
  for (var se = header(); false;) {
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
var trace=[];function record(){var values=[];for(var index=0;index<arguments.length;index++){var value=arguments[index];values.push(typeof value==="object"?JSON.stringify(value):String(value))}trace.push(values.join("|"))}function header(){trace.push("header");return[1,2]}function f(){eval("");for(var se=header();false;){var a=0}return[a,se]}var observedError;try{record(JSON.stringify(f()))}catch(error){observedError=error.name+":"+error.message}var observation={trace:trace};if(observedError!==undefined)observation.error=observedError;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","ecma":2020,"sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
var trace=[],observedError;function record(){for(var values=[],index=0;index<arguments.length;index++){var value=arguments[index];values.push(`object`==typeof value?JSON.stringify(value):String(value))}trace.push(values.join(`|`))}function header(){return trace.push(`header`),[1,2]}function f(){eval(``);var se=header(),a;return[a,se]}try{record(JSON.stringify(f()))}catch(error){observedError=error.name+`:`+error.message}var observation={trace};if(observedError!==void 0)observation.error=observedError;console.log(JSON.stringify(observation));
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
function f(){eval("");for(var se=header();false;){var a=0}return[a,se]}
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
