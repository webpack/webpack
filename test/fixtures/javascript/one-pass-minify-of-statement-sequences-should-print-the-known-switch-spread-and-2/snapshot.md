## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] )[17,18] {[19,20] return[22,28] name[29,34] .[34,35] name[35,44] .[44,45] name[45,50] .[50,51] name[51,55] ([55,56] name[56,65] )[65,66] ;[66,67] }[68,69] function[71,79] name[80,87] ([87,88] )[88,89] {[90,91] this[93,97] .[97,98] name[98,103] =[104,105] name[106,111] .[111,112] name[112,121] .[121,122] name[122,127] .[127,128] name[128,132] ([132,133] name[133,142] )[142,143] ;[143,144] }[145,146] name[148,150] ([150,151] string[151,206|152,205]="should print what a spread literal holds in its place" ,[206,207] ([208,209] )[209,210] =>[211,213] {[214,215] name[217,223] ([223,224] [[224,225] num[225,226] ,[226,227] ...[228,231] [[231,232] num[232,233] ,[233,234] num[235,236] ][236,237] ,[237,238] ...[239,242] [[242,243] ][243,244] ][244,245] )[245,246] .[246,247] name[247,254] ([254,255] [[255,256] num[256,257] ,[257,258] num[259,260] ,[260,261] num[262,263] ][263,264] )[264,265] ;[265,266] name[268,274] ([274,275] {[275,276] name[277,278] :[278,279] num[280,281] ,[281,282] ...[283,286] {[286,287] name[288,289] :[289,290] num[291,292] ,[292,293] [[294,295] string[295,298|296,297]="c" ][298,299] :[299,300] num[301,302] }[303,304] }[305,306] )[306,307] .[307,308] name[308,315] ([315,316] {[316,317] name[318,319] :[319,320] num[321,322] ,[322,323] name[324,325] :[325,326] num[327,328] ,[328,329] name[330,331] :[331,332] num[333,334] }[335,336] )[336,337] ;[337,338] name[340,346] ([346,347] {[347,348] name[349,350] :[350,351] num[352,353] ,[353,354] ...[355,358] {[358,359] name[360,361] :[361,362] num[363,364] }[365,366] }[367,368] )[368,369] .[369,370] name[370,377] ([377,378] {[378,379] name[380,381] :[381,382] num[383,384] }[385,386] )[386,387] ;[387,388] name[390,396] ([396,397] name[397,404] ([404,405] ...[405,408] [[408,409] num[409,410] ,[410,411] num[412,413] ][413,414] )[414,415] )[415,416] .[416,417] name[417,424] ([424,425] [[425,426] num[426,427] ,[427,428] num[429,430] ][430,431] )[431,432] ;[432,433] name[435,441] ([441,442] new[442,445] name[446,453] ([453,454] ...[454,457] [[457,458] num[458,459] ][459,460] )[460,461] .[461,462] name[462,467] )[467,468] .[468,469] name[469,476] ([476,477] [[477,478] num[478,479] ][479,480] )[480,481] ;[481,482] }[483,484] )[484,485] ;[485,486] name[488,490] ([490,491] string[491,545|492,544]="should keep a hole a spread printing nothing follows" ,[545,546] ([547,548] )[548,549] =>[550,552] {[553,554] name[556,562] ([562,563] [[563,564] num[564,565] ,[565,566] ,[567,568] ...[569,572] [[572,573] ][573,574] ][574,575] .[575,576] name[576,582] )[582,583] .[583,584] name[584,588] ([588,589] num[589,590] )[590,591] ;[591,592] name[594,600] ([600,601] [[601,602] ,[602,603] ...[604,607] [[607,608] ][608,609] ][609,610] .[610,611] name[611,617] )[617,618] .[618,619] name[619,623] ([623,624] num[624,625] )[625,626] ;[626,627] }[628,629] )[629,630] ;[630,631] name[633,635] ([635,636] string[636,707|637,706]="should run what a spread holds where only the arguments of a call run" ,[707,708] ([709,710] )[710,711] =>[712,714] {[715,716] const[718,723] name[724,729] =[730,731] [[732,733] ][733,734] ;[734,735] ([737,738] function[738,746] ([747,748] )[748,749] {[750,751] }[751,752] )[752,753] ([753,754] ...[754,757] [[757,758] name[758,763] .[763,764] name[764,768] ([768,769] string[769,772|770,771]="a" )[772,773] ,[773,774] name[775,780] .[780,781] name[781,785] ([785,786] string[786,789|787,788]="b" )[789,790] ][790,791] )[791,792] ;[792,793] name[795,801] ([801,802] name[802,807] )[807,808] .[808,809] name[809,816] ([816,817] [[817,818] string[818,821|819,820]="a" ,[821,822] string[823,826|824,825]="b" ][826,827] )[827,828] ;[828,829] }[830,831] )[831,832] ;[832,833] name[835,837] ([837,838] string[838,892|839,891]="should drop a spread primitive, which copies nothing" ,[892,893] ([894,895] )[895,896] =>[897,899] {[900,901] name[903,909] ([909,910] {[910,911] name[912,913] :[913,914] num[915,916] ,[916,917] ...[918,921] null[921,925] ,[925,926] ...[927,930] void[930,934] num[935,936] ,[936,937] ...[938,941] true[941,945] ,[945,946] ...[947,950] num[950,951] }[952,953] )[953,954] .[954,955] name[955,962] ([962,963] {[963,964] name[965,966] :[966,967] num[968,969] }[970,971] )[971,972] ;[972,973] }[974,975] )[975,976] ;[976,977] name[979,981] ([981,982] string[982,1045|983,1044]="should keep a spread whose items would read otherwise inlined" ,[1045,1046] ([1047,1048] )[1048,1049] =>[1050,1052] {[1053,1054] const[1056,1061] name[1062,1067] =[1068,1069] [[1070,1071] num[1071,1072] ,[1072,1073] ...[1074,1077] [[1077,1078] num[1078,1079] ,[1079,1080] ,[1081,1082] num[1083,1084] ][1084,1085] ][1085,1086] ;[1086,1087] name[1089,1095] ([1095,1096] num[1096,1097] in[1098,1100] name[1101,1106] )[1106,1107] .[1107,1108] name[1108,1112] ([1112,1113] true[1113,1117] )[1117,1118] ;[1118,1119] name[1121,1127] ([1127,1128] num[1128,1129] in[1130,1132] name[1133,1138] )[1138,1139] .[1139,1140] name[1140,1144] ([1144,1145] true[1145,1149] )[1149,1150] ;[1150,1151] name[1153,1156] name[1157,1162] =[1163,1164] num[1165,1166] ;[1166,1167] const[1169,1174] name[1175,1179] =[1180,1181] {[1182,1183] ...[1186,1189] {[1189,1190] name[1194,1197] name[1198,1203] ([1203,1204] )[1204,1205] {[1206,1207] name[1212,1217] ++/--[1217,1219] ;[1219,1220] return[1225,1231] name[1232,1237] ;[1237,1238] }[1242,1243] }[1246,1247] }[1249,1250] ;[1250,1251] name[1253,1259] ([1259,1260] name[1260,1266] .[1266,1267] name[1267,1291] ([1291,1292] name[1292,1296] ,[1296,1297] string[1298,1305|1299,1304]="value" )[1305,1306] .[1306,1307] name[1307,1312] )[1312,1313] .[1313,1314] name[1314,1318] ([1318,1319] num[1319,1320] )[1320,1321] ;[1321,1322] name[1324,1330] ([1330,1331] name[1331,1337] .[1337,1338] name[1338,1352] ([1352,1353] {[1353,1354] ...[1355,1358] {[1358,1359] name[1360,1369] :[1369,1370] null[1371,1375] }[1376,1377] }[1378,1379] )[1379,1380] )[1380,1381] .[1381,1382] name[1382,1386] ([1386,1387] name[1390,1396] .[1396,1397] name[1397,1406] )[1408,1409] ;[1409,1410] name[1412,1418] ([1418,1419] {[1419,1420] ...[1421,1424] string[1424,1428|1425,1427]="ab" }[1429,1430] )[1430,1431] .[1431,1432] name[1432,1439] ([1439,1440] {[1440,1441] num[1442,1443] :[1443,1444] string[1445,1448|1446,1447]="a" ,[1448,1449] num[1450,1451] :[1451,1452] string[1453,1456|1454,1455]="b" }[1457,1458] )[1458,1459] ;[1459,1460] }[1461,1462] )[1462,1463] ;[1463,1464] end=1465
```

## parses: tree

```
Program[0,1465] sourceType="module"
  body[0]: FunctionDeclaration[0,69]
    id: Identifier[9,16] name="collect"
    body: BlockStatement[19,69]
      body: ReturnStatement[22,67]
        argument: CallExpression[29,66]
          callee: MemberExpression[29,55]
            object: MemberExpression[29,50]
              object: MemberExpression[29,44]
                object: Identifier[29,34] name="Array"
                property: Identifier[35,44] name="prototype"
              property: Identifier[45,50] name="slice"
            property: Identifier[51,55] name="call"
          arguments: Identifier[56,65] name="arguments"
  body[1]: FunctionDeclaration[71,146]
    id: Identifier[80,87] name="Collect"
    body: BlockStatement[90,146]
      body: ExpressionStatement[93,144]
        expression: AssignmentExpression[93,143] operator="="
          left: MemberExpression[93,103]
            object: ThisExpression[93,97]
            property: Identifier[98,103] name="items"
          right: CallExpression[106,143]
            callee: MemberExpression[106,132]
              object: MemberExpression[106,127]
                object: MemberExpression[106,121]
                  object: Identifier[106,111] name="Array"
                  property: Identifier[112,121] name="prototype"
                property: Identifier[122,127] name="slice"
              property: Identifier[128,132] name="call"
            arguments: Identifier[133,142] name="arguments"
  body[2]: ExpressionStatement[148,486]
    expression: CallExpression[148,485]
      callee: Identifier[148,150] name="it"
      arguments[0]: Literal[151,206] value="should print what a spread literal holds in its place" raw="\"should print what a spread literal holds in its place\""
      arguments[1]: ArrowFunctionExpression[208,484]
        body: BlockStatement[214,484]
          body[0]: ExpressionStatement[217,266]
            expression: CallExpression[217,265]
              callee: MemberExpression[217,254]
                object: CallExpression[217,246]
                  callee: Identifier[217,223] name="expect"
                  arguments: ArrayExpression[224,245]
                    elements[0]: Literal[225,226] value=1 raw="1"
                    elements[1]: SpreadElement[228,237]
                      argument: ArrayExpression[231,237]
                        elements[0]: Literal[232,233] value=2 raw="2"
                        elements[1]: Literal[235,236] value=3 raw="3"
                    elements[2]: SpreadElement[239,244]
                      argument: ArrayExpression[242,244]
                property: Identifier[247,254] name="toEqual"
              arguments: ArrayExpression[255,264]
                elements[0]: Literal[256,257] value=1 raw="1"
                elements[1]: Literal[259,260] value=2 raw="2"
                elements[2]: Literal[262,263] value=3 raw="3"
          body[1]: ExpressionStatement[268,338]
            expression: CallExpression[268,337]
              callee: MemberExpression[268,315]
                object: CallExpression[268,307]
                  callee: Identifier[268,274] name="expect"
                  arguments: ObjectExpression[275,306]
                    properties[0]: Property[277,281] kind="init"
                      key: Identifier[277,278] name="a"
                      value: Literal[280,281] value=1 raw="1"
                    properties[1]: SpreadElement[283,304]
                      argument: ObjectExpression[286,304]
                        properties[0]: Property[288,292] kind="init"
                          key: Identifier[288,289] name="b"
                          value: Literal[291,292] value=2 raw="2"
                        properties[1]: Property[294,302] computed kind="init"
                          key: Literal[295,298] value="c" raw="\"c\""
                          value: Literal[301,302] value=3 raw="3"
                property: Identifier[308,315] name="toEqual"
              arguments: ObjectExpression[316,336]
                properties[0]: Property[318,322] kind="init"
                  key: Identifier[318,319] name="a"
                  value: Literal[321,322] value=1 raw="1"
                properties[1]: Property[324,328] kind="init"
                  key: Identifier[324,325] name="b"
                  value: Literal[327,328] value=2 raw="2"
                properties[2]: Property[330,334] kind="init"
                  key: Identifier[330,331] name="c"
                  value: Literal[333,334] value=3 raw="3"
          body[2]: ExpressionStatement[340,388]
            expression: CallExpression[340,387]
              callee: MemberExpression[340,377]
                object: CallExpression[340,369]
                  callee: Identifier[340,346] name="expect"
                  arguments: ObjectExpression[347,368]
                    properties[0]: Property[349,353] kind="init"
                      key: Identifier[349,350] name="a"
                      value: Literal[352,353] value=1 raw="1"
                    properties[1]: SpreadElement[355,366]
                      argument: ObjectExpression[358,366]
                        properties: Property[360,364] kind="init"
                          key: Identifier[360,361] name="a"
                          value: Literal[363,364] value=2 raw="2"
                property: Identifier[370,377] name="toEqual"
              arguments: ObjectExpression[378,386]
                properties: Property[380,384] kind="init"
                  key: Identifier[380,381] name="a"
                  value: Literal[383,384] value=2 raw="2"
          body[3]: ExpressionStatement[390,433]
            expression: CallExpression[390,432]
              callee: MemberExpression[390,424]
                object: CallExpression[390,416]
                  callee: Identifier[390,396] name="expect"
                  arguments: CallExpression[397,415]
                    callee: Identifier[397,404] name="collect"
                    arguments: SpreadElement[405,414]
                      argument: ArrayExpression[408,414]
                        elements[0]: Literal[409,410] value=4 raw="4"
                        elements[1]: Literal[412,413] value=5 raw="5"
                property: Identifier[417,424] name="toEqual"
              arguments: ArrayExpression[425,431]
                elements[0]: Literal[426,427] value=4 raw="4"
                elements[1]: Literal[429,430] value=5 raw="5"
          body[4]: ExpressionStatement[435,482]
            expression: CallExpression[435,481]
              callee: MemberExpression[435,476]
                object: CallExpression[435,468]
                  callee: Identifier[435,441] name="expect"
                  arguments: MemberExpression[442,467]
                    object: NewExpression[442,461]
                      callee: Identifier[446,453] name="Collect"
                      arguments: SpreadElement[454,460]
                        argument: ArrayExpression[457,460]
                          elements: Literal[458,459] value=6 raw="6"
                    property: Identifier[462,467] name="items"
                property: Identifier[469,476] name="toEqual"
              arguments: ArrayExpression[477,480]
                elements: Literal[478,479] value=6 raw="6"
  body[3]: ExpressionStatement[488,631]
    expression: CallExpression[488,630]
      callee: Identifier[488,490] name="it"
      arguments[0]: Literal[491,545] value="should keep a hole a spread printing nothing follows" raw="\"should keep a hole a spread printing nothing follows\""
      arguments[1]: ArrowFunctionExpression[547,629]
        body: BlockStatement[553,629]
          body[0]: ExpressionStatement[556,592]
            expression: CallExpression[556,591]
              callee: MemberExpression[556,588]
                object: CallExpression[556,583]
                  callee: Identifier[556,562] name="expect"
                  arguments: MemberExpression[563,582]
                    object: ArrayExpression[563,575]
                      elements[0]: Literal[564,565] value=1 raw="1"
                      elements[1]: null
                      elements[2]: SpreadElement[569,574]
                        argument: ArrayExpression[572,574]
                    property: Identifier[576,582] name="length"
                property: Identifier[584,588] name="toBe"
              arguments: Literal[589,590] value=2 raw="2"
          body[1]: ExpressionStatement[594,627]
            expression: CallExpression[594,626]
              callee: MemberExpression[594,623]
                object: CallExpression[594,618]
                  callee: Identifier[594,600] name="expect"
                  arguments: MemberExpression[601,617]
                    object: ArrayExpression[601,610]
                      elements[0]: null
                      elements[1]: SpreadElement[604,609]
                        argument: ArrayExpression[607,609]
                    property: Identifier[611,617] name="length"
                property: Identifier[619,623] name="toBe"
              arguments: Literal[624,625] value=1 raw="1"
  body[4]: ExpressionStatement[633,833]
    expression: CallExpression[633,832]
      callee: Identifier[633,635] name="it"
      arguments[0]: Literal[636,707] value="should run what a spread holds where only the arguments of a call run" raw="\"should run what a spread holds where only the arguments of a call run\""
      arguments[1]: ArrowFunctionExpression[709,831]
        body: BlockStatement[715,831]
          body[0]: VariableDeclaration[718,735] kind="const"
            declarations: VariableDeclarator[724,734]
              id: Identifier[724,729] name="calls"
              init: ArrayExpression[732,734]
          body[1]: ExpressionStatement[737,793]
            expression: CallExpression[737,792]
              callee: FunctionExpression[738,752]
                body: BlockStatement[750,752]
              arguments: SpreadElement[754,791]
                argument: ArrayExpression[757,791]
                  elements[0]: CallExpression[758,773]
                    callee: MemberExpression[758,768]
                      object: Identifier[758,763] name="calls"
                      property: Identifier[764,768] name="push"
                    arguments: Literal[769,772] value="a" raw="\"a\""
                  elements[1]: CallExpression[775,790]
                    callee: MemberExpression[775,785]
                      object: Identifier[775,780] name="calls"
                      property: Identifier[781,785] name="push"
                    arguments: Literal[786,789] value="b" raw="\"b\""
          body[2]: ExpressionStatement[795,829]
            expression: CallExpression[795,828]
              callee: MemberExpression[795,816]
                object: CallExpression[795,808]
                  callee: Identifier[795,801] name="expect"
                  arguments: Identifier[802,807] name="calls"
                property: Identifier[809,816] name="toEqual"
              arguments: ArrayExpression[817,827]
                elements[0]: Literal[818,821] value="a" raw="\"a\""
                elements[1]: Literal[823,826] value="b" raw="\"b\""
  body[5]: ExpressionStatement[835,977]
    expression: CallExpression[835,976]
      callee: Identifier[835,837] name="it"
      arguments[0]: Literal[838,892] value="should drop a spread primitive, which copies nothing" raw="\"should drop a spread primitive, which copies nothing\""
      arguments[1]: ArrowFunctionExpression[894,975]
        body: BlockStatement[900,975]
          body: ExpressionStatement[903,973]
            expression: CallExpression[903,972]
              callee: MemberExpression[903,962]
                object: CallExpression[903,954]
                  callee: Identifier[903,909] name="expect"
                  arguments: ObjectExpression[910,953]
                    properties[0]: Property[912,916] kind="init"
                      key: Identifier[912,913] name="a"
                      value: Literal[915,916] value=1 raw="1"
                    properties[1]: SpreadElement[918,925]
                      argument: Literal[921,925] raw="null"
                    properties[2]: SpreadElement[927,936]
                      argument: UnaryExpression[930,936] prefix operator="void"
                        argument: Literal[935,936] value=0 raw="0"
                    properties[3]: SpreadElement[938,945]
                      argument: Literal[941,945] value=true raw="true"
                    properties[4]: SpreadElement[947,951]
                      argument: Literal[950,951] value=7 raw="7"
                property: Identifier[955,962] name="toEqual"
              arguments: ObjectExpression[963,971]
                properties: Property[965,969] kind="init"
                  key: Identifier[965,966] name="a"
                  value: Literal[968,969] value=1 raw="1"
  body[6]: ExpressionStatement[979,1464]
    expression: CallExpression[979,1463]
      callee: Identifier[979,981] name="it"
      arguments[0]: Literal[982,1045] value="should keep a spread whose items would read otherwise inlined" raw="\"should keep a spread whose items would read otherwise inlined\""
      arguments[1]: ArrowFunctionExpression[1047,1462]
        body: BlockStatement[1053,1462]
          body[0]: VariableDeclaration[1056,1087] kind="const"
            declarations: VariableDeclarator[1062,1086]
              id: Identifier[1062,1067] name="holes"
              init: ArrayExpression[1070,1086]
                elements[0]: Literal[1071,1072] value=1 raw="1"
                elements[1]: SpreadElement[1074,1085]
                  argument: ArrayExpression[1077,1085]
                    elements[0]: Literal[1078,1079] value=2 raw="2"
                    elements[1]: null
                    elements[2]: Literal[1083,1084] value=3 raw="3"
          body[1]: ExpressionStatement[1089,1119]
            expression: CallExpression[1089,1118]
              callee: MemberExpression[1089,1112]
                object: CallExpression[1089,1107]
                  callee: Identifier[1089,1095] name="expect"
                  arguments: BinaryExpression[1096,1106] operator="in"
                    left: Literal[1096,1097] value=1 raw="1"
                    right: Identifier[1101,1106] name="holes"
                property: Identifier[1108,1112] name="toBe"
              arguments: Literal[1113,1117] value=true raw="true"
          body[2]: ExpressionStatement[1121,1151]
            expression: CallExpression[1121,1150]
              callee: MemberExpression[1121,1144]
                object: CallExpression[1121,1139]
                  callee: Identifier[1121,1127] name="expect"
                  arguments: BinaryExpression[1128,1138] operator="in"
                    left: Literal[1128,1129] value=2 raw="2"
                    right: Identifier[1133,1138] name="holes"
                property: Identifier[1140,1144] name="toBe"
              arguments: Literal[1145,1149] value=true raw="true"
          body[3]: VariableDeclaration[1153,1167] kind="let"
            declarations: VariableDeclarator[1157,1166]
              id: Identifier[1157,1162] name="reads"
              init: Literal[1165,1166] value=0 raw="0"
          body[4]: VariableDeclaration[1169,1251] kind="const"
            declarations: VariableDeclarator[1175,1250]
              id: Identifier[1175,1179] name="read"
              init: ObjectExpression[1182,1250]
                properties: SpreadElement[1186,1247]
                  argument: ObjectExpression[1189,1247]
                    properties: Property[1194,1243] kind="get"
                      key: Identifier[1198,1203] name="value"
                      value: FunctionExpression[1203,1243]
                        body: BlockStatement[1206,1243]
                          body[0]: ExpressionStatement[1212,1220]
                            expression: UpdateExpression[1212,1219] operator="++"
                              argument: Identifier[1212,1217] name="reads"
                          body[1]: ReturnStatement[1225,1238]
                            argument: Identifier[1232,1237] name="reads"
          body[5]: ExpressionStatement[1253,1322]
            expression: CallExpression[1253,1321]
              callee: MemberExpression[1253,1318]
                object: CallExpression[1253,1313]
                  callee: Identifier[1253,1259] name="expect"
                  arguments: MemberExpression[1260,1312]
                    object: CallExpression[1260,1306]
                      callee: MemberExpression[1260,1291]
                        object: Identifier[1260,1266] name="Object"
                        property: Identifier[1267,1291] name="getOwnPropertyDescriptor"
                      arguments[0]: Identifier[1292,1296] name="read"
                      arguments[1]: Literal[1298,1305] value="value" raw="\"value\""
                    property: Identifier[1307,1312] name="value"
                property: Identifier[1314,1318] name="toBe"
              arguments: Literal[1319,1320] value=1 raw="1"
          body[6]: ExpressionStatement[1324,1410]
            expression: CallExpression[1324,1409]
              callee: MemberExpression[1324,1386]
                object: CallExpression[1324,1381]
                  callee: Identifier[1324,1330] name="expect"
                  arguments: CallExpression[1331,1380]
                    callee: MemberExpression[1331,1352]
                      object: Identifier[1331,1337] name="Object"
                      property: Identifier[1338,1352] name="getPrototypeOf"
                    arguments: ObjectExpression[1353,1379]
                      properties: SpreadElement[1355,1377]
                        argument: ObjectExpression[1358,1377]
                          properties: Property[1360,1375] kind="init"
                            key: Identifier[1360,1369] name="__proto__"
                            value: Literal[1371,1375] raw="null"
                property: Identifier[1382,1386] name="toBe"
              arguments: MemberExpression[1390,1406]
                object: Identifier[1390,1396] name="Object"
                property: Identifier[1397,1406] name="prototype"
          body[7]: ExpressionStatement[1412,1460]
            expression: CallExpression[1412,1459]
              callee: MemberExpression[1412,1439]
                object: CallExpression[1412,1431]
                  callee: Identifier[1412,1418] name="expect"
                  arguments: ObjectExpression[1419,1430]
                    properties: SpreadElement[1421,1428]
                      argument: Literal[1424,1428] value="ab" raw="\"ab\""
                property: Identifier[1432,1439] name="toEqual"
              arguments: ObjectExpression[1440,1458]
                properties[0]: Property[1442,1448] kind="init"
                  key: Literal[1442,1443] value=0 raw="0"
                  value: Literal[1445,1448] value="a" raw="\"a\""
                properties[1]: Property[1450,1456] kind="init"
                  key: Literal[1450,1451] value=1 raw="1"
                  value: Literal[1453,1456] value="b" raw="\"b\""
