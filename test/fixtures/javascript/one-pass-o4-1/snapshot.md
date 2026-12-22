## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] name[24,31] .[31,32] name[32,35] ([35,36] string[36,42|37,41]="step" ,[42,43] name[44,49] )[49,50] ;[50,51] return[53,59] name[60,65] ;[65,66] }[67,68] function[69,77] name[78,83] ([83,84] name[84,85] )[85,86] {[87,88] if[90,92] ([93,94] !/~[94,95] ([95,96] name[96,100] ([100,101] num[101,102] )[102,103] ,[103,104] name[105,106] )[106,107] )[107,108] name[109,116] .[116,117] name[117,120] ([120,121] string[121,126|122,125]="not" ,[126,127] name[128,129] )[129,130] ;[130,131] if[133,135] ([136,137] +/-[137,138] ([138,139] name[139,143] ([143,144] num[144,145] )[145,146] ,[146,147] name[148,149] )[149,150] )[150,151] name[152,159] .[159,160] name[160,163] ([163,164] string[164,171|165,170]="minus" ,[171,172] name[173,174] )[174,175] ;[175,176] while[178,183] ([184,185] !/~[185,186] ([186,187] name[187,191] ([191,192] num[192,193] )[193,194] ,[194,195] name[196,197] )[197,198] )[198,199] name[200,201] =[202,203] num[204,205] ;[205,206] if[208,210] ([211,212] ([212,213] name[213,217] ([217,218] num[218,219] )[219,220] ,[220,221] name[222,223] )[223,224] )[224,225] {[226,227] }[229,230] else[231,235] name[236,243] .[243,244] name[244,247] ([247,248] string[248,254|249,253]="else" ,[254,255] name[256,257] )[257,258] ;[258,259] }[260,261] function[262,270] name[271,276] ([276,277] name[277,278] )[278,279] {[280,281] if[283,285] ([286,287] name[287,288] </>/<=/>=[289,290] num[291,292] )[292,293] return[294,300] +/-[301,302] ([302,303] name[303,307] ([307,308] num[308,309] )[309,310] ,[310,311] name[312,313] )[313,314] ;[314,315] return[317,323] !/~[324,325] ([325,326] name[326,330] ([330,331] num[331,332] )[332,333] ,[333,334] name[335,336] )[336,337] ;[337,338] }[339,340] function[341,349] name[350,356] ([356,357] name[357,358] )[358,359] {[360,361] if[363,365] ([366,367] ([367,368] name[368,372] ([372,373] num[373,374] )[374,375] ,[375,376] name[377,378] )[378,379] )[379,380] return[381,387] ;[387,388] name[390,397] .[397,398] name[398,401] ([401,402] string[402,411|403,410]="guarded" ,[411,412] name[413,414] )[414,415] ;[415,416] }[417,418] function[419,427] name[428,433] ([433,434] name[434,435] ,[435,436] name[437,438] )[438,439] {[440,441] if[443,445] ([446,447] !/~[447,448] ([448,449] name[449,453] ([453,454] num[454,455] )[455,456] ,[456,457] name[458,459] +/-[460,461] name[462,463] )[463,464] )[464,465] name[466,473] .[473,474] name[474,477] ([477,478] string[478,483|479,482]="sum" ,[483,484] name[485,486] )[486,487] ;[487,488] if[490,492] ([493,494] !/~[494,495] ([495,496] name[496,500] ([500,501] num[501,502] )[502,503] ,[503,504] !/~[505,506] ([506,507] name[507,508] ||[509,511] name[512,513] )[513,514] )[514,515] )[515,516] name[517,524] .[524,525] name[525,528] ([528,529] string[529,535|530,534]="both" ,[535,536] name[537,538] )[538,539] ;[539,540] if[542,544] ([545,546] name[546,547] )[547,548] return[549,555] ;[555,556] if[558,560] ([561,562] +/-[562,563] ([563,564] name[564,568] ([568,569] num[569,571] )[571,572] ,[572,573] name[574,575] )[575,576] )[576,577] name[578,585] .[585,586] name[586,589] ([589,590] string[590,598|591,597]="joined" ,[598,599] name[600,601] )[601,602] ;[602,603] }[604,605] function[606,614] name[615,623] ([623,624] name[624,625] ,[625,626] name[627,628] )[628,629] {[630,631] if[633,635] ([636,637] name[637,638] )[638,639] {[640,641] if[644,646] ([647,648] +/-[648,649] ([649,650] name[650,654] ([654,655] num[655,657] )[657,658] ,[658,659] name[660,661] )[661,662] )[662,663] name[664,671] .[671,672] name[672,675] ([675,676] string[676,682|677,681]="then" ,[682,683] name[684,685] )[685,686] ;[686,687] else[690,694] name[695,702] .[702,703] name[703,706] ([706,707] string[707,713|708,712]="else" ,[713,714] name[715,716] )[716,717] ;[717,718] }[720,721] else[722,726] name[727,734] .[734,735] name[735,738] ([738,739] string[739,746|740,745]="other" ,[746,747] name[748,749] )[749,750] ;[750,751] if[753,755] ([756,757] name[757,758] )[758,759] return[760,766] num[767,768] ;[768,769] return[771,777] +/-[778,779] ([779,780] name[780,784] ([784,785] num[785,787] )[787,788] ,[788,789] name[790,791] )[791,792] ;[792,793] }[794,795] function[796,804] name[805,810] ([810,811] name[811,812] ,[812,813] name[814,815] ,[815,816] name[817,818] )[818,819] {[820,821] if[823,825] ([826,827] name[827,828] )[828,829] return[830,836] ;[836,837] if[839,841] ([842,843] !/~[843,844] ([844,845] name[845,846] ==/!=/===/!==[847,849] num[850,851] &&[852,854] name[855,856] ==/!=/===/!==[857,859] num[860,861] )[861,862] )[862,863] name[864,871] .[871,872] name[872,875] ([875,876] string[876,883|877,882]="anded" ,[883,884] name[885,886] ,[886,887] name[888,889] )[889,890] ;[890,891] }[892,893] function[894,902] name[903,909] ([909,910] name[910,911] ,[911,912] name[913,914] ,[914,915] name[916,917] )[917,918] {[919,920] if[922,924] ([925,926] name[926,927] )[927,928] return[929,935] ;[935,936] if[938,940] ([941,942] !/~[942,943] ([943,944] name[944,945] ==/!=/===/!==[946,948] num[949,950] ||[951,953] name[954,955] ==/!=/===/!==[956,958] num[959,960] )[960,961] )[961,962] name[963,970] .[970,971] name[971,974] ([974,975] string[975,983|976,982]="either" ,[983,984] name[985,986] ,[986,987] name[988,989] )[989,990] ;[990,991] }[992,993] function[994,1002] name[1003,1007] ([1007,1008] name[1008,1009] )[1009,1010] {[1011,1012] if[1014,1016] ([1017,1018] ([1018,1019] name[1019,1023] ([1023,1024] num[1024,1026] )[1026,1027] ,[1027,1028] name[1029,1030] +/-[1031,1032] num[1033,1034] )[1034,1035] )[1035,1036] {[1037,1038] }[1040,1041] else[1042,1046] name[1047,1054] .[1054,1055] name[1055,1058] ([1058,1059] string[1059,1065|1060,1064]="lone" ,[1065,1066] name[1067,1068] )[1068,1069] ;[1069,1070] while[1072,1077] ([1078,1079] +/-[1079,1080] ([1080,1081] name[1081,1085] ([1085,1086] num[1086,1088] )[1088,1089] ,[1089,1090] name[1091,1092] )[1092,1093] )[1093,1094] name[1095,1096] =[1097,1098] num[1099,1100] ;[1100,1101] return[1103,1109] +/-[1110,1111] ([1111,1112] name[1112,1116] ([1116,1117] num[1117,1119] )[1119,1120] ,[1120,1121] name[1122,1123] )[1123,1124] ;[1124,1125] }[1126,1127] function[1128,1136] name[1137,1144] ([1144,1145] name[1145,1146] )[1146,1147] {[1148,1149] return[1151,1157] !/~[1158,1159] ([1159,1160] name[1160,1164] ([1164,1165] num[1165,1167] )[1167,1168] ,[1168,1169] !/~[1170,1171] name[1171,1172] )[1172,1173] ;[1173,1174] }[1175,1176] function[1177,1185] name[1186,1193] ([1193,1194] name[1194,1195] )[1195,1196] {[1197,1198] throw[1200,1205] +/-[1206,1207] ([1207,1208] name[1208,1212] ([1212,1213] num[1213,1215] )[1215,1216] ,[1216,1217] name[1218,1219] )[1219,1220] ;[1220,1221] }[1222,1223] for[1224,1227] ([1228,1229] const[1229,1234] name[1235,1236] name[1237,1239] [[1240,1241] num[1241,1242] ,[1242,1243] num[1244,1245] ,[1245,1246] num[1247,1248] ][1248,1249] )[1249,1250] {[1251,1252] name[1254,1259] ([1259,1260] name[1260,1261] )[1261,1262] ;[1262,1263] name[1265,1272] .[1272,1273] name[1273,1276] ([1276,1277] name[1277,1282] ([1282,1283] name[1283,1284] )[1284,1285] )[1285,1286] ;[1286,1287] name[1289,1295] ([1295,1296] name[1296,1297] )[1297,1298] ;[1298,1299] name[1301,1306] ([1306,1307] name[1307,1308] ,[1308,1309] name[1310,1311] +/-[1312,1313] num[1314,1315] )[1315,1316] ;[1316,1317] name[1319,1326] .[1326,1327] name[1327,1330] ([1330,1331] name[1331,1339] ([1339,1340] name[1340,1341] ==/!=/===/!==[1342,1345] num[1346,1347] ,[1347,1348] name[1349,1350] )[1350,1351] )[1351,1352] ;[1352,1353] name[1355,1360] ([1360,1361] name[1361,1362] ==/!=/===/!==[1363,1366] num[1367,1368] ,[1368,1369] name[1370,1371] ,[1371,1372] num[1373,1374] )[1374,1375] ;[1375,1376] name[1378,1384] ([1384,1385] name[1385,1386] ==/!=/===/!==[1387,1390] num[1391,1392] ,[1392,1393] name[1394,1395] ,[1395,1396] num[1397,1398] )[1398,1399] ;[1399,1400] name[1402,1409] .[1409,1410] name[1410,1413] ([1413,1414] name[1414,1418] ([1418,1419] name[1419,1420] )[1420,1421] ,[1421,1422] name[1423,1430] ([1430,1431] name[1431,1432] )[1432,1433] )[1433,1434] ;[1434,1435] try[1437,1440] {[1441,1442] name[1445,1452] ([1452,1453] name[1453,1454] )[1454,1455] ;[1455,1456] }[1458,1459] catch[1460,1465] ([1466,1467] name[1467,1472] )[1472,1473] {[1474,1475] name[1478,1485] .[1485,1486] name[1486,1489] ([1489,1490] string[1490,1498|1491,1497]="caught" ,[1498,1499] name[1500,1505] )[1505,1506] ;[1506,1507] }[1509,1510] }[1511,1512] end=1513
```

## parses: tree

```
Program[0,1513] sourceType="module"
  body[0]: FunctionDeclaration[0,68]
    id: Identifier[9,13] name="step"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,68]
      body[0]: ExpressionStatement[24,51]
        expression: CallExpression[24,50]
          callee: MemberExpression[24,35]
            object: Identifier[24,31] name="console"
            property: Identifier[32,35] name="log"
          arguments[0]: Literal[36,42] value="step" raw="\"step\""
          arguments[1]: Identifier[44,49] name="value"
      body[1]: ReturnStatement[53,66]
        argument: Identifier[60,65] name="value"
  body[1]: FunctionDeclaration[69,261]
    id: Identifier[78,83] name="tests"
    params: Identifier[84,85] name="x"
    body: BlockStatement[87,261]
      body[0]: IfStatement[90,131]
        test: UnaryExpression[94,107] prefix operator="!"
          argument: SequenceExpression[96,106]
            expressions[0]: CallExpression[96,103]
              callee: Identifier[96,100] name="step"
              arguments: Literal[101,102] value=1 raw="1"
            expressions[1]: Identifier[105,106] name="x"
        consequent: ExpressionStatement[109,131]
          expression: CallExpression[109,130]
            callee: MemberExpression[109,120]
              object: Identifier[109,116] name="console"
              property: Identifier[117,120] name="log"
            arguments[0]: Literal[121,126] value="not" raw="\"not\""
            arguments[1]: Identifier[128,129] name="x"
      body[1]: IfStatement[133,176]
        test: UnaryExpression[137,150] prefix operator="-"
          argument: SequenceExpression[139,149]
            expressions[0]: CallExpression[139,146]
              callee: Identifier[139,143] name="step"
              arguments: Literal[144,145] value=2 raw="2"
            expressions[1]: Identifier[148,149] name="x"
        consequent: ExpressionStatement[152,176]
          expression: CallExpression[152,175]
            callee: MemberExpression[152,163]
              object: Identifier[152,159] name="console"
              property: Identifier[160,163] name="log"
            arguments[0]: Literal[164,171] value="minus" raw="\"minus\""
            arguments[1]: Identifier[173,174] name="x"
      body[2]: WhileStatement[178,206]
        test: UnaryExpression[185,198] prefix operator="!"
          argument: SequenceExpression[187,197]
            expressions[0]: CallExpression[187,194]
              callee: Identifier[187,191] name="step"
              arguments: Literal[192,193] value=3 raw="3"
            expressions[1]: Identifier[196,197] name="x"
        body: ExpressionStatement[200,206]
          expression: AssignmentExpression[200,205] operator="="
            left: Identifier[200,201] name="x"
            right: Literal[204,205] value=1 raw="1"
      body[3]: IfStatement[208,259]
        test: SequenceExpression[213,223]
          expressions[0]: CallExpression[213,220]
            callee: Identifier[213,217] name="step"
            arguments: Literal[218,219] value=4 raw="4"
          expressions[1]: Identifier[222,223] name="x"
        consequent: BlockStatement[226,230]
        alternate: ExpressionStatement[236,259]
          expression: CallExpression[236,258]
            callee: MemberExpression[236,247]
              object: Identifier[236,243] name="console"
              property: Identifier[244,247] name="log"
            arguments[0]: Literal[248,254] value="else" raw="\"else\""
            arguments[1]: Identifier[256,257] name="x"
  body[2]: FunctionDeclaration[262,340]
    id: Identifier[271,276] name="exits"
    params: Identifier[277,278] name="x"
    body: BlockStatement[280,340]
      body[0]: IfStatement[283,315]
        test: BinaryExpression[287,292] operator=">"
          left: Identifier[287,288] name="x"
          right: Literal[291,292] value=1 raw="1"
        consequent: ReturnStatement[294,315]
          argument: UnaryExpression[301,314] prefix operator="-"
            argument: SequenceExpression[303,313]
              expressions[0]: CallExpression[303,310]
                callee: Identifier[303,307] name="step"
                arguments: Literal[308,309] value=5 raw="5"
              expressions[1]: Identifier[312,313] name="x"
      body[1]: ReturnStatement[317,338]
        argument: UnaryExpression[324,337] prefix operator="!"
          argument: SequenceExpression[326,336]
            expressions[0]: CallExpression[326,333]
              callee: Identifier[326,330] name="step"
              arguments: Literal[331,332] value=6 raw="6"
            expressions[1]: Identifier[335,336] name="x"
  body[3]: FunctionDeclaration[341,418]
    id: Identifier[350,356] name="guards"
    params: Identifier[357,358] name="x"
    body: BlockStatement[360,418]
      body[0]: IfStatement[363,388]
        test: SequenceExpression[368,378]
          expressions[0]: CallExpression[368,375]
            callee: Identifier[368,372] name="step"
            arguments: Literal[373,374] value=7 raw="7"
          expressions[1]: Identifier[377,378] name="x"
        consequent: ReturnStatement[381,388]
      body[1]: ExpressionStatement[390,416]
        expression: CallExpression[390,415]
          callee: MemberExpression[390,401]
            object: Identifier[390,397] name="console"
            property: Identifier[398,401] name="log"
          arguments[0]: Literal[402,411] value="guarded" raw="\"guarded\""
          arguments[1]: Identifier[413,414] name="x"
  body[4]: FunctionDeclaration[419,605]
    id: Identifier[428,433] name="keeps"
    params[0]: Identifier[434,435] name="x"
    params[1]: Identifier[437,438] name="y"
    body: BlockStatement[440,605]
      body[0]: IfStatement[443,488]
        test: UnaryExpression[447,464] prefix operator="!"
          argument: SequenceExpression[449,463]
            expressions[0]: CallExpression[449,456]
              callee: Identifier[449,453] name="step"
              arguments: Literal[454,455] value=8 raw="8"
            expressions[1]: BinaryExpression[458,463] operator="+"
              left: Identifier[458,459] name="x"
              right: Identifier[462,463] name="y"
        consequent: ExpressionStatement[466,488]
          expression: CallExpression[466,487]
            callee: MemberExpression[466,477]
              object: Identifier[466,473] name="console"
              property: Identifier[474,477] name="log"
            arguments[0]: Literal[478,483] value="sum" raw="\"sum\""
            arguments[1]: Identifier[485,486] name="x"
      body[1]: IfStatement[490,540]
        test: UnaryExpression[494,515] prefix operator="!"
          argument: SequenceExpression[496,514]
            expressions[0]: CallExpression[496,503]
              callee: Identifier[496,500] name="step"
              arguments: Literal[501,502] value=9 raw="9"
            expressions[1]: UnaryExpression[505,514] prefix operator="!"
              argument: LogicalExpression[507,513] operator="||"
                left: Identifier[507,508] name="x"
                right: Identifier[512,513] name="y"
        consequent: ExpressionStatement[517,540]
          expression: CallExpression[517,539]
            callee: MemberExpression[517,528]
              object: Identifier[517,524] name="console"
              property: Identifier[525,528] name="log"
            arguments[0]: Literal[529,535] value="both" raw="\"both\""
            arguments[1]: Identifier[537,538] name="x"
      body[2]: IfStatement[542,556]
        test: Identifier[546,547] name="y"
        consequent: ReturnStatement[549,556]
      body[3]: IfStatement[558,603]
        test: UnaryExpression[562,576] prefix operator="-"
          argument: SequenceExpression[564,575]
            expressions[0]: CallExpression[564,572]
              callee: Identifier[564,568] name="step"
              arguments: Literal[569,571] value=10 raw="10"
            expressions[1]: Identifier[574,575] name="x"
        consequent: ExpressionStatement[578,603]
          expression: CallExpression[578,602]
            callee: MemberExpression[578,589]
              object: Identifier[578,585] name="console"
              property: Identifier[586,589] name="log"
            arguments[0]: Literal[590,598] value="joined" raw="\"joined\""
            arguments[1]: Identifier[600,601] name="x"
  body[5]: FunctionDeclaration[606,795]
    id: Identifier[615,623] name="branches"
    params[0]: Identifier[624,625] name="c"
    params[1]: Identifier[627,628] name="x"
    body: BlockStatement[630,795]
      body[0]: IfStatement[633,751]
        test: Identifier[637,638] name="c"
        consequent: BlockStatement[640,721]
          body: IfStatement[644,718]
            test: UnaryExpression[648,662] prefix operator="-"
              argument: SequenceExpression[650,661]
                expressions[0]: CallExpression[650,658]
                  callee: Identifier[650,654] name="step"
                  arguments: Literal[655,657] value=11 raw="11"
                expressions[1]: Identifier[660,661] name="x"
            consequent: ExpressionStatement[664,687]
              expression: CallExpression[664,686]
                callee: MemberExpression[664,675]
                  object: Identifier[664,671] name="console"
                  property: Identifier[672,675] name="log"
                arguments[0]: Literal[676,682] value="then" raw="\"then\""
                arguments[1]: Identifier[684,685] name="x"
            alternate: ExpressionStatement[695,718]
              expression: CallExpression[695,717]
                callee: MemberExpression[695,706]
                  object: Identifier[695,702] name="console"
                  property: Identifier[703,706] name="log"
                arguments[0]: Literal[707,713] value="else" raw="\"else\""
                arguments[1]: Identifier[715,716] name="x"
        alternate: ExpressionStatement[727,751]
          expression: CallExpression[727,750]
            callee: MemberExpression[727,738]
              object: Identifier[727,734] name="console"
              property: Identifier[735,738] name="log"
            arguments[0]: Literal[739,746] value="other" raw="\"other\""
            arguments[1]: Identifier[748,749] name="x"
      body[1]: IfStatement[753,769]
        test: Identifier[757,758] name="c"
        consequent: ReturnStatement[760,769]
          argument: Literal[767,768] value=1 raw="1"
      body[2]: ReturnStatement[771,793]
        argument: UnaryExpression[778,792] prefix operator="-"
          argument: SequenceExpression[780,791]
            expressions[0]: CallExpression[780,788]
              callee: Identifier[780,784] name="step"
              arguments: Literal[785,787] value=12 raw="12"
            expressions[1]: Identifier[790,791] name="x"
  body[6]: FunctionDeclaration[796,893]
    id: Identifier[805,810] name="anded"
    params[0]: Identifier[811,812] name="t"
    params[1]: Identifier[814,815] name="a"
    params[2]: Identifier[817,818] name="b"
    body: BlockStatement[820,893]
      body[0]: IfStatement[823,837]
        test: Identifier[827,828] name="t"
        consequent: ReturnStatement[830,837]
      body[1]: IfStatement[839,891]
        test: UnaryExpression[843,862] prefix operator="!"
          argument: LogicalExpression[845,861] operator="&&"
            left: BinaryExpression[845,851] operator="=="
              left: Identifier[845,846] name="a"
              right: Literal[850,851] value=1 raw="1"
            right: BinaryExpression[855,861] operator="=="
              left: Identifier[855,856] name="b"
              right: Literal[860,861] value=2 raw="2"
        consequent: ExpressionStatement[864,891]
          expression: CallExpression[864,890]
            callee: MemberExpression[864,875]
              object: Identifier[864,871] name="console"
              property: Identifier[872,875] name="log"
            arguments[0]: Literal[876,883] value="anded" raw="\"anded\""
            arguments[1]: Identifier[885,886] name="a"
            arguments[2]: Identifier[888,889] name="b"
  body[7]: FunctionDeclaration[894,993]
    id: Identifier[903,909] name="either"
    params[0]: Identifier[910,911] name="t"
    params[1]: Identifier[913,914] name="a"
    params[2]: Identifier[916,917] name="b"
    body: BlockStatement[919,993]
      body[0]: IfStatement[922,936]
        test: Identifier[926,927] name="t"
        consequent: ReturnStatement[929,936]
      body[1]: IfStatement[938,991]
        test: UnaryExpression[942,961] prefix operator="!"
          argument: LogicalExpression[944,960] operator="||"
            left: BinaryExpression[944,950] operator="=="
              left: Identifier[944,945] name="a"
              right: Literal[949,950] value=1 raw="1"
            right: BinaryExpression[954,960] operator="=="
              left: Identifier[954,955] name="b"
              right: Literal[959,960] value=2 raw="2"
        consequent: ExpressionStatement[963,991]
          expression: CallExpression[963,990]
            callee: MemberExpression[963,974]
              object: Identifier[963,970] name="console"
              property: Identifier[971,974] name="log"
            arguments[0]: Literal[975,983] value="either" raw="\"either\""
            arguments[1]: Identifier[985,986] name="a"
            arguments[2]: Identifier[988,989] name="b"
  body[8]: FunctionDeclaration[994,1127]
    id: Identifier[1003,1007] name="lone"
    params: Identifier[1008,1009] name="x"
    body: BlockStatement[1011,1127]
      body[0]: IfStatement[1014,1070]
        test: SequenceExpression[1019,1034]
          expressions[0]: CallExpression[1019,1027]
            callee: Identifier[1019,1023] name="step"
            arguments: Literal[1024,1026] value=13 raw="13"
          expressions[1]: BinaryExpression[1029,1034] operator="+"
            left: Identifier[1029,1030] name="x"
            right: Literal[1033,1034] value=1 raw="1"
        consequent: BlockStatement[1037,1041]
        alternate: ExpressionStatement[1047,1070]
          expression: CallExpression[1047,1069]
            callee: MemberExpression[1047,1058]
              object: Identifier[1047,1054] name="console"
              property: Identifier[1055,1058] name="log"
            arguments[0]: Literal[1059,1065] value="lone" raw="\"lone\""
            arguments[1]: Identifier[1067,1068] name="x"
      body[1]: WhileStatement[1072,1101]
        test: UnaryExpression[1079,1093] prefix operator="-"
          argument: SequenceExpression[1081,1092]
            expressions[0]: CallExpression[1081,1089]
              callee: Identifier[1081,1085] name="step"
              arguments: Literal[1086,1088] value=14 raw="14"
            expressions[1]: Identifier[1091,1092] name="x"
        body: ExpressionStatement[1095,1101]
          expression: AssignmentExpression[1095,1100] operator="="
            left: Identifier[1095,1096] name="x"
            right: Literal[1099,1100] value=0 raw="0"
      body[2]: ReturnStatement[1103,1125]
        argument: UnaryExpression[1110,1124] prefix operator="-"
          argument: SequenceExpression[1112,1123]
            expressions[0]: CallExpression[1112,1120]
              callee: Identifier[1112,1116] name="step"
              arguments: Literal[1117,1119] value=15 raw="15"
            expressions[1]: Identifier[1122,1123] name="x"
  body[9]: FunctionDeclaration[1128,1176]
    id: Identifier[1137,1144] name="negates"
    params: Identifier[1145,1146] name="x"
    body: BlockStatement[1148,1176]
      body: ReturnStatement[1151,1174]
        argument: UnaryExpression[1158,1173] prefix operator="!"
          argument: SequenceExpression[1160,1172]
            expressions[0]: CallExpression[1160,1168]
              callee: Identifier[1160,1164] name="step"
              arguments: Literal[1165,1167] value=16 raw="16"
            expressions[1]: UnaryExpression[1170,1172] prefix operator="!"
              argument: Identifier[1171,1172] name="x"
  body[10]: FunctionDeclaration[1177,1223]
    id: Identifier[1186,1193] name="thrower"
    params: Identifier[1194,1195] name="x"
    body: BlockStatement[1197,1223]
      body: ThrowStatement[1200,1221]
        argument: UnaryExpression[1206,1220] prefix operator="-"
          argument: SequenceExpression[1208,1219]
            expressions[0]: CallExpression[1208,1216]
              callee: Identifier[1208,1212] name="step"
              arguments: Literal[1213,1215] value=17 raw="17"
            expressions[1]: Identifier[1218,1219] name="x"
  body[11]: ForOfStatement[1224,1512]
    left: VariableDeclaration[1229,1236] kind="const"
      declarations: VariableDeclarator[1235,1236]
        id: Identifier[1235,1236] name="x"
    right: ArrayExpression[1240,1249]
      elements[0]: Literal[1241,1242] value=0 raw="0"
      elements[1]: Literal[1244,1245] value=1 raw="1"
      elements[2]: Literal[1247,1248] value=2 raw="2"
    body: BlockStatement[1251,1512]
      body[0]: ExpressionStatement[1254,1263]
        expression: CallExpression[1254,1262]
          callee: Identifier[1254,1259] name="tests"
          arguments: Identifier[1260,1261] name="x"
      body[1]: ExpressionStatement[1265,1287]
        expression: CallExpression[1265,1286]
          callee: MemberExpression[1265,1276]
            object: Identifier[1265,1272] name="console"
            property: Identifier[1273,1276] name="log"
          arguments: CallExpression[1277,1285]
            callee: Identifier[1277,1282] name="exits"
            arguments: Identifier[1283,1284] name="x"
      body[2]: ExpressionStatement[1289,1299]
        expression: CallExpression[1289,1298]
          callee: Identifier[1289,1295] name="guards"
          arguments: Identifier[1296,1297] name="x"
      body[3]: ExpressionStatement[1301,1317]
        expression: CallExpression[1301,1316]
          callee: Identifier[1301,1306] name="keeps"
          arguments[0]: Identifier[1307,1308] name="x"
          arguments[1]: BinaryExpression[1310,1315] operator="-"
            left: Identifier[1310,1311] name="x"
            right: Literal[1314,1315] value=1 raw="1"
      body[4]: ExpressionStatement[1319,1353]
        expression: CallExpression[1319,1352]
          callee: MemberExpression[1319,1330]
            object: Identifier[1319,1326] name="console"
            property: Identifier[1327,1330] name="log"
          arguments: CallExpression[1331,1351]
            callee: Identifier[1331,1339] name="branches"
            arguments[0]: BinaryExpression[1340,1347] operator="==="
              left: Identifier[1340,1341] name="x"
              right: Literal[1346,1347] value=1 raw="1"
            arguments[1]: Identifier[1349,1350] name="x"
      body[5]: ExpressionStatement[1355,1376]
        expression: CallExpression[1355,1375]
          callee: Identifier[1355,1360] name="anded"
          arguments[0]: BinaryExpression[1361,1368] operator="==="
            left: Identifier[1361,1362] name="x"
            right: Literal[1367,1368] value=2 raw="2"
          arguments[1]: Identifier[1370,1371] name="x"
          arguments[2]: Literal[1373,1374] value=2 raw="2"
      body[6]: ExpressionStatement[1378,1400]
        expression: CallExpression[1378,1399]
          callee: Identifier[1378,1384] name="either"
          arguments[0]: BinaryExpression[1385,1392] operator="==="
            left: Identifier[1385,1386] name="x"
            right: Literal[1391,1392] value=2 raw="2"
          arguments[1]: Identifier[1394,1395] name="x"
          arguments[2]: Literal[1397,1398] value=2 raw="2"
      body[7]: ExpressionStatement[1402,1435]
        expression: CallExpression[1402,1434]
          callee: MemberExpression[1402,1413]
            object: Identifier[1402,1409] name="console"
            property: Identifier[1410,1413] name="log"
          arguments[0]: CallExpression[1414,1421]
            callee: Identifier[1414,1418] name="lone"
            arguments: Identifier[1419,1420] name="x"
          arguments[1]: CallExpression[1423,1433]
            callee: Identifier[1423,1430] name="negates"
            arguments: Identifier[1431,1432] name="x"
      body[8]: TryStatement[1437,1510]
        block: BlockStatement[1441,1459]
          body: ExpressionStatement[1445,1456]
            expression: CallExpression[1445,1455]
              callee: Identifier[1445,1452] name="thrower"
              arguments: Identifier[1453,1454] name="x"
        handler: CatchClause[1460,1510]
          param: Identifier[1467,1472] name="error"
          body: BlockStatement[1474,1510]
            body: ExpressionStatement[1478,1507]
              expression: CallExpression[1478,1506]
                callee: MemberExpression[1478,1489]
                  object: Identifier[1478,1485] name="console"
                  property: Identifier[1486,1489] name="log"
                arguments[0]: Literal[1490,1498] value="caught" raw="\"caught\""
                arguments[1]: Identifier[1500,1505] name="error"
