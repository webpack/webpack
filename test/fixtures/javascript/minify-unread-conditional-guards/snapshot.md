## tokenizes: tokens

```
name[0,7] .[7,8] name[8,25] =[26,27] function[28,36] ([37,38] name[38,43] )[43,44] {[45,46] var[48,51] name[52,56] =[57,58] num[59,60] ;[60,61] name[63,67] ?[70,71] ([72,73] function[73,81] ([82,83] )[83,84] {[85,86] +/-[91,92] name[92,97] ;[97,98] name[103,110] .[110,111] name[111,114] ([114,115] string[115,129|116,128]="native-after" ,[129,130] typeof[131,137] name[138,143] )[143,144] ;[144,145] }[149,150] )[150,151] ([151,152] )[152,153] :[156,157] ([158,159] function[159,167] ([168,169] )[169,170] {[171,172] name[177,184] .[184,185] name[185,188] ([188,189] string[189,209|190,208]="unreachable-native" )[209,210] ;[210,211] }[215,216] )[216,217] ([217,218] )[218,219] ;[219,220] }[221,222] ;[222,223] name[224,231] .[231,232] name[232,251] =[252,253] function[254,262] ([263,264] name[264,269] )[269,270] {[271,272] var[274,277] name[278,282] =[283,284] num[285,286] ;[286,287] name[289,293] ?[296,297] ([298,299] function[299,307] ([308,309] )[309,310] {[311,312] comment[317,342|319,340|317,319]/* name[347,354] .[354,355] name[355,358] ([358,359] string[359,368|360,367]="comment" ,[368,369] name[370,375] )[375,376] ;[376,377] }[381,382] )[382,383] ([383,384] )[384,385] :[388,389] ([390,391] function[391,399] ([400,401] )[401,402] {[403,404] name[409,416] .[416,417] name[417,420] ([420,421] string[421,442|422,441]="unreachable-comment" )[442,443] ;[443,444] }[448,449] )[449,450] ([450,451] )[451,452] ;[452,453] }[454,455] ;[455,456] name[457,464] .[464,465] name[465,480] =[481,482] function[483,491] ([492,493] name[493,498] )[498,499] {[500,501] var[503,506] name[507,512] =[513,514] name[515,520] ;[520,521] var[523,526] name[527,531] =[532,533] num[534,535] ;[535,536] name[538,542] ?[545,546] ([547,548] function[548,556] ([557,558] )[558,559] {[560,561] name[566,570] ([570,571] string[571,599|572,598]="console.log('eval', local)" )[599,600] ;[600,601] }[605,606] )[606,607] ([607,608] )[608,609] :[612,613] ([614,615] function[615,623] ([624,625] )[625,626] {[627,628] name[633,640] .[640,641] name[641,644] ([644,645] string[645,663|646,662]="unreachable-eval" )[663,664] ;[664,665] }[669,670] )[670,671] ([671,672] )[672,673] ;[673,674] }[675,676] ;[676,677] name[678,685] .[685,686] name[686,704] =[705,706] function[707,715] ([716,717] name[717,722] )[722,723] {[724,725] var[727,730] name[731,735] =[736,737] num[738,739] ;[739,740] name[742,746] ?[749,750] ([751,752] function[752,760] ([761,762] name[762,770] =[771,772] name[773,778] )[778,779] {[780,781] name[786,793] .[793,794] name[794,797] ([797,798] string[798,807|799,806]="default" ,[807,808] name[809,817] )[817,818] ;[818,819] }[823,824] )[824,825] ([825,826] )[826,827] :[830,831] ([832,833] function[833,841] ([842,843] )[843,844] {[845,846] name[851,858] .[858,859] name[859,862] ([862,863] string[863,884|864,883]="unreachable-default" )[884,885] ;[885,886] }[890,891] )[891,892] ([892,893] )[893,894] ;[894,895] }[896,897] ;[897,898] name[899,906] .[906,907] name[907,926] =[927,928] function[929,937] ([938,939] name[939,944] )[944,945] {[946,947] var[949,952] name[953,957] =[958,959] num[960,961] ;[961,962] name[964,968] ?[971,972] ([973,974] function[974,982] ([983,984] )[984,985] {[986,987] name[992,997] .[997,998] name[998,1004] ([1004,1005] )[1005,1006] ;[1006,1007] name[1012,1019] .[1019,1020] name[1020,1023] ([1023,1024] string[1024,1039|1025,1038]="receiver-tail" ,[1039,1040] name[1041,1046] .[1046,1047] name[1047,1052] )[1052,1053] ;[1053,1054] }[1058,1059] )[1059,1060] ([1060,1061] )[1061,1062] :[1065,1066] ([1067,1068] function[1068,1076] ([1077,1078] )[1078,1079] {[1080,1081] name[1086,1093] .[1093,1094] name[1094,1097] ([1097,1098] string[1098,1120|1099,1119]="unreachable-receiver" )[1120,1121] ;[1121,1122] }[1126,1127] )[1127,1128] ([1128,1129] )[1129,1130] ;[1130,1131] }[1132,1133] ;[1133,1134] end=1135
```

