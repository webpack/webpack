## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] const[19,24] name[25,31] =[32,33] [[34,35] ][35,36] ;[36,37] const[42,47] name[48,56] =[57,58] {[59,60] }[60,61] ;[61,62] function[67,75] name[76,84] ([84,85] )[85,86] {[87,88] string[97,109|98,108]="use strict" ;[109,110] return[119,125] this[126,130] ==/!=/===/!==[131,134] name[135,144] ;[144,145] }[150,151] function[156,164] name[165,176] ([176,177] )[177,178] {[179,180] name[189,195] .[195,196] name[196,200] ([200,201] this[201,205] ==/!=/===/!==[206,209] name[210,218] ,[218,219] name[220,231] .[231,232] name[232,238] ==/!=/===/!==[239,242] name[243,249] )[249,250] ;[250,251] return[260,266] name[267,275] ;[275,276] }[281,282] name[287,293] .[293,294] name[294,308] ([308,309] name[309,317] ,[317,318] string[319,327|320,326]="getter" ,[327,328] {[329,330] name[331,334] :[334,335] name[336,347] }[348,349] )[349,350] ;[350,351] function[356,364] name[365,378] ([378,379] )[379,380] {[381,382] name[383,389] .[389,390] name[390,394] ([394,395] string[395,402|396,401]="first" )[402,403] ;[403,404] return[405,411] num[412,413] ;[413,414] }[415,416] function[421,429] name[430,444] ([444,445] )[445,446] {[447,448] name[449,455] .[455,456] name[456,460] ([460,461] string[461,469|462,468]="second" )[469,470] ;[470,471] return[472,478] num[479,480] ;[480,481] }[482,483] function[488,496] name[497,503] ([503,504] )[504,505] {[506,507] name[516,519] name[520,529] ;[529,530] return[539,545] ([546,547] name[547,556] =[557,558] name[559,567] .[567,568] name[568,574] )[574,575] ==/!=/===/!==[576,578] null[579,583] ?[596,597] void[598,602] num[603,604] :[617,618] name[619,628] ([628,629] name[629,642] ([642,643] )[643,644] ,[644,645] name[646,660] ([660,661] )[661,662] )[662,663] ;[663,664] }[669,670] name[675,682] .[682,683] name[683,686] ([686,687] name[687,693] ([693,694] )[694,695] ,[695,696] name[697,703] .[703,704] name[704,708] ([708,709] string[709,712|710,711]="," )[712,713] )[713,714] ;[714,715] name[720,726] .[726,727] name[727,733] =[734,735] num[736,737] ;[737,738] const[743,748] name[749,763] =[764,765] {[766,767] name[776,779] name[780,784] ([784,785] )[785,786] {[787,788] name[789,795] .[795,796] name[796,800] ([800,801] string[801,807|802,806]="mode" )[807,808] ;[808,809] return[810,816] string[817,827|818,826]="EXPLICIT" ;[827,828] }[829,830] }[835,836] ;[836,837] function[842,850] name[851,860] ([860,861] )[861,862] {[863,864] name[873,879] .[879,880] name[880,884] ([884,885] name[885,894] .[894,895] name[895,901] ==/!=/===/!==[902,905] name[906,912] )[912,913] ;[913,914] return[923,929] name[930,944] ;[944,945] }[950,951] function[956,964] name[965,971] ([971,972] )[972,973] {[974,975] var[984,987] name[988,997] ;[997,998] return[1007,1013] ([1014,1015] ([1015,1016] name[1016,1025] =[1026,1027] name[1028,1037] ([1037,1038] )[1038,1039] )[1039,1040] ==/!=/===/!==[1041,1044] null[1045,1049] ||[1050,1052] name[1053,1062] ==/!=/===/!==[1063,1066] void[1067,1071] num[1072,1073] ?[1086,1087] void[1088,1092] num[1093,1094] :[1107,1108] name[1109,1118] .[1118,1119] name[1119,1123] )[1123,1124] ==/!=/===/!==[1125,1128] string[1129,1139|1130,1138]="EXPLICIT" ;[1139,1140] }[1145,1146] name[1151,1158] .[1158,1159] name[1159,1162] ([1162,1163] name[1163,1169] ([1169,1170] )[1170,1171] ,[1171,1172] name[1173,1179] .[1179,1180] name[1180,1184] ([1184,1185] string[1185,1188|1186,1187]="," )[1188,1189] )[1189,1190] ;[1190,1191] }[1192,1193] )[1193,1194] ([1194,1195] )[1195,1196] ;[1196,1197] end=1198
```

## parses: tree

```
Program[0,1198] sourceType="module"
  body: ExpressionStatement[0,1197]
    expression: CallExpression[0,1196]
      callee: FunctionExpression[1,1193]
        body: BlockStatement[13,1193]
          body[0]: VariableDeclaration[19,37] kind="const"
            declarations: VariableDeclarator[25,36]
              id: Identifier[25,31] name="events"
              init: ArrayExpression[34,36]
          body[1]: VariableDeclaration[42,62] kind="const"
            declarations: VariableDeclarator[48,61]
              id: Identifier[48,56] name="receiver"
              init: ObjectExpression[59,61]
          body[2]: FunctionDeclaration[67,151]
            id: Identifier[76,84] name="detached"
            body: BlockStatement[87,151]
              body[0]: ExpressionStatement[97,110] directive="use strict"
                expression: Literal[97,109] value="use strict" raw="\"use strict\""
              body[1]: ReturnStatement[119,145]
                argument: BinaryExpression[126,144] operator="==="
                  left: ThisExpression[126,130]
                  right: Identifier[135,144] name="undefined"
          body[3]: FunctionDeclaration[156,282]
            id: Identifier[165,176] name="getFunction"
            body: BlockStatement[179,282]
              body[0]: ExpressionStatement[189,251]
                expression: CallExpression[189,250]
                  callee: MemberExpression[189,200]
                    object: Identifier[189,195] name="events"
                    property: Identifier[196,200] name="push"
                  arguments[0]: BinaryExpression[201,218] operator="==="
                    left: ThisExpression[201,205]
                    right: Identifier[210,218] name="receiver"
                  arguments[1]: BinaryExpression[220,249] operator="==="
                    left: MemberExpression[220,238]
                      object: Identifier[220,231] name="getFunction"
                      property: Identifier[232,238] name="caller"
                    right: Identifier[243,249] name="invoke"
              body[1]: ReturnStatement[260,276]
                argument: Identifier[267,275] name="detached"
          body[4]: ExpressionStatement[287,351]
            expression: CallExpression[287,350]
              callee: MemberExpression[287,308]
                object: Identifier[287,293] name="Object"
                property: Identifier[294,308] name="defineProperty"
              arguments[0]: Identifier[309,317] name="receiver"
              arguments[1]: Literal[319,327] value="getter" raw="\"getter\""
              arguments[2]: ObjectExpression[329,349]
                properties: Property[331,347] kind="init"
                  key: Identifier[331,334] name="get"
                  value: Identifier[336,347] name="getFunction"
          body[5]: FunctionDeclaration[356,416]
            id: Identifier[365,378] name="firstArgument"
            body: BlockStatement[381,416]
              body[0]: ExpressionStatement[383,404]
                expression: CallExpression[383,403]
                  callee: MemberExpression[383,394]
                    object: Identifier[383,389] name="events"
                    property: Identifier[390,394] name="push"
                  arguments: Literal[395,402] value="first" raw="\"first\""
              body[1]: ReturnStatement[405,414]
                argument: Literal[412,413] value=1 raw="1"
          body[6]: FunctionDeclaration[421,483]
            id: Identifier[430,444] name="secondArgument"
            body: BlockStatement[447,483]
              body[0]: ExpressionStatement[449,471]
                expression: CallExpression[449,470]
                  callee: MemberExpression[449,460]
                    object: Identifier[449,455] name="events"
                    property: Identifier[456,460] name="push"
                  arguments: Literal[461,469] value="second" raw="\"second\""
              body[1]: ReturnStatement[472,481]
                argument: Literal[479,480] value=2 raw="2"
          body[7]: FunctionDeclaration[488,670]
            id: Identifier[497,503] name="invoke"
            body: BlockStatement[506,670]
              body[0]: VariableDeclaration[516,530] kind="let"
                declarations: VariableDeclarator[520,529]
                  id: Identifier[520,529] name="temporary"
              body[1]: ReturnStatement[539,664]
                argument: ConditionalExpression[546,663]
                  test: BinaryExpression[546,583] operator="=="
                    left: AssignmentExpression[547,574] operator="="
                      left: Identifier[547,556] name="temporary"
                      right: MemberExpression[559,574]
                        object: Identifier[559,567] name="receiver"
                        property: Identifier[568,574] name="getter"
                    right: Literal[579,583] raw="null"
                  consequent: UnaryExpression[598,604] prefix operator="void"
                    argument: Literal[603,604] value=0 raw="0"
                  alternate: CallExpression[619,663]
                    callee: Identifier[619,628] name="temporary"
                    arguments[0]: CallExpression[629,644]
                      callee: Identifier[629,642] name="firstArgument"
                    arguments[1]: CallExpression[646,662]
                      callee: Identifier[646,660] name="secondArgument"
          body[8]: ExpressionStatement[675,715]
            expression: CallExpression[675,714]
              callee: MemberExpression[675,686]
                object: Identifier[675,682] name="console"
                property: Identifier[683,686] name="log"
              arguments[0]: CallExpression[687,695]
                callee: Identifier[687,693] name="invoke"
              arguments[1]: CallExpression[697,713]
                callee: MemberExpression[697,708]
                  object: Identifier[697,703] name="events"
                  property: Identifier[704,708] name="join"
                arguments: Literal[709,712] value="," raw="\",\""
          body[9]: ExpressionStatement[720,738]
            expression: AssignmentExpression[720,737] operator="="
              left: MemberExpression[720,733]
                object: Identifier[720,726] name="events"
                property: Identifier[727,733] name="length"
              right: Literal[736,737] value=0 raw="0"
          body[10]: VariableDeclaration[743,837] kind="const"
            declarations: VariableDeclarator[749,836]
              id: Identifier[749,763] name="componentValue"
              init: ObjectExpression[766,836]
                properties: Property[776,830] kind="get"
                  key: Identifier[780,784] name="mode"
                  value: FunctionExpression[784,830]
                    body: BlockStatement[787,830]
                      body[0]: ExpressionStatement[789,809]
                        expression: CallExpression[789,808]
                          callee: MemberExpression[789,800]
                            object: Identifier[789,795] name="events"
                            property: Identifier[796,800] name="push"
                          arguments: Literal[801,807] value="mode" raw="\"mode\""
                      body[1]: ReturnStatement[810,828]
                        argument: Literal[817,827] value="EXPLICIT" raw="\"EXPLICIT\""
          body[11]: FunctionDeclaration[842,951]
            id: Identifier[851,860] name="component"
            body: BlockStatement[863,951]
              body[0]: ExpressionStatement[873,914]
                expression: CallExpression[873,913]
                  callee: MemberExpression[873,884]
                    object: Identifier[873,879] name="events"
                    property: Identifier[880,884] name="push"
                  arguments: BinaryExpression[885,912] operator="==="
                    left: MemberExpression[885,901]
                      object: Identifier[885,894] name="component"
                      property: Identifier[895,901] name="caller"
                    right: Identifier[906,912] name="reader"
              body[1]: ReturnStatement[923,945]
                argument: Identifier[930,944] name="componentValue"
          body[12]: FunctionDeclaration[956,1146]
            id: Identifier[965,971] name="reader"
            body: BlockStatement[974,1146]
              body[0]: VariableDeclaration[984,998] kind="var"
                declarations: VariableDeclarator[988,997]
                  id: Identifier[988,997] name="temporary"
              body[1]: ReturnStatement[1007,1140]
                argument: BinaryExpression[1014,1139] operator="==="
                  left: ConditionalExpression[1015,1123]
                    test: LogicalExpression[1015,1073] operator="||"
                      left: BinaryExpression[1015,1049] operator="==="
                        left: AssignmentExpression[1016,1039] operator="="
                          left: Identifier[1016,1025] name="temporary"
                          right: CallExpression[1028,1039]
                            callee: Identifier[1028,1037] name="component"
                        right: Literal[1045,1049] raw="null"
                      right: BinaryExpression[1053,1073] operator="==="
                        left: Identifier[1053,1062] name="temporary"
                        right: UnaryExpression[1067,1073] prefix operator="void"
                          argument: Literal[1072,1073] value=0 raw="0"
                    consequent: UnaryExpression[1088,1094] prefix operator="void"
                      argument: Literal[1093,1094] value=0 raw="0"
                    alternate: MemberExpression[1109,1123]
                      object: Identifier[1109,1118] name="temporary"
                      property: Identifier[1119,1123] name="mode"
                  right: Literal[1129,1139] value="EXPLICIT" raw="\"EXPLICIT\""
          body[13]: ExpressionStatement[1151,1191]
            expression: CallExpression[1151,1190]
              callee: MemberExpression[1151,1162]
                object: Identifier[1151,1158] name="console"
                property: Identifier[1159,1162] name="log"
              arguments[0]: CallExpression[1163,1171]
                callee: Identifier[1163,1169] name="reader"
              arguments[1]: CallExpression[1173,1189]
                callee: MemberExpression[1173,1184]
                  object: Identifier[1173,1179] name="events"
                  property: Identifier[1180,1184] name="join"
                arguments: Literal[1185,1188] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    const events = [];
    const receiver = {};
    function detached() {
      "use strict";
      return this === undefined;
    }
    function getFunction() {
      events.push(this === receiver, getFunction.caller === invoke);
      return detached;
    }
    Object.defineProperty(receiver, "getter", { get: getFunction });
    function firstArgument() {
      events.push("first");
      return 1;
    }
    function secondArgument() {
      events.push("second");
      return 2;
    }
    function invoke() {
      let temporary;
      return (temporary = receiver.getter) == null ? void 0 : temporary(
        firstArgument(),
        secondArgument()
      );
    }
    console.log(invoke(), events.join(","));
    events.length = 0;
    const componentValue = {
      get mode() {
        events.push("mode");
        return "EXPLICIT";
      },
    };
    function component() {
      events.push(component.caller === reader);
      return componentValue;
    }
    function reader() {
      var temporary;
      return (
          (temporary = component()) === null ||
            temporary === void 0 ? void 0 : temporary.mode
        ) ===
        "EXPLICIT";
    }
    console.log(reader(), events.join(","));
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){const events=[];const receiver={};function detached(){"use strict";return this===undefined}function getFunction(){events.push(this===receiver,getFunction.caller===invoke);return detached}Object.defineProperty(receiver,"getter",{get:getFunction});function firstArgument(){events.push("first");return 1}function secondArgument(){events.push("second");return 2}function invoke(){let temporary;return(temporary=receiver.getter)==null?void 0:temporary(firstArgument(),secondArgument())}console.log(invoke(),events.join(","));events.length=0;const componentValue={get mode(){events.push("mode");return"EXPLICIT"}};function component(){events.push(component.caller===reader);return componentValue}function reader(){var temporary;return((temporary=component())===null||temporary===void 0?void 0:temporary.mode)==="EXPLICIT"}console.log(reader(),events.join(","))})();
```

## prints {"mode":"minify","ecma":2020,"sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
!function(){let events=[],receiver={};function detached(){"use strict";return this===void 0}function getFunction(){return events.push(this===receiver,getFunction.caller===invoke),detached}Object.defineProperty(receiver,"getter",{get:getFunction});function invoke(){return(0,receiver.getter)?.((events.push("first"),1),(events.push("second"),2))}console.log(invoke(),events.join(",")),events.length=0;let componentValue={get mode(){events.push("mode");return"EXPLICIT"}};function component(){return events.push(component.caller===reader),componentValue}function reader(){return(component()?.mode)==="EXPLICIT"}console.log(reader(),events.join(","))}();
```