```

## prints {"mode":"beautify"}: code

```
function collect() {
  return Array.prototype.slice.call(arguments);
}
function Collect() {
  this.items = Array.prototype.slice.call(arguments);
}
it(
  "should print what a spread literal holds in its place",
  () => {
    expect([1, ...[2, 3], ...[]]).toEqual([1, 2, 3]);
    expect({ a: 1, ...{ b: 2, ["c"]: 3 } }).toEqual({ a: 1, b: 2, c: 3 });
    expect({ a: 1, ...{ a: 2 } }).toEqual({ a: 2 });
    expect(collect(...[4, 5])).toEqual([4, 5]);
    expect(new Collect(...[6]).items).toEqual([6]);
  }
);
it(
  "should keep a hole a spread printing nothing follows",
  () => {
    expect([1, , ...[]].length).toBe(2);
    expect([, ...[]].length).toBe(1);
  }
);
it(
  "should run what a spread holds where only the arguments of a call run",
  () => {
    const calls = [];
    (function() {})(...[calls.push("a"), calls.push("b")]);
    expect(calls).toEqual(["a", "b"]);
  }
);
it(
  "should drop a spread primitive, which copies nothing",
  () => {
    expect({ a: 1, ...null, ...void 0, ...true, ...7 }).toEqual({ a: 1 });
  }
);
it(
  "should keep a spread whose items would read otherwise inlined",
  () => {
    const holes = [1, ...[2, , 3]];
    expect(1 in holes).toBe(true);
    expect(2 in holes).toBe(true);
    let reads = 0;
    const read =
      {
        ...{
          get value() {
            reads++;
            return reads;
          }
        }
      };
    expect(Object.getOwnPropertyDescriptor(read, "value").value).toBe(1);
    expect(Object.getPrototypeOf({ ...{ __proto__: null } })).toBe(
      Object.prototype
    );
    expect({ ..."ab" }).toEqual({ 0: "a", 1: "b" });
  }
);
```

## prints {"mode":"minify"}: code

```
function collect(){return Array.prototype.slice.call(arguments)}function Collect(){this.items=Array.prototype.slice.call(arguments)}it("should print what a spread literal holds in its place",()=>{expect([1,...[2,3],...[]]).toEqual([1,2,3]);expect({a:1,...{b:2,["c"]:3}}).toEqual({a:1,b:2,c:3});expect({a:1,...{a:2}}).toEqual({a:2});expect(collect(...[4,5])).toEqual([4,5]);expect(new Collect(...[6]).items).toEqual([6])});it("should keep a hole a spread printing nothing follows",()=>{expect([1,,...[]].length).toBe(2);expect([,...[]].length).toBe(1)});it("should run what a spread holds where only the arguments of a call run",()=>{const calls=[];(function(){})(...[calls.push("a"),calls.push("b")]);expect(calls).toEqual(["a","b"])});it("should drop a spread primitive, which copies nothing",()=>{expect({a:1,...null,...void 0,...true,...7}).toEqual({a:1})});it("should keep a spread whose items would read otherwise inlined",()=>{const holes=[1,...[2,,3]];expect(1 in holes).toBe(true);expect(2 in holes).toBe(true);let reads=0;const read={...{get value(){reads++;return reads}}};expect(Object.getOwnPropertyDescriptor(read,"value").value).toBe(1);expect(Object.getPrototypeOf({...{__proto__:null}})).toBe(Object.prototype);expect({..."ab"}).toEqual({0:"a",1:"b"})});
```

## prints {"mode":"minify","module":true,"compress":{},"mangle":{}}: code

```
function e(){return Array.prototype.slice.call(arguments)}function t(){this.items=Array.prototype.slice.call(arguments)}it("should print what a spread literal holds in its place",()=>{expect([1,2,3]).toEqual([1,2,3]),expect({a:1,b:2,c:3}).toEqual({a:1,b:2,c:3}),expect({a:1,a:2}).toEqual({a:2}),expect(e(4,5)).toEqual([4,5]),expect(new t(6).items).toEqual([6])}),it("should keep a hole a spread printing nothing follows",()=>{expect(2).toBe(2),expect(1).toBe(1)}),it("should run what a spread holds where only the arguments of a call run",()=>{let e=[];e.push("a"),e.push("b"),expect(e).toEqual(["a","b"])}),it("should drop a spread primitive, which copies nothing",()=>{expect({a:1}).toEqual({a:1})}),it("should keep a spread whose items would read otherwise inlined",()=>{let e=[1,...[2,,3]];expect(1 in e).toBe(!0),expect(2 in e).toBe(!0);let t=0;expect(Object.getOwnPropertyDescriptor({...{get value(){return++t}}},"value").value).toBe(1),expect(Object.getPrototypeOf({})).toBe(Object.prototype),expect({..."ab"}).toEqual({0:"a",1:"b"})});
```

## prints {"mode":"copy"}: code

```
function collect() {
	return Array.prototype.slice.call(arguments);
}

