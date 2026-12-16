## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,31] ([31,32] )[32,33] {[34,35] var[40,43] name[44,50] =[51,52] [[53,54] ][54,55] ;[55,56] for[61,64] ([65,66] var[66,69] name[70,75] =[76,77] num[78,79] ;[79,80] name[81,86] </>/<=/>=[87,88] name[89,98] .[98,99] name[99,105] ;[105,106] name[107,112] ++/--[112,114] )[114,115] {[116,117] var[126,129] name[130,135] =[136,137] name[138,147] [[147,148] name[148,153] ][153,154] ;[154,155] name[164,170] .[170,171] name[171,175] ([175,176] typeof[176,182] name[183,188] ==/!=/===/!==[189,192] string[193,201|194,200]="object" ?[202,203] name[204,208] .[208,209] name[209,218] ([218,219] name[219,224] )[224,225] :[226,227] name[228,234] ([234,235] name[235,240] )[240,241] )[241,242] ;[242,243] }[248,249] name[254,259] .[259,260] name[260,264] ([264,265] name[265,271] .[271,272] name[272,276] ([276,277] string[277,280|278,279]="|" )[280,281] )[281,282] ;[282,283] }[284,285] var[286,289] name[290,294] =[295,296] new[297,300] name[301,306] ([306,307] function[307,315] ([316,317] )[317,318] {[319,320] }[320,321] ,[321,322] {[323,324] name[329,332] :[332,333] function[334,342] ([343,344] name[344,350] ,[350,351] name[352,355] )[355,356] {[357,358] if[367,369] ([370,371] name[371,374] ==/!=/===/!==[375,378] string[379,390|380,389]="prototype" )[390,391] {[392,393] name[406,411] .[411,412] name[412,416] ([416,417] string[417,433|418,432]="base:prototype" )[433,434] ;[434,435] throw[448,453] name[454,459] ([459,460] string[460,466|461,465]="base" )[466,467] ;[467,468] }[477,478] return[487,493] name[494,501] .[501,502] name[502,505] ([505,506] name[506,512] ,[512,513] name[514,517] )[517,518] ;[518,519] }[524,525] }[526,527] )[527,528] ;[528,529] var[531,534] name[535,548] ;[548,549] try[550,553] {[554,555] try[556,559] {[559,560] for[560,563] ([563,564] name[564,567] name[568,575] =[575,576] name[576,583] ;[583,584] false[584,589] ;[589,590] )[590,591] {[591,592] var[592,595] name[596,597] =[597,598] num[598,599] }[599,600] }[600,601] catch[601,606] ([606,607] name[607,608] )[608,609] {[609,610] name[610,616] ([616,617] name[617,618] .[618,619] name[619,623] )[623,624] }[624,625] try[625,628] {[628,629] for[629,632] ([632,633] var[633,636] name[637,639] =[639,640] class[640,645] extends[646,653] name[654,658] {[658,659] }[659,660] ;[660,661] false[661,666] ;[666,667] )[667,668] {[668,669] var[669,672] name[673,674] =[674,675] num[675,676] }[676,677] }[677,678] catch[678,683] ([683,684] name[684,685] )[685,686] {[686,687] name[687,693] ([693,694] name[694,695] .[695,696] name[696,700] )[700,701] }[701,702] name[702,708] ([708,709] typeof[709,715] name[716,717] ,[717,718] typeof[718,724] name[725,726] )[726,727] ;[727,728] }[729,730] catch[731,736] ([737,738] name[738,743] )[743,744] {[745,746] name[751,764] =[765,766] name[767,772] .[772,773] name[773,777] +/-[778,779] string[780,783|781,782]=":" +/-[784,785] name[786,791] .[791,792] name[792,799] ;[799,800] }[801,802] var[803,806] name[807,818] =[819,820] {[821,822] name[823,828] :[828,829] name[830,835] }[836,837] ;[837,838] if[839,841] ([842,843] name[843,856] ==/!=/===/!==[857,860] name[861,870] )[870,871] name[872,883] .[883,884] name[884,889] =[890,891] name[892,905] ;[905,906] name[907,914] .[914,915] name[915,918] ([918,919] name[919,923] .[923,924] name[924,933] ([933,934] name[934,945] )[945,946] )[946,947] ;[947,948] end=949
```

## parses: tree

```
Program[0,949] sourceType="module"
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
  body[2]: VariableDeclaration[286,529] kind="var"
    declarations: VariableDeclarator[290,528]
      id: Identifier[290,294] name="base"
      init: NewExpression[297,528]
        callee: Identifier[301,306] name="Proxy"
        arguments[0]: FunctionExpression[307,321]
          body: BlockStatement[319,321]
        arguments[1]: ObjectExpression[323,527]
          properties: Property[329,525] kind="init"
            key: Identifier[329,332] name="get"
            value: FunctionExpression[334,525]
              params[0]: Identifier[344,350] name="target"
              params[1]: Identifier[352,355] name="key"
              body: BlockStatement[357,525]
                body[0]: IfStatement[367,478]
                  test: BinaryExpression[371,390] operator="==="
                    left: Identifier[371,374] name="key"
                    right: Literal[379,390] value="prototype" raw="\"prototype\""
                  consequent: BlockStatement[392,478]
                    body[0]: ExpressionStatement[406,435]
                      expression: CallExpression[406,434]
                        callee: MemberExpression[406,416]
                          object: Identifier[406,411] name="trace"
                          property: Identifier[412,416] name="push"
                        arguments: Literal[417,433] value="base:prototype" raw="\"base:prototype\""
                    body[1]: ThrowStatement[448,468]
                      argument: CallExpression[454,467]
                        callee: Identifier[454,459] name="Error"
                        arguments: Literal[460,466] value="base" raw="\"base\""
                body[1]: ReturnStatement[487,519]
                  argument: CallExpression[494,518]
                    callee: MemberExpression[494,505]
                      object: Identifier[494,501] name="Reflect"
                      property: Identifier[502,505] name="get"
                    arguments[0]: Identifier[506,512] name="target"
                    arguments[1]: Identifier[514,517] name="key"
  body[3]: VariableDeclaration[531,549] kind="var"
    declarations: VariableDeclarator[535,548]
      id: Identifier[535,548] name="observedError"
  body[4]: TryStatement[550,802]
    block: BlockStatement[554,730]
      body[0]: TryStatement[556,625]
        block: BlockStatement[559,601]
          body: ForStatement[560,600]
            init: VariableDeclaration[564,583] kind="let"
              declarations: VariableDeclarator[568,583]
                id: Identifier[568,575] name="lexical"
                init: Identifier[576,583] name="missing"
            test: Literal[584,589] value=false raw="false"
            body: BlockStatement[591,600]
              body: VariableDeclaration[592,599] kind="var"
                declarations: VariableDeclarator[596,599]
                  id: Identifier[596,597] name="a"
                  init: Literal[598,599] value=0 raw="0"
        handler: CatchClause[601,625]
          param: Identifier[607,608] name="e"
          body: BlockStatement[609,625]
            body: ExpressionStatement[610,624]
              expression: CallExpression[610,624]
                callee: Identifier[610,616] name="record"
                arguments: MemberExpression[617,623]
                  object: Identifier[617,618] name="e"
                  property: Identifier[619,623] name="name"
      body[1]: TryStatement[625,702]
        block: BlockStatement[628,678]
          body: ForStatement[629,677]
            init: VariableDeclaration[633,660] kind="var"
              declarations: VariableDeclarator[637,660]
                id: Identifier[637,639] name="se"
                init: ClassExpression[640,660]
                  superClass: Identifier[654,658] name="base"
                  body: ClassBody[658,660]
            test: Literal[661,666] value=false raw="false"
            body: BlockStatement[668,677]
              body: VariableDeclaration[669,676] kind="var"
                declarations: VariableDeclarator[673,676]
                  id: Identifier[673,674] name="b"
                  init: Literal[675,676] value=0 raw="0"
        handler: CatchClause[678,702]
          param: Identifier[684,685] name="e"
          body: BlockStatement[686,702]
            body: ExpressionStatement[687,701]
              expression: CallExpression[687,701]
                callee: Identifier[687,693] name="record"
                arguments: MemberExpression[694,700]
                  object: Identifier[694,695] name="e"
                  property: Identifier[696,700] name="name"
      body[2]: ExpressionStatement[702,728]
        expression: CallExpression[702,727]
          callee: Identifier[702,708] name="record"
          arguments[0]: UnaryExpression[709,717] prefix operator="typeof"
            argument: Identifier[716,717] name="a"
          arguments[1]: UnaryExpression[718,726] prefix operator="typeof"
            argument: Identifier[725,726] name="b"
    handler: CatchClause[731,802]
      param: Identifier[738,743] name="error"
      body: BlockStatement[745,802]
        body: ExpressionStatement[751,800]
          expression: AssignmentExpression[751,799] operator="="
            left: Identifier[751,764] name="observedError"
            right: BinaryExpression[767,799] operator="+"
              left: BinaryExpression[767,783] operator="+"
                left: MemberExpression[767,777]
                  object: Identifier[767,772] name="error"
                  property: Identifier[773,777] name="name"
                right: Literal[780,783] value=":" raw="\":\""
              right: MemberExpression[786,799]
                object: Identifier[786,791] name="error"
                property: Identifier[792,799] name="message"
  body[5]: VariableDeclaration[803,838] kind="var"
    declarations: VariableDeclarator[807,837]
      id: Identifier[807,818] name="observation"
      init: ObjectExpression[821,837]
        properties: Property[823,835] kind="init"
          key: Identifier[823,828] name="trace"
          value: Identifier[830,835] name="trace"
  body[6]: IfStatement[839,906]
    test: BinaryExpression[843,870] operator="!=="
      left: Identifier[843,856] name="observedError"
      right: Identifier[861,870] name="undefined"
    consequent: ExpressionStatement[872,906]
      expression: AssignmentExpression[872,905] operator="="
        left: MemberExpression[872,889]
          object: Identifier[872,883] name="observation"
          property: Identifier[884,889] name="error"
        right: Identifier[892,905] name="observedError"
  body[7]: ExpressionStatement[907,948]
    expression: CallExpression[907,947]
      callee: MemberExpression[907,918]
        object: Identifier[907,914] name="console"
        property: Identifier[915,918] name="log"
      arguments: CallExpression[919,946]
        callee: MemberExpression[919,933]
          object: Identifier[919,923] name="JSON"
          property: Identifier[924,933] name="stringify"
        arguments: Identifier[934,945] name="observation"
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
          throw Error("base");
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
var trace=[];function record(){var values=[];for(var index=0;index<arguments.length;index++){var value=arguments[index];values.push(typeof value==="object"?JSON.stringify(value):String(value))}trace.push(values.join("|"))}var base=new Proxy(function(){},{get:function(target,key){if(key==="prototype"){trace.push("base:prototype");throw Error("base")}return Reflect.get(target,key)}});var observedError;try{try{for(let lexical=missing;false;){var a=0}}catch(e){record(e.name)}try{for(var se=class extends base{};false;){var b=0}}catch(e){record(e.name)}record(typeof a,typeof b)}catch(error){observedError=error.name+":"+error.message}var observation={trace:trace};if(observedError!==undefined)observation.error=observedError;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","ecma":2020,"sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
var trace=[];function record(){for(var values=[],index=0;index<arguments.length;index++){var value=arguments[index];values.push(`object`==typeof value?JSON.stringify(value):String(value))}trace.push(values.join(`|`))}var base=new Proxy(function(){},{get:function(target,key){if(key===`prototype`){trace.push(`base:prototype`);throw Error(`base`)}return Reflect.get(target,key)}}),observedError;try{try{for(let lexical=missing;0;)var a=0}catch(e){record(e.name)}try{var se=class extends base{},b}catch(e){record(e.name)}record(typeof a,typeof b)}catch(error){observedError=error.name+`:`+error.message}var observation={trace};if(observedError!==void 0)observation.error=observedError;console.log(JSON.stringify(observation));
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
            throw Error("base");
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