## parses: tree

```
Program[0,1135] sourceType="module"
  body[0]: ExpressionStatement[0,223]
    expression: AssignmentExpression[0,222] operator="="
      left: MemberExpression[0,25]
        object: Identifier[0,7] name="console"
        property: Identifier[8,25] name="checkUnreadNative"
      right: FunctionExpression[28,222]
        params: Identifier[38,43] name="value"
        body: BlockStatement[45,222]
          body[0]: VariableDeclaration[48,61] kind="var"
            declarations: VariableDeclarator[52,60]
              id: Identifier[52,56] name="flag"
              init: Literal[59,60] value=1 raw="1"
          body[1]: ExpressionStatement[63,220]
            expression: ConditionalExpression[63,219]
              test: Identifier[63,67] name="flag"
              consequent: CallExpression[72,153]
                callee: FunctionExpression[73,150]
                  body: BlockStatement[85,150]
                    body[0]: ExpressionStatement[91,98]
                      expression: UnaryExpression[91,97] prefix operator="+"
                        argument: Identifier[92,97] name="value"
                    body[1]: ExpressionStatement[103,145]
                      expression: CallExpression[103,144]
                        callee: MemberExpression[103,114]
                          object: Identifier[103,110] name="console"
                          property: Identifier[111,114] name="log"
                        arguments[0]: Literal[115,129] value="native-after" raw="\"native-after\""
                        arguments[1]: UnaryExpression[131,143] prefix operator="typeof"
                          argument: Identifier[138,143] name="value"
              alternate: CallExpression[158,219]
                callee: FunctionExpression[159,216]
                  body: BlockStatement[171,216]
                    body: ExpressionStatement[177,211]
                      expression: CallExpression[177,210]
                        callee: MemberExpression[177,188]
                          object: Identifier[177,184] name="console"
                          property: Identifier[185,188] name="log"
                        arguments: Literal[189,209] value="unreachable-native" raw="\"unreachable-native\""
  body[1]: ExpressionStatement[224,456]
    expression: AssignmentExpression[224,455] operator="="
      left: MemberExpression[224,251]
        object: Identifier[224,231] name="console"
        property: Identifier[232,251] name="checkUnreadComments"
      right: FunctionExpression[254,455]
        params: Identifier[264,269] name="value"
        body: BlockStatement[271,455]
          body[0]: VariableDeclaration[274,287] kind="var"
            declarations: VariableDeclarator[278,286]
              id: Identifier[278,282] name="flag"
              init: Literal[285,286] value=1 raw="1"
          body[1]: ExpressionStatement[289,453]
            expression: ConditionalExpression[289,452]
              test: Identifier[289,293] name="flag"
              consequent: CallExpression[298,385]
                callee: FunctionExpression[299,382]
                  body: BlockStatement[311,382]
                    body: ExpressionStatement[347,377]
                      expression: CallExpression[347,376]
                        callee: MemberExpression[347,358]
                          object: Identifier[347,354] name="console"
                          property: Identifier[355,358] name="log"
                        arguments[0]: Literal[359,368] value="comment" raw="\"comment\""
                        arguments[1]: Identifier[370,375] name="value"
              alternate: CallExpression[390,452]
                callee: FunctionExpression[391,449]
                  body: BlockStatement[403,449]
                    body: ExpressionStatement[409,444]
                      expression: CallExpression[409,443]
                        callee: MemberExpression[409,420]
                          object: Identifier[409,416] name="console"
                          property: Identifier[417,420] name="log"
                        arguments: Literal[421,442] value="unreachable-comment" raw="\"unreachable-comment\""
  body[2]: ExpressionStatement[457,677]
    expression: AssignmentExpression[457,676] operator="="
      left: MemberExpression[457,480]
        object: Identifier[457,464] name="console"
        property: Identifier[465,480] name="checkUnreadEval"
      right: FunctionExpression[483,676]
        params: Identifier[493,498] name="value"
        body: BlockStatement[500,676]
          body[0]: VariableDeclaration[503,521] kind="var"
            declarations: VariableDeclarator[507,520]
              id: Identifier[507,512] name="local"
              init: Identifier[515,520] name="value"
          body[1]: VariableDeclaration[523,536] kind="var"
            declarations: VariableDeclarator[527,535]
              id: Identifier[527,531] name="flag"
              init: Literal[534,535] value=1 raw="1"
          body[2]: ExpressionStatement[538,674]
            expression: ConditionalExpression[538,673]
              test: Identifier[538,542] name="flag"
              consequent: CallExpression[547,609]
                callee: FunctionExpression[548,606]
                  body: BlockStatement[560,606]
                    body: ExpressionStatement[566,601]
                      expression: CallExpression[566,600]
                        callee: Identifier[566,570] name="eval"
                        arguments: Literal[571,599] value="console.log('eval', local)" raw="\"console.log('eval', local)\""
              alternate: CallExpression[614,673]
                callee: FunctionExpression[615,670]
                  body: BlockStatement[627,670]
                    body: ExpressionStatement[633,665]
                      expression: CallExpression[633,664]
                        callee: MemberExpression[633,644]
                          object: Identifier[633,640] name="console"
                          property: Identifier[641,644] name="log"
                        arguments: Literal[645,663] value="unreachable-eval" raw="\"unreachable-eval\""
  body[3]: ExpressionStatement[678,898]
    expression: AssignmentExpression[678,897] operator="="
      left: MemberExpression[678,704]
        object: Identifier[678,685] name="console"
        property: Identifier[686,704] name="checkUnreadDefault"
      right: FunctionExpression[707,897]
        params: Identifier[717,722] name="value"
        body: BlockStatement[724,897]
          body[0]: VariableDeclaration[727,740] kind="var"
            declarations: VariableDeclarator[731,739]
              id: Identifier[731,735] name="flag"
              init: Literal[738,739] value=1 raw="1"
          body[1]: ExpressionStatement[742,895]
            expression: ConditionalExpression[742,894]
              test: Identifier[742,746] name="flag"
              consequent: CallExpression[751,827]
                callee: FunctionExpression[752,824]
                  params: AssignmentPattern[762,778]
                    left: Identifier[762,770] name="argument"
                    right: Identifier[773,778] name="value"
                  body: BlockStatement[780,824]
                    body: ExpressionStatement[786,819]
                      expression: CallExpression[786,818]
                        callee: MemberExpression[786,797]
                          object: Identifier[786,793] name="console"
                          property: Identifier[794,797] name="log"
                        arguments[0]: Literal[798,807] value="default" raw="\"default\""
                        arguments[1]: Identifier[809,817] name="argument"
              alternate: CallExpression[832,894]
                callee: FunctionExpression[833,891]
                  body: BlockStatement[845,891]
                    body: ExpressionStatement[851,886]
                      expression: CallExpression[851,885]
                        callee: MemberExpression[851,862]
                          object: Identifier[851,858] name="console"
                          property: Identifier[859,862] name="log"
                        arguments: Literal[863,884] value="unreachable-default" raw="\"unreachable-default\""
  body[4]: ExpressionStatement[899,1134]
    expression: AssignmentExpression[899,1133] operator="="
      left: MemberExpression[899,926]
        object: Identifier[899,906] name="console"
        property: Identifier[907,926] name="checkUnreadReceiver"
      right: FunctionExpression[929,1133]
        params: Identifier[939,944] name="value"
        body: BlockStatement[946,1133]
          body[0]: VariableDeclaration[949,962] kind="var"
            declarations: VariableDeclarator[953,961]
              id: Identifier[953,957] name="flag"
              init: Literal[960,961] value=1 raw="1"
          body[1]: ExpressionStatement[964,1131]
            expression: ConditionalExpression[964,1130]
              test: Identifier[964,968] name="flag"
              consequent: CallExpression[973,1062]
                callee: FunctionExpression[974,1059]
                  body: BlockStatement[986,1059]
                    body[0]: ExpressionStatement[992,1007]
                      expression: CallExpression[992,1006]
                        callee: MemberExpression[992,1004]
                          object: Identifier[992,997] name="value"
                          property: Identifier[998,1004] name="method"
                    body[1]: ExpressionStatement[1012,1054]
                      expression: CallExpression[1012,1053]
                        callee: MemberExpression[1012,1023]
                          object: Identifier[1012,1019] name="console"
                          property: Identifier[1020,1023] name="log"
                        arguments[0]: Literal[1024,1039] value="receiver-tail" raw="\"receiver-tail\""
                        arguments[1]: MemberExpression[1041,1052]
                          object: Identifier[1041,1046] name="value"
                          property: Identifier[1047,1052] name="label"
              alternate: CallExpression[1067,1130]
                callee: FunctionExpression[1068,1127]
                  body: BlockStatement[1080,1127]
                    body: ExpressionStatement[1086,1122]
                      expression: CallExpression[1086,1121]
                        callee: MemberExpression[1086,1097]
                          object: Identifier[1086,1093] name="console"
                          property: Identifier[1094,1097] name="log"
                        arguments: Literal[1098,1120] value="unreachable-receiver" raw="\"unreachable-receiver\""
```

