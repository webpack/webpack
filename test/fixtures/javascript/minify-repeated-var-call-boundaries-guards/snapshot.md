## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] var[17,20] name[21,26] =[27,28] {[29,30] name[31,38] :[38,39] function[40,48] ([49,50] )[50,51] {[52,53] name[54,60] .[60,61] name[61,65] ([65,66] string[66,74|67,73]="number" )[74,75] ;[75,76] return[77,83] num[84,85] ;[85,86] }[87,88] }[89,90] ;[90,91] var[92,95] name[96,102] =[103,104] {[105,106] name[111,114] name[115,119] ([119,120] )[120,121] {[122,123] name[132,138] .[138,139] name[139,143] ([143,144] string[144,149|145,148]="get" )[149,150] ;[150,151] return[160,166] function[167,175] ([176,177] name[177,182] )[182,183] {[184,185] name[186,192] .[192,193] name[193,197] ([197,198] string[198,204|199,203]="call" )[204,205] ;[205,206] return[207,213] +/-[214,215] name[215,220] ;[220,221] }[222,223] ;[223,224] }[229,230] }[231,232] ;[232,233] function[234,242] name[243,249] ([249,250] name[250,255] )[255,256] {[257,258] name[259,265] .[265,266] name[266,270] ([270,271] typeof[271,277] name[278,283] )[283,284] ;[284,285] return[286,292] num[293,295] ;[295,296] }[297,298] function[299,307] name[308,315] ([315,316] name[316,317] ,[317,318] name[319,320] ,[320,321] name[322,323] )[323,324] {[325,326] var[331,334] name[335,340] =[341,342] name[343,344] ;[344,345] var[350,353] name[354,361] =[362,363] name[364,365] .[365,366] name[366,370] ([370,371] name[371,376] )[376,377] ;[377,378] var[383,386] name[387,393] =[394,395] name[396,397] ;[397,398] var[403,406] name[407,419] =[420,421] name[422,423] .[423,424] name[424,428] ([428,429] name[429,435] )[435,436] ;[436,437] var[442,445] name[446,452] =[453,454] name[455,456] ([456,457] name[457,463] )[463,464] ;[464,465] return[470,476] name[477,483] ;[483,484] }[485,486] name[487,494] .[494,495] name[495,498] ([498,499] name[499,506] ([506,507] name[507,512] ,[512,513] name[514,520] ,[520,521] name[522,528] )[528,529] )[529,530] ;[530,531] function[532,540] name[541,550] ([550,551] name[551,552] ,[552,553] name[554,555] ,[555,556] name[557,558] )[558,559] {[560,561] name[566,570] ([570,571] string[571,573|572,572]="" )[573,574] ;[574,575] var[580,583] name[584,589] =[590,591] name[592,593] ;[593,594] var[599,602] name[603,610] =[611,612] name[613,614] .[614,615] name[615,619] ([619,620] name[620,625] )[625,626] ;[626,627] var[632,635] name[636,642] =[643,644] name[645,646] ;[646,647] var[652,655] name[656,668] =[669,670] name[671,672] .[672,673] name[673,677] ([677,678] name[678,684] )[684,685] ;[685,686] var[691,694] name[695,701] =[702,703] name[704,705] ([705,706] name[706,712] )[712,713] ;[713,714] return[719,725] [[726,727] name[727,732] ==/!=/===/!==[733,736] name[737,738] ,[738,739] name[740,747] ,[747,748] name[749,755] ==/!=/===/!==[756,759] name[760,761] ,[761,762] name[763,775] ,[775,776] name[777,783] ][783,784] .[784,785] name[785,789] ([789,790] string[790,793|791,792]="," )[793,794] ;[794,795] }[796,797] name[798,805] .[805,806] name[806,809] ([809,810] name[810,819] ([819,820] name[820,825] ,[825,826] name[827,833] ,[833,834] name[835,841] )[841,842] )[842,843] ;[843,844] function[845,853] name[854,864] ([864,865] name[865,866] )[866,867] {[868,869] name[874,877] name[878,883] =[884,885] num[886,887] ;[887,888] {[893,894] name[903,906] name[907,912] =[913,914] num[915,916] ;[916,917] var[926,929] name[930,935] =[936,937] name[938,943] ;[943,944] var[953,956] name[957,964] =[965,966] name[967,968] .[968,969] name[969,973] ([973,974] name[974,979] )[979,980] ;[980,981] var[990,993] name[994,1000] =[1001,1002] name[1003,1008] ;[1008,1009] var[1018,1021] name[1022,1034] =[1035,1036] name[1037,1038] .[1038,1039] name[1039,1043] ([1043,1044] name[1044,1050] )[1050,1051] ;[1051,1052] }[1057,1058] return[1063,1069] name[1070,1075] ;[1075,1076] }[1077,1078] name[1079,1086] .[1086,1087] name[1087,1090] ([1090,1091] name[1091,1101] ([1101,1102] name[1102,1108] )[1108,1109] )[1109,1110] ;[1110,1111] name[1112,1119] .[1119,1120] name[1120,1123] ([1123,1124] name[1124,1130] .[1130,1131] name[1131,1135] ([1135,1136] string[1136,1139|1137,1138]="|" )[1139,1140] )[1140,1141] ;[1141,1142] end=1143
```

## parses: tree

```
Program[0,1143] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[13,15]
  body[1]: VariableDeclaration[17,91] kind="var"
    declarations: VariableDeclarator[21,90]
      id: Identifier[21,26] name="value"
      init: ObjectExpression[29,90]
        properties: Property[31,88] kind="init"
          key: Identifier[31,38] name="valueOf"
          value: FunctionExpression[40,88]
            body: BlockStatement[52,88]
              body[0]: ExpressionStatement[54,76]
                expression: CallExpression[54,75]
                  callee: MemberExpression[54,65]
                    object: Identifier[54,60] name="events"
                    property: Identifier[61,65] name="push"
                  arguments: Literal[66,74] value="number" raw="\"number\""
              body[1]: ReturnStatement[77,86]
                argument: Literal[84,85] value=7 raw="7"
  body[2]: VariableDeclaration[92,233] kind="var"
    declarations: VariableDeclarator[96,232]
      id: Identifier[96,102] name="bridge"
      init: ObjectExpression[105,232]
        properties: Property[111,230] kind="get"
          key: Identifier[115,119] name="step"
          value: FunctionExpression[119,230]
            body: BlockStatement[122,230]
              body[0]: ExpressionStatement[132,151]
                expression: CallExpression[132,150]
                  callee: MemberExpression[132,143]
                    object: Identifier[132,138] name="events"
                    property: Identifier[139,143] name="push"
                  arguments: Literal[144,149] value="get" raw="\"get\""
              body[1]: ReturnStatement[160,224]
                argument: FunctionExpression[167,223]
                  params: Identifier[177,182] name="input"
                  body: BlockStatement[184,223]
                    body[0]: ExpressionStatement[186,206]
                      expression: CallExpression[186,205]
                        callee: MemberExpression[186,197]
                          object: Identifier[186,192] name="events"
                          property: Identifier[193,197] name="push"
                        arguments: Literal[198,204] value="call" raw="\"call\""
                    body[1]: ReturnStatement[207,221]
                      argument: UnaryExpression[214,220] prefix operator="+"
                        argument: Identifier[215,220] name="input"
  body[3]: FunctionDeclaration[234,298]
    id: Identifier[243,249] name="finish"
    params: Identifier[250,255] name="input"
    body: BlockStatement[257,298]
      body[0]: ExpressionStatement[259,285]
        expression: CallExpression[259,284]
          callee: MemberExpression[259,270]
            object: Identifier[259,265] name="events"
            property: Identifier[266,270] name="push"
          arguments: UnaryExpression[271,283] prefix operator="typeof"
            argument: Identifier[278,283] name="input"
      body[1]: ReturnStatement[286,296]
        argument: Literal[293,295] value=11 raw="11"
  body[4]: FunctionDeclaration[299,486]
    id: Identifier[308,315] name="ordered"
    params[0]: Identifier[316,317] name="b"
    params[1]: Identifier[319,320] name="d"
    params[2]: Identifier[322,323] name="e"
    body: BlockStatement[325,486]
      body[0]: VariableDeclaration[331,345] kind="var"
        declarations: VariableDeclarator[335,344]
          id: Identifier[335,340] name="first"
          init: Identifier[343,344] name="b"
      body[1]: VariableDeclaration[350,378] kind="var"
        declarations: VariableDeclarator[354,377]
          id: Identifier[354,361] name="ignored"
          init: CallExpression[364,377]
            callee: MemberExpression[364,370]
              object: Identifier[364,365] name="d"
              property: Identifier[366,370] name="step"
            arguments: Identifier[371,376] name="first"
      body[2]: VariableDeclaration[383,398] kind="var"
        declarations: VariableDeclarator[387,397]
          id: Identifier[387,393] name="second"
          init: Identifier[396,397] name="b"
      body[3]: VariableDeclaration[403,437] kind="var"
        declarations: VariableDeclarator[407,436]
          id: Identifier[407,419] name="ignoredAgain"
          init: CallExpression[422,436]
            callee: MemberExpression[422,428]
              object: Identifier[422,423] name="d"
              property: Identifier[424,428] name="step"
            arguments: Identifier[429,435] name="second"
      body[4]: VariableDeclaration[442,465] kind="var"
        declarations: VariableDeclarator[446,464]
          id: Identifier[446,452] name="result"
          init: CallExpression[455,464]
            callee: Identifier[455,456] name="e"
            arguments: Identifier[457,463] name="result"
      body[5]: ReturnStatement[470,484]
        argument: Identifier[477,483] name="result"
  body[5]: ExpressionStatement[487,531]
    expression: CallExpression[487,530]
      callee: MemberExpression[487,498]
        object: Identifier[487,494] name="console"
        property: Identifier[495,498] name="log"
      arguments: CallExpression[499,529]
        callee: Identifier[499,506] name="ordered"
        arguments[0]: Identifier[507,512] name="value"
        arguments[1]: Identifier[514,520] name="bridge"
        arguments[2]: Identifier[522,528] name="finish"
  body[6]: FunctionDeclaration[532,797]
    id: Identifier[541,550] name="reflected"
    params[0]: Identifier[551,552] name="b"
    params[1]: Identifier[554,555] name="d"
    params[2]: Identifier[557,558] name="e"
    body: BlockStatement[560,797]
      body[0]: ExpressionStatement[566,575]
        expression: CallExpression[566,574]
          callee: Identifier[566,570] name="eval"
          arguments: Literal[571,573] raw="\"\""
      body[1]: VariableDeclaration[580,594] kind="var"
        declarations: VariableDeclarator[584,593]
          id: Identifier[584,589] name="first"
          init: Identifier[592,593] name="b"
      body[2]: VariableDeclaration[599,627] kind="var"
        declarations: VariableDeclarator[603,626]
          id: Identifier[603,610] name="ignored"
          init: CallExpression[613,626]
            callee: MemberExpression[613,619]
              object: Identifier[613,614] name="d"
              property: Identifier[615,619] name="step"
            arguments: Identifier[620,625] name="first"
      body[3]: VariableDeclaration[632,647] kind="var"
        declarations: VariableDeclarator[636,646]
          id: Identifier[636,642] name="second"
          init: Identifier[645,646] name="b"
      body[4]: VariableDeclaration[652,686] kind="var"
        declarations: VariableDeclarator[656,685]
          id: Identifier[656,668] name="ignoredAgain"
          init: CallExpression[671,685]
            callee: MemberExpression[671,677]
              object: Identifier[671,672] name="d"
              property: Identifier[673,677] name="step"
            arguments: Identifier[678,684] name="second"
      body[5]: VariableDeclaration[691,714] kind="var"
        declarations: VariableDeclarator[695,713]
          id: Identifier[695,701] name="result"
          init: CallExpression[704,713]
            callee: Identifier[704,705] name="e"
            arguments: Identifier[706,712] name="result"
      body[6]: ReturnStatement[719,795]
        argument: CallExpression[726,794]
          callee: MemberExpression[726,789]
            object: ArrayExpression[726,784]
              elements[0]: BinaryExpression[727,738] operator="==="
                left: Identifier[727,732] name="first"
                right: Identifier[737,738] name="b"
              elements[1]: Identifier[740,747] name="ignored"
              elements[2]: BinaryExpression[749,761] operator="==="
                left: Identifier[749,755] name="second"
                right: Identifier[760,761] name="b"
              elements[3]: Identifier[763,775] name="ignoredAgain"
              elements[4]: Identifier[777,783] name="result"
            property: Identifier[785,789] name="join"
          arguments: Literal[790,793] value="," raw="\",\""
  body[7]: ExpressionStatement[798,844]
    expression: CallExpression[798,843]
      callee: MemberExpression[798,809]
        object: Identifier[798,805] name="console"
        property: Identifier[806,809] name="log"
      arguments: CallExpression[810,842]
        callee: Identifier[810,819] name="reflected"
        arguments[0]: Identifier[820,825] name="value"
        arguments[1]: Identifier[827,833] name="bridge"
        arguments[2]: Identifier[835,841] name="finish"
  body[8]: FunctionDeclaration[845,1078]
    id: Identifier[854,864] name="blockScope"
    params: Identifier[865,866] name="d"
    body: BlockStatement[868,1078]
      body[0]: VariableDeclaration[874,888] kind="let"
        declarations: VariableDeclarator[878,887]
          id: Identifier[878,883] name="local"
          init: Literal[886,887] value=5 raw="5"
      body[1]: BlockStatement[893,1058]
        body[0]: VariableDeclaration[903,917] kind="let"
          declarations: VariableDeclarator[907,916]
            id: Identifier[907,912] name="local"
            init: Literal[915,916] value=2 raw="2"
        body[1]: VariableDeclaration[926,944] kind="var"
          declarations: VariableDeclarator[930,943]
            id: Identifier[930,935] name="first"
            init: Identifier[938,943] name="local"
        body[2]: VariableDeclaration[953,981] kind="var"
          declarations: VariableDeclarator[957,980]
            id: Identifier[957,964] name="ignored"
            init: CallExpression[967,980]
              callee: MemberExpression[967,973]
                object: Identifier[967,968] name="d"
                property: Identifier[969,973] name="step"
              arguments: Identifier[974,979] name="first"
        body[3]: VariableDeclaration[990,1009] kind="var"
          declarations: VariableDeclarator[994,1008]
            id: Identifier[994,1000] name="second"
            init: Identifier[1003,1008] name="local"
        body[4]: VariableDeclaration[1018,1052] kind="var"
          declarations: VariableDeclarator[1022,1051]
            id: Identifier[1022,1034] name="ignoredAgain"
            init: CallExpression[1037,1051]
              callee: MemberExpression[1037,1043]
                object: Identifier[1037,1038] name="d"
                property: Identifier[1039,1043] name="step"
              arguments: Identifier[1044,1050] name="second"
      body[2]: ReturnStatement[1063,1076]
        argument: Identifier[1070,1075] name="local"
  body[9]: ExpressionStatement[1079,1111]
    expression: CallExpression[1079,1110]
      callee: MemberExpression[1079,1090]
        object: Identifier[1079,1086] name="console"
        property: Identifier[1087,1090] name="log"
      arguments: CallExpression[1091,1109]
        callee: Identifier[1091,1101] name="blockScope"
        arguments: Identifier[1102,1108] name="bridge"
  body[10]: ExpressionStatement[1112,1142]
    expression: CallExpression[1112,1141]
      callee: MemberExpression[1112,1123]
        object: Identifier[1112,1119] name="console"
        property: Identifier[1120,1123] name="log"
      arguments: CallExpression[1124,1140]
        callee: MemberExpression[1124,1135]
          object: Identifier[1124,1130] name="events"
          property: Identifier[1131,1135] name="join"
        arguments: Literal[1136,1139] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