```

## prints {"mode":"beautify"}: code

```
function step(value) {
  console.log("step", value);
  return value;
}
function tests(x) {
  if (!(step(1), x)) console.log("not", x);
  if (-(step(2), x)) console.log("minus", x);
  while (!(step(3), x)) x = 1;
  if (step(4), x) {} else console.log("else", x);
}
function exits(x) {
  if (x > 1) return -(step(5), x);
  return !(step(6), x);
}
function guards(x) {
  if (step(7), x) return;
  console.log("guarded", x);
}
function keeps(x, y) {
  if (!(step(8), x + y)) console.log("sum", x);
  if (!(step(9), !(x || y))) console.log("both", x);
  if (y) return;
  if (-(step(10), x)) console.log("joined", x);
}
function branches(c, x) {
  if (c) {
    if (-(step(11), x)) console.log("then", x); else console.log("else", x);
  } else console.log("other", x);
  if (c) return 1;
  return -(step(12), x);
}
function anded(t, a, b) {
  if (t) return;
  if (!(a == 1 && b == 2)) console.log("anded", a, b);
}
function either(t, a, b) {
  if (t) return;
  if (!(a == 1 || b == 2)) console.log("either", a, b);
}
function lone(x) {
  if (step(13), x + 1) {} else console.log("lone", x);
  while (-(step(14), x)) x = 0;
  return -(step(15), x);
}
function negates(x) {
  return !(step(16), !x);
}
function thrower(x) {
  throw -(step(17), x);
}
for (const x of [0, 1, 2]) {
  tests(x);
  console.log(exits(x));
  guards(x);
  keeps(x, x - 1);
  console.log(branches(x === 1, x));
  anded(x === 2, x, 2);
  either(x === 2, x, 2);
  console.log(lone(x), negates(x));
  try {
    thrower(x);
  } catch (error) {
    console.log("caught", error);
  }
}
```

## prints {"mode":"minify"}: code

```
function step(value){console.log("step",value);return value}function tests(x){if(!(step(1),x))console.log("not",x);if(-(step(2),x))console.log("minus",x);while(!(step(3),x))x=1;if(step(4),x){}else console.log("else",x)}function exits(x){if(x>1)return-(step(5),x);return!(step(6),x)}function guards(x){if(step(7),x)return;console.log("guarded",x)}function keeps(x,y){if(!(step(8),x+y))console.log("sum",x);if(!(step(9),!(x||y)))console.log("both",x);if(y)return;if(-(step(10),x))console.log("joined",x)}function branches(c,x){if(c){if(-(step(11),x))console.log("then",x);else console.log("else",x)}else console.log("other",x);if(c)return 1;return-(step(12),x)}function anded(t,a,b){if(t)return;if(!(a==1&&b==2))console.log("anded",a,b)}function either(t,a,b){if(t)return;if(!(a==1||b==2))console.log("either",a,b)}function lone(x){if(step(13),x+1){}else console.log("lone",x);while(-(step(14),x))x=0;return-(step(15),x)}function negates(x){return!(step(16),!x)}function thrower(x){throw-(step(17),x)}for(const x of[0,1,2]){tests(x);console.log(exits(x));guards(x);keeps(x,x-1);console.log(branches(x===1,x));anded(x===2,x,2);either(x===2,x,2);console.log(lone(x),negates(x));try{thrower(x)}catch(error){console.log("caught",error)}}
```

## prints {"mode":"copy"}: code

```
function step(value) {
	console.log("step", value);
	return value;
}
function tests(x) {
	if (!(step(1), x)) console.log("not", x);
	if (-(step(2), x)) console.log("minus", x);
	while (!(step(3), x)) x = 1;
	if ((step(4), x)) {
	} else console.log("else", x);
}
function exits(x) {
	if (x > 1) return -(step(5), x);
	return !(step(6), x);
}
function guards(x) {
	if ((step(7), x)) return;
	console.log("guarded", x);
}
function keeps(x, y) {
	if (!(step(8), x + y)) console.log("sum", x);
	if (!(step(9), !(x || y))) console.log("both", x);
	if (y) return;
	if (-(step(10), x)) console.log("joined", x);
}
function branches(c, x) {
	if (c) {
		if (-(step(11), x)) console.log("then", x);
		else console.log("else", x);
	} else console.log("other", x);
	if (c) return 1;
	return -(step(12), x);
}
function anded(t, a, b) {
	if (t) return;
	if (!(a == 1 && b == 2)) console.log("anded", a, b);
}
function either(t, a, b) {
	if (t) return;
	if (!(a == 1 || b == 2)) console.log("either", a, b);
}
function lone(x) {
	if ((step(13), x + 1)) {
	} else console.log("lone", x);
	while (-(step(14), x)) x = 0;
	return -(step(15), x);
}
function negates(x) {
	return !(step(16), !x);
}
function thrower(x) {
	throw -(step(17), x);
}
for (const x of [0, 1, 2]) {
	tests(x);
	console.log(exits(x));
	guards(x);
	keeps(x, x - 1);
	console.log(branches(x === 1, x));
	anded(x === 2, x, 2);
	either(x === 2, x, 2);
	console.log(lone(x), negates(x));
	try {
		thrower(x);
	} catch (error) {
		console.log("caught", error);
	}
}

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function step(value){return console.log("step",value),value}function tests(x){if(step(1),!x)console.log("not",x);if(step(2),-x)console.log("minus",x);for(;step(3),!x;)x=1;if(step(4),!x)console.log("else",x)}function exits(x){return x>1?-(step(5),x):!(step(6),x)}function guards(x){if(step(7),!x)console.log("guarded",x)}function keeps(x,y){if(!(step(8),x+y))console.log("sum",x);if(!(step(9),!x&&!y))console.log("both",x);if(!y&&-(step(10),x))console.log("joined",x)}function branches(c,x){return c?-(step(11),x)?console.log("then",x):console.log("else",x):console.log("other",x),c?1:-(step(12),x)}function anded(t,a,b){if(!t&&(a!=1||b!=2))console.log("anded",a,b)}function either(t,a,b){if(!t&&a!=1&&b!=2)console.log("either",a,b)}function lone(x){if(!(step(13),x+1))console.log("lone",x);for(;step(14),-x;)x=0;return step(15),-x}function negates(x){return!(step(16),!x)}function thrower(x){throw step(17),-x}for(let x of[0,1,2]){tests(x),console.log(exits(x)),guards(x),keeps(x,x-1),console.log(branches(x===1,x)),anded(x===2,x,2),either(x===2,x,2),console.log(lone(x),negates(x));try{thrower(x)}catch(error){console.log("caught",error)}}
```
