## tokenizes: tokens

```
function[0,8] name[9,18] ([18,19] name[19,24] )[24,25] {[26,27] function[29,37] name[38,54] ([54,55] )[55,56] {[57,58] name[61,65] ([65,66] string[66,73|67,72]="value" )[73,74] ;[74,75] }[77,78] return[80,86] name[87,92] +/-[93,94] num[95,96] ;[96,97] }[98,99] function[100,108] name[109,116] ([116,117] name[117,121] )[121,122] {[123,124] function[126,134] name[135,153] ([153,154] )[154,155] {[156,157] name[160,164] ([164,165] string[165,194|166,193]="console.log('dynamic call')" )[194,195] ;[195,196] }[198,199] name[201,205] ([205,206] name[206,210] )[210,211] ;[211,212] }[213,214] function[215,223] name[224,228] ([228,229] )[229,230] {[231,232] var[234,237] name[238,251] =[252,253] string[254,265|255,264]="live call" ;[265,266] function[268,276] name[277,291] ([291,292] )[292,293] {[294,295] name[298,302] ([302,303] string[303,331|304,330]="console.log(retainedValue)" )[331,332] ;[332,333] }[335,336] name[338,352] ([352,353] )[353,354] ;[354,355] }[356,357] function[358,366] name[367,374] ([374,375] name[375,379] )[379,380] {[381,382] function[384,392] name[393,408] ([408,409] )[409,410] {[411,412] name[415,419] ([419,420] string[420,440|421,439]="secondEvalReader()" )[440,441] ;[441,442] }[444,445] function[447,455] name[456,472] ([472,473] )[473,474] {[475,476] name[479,483] ([483,484] string[484,516|485,515]="console.log('transitive call')" )[516,517] ;[517,518] }[520,521] name[523,527] ([527,528] name[528,532] )[532,533] ;[533,534] }[535,536] function[537,545] name[546,553] ([553,554] )[554,555] {[556,557] function[559,567] name[568,585] ([585,586] )[586,587] {[588,589] name[592,596] ([596,597] string[597,617|598,616]="console.log('old')" )[617,618] ;[618,619] }[621,622] name[624,641] =[642,643] function[644,652] ([653,654] )[654,655] {[656,657] name[660,667] .[667,668] name[668,671] ([671,672] string[672,686|673,685]="written call" )[686,687] ;[687,688] }[690,691] ;[691,692] name[694,711] ([711,712] )[712,713] ;[713,714] }[715,716] function[717,725] name[726,735] ([735,736] )[736,737] {[738,739] function[741,749] name[750,769] ([769,770] )[770,771] {[772,773] name[776,780] ([780,781] string[781,811|782,810]="console.log('old duplicate')" )[811,812] ;[812,813] }[815,816] function[818,826] name[827,846] ([846,847] )[847,848] {[849,850] name[853,860] .[860,861] name[861,864] ([864,865] string[865,881|866,880]="last duplicate" )[881,882] ;[882,883] }[885,886] name[888,907] ([907,908] )[908,909] ;[909,910] }[911,912] function[913,921] name[922,933] ([933,934] name[934,940] )[940,941] {[942,943] function[945,953] name[954,972] ([972,973] )[973,974] {[975,976] name[979,983] ([983,984] string[984,1010|985,1009]="console.log('with call')" )[1010,1011] ;[1011,1012] }[1014,1015] with[1017,1021] ([1022,1023] name[1023,1029] )[1029,1030] {[1031,1032] name[1035,1039] ([1039,1040] string[1040,1062|1041,1061]="reachedThroughWith()" )[1062,1063] ;[1063,1064] }[1066,1067] }[1068,1069] function[1070,1078] name[1079,1095] ([1095,1096] )[1096,1097] {[1098,1099] name[1101,1105] ([1105,1106] string[1106,1134|1107,1133]="console.log('global call')" )[1134,1135] ;[1135,1136] }[1137,1138] this[1139,1143] .[1143,1144] name[1144,1153] =[1154,1155] name[1156,1165] ;[1165,1166] name[1167,1174] .[1174,1175] name[1175,1178] ([1178,1179] name[1179,1188] ([1188,1189] num[1189,1190] )[1190,1191] )[1191,1192] ;[1192,1193] name[1194,1201] ([1201,1202] string[1202,1224|1203,1223]="reachedByOuterEval()" )[1224,1225] ;[1225,1226] name[1227,1231] ([1231,1232] )[1232,1233] ;[1233,1234] name[1235,1242] ([1242,1243] string[1243,1262|1244,1261]="firstEvalReader()" )[1262,1263] ;[1263,1264] name[1265,1272] ([1272,1273] )[1273,1274] ;[1274,1275] name[1276,1285] ([1285,1286] )[1286,1287] ;[1287,1288] name[1289,1300] ([1300,1301] {[1301,1302] }[1302,1303] )[1303,1304] ;[1304,1305] this[1306,1310] [[1310,1311] string[1311,1329|1312,1328]="globalEvalReader" ][1329,1330] ([1330,1331] )[1331,1332] ;[1332,1333] end=1334
```

