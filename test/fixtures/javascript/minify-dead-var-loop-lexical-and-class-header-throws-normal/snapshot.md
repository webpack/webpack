## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,31] ([31,32] )[32,33] {[34,35] var[40,43] name[44,50] =[51,52] [[53,54] ][54,55] ;[55,56] for[61,64] ([65,66] var[66,69] name[70,75] =[76,77] num[78,79] ;[79,80] name[81,86] </>/<=/>=[87,88] name[89,98] .[98,99] name[99,105] ;[105,106] name[107,112] ++/--[112,114] )[114,115] {[116,117] var[126,129] name[130,135] =[136,137] name[138,147] [[147,148] name[148,153] ][153,154] ;[154,155] name[164,170] .[170,171] name[171,175] ([175,176] typeof[176,182] name[183,188] ==/!=/===/!==[189,192] string[193,201|194,200]="object" ?[202,203] name[204,208] .[208,209] name[209,218] ([218,219] name[219,224] )[224,225] :[226,227] name[228,234] ([234,235] name[235,240] )[240,241] )[241,242] ;[242,243] }[248,249] name[254,259] .[259,260] name[260,264] ([264,265] name[265,271] .[271,272] name[272,276] ([276,277] string[277,280|278,279]="|" )[280,281] )[281,282] ;[282,283] }[284,285] var[286,289] name[290,294] =[295,296] new[297,300] name[301,306] ([306,307] function[307,315] ([316,317] )[317,318] {[319,320] }[320,321] ,[321,322] {[323,324] name[329,332] :[332,333] function[334,342] ([343,344] name[344,350] ,[350,351] name[352,355] )[355,356] {[357,358] if[367,369] ([370,371] name[371,374] ==/!=/===/!==[375,378] string[379,390|380,389]="prototype" )[390,391] {[392,393] name[406,411] .[411,412] name[412,416] ([416,417] string[417,433|418,432]="base:prototype" )[433,434] ;[434,435] }[445,446] return[455,461] name[462,469] .[469,470] name[470,473] ([473,474] name[474,480] ,[480,481] name[482,485] )[485,486] ;[486,487] }[492,493] }[494,495] )[495,496] ;[496,497] var[499,502] name[503,516] ;[516,517] try[518,521] {[522,523] try[524,527] {[527,528] for[528,531] ([531,532] name[532,535] name[536,543] =[543,544] name[544,551] ;[551,552] false[552,557] ;[557,558] )[558,559] {[559,560] var[560,563] name[564,565] =[565,566] num[566,567] }[567,568] }[568,569] catch[569,574] ([574,575] name[575,576] )[576,577] {[577,578] name[578,584] ([584,585] name[585,586] .[586,587] name[587,591] )[591,592] }[592,593] try[593,596] {[596,597] for[597,600] ([600,601] var[601,604] name[605,607] =[607,608] class[608,613] extends[614,621] name[622,626] {[626,627] }[627,628] ;[628,629] false[629,634] ;[634,635] )[635,636] {[636,637] var[637,640] name[641,642] =[642,643] num[643,644] }[644,645] }[645,646] catch[646,651] ([651,652] name[652,653] )[653,654] {[654,655] name[655,661] ([661,662] name[662,663] .[663,664] name[664,668] )[668,669] }[669,670] name[670,676] ([676,677] typeof[677,683] name[684,685] ,[685,686] typeof[686,692] name[693,694] )[694,695] ;[695,696] }[697,698] catch[699,704] ([705,706] name[706,711] )[711,712] {[713,714] name[719,732] =[733,734] name[735,740] .[740,741] name[741,745] +/-[746,747] string[748,751|749,750]=":" +/-[752,753] name[754,759] .[759,760] name[760,767] ;[767,768] }[769,770] var[771,774] name[775,786] =[787,788] {[789,790] name[791,796] :[796,797] name[798,803] }[804,805] ;[805,806] if[807,809] ([810,811] name[811,824] ==/!=/===/!==[825,828] name[829,838] )[838,839] name[840,851] .[851,852] name[852,857] =[858,859] name[860,873] ;[873,874] name[875,882] .[882,883] name[883,886] ([886,887] name[887,891] .[891,892] name[892,901] ([901,902] name[902,913] )[913,914] )[914,915] ;[915,916] end=917
```

## parses: tree

```
Program[0,917] sourceType="module"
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
  body[2]: VariableDeclaration[286,497] kind="var"
    declarations: VariableDeclarator[290,496]
      id: Identifier[290,294] name="base"
      init: NewExpression[297,496]
        callee: Identifier[301,306] name="Proxy"
        arguments[0]: FunctionExpression[307,321]
          body: BlockStatement[319,321]
        arguments[1]: ObjectExpression[323,495]
          properties: Property[329,493] kind="init"
            key: Identifier[329,332] name="get"
            value: FunctionExpression[334,493]
              params[0]: Identifier[344,350] name="target"
              params[1]: Identifier[352,355] name="key"
              body: BlockStatement[357,493]
                body[0]: IfStatement[367,446]
                  test: BinaryExpression[371,390] operator="==="
                    left: Identifier[371,374] name="key"
                    right: Literal[379,390] value="prototype" raw="\"prototype\""
                  consequent: BlockStatement[392,446]
                    body: ExpressionStatement[406,435]
                      expression: CallExpression[406,434]
                        callee: MemberExpression[406,416]
                          object: Identifier[406,411] name="trace"
                          property: Identifier[412,416] name="push"
                        arguments: Literal[417,433] value="base:prototype" raw="\"base:prototype\""
                body[1]: ReturnStatement[455,487]
                  argument: CallExpression[462,486]
                    callee: MemberExpression[462,473]
                      object: Identifier[462,469] name="Reflect"
                      property: Identifier[470,473] name="get"
                    arguments[0]: Identifier[474,480] name="target"
                    arguments[1]: Identifier[482,485] name="key"
  body[3]: VariableDeclaration[499,517] kind="var"
    declarations: VariableDeclarator[503,516]
      id: Identifier[503,516] name="observedError"
  body[4]: TryStatement[518,770]
    block: BlockStatement[522,698]
      body[0]: TryStatement[524,593]
        block: BlockStatement[527,569]
          body: ForStatement[528,568]
            init: VariableDeclaration[532,551] kind="let"
              declarations: VariableDeclarator[536,551]
                id: Identifier[536,543] name="lexical"
                init: Identifier[544,551] name="missing"
            test: Literal[552,557] value=false raw="false"
            body: BlockStatement[559,568]
              body: VariableDeclaration[560,567] kind="var"
                declarations: VariableDeclarator[564,567]
                  id: Identifier[564,565] name="a"
                  init: Literal[566,567] value=0 raw="0"
        handler: CatchClause[569,593]
          param: Identifier[575,576] name="e"
          body: BlockStatement[577,593]
            body: ExpressionStatement[578,592]
              expression: CallExpression[578,592]
                callee: Identifier[578,584] name="record"
                arguments: MemberExpression[585,591]
                  object: Identifier[585,586] name="e"
                  property: Identifier[587,591] name="name"
      body[1]: TryStatement[593,670]
        block: BlockStatement[596,646]
          body: ForStatement[597,645]
            init: VariableDeclaration[601,628] kind="var"
              declarations: VariableDeclarator[605,628]
                id: Identifier[605,607] name="se"
                init: ClassExpression[608,628]
                  superClass: Identifier[622,626] name="base"
                  body: ClassBody[626,628]
            test: Literal[629,634] value=false raw="false"
            body: BlockStatement[636,645]
              body: VariableDeclaration[637,644] kind="var"
                declarations: VariableDeclarator[641,644]
                  id: Identifier[641,642] name="b"
                  init: Literal[643,644] value=0 raw="0"
        handler: CatchClause[646,670]
          param: Identifier[652,653] name="e"
          body: BlockStatement[654,670]
            body: ExpressionStatement[655,669]
              expression: CallExpression[655,669]
                callee: Identifier[655,661] name="record"
                arguments: MemberExpression[662,668]
                  object: Identifier[662,663] name="e"
                  property: Identifier[664,668] name="name"
      body[2]: ExpressionStatement[670,696]
        expression: CallExpression[670,695]
          callee: Identifier[670,676] name="record"
          arguments[0]: UnaryExpression[677,685] prefix operator="typeof"
            argument: Identifier[684,685] name="a"
          arguments[1]: UnaryExpression[686,694] prefix operator="typeof"
            argument: Identifier[693,694] name="b"
    handler: CatchClause[699,770]
      param: Identifier[706,711] name="error"
      body: BlockStatement[713,770]
        body: ExpressionStatement[719,768]
          expression: AssignmentExpression[719,767] operator="="
            left: Identifier[719,732] name="observedError"
            right: BinaryExpression[735,767] operator="+"
              left: BinaryExpression[735,751] operator="+"
                left: MemberExpression[735,745]
                  object: Identifier[735,740] name="error"
                  property: Identifier[741,745] name="name"
                right: Literal[748,751] value=":" raw="\":\""
              right: MemberExpression[754,767]
                object: Identifier[754,759] name="error"
                property: Identifier[760,767] name="message"
  body[5]: VariableDeclaration[771,806] kind="var"
    declarations: VariableDeclarator[775,805]
      id: Identifier[775,786] name="observation"
      init: ObjectExpression[789,805]
        properties: Property[791,803] kind="init"
          key: Identifier[791,796] name="trace"
          value: Identifier[798,803] name="trace"
  body[6]: IfStatement[807,874]
    test: BinaryExpression[811,838] operator="!=="
      left: Identifier[811,824] name="observedError"
      right: Identifier[829,838] name="undefined"
    consequent: ExpressionStatement[840,874]
      expression: AssignmentExpression[840,873] operator="="
        left: MemberExpression[840,857]
          object: Identifier[840,851] name="observation"
          property: Identifier[852,857] name="error"
        right: Identifier[860,873] name="observedError"
  body[7]: ExpressionStatement[875,916]
    expression: CallExpression[875,915]
      callee: MemberExpression[875,886]
        object: Identifier[875,882] name="console"
        property: Identifier[883,886] name="log"
      arguments: CallExpression[887,914]
        callee: MemberExpression[887,901]
          object: Identifier[887,891] name="JSON"
          property: Identifier[892,901] name="stringify"
        arguments: Identifier[902,913] name="observation"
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
var base =
  new Proxy(
    function () {},
    {
      get: function (target, key) {
        if (key === "prototype") {
          trace.push("base:prototype");
        }
        return Reflect.get(target, key);
      },
    }
  );