## prints {"mode":"beautify"}: code

```
console.checkUnreadNative = function (value) {
  var flag = 1;
  flag ? function () {
    +value;
    console.log("native-after", typeof value);
  }() : function () {
    console.log("unreachable-native");
  }();
};
console.checkUnreadComments = function (value) {
  var flag = 1;
  flag ? function () {
    console.log("comment", value);
  }() : function () {
    console.log("unreachable-comment");
  }();
};
console.checkUnreadEval = function (value) {
  var local = value;
  var flag = 1;
  flag ? function () {
    eval("console.log('eval', local)");
  }() : function () {
    console.log("unreachable-eval");
  }();
};
console.checkUnreadDefault = function (value) {
  var flag = 1;
  flag ? function (argument = value) {
    console.log("default", argument);
  }() : function () {
    console.log("unreachable-default");
  }();
};
console.checkUnreadReceiver = function (value) {
  var flag = 1;
  flag ? function () {
    value.method();
    console.log("receiver-tail", value.label);
  }() : function () {
    console.log("unreachable-receiver");
  }();
};
```

## prints {"mode":"minify"}: code

```
console.checkUnreadNative=function(value){var flag=1;flag?function(){+value;console.log("native-after",typeof value)}():function(){console.log("unreachable-native")}()};console.checkUnreadComments=function(value){var flag=1;flag?function(){console.log("comment",value)}():function(){console.log("unreachable-comment")}()};console.checkUnreadEval=function(value){var local=value;var flag=1;flag?function(){eval("console.log('eval', local)")}():function(){console.log("unreachable-eval")}()};console.checkUnreadDefault=function(value){var flag=1;flag?function(argument=value){console.log("default",argument)}():function(){console.log("unreachable-default")}()};console.checkUnreadReceiver=function(value){var flag=1;flag?function(){value.method();console.log("receiver-tail",value.label)}():function(){console.log("unreachable-receiver")}()};
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false,"format":{"comments":"all"}}: code

```
console.checkUnreadNative=function(value){+value,console.log("native-after",typeof value)},console.checkUnreadComments=function(value){1?function(){
/*! kept unread branch */
console.log("comment",value)}():console.log("unreachable-comment")},console.checkUnreadEval=function(value){var local=value,flag=1;flag?function(){eval("console.log('eval', local)")}():console.log("unreachable-eval")},console.checkUnreadDefault=function(value){1?function(argument=value){console.log("default",argument)}():console.log("unreachable-default")},console.checkUnreadReceiver=function(value){value.method(),console.log("receiver-tail",value.label)};
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":true,"format":{"comments":"all"}}: code