## parses: tree

```
Program[0,1334] sourceType="script"
  body[0]: FunctionDeclaration[0,99]
    id: Identifier[9,18] name="removable"
    params: Identifier[19,24] name="value"
    body: BlockStatement[26,99]
      body[0]: FunctionDeclaration[29,78]
        id: Identifier[38,54] name="unreadEvalReader"
        body: BlockStatement[57,78]
          body: ExpressionStatement[61,75]
            expression: CallExpression[61,74]
              callee: Identifier[61,65] name="eval"
              arguments: Literal[66,73] value="value" raw="\"value\""
      body[1]: ReturnStatement[80,97]
        argument: BinaryExpression[87,96] operator="+"
          left: Identifier[87,92] name="value"
          right: Literal[95,96] value=1 raw="1"
  body[1]: FunctionDeclaration[100,214]
    id: Identifier[109,116] name="dynamic"
    params: Identifier[117,121] name="code"
    body: BlockStatement[123,214]
      body[0]: FunctionDeclaration[126,199]
        id: Identifier[135,153] name="reachedByOuterEval"
        body: BlockStatement[156,199]
          body: ExpressionStatement[160,196]
            expression: CallExpression[160,195]
              callee: Identifier[160,164] name="eval"
              arguments: Literal[165,194] value="console.log('dynamic call')" raw="\"console.log('dynamic call')\""
      body[1]: ExpressionStatement[201,212]
        expression: CallExpression[201,211]
          callee: Identifier[201,205] name="eval"
          arguments: Identifier[206,210] name="code"
  body[2]: FunctionDeclaration[215,357]
    id: Identifier[224,228] name="live"
    body: BlockStatement[231,357]
      body[0]: VariableDeclaration[234,266] kind="var"
        declarations: VariableDeclarator[238,265]
          id: Identifier[238,251] name="retainedValue"
          init: Literal[254,265] value="live call" raw="\"live call\""
      body[1]: FunctionDeclaration[268,336]
        id: Identifier[277,291] name="liveEvalReader"
        body: BlockStatement[294,336]
          body: ExpressionStatement[298,333]
            expression: CallExpression[298,332]
              callee: Identifier[298,302] name="eval"
              arguments: Literal[303,331] value="console.log(retainedValue)" raw="\"console.log(retainedValue)\""
      body[2]: ExpressionStatement[338,355]
        expression: CallExpression[338,354]
          callee: Identifier[338,352] name="liveEvalReader"
  body[3]: FunctionDeclaration[358,536]
    id: Identifier[367,374] name="chained"
    params: Identifier[375,379] name="code"
    body: BlockStatement[381,536]
      body[0]: FunctionDeclaration[384,445]
        id: Identifier[393,408] name="firstEvalReader"
        body: BlockStatement[411,445]
          body: ExpressionStatement[415,442]
            expression: CallExpression[415,441]
              callee: Identifier[415,419] name="eval"
              arguments: Literal[420,440] value="secondEvalReader()" raw="\"secondEvalReader()\""
      body[1]: FunctionDeclaration[447,521]
        id: Identifier[456,472] name="secondEvalReader"
        body: BlockStatement[475,521]
          body: ExpressionStatement[479,518]
            expression: CallExpression[479,517]
              callee: Identifier[479,483] name="eval"
              arguments: Literal[484,516] value="console.log('transitive call')" raw="\"console.log('transitive call')\""
      body[2]: ExpressionStatement[523,534]
        expression: CallExpression[523,533]
          callee: Identifier[523,527] name="eval"
          arguments: Identifier[528,532] name="code"
  body[4]: FunctionDeclaration[537,716]
    id: Identifier[546,553] name="written"
    body: BlockStatement[556,716]
      body[0]: FunctionDeclaration[559,622]
        id: Identifier[568,585] name="writtenEvalReader"
        body: BlockStatement[588,622]
          body: ExpressionStatement[592,619]
            expression: CallExpression[592,618]
              callee: Identifier[592,596] name="eval"
              arguments: Literal[597,617] value="console.log('old')" raw="\"console.log('old')\""
      body[1]: ExpressionStatement[624,692]
        expression: AssignmentExpression[624,691] operator="="
          left: Identifier[624,641] name="writtenEvalReader"
          right: FunctionExpression[644,691]
            body: BlockStatement[656,691]
              body: ExpressionStatement[660,688]
                expression: CallExpression[660,687]
                  callee: MemberExpression[660,671]
                    object: Identifier[660,667] name="console"
                    property: Identifier[668,671] name="log"
                  arguments: Literal[672,686] value="written call" raw="\"written call\""
      body[2]: ExpressionStatement[694,714]
        expression: CallExpression[694,713]
          callee: Identifier[694,711] name="writtenEvalReader"
  body[5]: FunctionDeclaration[717,912]
    id: Identifier[726,735] name="duplicate"
    body: BlockStatement[738,912]
      body[0]: FunctionDeclaration[741,816]
        id: Identifier[750,769] name="duplicateEvalReader"
        body: BlockStatement[772,816]
          body: ExpressionStatement[776,813]
            expression: CallExpression[776,812]
              callee: Identifier[776,780] name="eval"
              arguments: Literal[781,811] value="console.log('old duplicate')" raw="\"console.log('old duplicate')\""
      body[1]: FunctionDeclaration[818,886]
        id: Identifier[827,846] name="duplicateEvalReader"
        body: BlockStatement[849,886]
          body: ExpressionStatement[853,883]
            expression: CallExpression[853,882]
              callee: MemberExpression[853,864]
                object: Identifier[853,860] name="console"
                property: Identifier[861,864] name="log"
              arguments: Literal[865,881] value="last duplicate" raw="\"last duplicate\""
      body[2]: ExpressionStatement[888,910]
        expression: CallExpression[888,909]
          callee: Identifier[888,907] name="duplicateEvalReader"
  body[6]: FunctionDeclaration[913,1069]
    id: Identifier[922,933] name="throughWith"
    params: Identifier[934,940] name="values"
    body: BlockStatement[942,1069]
      body[0]: FunctionDeclaration[945,1015]
        id: Identifier[954,972] name="reachedThroughWith"
        body: BlockStatement[975,1015]
          body: ExpressionStatement[979,1012]
            expression: CallExpression[979,1011]
              callee: Identifier[979,983] name="eval"
              arguments: Literal[984,1010] value="console.log('with call')" raw="\"console.log('with call')\""
      body[1]: WithStatement[1017,1067]
        object: Identifier[1023,1029] name="values"
        body: BlockStatement[1031,1067]
          body: ExpressionStatement[1035,1064]
            expression: CallExpression[1035,1063]
              callee: Identifier[1035,1039] name="eval"
              arguments: Literal[1040,1062] value="reachedThroughWith()" raw="\"reachedThroughWith()\""
  body[7]: FunctionDeclaration[1070,1138]
    id: Identifier[1079,1095] name="globalEvalReader"
    body: BlockStatement[1098,1138]
      body: ExpressionStatement[1101,1136]
        expression: CallExpression[1101,1135]
          callee: Identifier[1101,1105] name="eval"
          arguments: Literal[1106,1134] value="console.log('global call')" raw="\"console.log('global call')\""
  body[8]: ExpressionStatement[1139,1166]
    expression: AssignmentExpression[1139,1165] operator="="
      left: MemberExpression[1139,1153]
        object: ThisExpression[1139,1143]
        property: Identifier[1144,1153] name="removable"
      right: Identifier[1156,1165] name="removable"
  body[9]: ExpressionStatement[1167,1193]
    expression: CallExpression[1167,1192]
      callee: MemberExpression[1167,1178]
        object: Identifier[1167,1174] name="console"
        property: Identifier[1175,1178] name="log"
      arguments: CallExpression[1179,1191]
        callee: Identifier[1179,1188] name="removable"
        arguments: Literal[1189,1190] value=2 raw="2"
  body[10]: ExpressionStatement[1194,1226]
    expression: CallExpression[1194,1225]
      callee: Identifier[1194,1201] name="dynamic"
      arguments: Literal[1202,1224] value="reachedByOuterEval()" raw="\"reachedByOuterEval()\""
  body[11]: ExpressionStatement[1227,1234]
    expression: CallExpression[1227,1233]
      callee: Identifier[1227,1231] name="live"
  body[12]: ExpressionStatement[1235,1264]
    expression: CallExpression[1235,1263]
      callee: Identifier[1235,1242] name="chained"
      arguments: Literal[1243,1262] value="firstEvalReader()" raw="\"firstEvalReader()\""
  body[13]: ExpressionStatement[1265,1275]
    expression: CallExpression[1265,1274]
      callee: Identifier[1265,1272] name="written"
  body[14]: ExpressionStatement[1276,1288]
    expression: CallExpression[1276,1287]
      callee: Identifier[1276,1285] name="duplicate"
  body[15]: ExpressionStatement[1289,1305]
    expression: CallExpression[1289,1304]
      callee: Identifier[1289,1300] name="throughWith"
      arguments: ObjectExpression[1301,1303]
  body[16]: ExpressionStatement[1306,1333]
    expression: CallExpression[1306,1332]
      callee: MemberExpression[1306,1330] computed
        object: ThisExpression[1306,1310]
        property: Literal[1311,1329] value="globalEvalReader" raw="\"globalEvalReader\""
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (51:1)
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function removable(value){return value+1}function dynamic(code){function reachedByOuterEval(){eval(`console.log('dynamic call')`)}eval(code)}function live(){var retainedValue=`live call`;function liveEvalReader(){eval(`console.log(retainedValue)`)}liveEvalReader()}function chained(code){function firstEvalReader(){eval(`secondEvalReader()`)}function secondEvalReader(){eval(`console.log('transitive call')`)}eval(code)}function written(){function writtenEvalReader(){eval(`console.log('old')`)}(writtenEvalReader=function(){console.log(`written call`)})()}function duplicate(){function duplicateEvalReader(){eval(`console.log('old duplicate')`)}function duplicateEvalReader(){console.log(`last duplicate`)}duplicateEvalReader()}function throughWith(values){function reachedThroughWith(){eval(`console.log('with call')`)}with(values)eval(`reachedThroughWith()`)}function globalEvalReader(){eval(`console.log('global call')`)}this.removable=removable,console.log(removable(2)),dynamic(`reachedByOuterEval()`),live(),chained(`firstEvalReader()`),written(),duplicate(),throughWith({}),this.globalEvalReader();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
function removable(e){return e+1}function dynamic(code){function reachedByOuterEval(){eval(`console.log('dynamic call')`)}eval(code)}function live(){var retainedValue=`live call`;function liveEvalReader(){eval(`console.log(retainedValue)`)}liveEvalReader()}function chained(code){function firstEvalReader(){eval(`secondEvalReader()`)}function secondEvalReader(){eval(`console.log('transitive call')`)}eval(code)}function written(){function writtenEvalReader(){eval(`console.log('old')`)}(writtenEvalReader=function(){console.log(`written call`)})()}function duplicate(){function duplicateEvalReader(){eval(`console.log('old duplicate')`)}function duplicateEvalReader(){console.log(`last duplicate`)}duplicateEvalReader()}function throughWith(values){function reachedThroughWith(){eval(`console.log('with call')`)}with(values)eval(`reachedThroughWith()`)}function globalEvalReader(){eval(`console.log('global call')`)}this.removable=removable,console.log(removable(2)),dynamic(`reachedByOuterEval()`),live(),chained(`firstEvalReader()`),written(),duplicate(),throughWith({}),this.globalEvalReader();
```