var observedError;
try {
  try {
    for (let lexical = missing; false;) {
      var a = 0;
    }
  } catch (e) {
    record(e.name);
  }
  try {
    for (var se = class extends base {}; false;) {
      var b = 0;
    }
  } catch (e) {
    record(e.name);
  }
  record(typeof a, typeof b);
} catch (error) {
  observedError = error.name + ":" + error.message;
}
var observation = { trace: trace };
if (observedError !== undefined) observation.error = observedError;
console.log(JSON.stringify(observation));
```

## prints {"mode":"minify"}: code

```
var trace=[];function record(){var values=[];for(var index=0;index<arguments.length;index++){var value=arguments[index];values.push(typeof value==="object"?JSON.stringify(value):String(value))}trace.push(values.join("|"))}var base=new Proxy(function(){},{get:function(target,key){if(key==="prototype"){trace.push("base:prototype")}return Reflect.get(target,key)}});var observedError;try{try{for(let lexical=missing;false;){var a=0}}catch(e){record(e.name)}try{for(var se=class extends base{};false;){var b=0}}catch(e){record(e.name)}record(typeof a,typeof b)}catch(error){observedError=error.name+":"+error.message}var observation={trace:trace};if(observedError!==undefined)observation.error=observedError;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","ecma":2020,"sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
var trace=[];function record(){for(var values=[],index=0;index<arguments.length;index++){var value=arguments[index];values.push(`object`==typeof value?JSON.stringify(value):String(value))}trace.push(values.join(`|`))}var base=new Proxy(function(){},{get:function(target,key){return key===`prototype`&&trace.push(`base:prototype`),Reflect.get(target,key)}}),observedError;try{try{for(let lexical=missing;0;)var a=0}catch(e){record(e.name)}try{var se=class extends base{},b}catch(e){record(e.name)}record(typeof a,typeof b)}catch(error){observedError=error.name+`:`+error.message}var observation={trace};if(observedError!==void 0)observation.error=observedError;console.log(JSON.stringify(observation));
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
var base = new Proxy(function () {}, {
    get: function (target, key) {
        if (key === "prototype") {
            trace.push("base:prototype");

        }
        return Reflect.get(target, key);
    }
});

var observedError;
try {
try{for(let lexical=missing;false;){var a=0}}catch(e){record(e.name)}try{for(var se=class extends base{};false;){var b=0}}catch(e){record(e.name)}record(typeof a,typeof b);
} catch (error) {
    observedError = error.name + ":" + error.message;
}
var observation = { trace: trace };
if (observedError !== undefined) observation.error = observedError;
console.log(JSON.stringify(observation));

```