```
console.checkUnreadNative=function(e){+e,console.log("native-after",typeof e)},console.checkUnreadComments=function(e){1?function(){
/*! kept unread branch */
console.log("comment",e)}():console.log("unreachable-comment")},console.checkUnreadEval=function(value){var local=value,flag=1;flag?function(){eval("console.log('eval', local)")}():console.log("unreachable-eval")},console.checkUnreadDefault=function(e){1?function(l=e){console.log("default",l)}():console.log("unreachable-default")},console.checkUnreadReceiver=function(e){e.method(),console.log("receiver-tail",e.label)};
```

## prints {"mode":"minify","sourceType":"script","compress":{"dead_code":false},"mangle":false,"format":{"comments":"all"}}: code

```
console.checkUnreadNative=function(value){1?(+value,console.log("native-after",typeof value)):console.log("unreachable-native")},console.checkUnreadComments=function(value){1?function(){
/*! kept unread branch */
console.log("comment",value)}():console.log("unreachable-comment")},console.checkUnreadEval=function(value){var local=value,flag=1;flag?function(){eval("console.log('eval', local)")}():console.log("unreachable-eval")},console.checkUnreadDefault=function(value){1?function(argument=value){console.log("default",argument)}():console.log("unreachable-default")},console.checkUnreadReceiver=function(value){1?(value.method(),console.log("receiver-tail",value.label)):console.log("unreachable-receiver")};
```