## prints {"mode":"copy"}: code

```
(function () {
    const events = [];
    const receiver = {};
    function detached() {
        "use strict";
        return this === undefined;
    }
    function getFunction() {
        events.push(this === receiver, getFunction.caller === invoke);
        return detached;
    }
    Object.defineProperty(receiver, "getter", { get: getFunction });
    function firstArgument() { events.push("first"); return 1; }
    function secondArgument() { events.push("second"); return 2; }
    function invoke() {
        let temporary;
        return (temporary = receiver.getter) == null
            ? void 0
            : temporary(firstArgument(), secondArgument());
    }
    console.log(invoke(), events.join(","));
    events.length = 0;
    const componentValue = {
        get mode() { events.push("mode"); return "EXPLICIT"; }
    };
    function component() {
        events.push(component.caller === reader);
        return componentValue;
    }
    function reader() {
        var temporary;
        return ((temporary = component()) === null || temporary === void 0
            ? void 0
            : temporary.mode) === "EXPLICIT";
    }
    console.log(reader(), events.join(","));
})();

```

## prints {"mode":"minify","ecma":2020,"module":false,"compress":{},"mangle":false}: code

```
!function(){let events=[],receiver={};function detached(){"use strict";return this===void 0}function getFunction(){return events.push(this===receiver,getFunction.caller===invoke),detached}Object.defineProperty(receiver,"getter",{get:getFunction});function invoke(){return(0,receiver.getter)?.((events.push("first"),1),(events.push("second"),2))}console.log(invoke(),events.join(",")),events.length=0;let componentValue={get mode(){events.push("mode");return"EXPLICIT"}};function component(){return events.push(component.caller===reader),componentValue}function reader(){return(component()?.mode)==="EXPLICIT"}console.log(reader(),events.join(","))}();
```