## prints {"mode":"minify","ecma":2020,"compress":{"unused":false},"mangle":true}: code

```
function removable(value){function unreadEvalReader(){eval(`value`)}return value+1}function dynamic(code){function reachedByOuterEval(){eval(`console.log('dynamic call')`)}eval(code)}function live(){var retainedValue=`live call`;function liveEvalReader(){eval(`console.log(retainedValue)`)}liveEvalReader()}function chained(code){function firstEvalReader(){eval(`secondEvalReader()`)}function secondEvalReader(){eval(`console.log('transitive call')`)}eval(code)}function written(){function writtenEvalReader(){eval(`console.log('old')`)}(writtenEvalReader=function(){console.log(`written call`)})()}function duplicate(){function duplicateEvalReader(){eval(`console.log('old duplicate')`)}function duplicateEvalReader(){console.log(`last duplicate`)}duplicateEvalReader()}function throughWith(values){function reachedThroughWith(){eval(`console.log('with call')`)}with(values)eval(`reachedThroughWith()`)}function globalEvalReader(){eval(`console.log('global call')`)}this.removable=removable,console.log(removable(2)),dynamic(`reachedByOuterEval()`),live(),chained(`firstEvalReader()`),written(),duplicate(),throughWith({}),this.globalEvalReader();
```