## prints {"mode":"minify","sourceType":"script","compress":{"dead_code":false},"mangle":true,"format":{"comments":"all"}}: code

```
console.checkUnreadNative=function(e){1?(+e,console.log("native-after",typeof e)):console.log("unreachable-native")},console.checkUnreadComments=function(e){1?function(){
/*! kept unread branch */
console.log("comment",e)}():console.log("unreachable-comment")},console.checkUnreadEval=function(value){var local=value,flag=1;flag?function(){eval("console.log('eval', local)")}():console.log("unreachable-eval")},console.checkUnreadDefault=function(e){1?function(l=e){console.log("default",l)}():console.log("unreachable-default")},console.checkUnreadReceiver=function(e){1?(e.method(),console.log("receiver-tail",e.label)):console.log("unreachable-receiver")};
```

## prints {"mode":"minify","sourceType":"script","compress":{"side_effects":false},"mangle":false,"format":{"comments":"all"}}: code

```
console.checkUnreadNative=function(value){(function(){+value,console.log("native-after",typeof value)}())},console.checkUnreadComments=function(value){1?function(){
/*! kept unread branch */
console.log("comment",value)}():function(){console.log("unreachable-comment")}()},console.checkUnreadEval=function(value){var local=value,flag=1;flag?function(){eval("console.log('eval', local)")}():function(){console.log("unreachable-eval")}()},console.checkUnreadDefault=function(value){(function(argument=value){console.log("default",argument)}())},console.checkUnreadReceiver=function(value){(function(){value.method(),console.log("receiver-tail",value.label)}())};
```

## prints {"mode":"minify","sourceType":"script","compress":{"side_effects":false},"mangle":true,"format":{"comments":"all"}}: code

```
console.checkUnreadNative=function(e){(function(){+e,console.log("native-after",typeof e)}())},console.checkUnreadComments=function(e){1?function(){
/*! kept unread branch */
console.log("comment",e)}():function(){console.log("unreachable-comment")}()},console.checkUnreadEval=function(value){var local=value,flag=1;flag?function(){eval("console.log('eval', local)")}():function(){console.log("unreachable-eval")}()},console.checkUnreadDefault=function(e){(function(l=e){console.log("default",l)}())},console.checkUnreadReceiver=function(e){(function(){e.method(),console.log("receiver-tail",e.label)}())};
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":false,"format":{"comments":"all"}}: code

```
console.checkUnreadNative=function(value){var flag=1;flag?function(){+value;console.log("native-after",typeof value)}():function(){console.log("unreachable-native")}()};console.checkUnreadComments=function(value){var flag=1;flag?function(){
/*! kept unread branch */
console.log("comment",value)}():function(){console.log("unreachable-comment")}()};console.checkUnreadEval=function(value){var local=value;var flag=1;flag?function(){eval("console.log('eval', local)")}():function(){console.log("unreachable-eval")}()};console.checkUnreadDefault=function(value){var flag=1;flag?function(argument=value){console.log("default",argument)}():function(){console.log("unreachable-default")}()};console.checkUnreadReceiver=function(value){var flag=1;flag?function(){value.method();console.log("receiver-tail",value.label)}():function(){console.log("unreachable-receiver")}()};
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":true,"format":{"comments":"all"}}: code