function Collect() {
	this.items = Array.prototype.slice.call(arguments);
}

it("should print what a spread literal holds in its place", () => {
	expect([1, ...[2, 3], ...[]]).toEqual([1, 2, 3]);
	expect({ a: 1, ...{ b: 2, ["c"]: 3 } }).toEqual({ a: 1, b: 2, c: 3 });
	expect({ a: 1, ...{ a: 2 } }).toEqual({ a: 2 });
	expect(collect(...[4, 5])).toEqual([4, 5]);
	expect(new Collect(...[6]).items).toEqual([6]);
});

it("should keep a hole a spread printing nothing follows", () => {
	expect([1, , ...[]].length).toBe(2);
	expect([, ...[]].length).toBe(1);
});

it("should run what a spread holds where only the arguments of a call run", () => {
	const calls = [];
	(function () {})(...[calls.push("a"), calls.push("b")]);
	expect(calls).toEqual(["a", "b"]);
});

it("should drop a spread primitive, which copies nothing", () => {
	expect({ a: 1, ...null, ...void 0, ...true, ...7 }).toEqual({ a: 1 });
});

it("should keep a spread whose items would read otherwise inlined", () => {
	const holes = [1, ...[2, , 3]];
	expect(1 in holes).toBe(true);
	expect(2 in holes).toBe(true);
	let reads = 0;
	const read = {
		...{
			get value() {
				reads++;
				return reads;
			}
		}
	};
	expect(Object.getOwnPropertyDescriptor(read, "value").value).toBe(1);
	expect(Object.getPrototypeOf({ ...{ __proto__: null } })).toBe(
		Object.prototype
	);
	expect({ ..."ab" }).toEqual({ 0: "a", 1: "b" });
});

```