var events = [];
var value = {
  valueOf: function () {
    events.push("number");
    return 7;
  },
};
var bridge = {
  get step() {
    events.push("get");
    return function (input) {
      events.push("call");
      return +input;
    };
  },
};
function finish(input) {
  events.push(typeof input);
  return 11;
}
function ordered(b, d, e) {
  var first = b;
  var ignored = d.step(first);
  var second = b;
  var ignoredAgain = d.step(second);
  var result = e(result);
  return result;
}
console.log(ordered(value, bridge, finish));
function reflected(b, d, e) {
  eval("");
  var first = b;
  var ignored = d.step(first);
  var second = b;
  var ignoredAgain = d.step(second);
  var result = e(result);
  return [first === b, ignored, second === b, ignoredAgain, result].join(",");
}
console.log(reflected(value, bridge, finish));
function blockScope(d) {
  let local = 5;
  {
    let local = 2;
    var first = local;
    var ignored = d.step(first);
    var second = local;
    var ignoredAgain = d.step(second);
  }
  return local;
}
console.log(blockScope(bridge));
console.log(events.join("|"));
```

## prints {"mode":"minify"}: code

```
var events=[];var value={valueOf:function(){events.push("number");return 7}};var bridge={get step(){events.push("get");return function(input){events.push("call");return+input}}};function finish(input){events.push(typeof input);return 11}function ordered(b,d,e){var first=b;var ignored=d.step(first);var second=b;var ignoredAgain=d.step(second);var result=e(result);return result}console.log(ordered(value,bridge,finish));function reflected(b,d,e){eval("");var first=b;var ignored=d.step(first);var second=b;var ignoredAgain=d.step(second);var result=e(result);return[first===b,ignored,second===b,ignoredAgain,result].join(",")}console.log(reflected(value,bridge,finish));function blockScope(d){let local=5;{let local=2;var first=local;var ignored=d.step(first);var second=local;var ignoredAgain=d.step(second)}return local}console.log(blockScope(bridge));console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":false}: code