## prints {"mode":"minify","compress":{"unused":false},"mangle":false,"ecma":2020}: code

```
function removable(value){function unreadEvalReader(){eval(`value`)}return value+1}function dynamic(code){function reachedByOuterEval(){eval(`console.log('dynamic call')`)}eval(code)}function live(){var retainedValue=`live call`;function liveEvalReader(){eval(`console.log(retainedValue)`)}liveEvalReader()}function chained(code){function firstEvalReader(){eval(`secondEvalReader()`)}function secondEvalReader(){eval(`console.log('transitive call')`)}eval(code)}function written(){function writtenEvalReader(){eval(`console.log('old')`)}(writtenEvalReader=function(){console.log(`written call`)})()}function duplicate(){function duplicateEvalReader(){eval(`console.log('old duplicate')`)}function duplicateEvalReader(){console.log(`last duplicate`)}duplicateEvalReader()}function throughWith(values){function reachedThroughWith(){eval(`console.log('with call')`)}with(values)eval(`reachedThroughWith()`)}function globalEvalReader(){eval(`console.log('global call')`)}this.removable=removable,console.log(removable(2)),dynamic(`reachedByOuterEval()`),live(),chained(`firstEvalReader()`),written(),duplicate(),throughWith({}),this.globalEvalReader();
```