```
console.checkUnreadNative=function(e){var l=1;l?function(){+e;console.log("native-after",typeof e)}():function(){console.log("unreachable-native")}()};console.checkUnreadComments=function(e){var l=1;l?function(){
/*! kept unread branch */
console.log("comment",e)}():function(){console.log("unreachable-comment")}()};console.checkUnreadEval=function(value){var local=value;var flag=1;flag?function(){eval("console.log('eval', local)")}():function(){console.log("unreachable-eval")}()};console.checkUnreadDefault=function(e){var l=1;l?function(l=e){console.log("default",l)}():function(){console.log("unreachable-default")}()};console.checkUnreadReceiver=function(e){var l=1;l?function(){e.method();console.log("receiver-tail",e.label)}():function(){console.log("unreachable-receiver")}()};
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false,"format":{"comments":"all"}}: code

```
console.checkUnreadNative=function(value){+value,console.log("native-after",typeof value)},console.checkUnreadComments=function(value){1?function(){
/*! kept unread branch */
console.log("comment",value)}():console.log("unreachable-comment")},console.checkUnreadEval=function(value){var local=value,flag=1;flag?function(){eval("console.log('eval', local)")}():console.log("unreachable-eval")},console.checkUnreadDefault=function(value){1?function(argument=value){console.log("default",argument)}():console.log("unreachable-default")},console.checkUnreadReceiver=function(value){value.method(),console.log("receiver-tail",value.label)};
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true,"format":{"comments":"all"}}: code

```
console.checkUnreadNative=function(e){+e,console.log("native-after",typeof e)},console.checkUnreadComments=function(e){1?function(){
/*! kept unread branch */
console.log("comment",e)}():console.log("unreachable-comment")},console.checkUnreadEval=function(value){var local=value,flag=1;flag?function(){eval("console.log('eval', local)")}():console.log("unreachable-eval")},console.checkUnreadDefault=function(e){1?function(l=e){console.log("default",l)}():console.log("unreachable-default")},console.checkUnreadReceiver=function(e){e.method(),console.log("receiver-tail",e.label)};
```

## prints {"mode":"minify","sourceType":"module","compress":{"dead_code":false},"mangle":false,"format":{"comments":"all"}}: code

```
console.checkUnreadNative=function(value){1?(+value,console.log("native-after",typeof value)):console.log("unreachable-native")},console.checkUnreadComments=function(value){1?function(){
/*! kept unread branch */
console.log("comment",value)}():console.log("unreachable-comment")},console.checkUnreadEval=function(value){var local=value,flag=1;flag?function(){eval("console.log('eval', local)")}():console.log("unreachable-eval")},console.checkUnreadDefault=function(value){1?function(argument=value){console.log("default",argument)}():console.log("unreachable-default")},console.checkUnreadReceiver=function(value){1?(value.method(),console.log("receiver-tail",value.label)):console.log("unreachable-receiver")};
```

## prints {"mode":"minify","sourceType":"module","compress":{"dead_code":false},"mangle":true,"format":{"comments":"all"}}: code

```
console.checkUnreadNative=function(e){1?(+e,console.log("native-after",typeof e)):console.log("unreachable-native")},console.checkUnreadComments=function(e){1?function(){
/*! kept unread branch */
console.log("comment",e)}():console.log("unreachable-comment")},console.checkUnreadEval=function(value){var local=value,flag=1;flag?function(){eval("console.log('eval', local)")}():console.log("unreachable-eval")},console.checkUnreadDefault=function(e){1?function(l=e){console.log("default",l)}():console.log("unreachable-default")},console.checkUnreadReceiver=function(e){1?(e.method(),console.log("receiver-tail",e.label)):console.log("unreachable-receiver")};
```

## prints {"mode":"minify","sourceType":"module","compress":{"side_effects":false},"mangle":false,"format":{"comments":"all"}}: code