```
var events=[],value={valueOf:function(){return events.push("number"),7}},bridge={get step(){return events.push("get"),function(input){return events.push("call"),+input}}};function finish(input){return events.push(typeof input),11}function ordered(b,d,e){d.step(b),d.step(b);var result=e(result);return result}console.log(ordered(value,bridge,finish));function reflected(b,d,e){eval("");var first=b,ignored=d.step(first),second=b,ignoredAgain=d.step(second),result=e(result);return[first===b,ignored,second===b,ignoredAgain,result].join(",")}console.log(reflected(value,bridge,finish));function blockScope(d){return d.step(2),d.step(2),5}console.log(blockScope(bridge)),console.log(events.join("|"));
```

## prints {"mode":"copy"}: code

```
var events = [];
var value = { valueOf: function () { events.push("number"); return 7; } };
var bridge = {
    get step() {
        events.push("get");
        return function (input) { events.push("call"); return +input; };
    }
};
function finish(input) { events.push(typeof input); return 11; }
function ordered(b, d, e) {
    var first = b;
    var ignored = d.step(first);
    var second = b;
    var ignoredAgain = d.step(second);
    var result = e(result);
    return result;
}
console.log(ordered(value, bridge, finish));
function reflected(b, d, e) {
    eval("");
    var first = b;
    var ignored = d.step(first);
    var second = b;
    var ignoredAgain = d.step(second);
    var result = e(result);
    return [first === b, ignored, second === b, ignoredAgain, result].join(",");
}
console.log(reflected(value, bridge, finish));
function blockScope(d) {
    let local = 5;
    {
        let local = 2;
        var first = local;
        var ignored = d.step(first);
        var second = local;
        var ignoredAgain = d.step(second);
    }
    return local;
}
console.log(blockScope(bridge));
console.log(events.join("|"));

```