```
console.checkUnreadNative=function(value){(function(){+value,console.log("native-after",typeof value)}())},console.checkUnreadComments=function(value){1?function(){
/*! kept unread branch */
console.log("comment",value)}():function(){console.log("unreachable-comment")}()},console.checkUnreadEval=function(value){var local=value,flag=1;flag?function(){eval("console.log('eval', local)")}():function(){console.log("unreachable-eval")}()},console.checkUnreadDefault=function(value){(function(argument=value){console.log("default",argument)}())},console.checkUnreadReceiver=function(value){(function(){value.method(),console.log("receiver-tail",value.label)}())};
```

## prints {"mode":"minify","sourceType":"module","compress":{"side_effects":false},"mangle":true,"format":{"comments":"all"}}: code

```
console.checkUnreadNative=function(e){(function(){+e,console.log("native-after",typeof e)}())},console.checkUnreadComments=function(e){1?function(){
/*! kept unread branch */
console.log("comment",e)}():function(){console.log("unreachable-comment")}()},console.checkUnreadEval=function(value){var local=value,flag=1;flag?function(){eval("console.log('eval', local)")}():function(){console.log("unreachable-eval")}()},console.checkUnreadDefault=function(e){(function(l=e){console.log("default",l)}())},console.checkUnreadReceiver=function(e){(function(){e.method(),console.log("receiver-tail",e.label)}())};
```

## prints {"mode":"minify","sourceType":"module","compress":false,"mangle":false,"format":{"comments":"all"}}: code

```
console.checkUnreadNative=function(value){var flag=1;flag?function(){+value;console.log("native-after",typeof value)}():function(){console.log("unreachable-native")}()};console.checkUnreadComments=function(value){var flag=1;flag?function(){
/*! kept unread branch */
console.log("comment",value)}():function(){console.log("unreachable-comment")}()};console.checkUnreadEval=function(value){var local=value;var flag=1;flag?function(){eval("console.log('eval', local)")}():function(){console.log("unreachable-eval")}()};console.checkUnreadDefault=function(value){var flag=1;flag?function(argument=value){console.log("default",argument)}():function(){console.log("unreachable-default")}()};console.checkUnreadReceiver=function(value){var flag=1;flag?function(){value.method();console.log("receiver-tail",value.label)}():function(){console.log("unreachable-receiver")}()};
```

## prints {"mode":"minify","sourceType":"module","compress":false,"mangle":true,"format":{"comments":"all"}}: code

```
console.checkUnreadNative=function(e){var l=1;l?function(){+e;console.log("native-after",typeof e)}():function(){console.log("unreachable-native")}()};console.checkUnreadComments=function(e){var l=1;l?function(){
/*! kept unread branch */
console.log("comment",e)}():function(){console.log("unreachable-comment")}()};console.checkUnreadEval=function(value){var local=value;var flag=1;flag?function(){eval("console.log('eval', local)")}():function(){console.log("unreachable-eval")}()};console.checkUnreadDefault=function(e){var l=1;l?function(l=e){console.log("default",l)}():function(){console.log("unreachable-default")}()};console.checkUnreadReceiver=function(e){var l=1;l?function(){e.method();console.log("receiver-tail",e.label)}():function(){console.log("unreachable-receiver")}()};
```

## prints {"mode":"copy"}: code

```
console.checkUnreadNative = function (value) {
	var flag = 1;
	flag
		? (function () {
				+value;
				console.log("native-after", typeof value);
			})()
		: (function () {
				console.log("unreachable-native");
			})();
};
console.checkUnreadComments = function (value) {
	var flag = 1;
	flag
		? (function () {
				/*! kept unread branch */
				console.log("comment", value);
			})()
		: (function () {
				console.log("unreachable-comment");
			})();
};
console.checkUnreadEval = function (value) {
	var local = value;
	var flag = 1;
	flag
		? (function () {
				eval("console.log('eval', local)");
			})()
		: (function () {
				console.log("unreachable-eval");
			})();
};
console.checkUnreadDefault = function (value) {
	var flag = 1;
	flag
		? (function (argument = value) {
				console.log("default", argument);
			})()
		: (function () {
				console.log("unreachable-default");
			})();
};
console.checkUnreadReceiver = function (value) {
	var flag = 1;
	flag
		? (function () {
				value.method();
				console.log("receiver-tail", value.label);
			})()
		: (function () {
				console.log("unreachable-receiver");
			})();
};

```
