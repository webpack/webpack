## tokenizes: tokens

```
name[0,7] .[7,8] name[8,13] =[14,15] string[16,22|17,21]="keep" ;[22,23] name[24,31] .[31,32] name[32,43] =[44,45] function[46,54] ([55,56] )[56,57] {[58,59] name[60,67] .[67,68] name[68,71] ([71,72] string[72,78|73,77]="read" )[78,79] ;[79,80] return[81,87] name[88,95] .[95,96] name[96,101] ;[101,102] }[103,104] ;[104,105] name[106,113] .[113,114] name[114,126] =[127,128] function[129,137] ([138,139] name[139,144] ,[144,145] name[146,150] )[150,151] {[152,153] try[155,158] {[159,160] name[161,168] .[168,169] name[169,172] ([172,173] name[173,178] ,[178,179] name[180,184] ([184,185] )[185,186] )[186,187] ;[187,188] }[189,190] catch[192,197] ([198,199] name[199,204] )[204,205] {[206,207] name[208,215] .[215,216] name[216,219] ([219,220] name[220,225] ,[225,226] name[227,232] .[232,233] name[233,237] )[237,238] ;[238,239] }[240,241] }[242,243] ;[243,244] name[245,252] .[252,253] name[253,265] ([265,266] string[266,282|267,281]="object effects" ,[282,283] function[284,292] ([293,294] )[294,295] {[296,297] name[299,302] name[303,308] =[309,310] name[311,318] .[318,319] name[319,330] ([330,331] )[331,332] ;[332,333] name[335,338] name[339,345] =[346,347] {[348,349] name[350,354] :[354,355] name[356,363] .[363,364] name[364,367] ([367,368] name[368,373] )[373,374] }[375,376] ;[376,377] void[379,383] name[384,390] ;[390,391] return[393,399] num[400,401] ;[401,402] }[403,404] )[404,405] ;[405,406] name[407,414] .[414,415] name[415,427] ([427,428] string[428,443|429,442]="array effects" ,[443,444] function[445,453] ([454,455] )[455,456] {[457,458] name[460,463] name[464,469] =[470,471] name[472,479] .[479,480] name[480,491] ([491,492] )[492,493] ;[493,494] name[496,499] name[500,505] =[506,507] [[508,509] name[509,516] .[516,517] name[517,520] ([520,521] name[521,526] )[526,527] ][527,528] ;[528,529] void[531,535] name[536,541] ;[541,542] return[544,550] num[551,552] ;[552,553] }[554,555] )[555,556] ;[556,557] name[558,565] .[565,566] name[566,578] ([578,579] string[579,591|580,590]="still read" ,[591,592] function[593,601] ([602,603] )[603,604] {[605,606] name[608,611] name[612,617] =[618,619] name[620,627] .[627,628] name[628,639] ([639,640] )[640,641] ;[641,642] name[644,647] name[648,654] =[655,656] {[657,658] [[659,660] `[660,661] template[661,661] ${[661,663] name[663,668] }[668,669] template[669,673] `[673,674] ][674,675] :[675,676] num[677,678] }[679,680] ;[680,681] void[683,687] name[688,694] ;[694,695] name[697,704] .[704,705] name[705,708] ([708,709] string[709,719|710,718]="retained" ,[719,720] name[721,726] )[726,727] ;[727,728] return[730,736] num[737,738] ;[738,739] }[740,741] )[741,742] ;[742,743] name[744,751] .[751,752] name[752,764] ([764,765] string[765,773|766,772]="nested" ,[773,774] function[775,783] ([784,785] )[785,786] {[787,788] name[790,793] name[794,799] =[800,801] name[802,809] .[809,810] name[810,821] ([821,822] )[822,823] ;[823,824] name[826,829] name[830,835] =[836,837] [[838,839] name[839,844] ][844,845] ;[845,846] name[848,851] name[852,858] =[859,860] {[861,862] name[863,867] :[867,868] name[869,874] }[875,876] ;[876,877] void[879,883] name[884,890] ;[890,891] return[893,899] num[900,901] ;[901,902] }[903,904] )[904,905] ;[905,906] name[907,914] .[914,915] name[915,927] ([927,928] string[928,950|929,949]="surviving null check" ,[950,951] function[952,960] ([961,962] )[962,963] {[964,965] name[967,970] name[971,976] =[977,978] name[979,986] .[986,987] name[987,998] ([998,999] )[999,1000] ;[1000,1001] name[1003,1006] name[1007,1013] =[1014,1015] {[1016,1017] name[1018,1022] :[1022,1023] name[1024,1029] }[1030,1031] ;[1031,1032] return[1034,1040] ([1041,1042] name[1042,1048] ==/!=/===/!==[1049,1051] null[1052,1056] ?[1057,1058] {[1059,1060] name[1061,1065] :[1065,1066] string[1067,1076|1068,1075]="missing" }[1077,1078] :[1079,1080] name[1081,1087] )[1087,1088] .[1088,1089] name[1089,1093] ;[1093,1094] }[1095,1096] )[1096,1097] ;[1097,1098] name[1099,1106] .[1106,1107] name[1107,1119] ([1119,1120] string[1120,1140|1121,1139]="removed null check" ,[1140,1141] function[1142,1150] ([1151,1152] )[1152,1153] {[1154,1155] name[1157,1160] name[1161,1166] =[1167,1168] name[1169,1176] .[1176,1177] name[1177,1188] ([1188,1189] )[1189,1190] ;[1190,1191] name[1193,1196] name[1197,1203] =[1204,1205] {[1206,1207] name[1208,1212] :[1212,1213] name[1214,1219] }[1220,1221] ;[1221,1222] name[1224,1230] ==/!=/===/!==[1231,1233] null[1234,1238] &&[1239,1241] name[1242,1248] ;[1248,1249] return[1251,1257] num[1258,1259] ;[1259,1260] }[1261,1262] )[1262,1263] ;[1263,1264] name[1265,1272] .[1272,1273] name[1273,1285] ([1285,1286] string[1286,1303|1287,1302]="escaping method" ,[1303,1304] function[1305,1313] ([1314,1315] )[1315,1316] {[1317,1318] name[1320,1323] name[1324,1329] =[1330,1331] name[1332,1339] .[1339,1340] name[1340,1351] ([1351,1352] )[1352,1353] ;[1353,1354] name[1356,1359] name[1360,1366] =[1367,1368] {[1369,1370] name[1371,1377] :[1377,1378] function[1379,1387] ([1388,1389] )[1389,1390] {[1391,1392] return[1393,1399] name[1400,1405] ;[1405,1406] }[1407,1408] }[1409,1410] ;[1410,1411] name[1413,1420] .[1420,1421] name[1421,1433] =[1434,1435] name[1436,1442] .[1442,1443] name[1443,1449] ;[1449,1450] return[1452,1458] num[1459,1460] ;[1460,1461] }[1462,1463] )[1463,1464] ;[1464,1465] name[1466,1473] .[1473,1474] name[1474,1477] ([1477,1478] string[1478,1485|1479,1484]="saved" ,[1485,1486] name[1487,1494] .[1494,1495] name[1495,1507] ([1507,1508] )[1508,1509] )[1509,1510] ;[1510,1511] name[1512,1519] .[1519,1520] name[1520,1532] ([1532,1533] string[1533,1548|1534,1547]="unused getter" ,[1548,1549] function[1550,1558] ([1559,1560] )[1560,1561] {[1562,1563] name[1565,1568] name[1569,1574] =[1575,1576] name[1577,1584] .[1584,1585] name[1585,1596] ([1596,1597] )[1597,1598] ;[1598,1599] name[1601,1604] name[1605,1611] =[1612,1613] {[1614,1615] name[1616,1619] name[1620,1624] ([1624,1625] )[1625,1626] {[1627,1628] name[1629,1636] .[1636,1637] name[1637,1640] ([1640,1641] string[1641,1649|1642,1648]="getter" ,[1649,1650] name[1651,1656] )[1656,1657] ;[1657,1658] return[1659,1665] name[1666,1671] ;[1671,1672] }[1673,1674] }[1675,1676] ;[1676,1677] void[1679,1683] name[1684,1690] ;[1690,1691] return[1693,1699] num[1700,1701] ;[1701,1702] }[1703,1704] )[1704,1705] ;[1705,1706] name[1707,1714] .[1714,1715] name[1715,1727] ([1727,1728] string[1728,1736|1729,1735]="pinned" ,[1736,1737] function[1738,1746] ([1747,1748] )[1748,1749] {[1750,1751] name[1753,1756] name[1757,1762] =[1763,1764] string[1765,1773|1766,1772]="pinned" ;[1773,1774] name[1776,1779] name[1780,1786] =[1787,1788] {[1789,1790] [[1791,1792] `[1792,1793] template[1793,1793] ${[1793,1795] name[1795,1800] }[1800,1801] template[1801,1805] `[1805,1806] ][1806,1807] :[1807,1808] num[1809,1810] }[1811,1812] ;[1812,1813] void[1815,1819] name[1820,1826] ;[1826,1827] return[1829,1835] name[1836,1840] ([1840,1841] string[1841,1848|1842,1847]="value" )[1848,1849] ;[1849,1850] }[1851,1852] )[1852,1853] ;[1853,1854] delete[1855,1861] name[1862,1869] .[1869,1870] name[1870,1882] ;[1882,1883] delete[1884,1890] name[1891,1898] .[1898,1899] name[1899,1911] ;[1911,1912] delete[1913,1919] name[1920,1927] .[1927,1928] name[1928,1939] ;[1939,1940] delete[1941,1947] name[1948,1955] .[1955,1956] name[1956,1961] ;[1961,1962] end=1963
```

## parses: tree

```
Program[0,1963] sourceType="module"
  body[0]: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,22] operator="="
      left: MemberExpression[0,13]
        object: Identifier[0,7] name="console"
        property: Identifier[8,13] name="value"
      right: Literal[16,22] value="keep" raw="\"keep\""
  body[1]: ExpressionStatement[24,105]
    expression: AssignmentExpression[24,104] operator="="
      left: MemberExpression[24,43]
        object: Identifier[24,31] name="console"
        property: Identifier[32,43] name="readLiteral"
      right: FunctionExpression[46,104]
        body: BlockStatement[58,104]
          body[0]: ExpressionStatement[60,80]
            expression: CallExpression[60,79]
              callee: MemberExpression[60,71]
                object: Identifier[60,67] name="console"
                property: Identifier[68,71] name="log"
              arguments: Literal[72,78] value="read" raw="\"read\""
          body[1]: ReturnStatement[81,102]
            argument: MemberExpression[88,101]
              object: Identifier[88,95] name="console"
              property: Identifier[96,101] name="value"
  body[2]: ExpressionStatement[106,244]
    expression: AssignmentExpression[106,243] operator="="
      left: MemberExpression[106,126]
        object: Identifier[106,113] name="console"
        property: Identifier[114,126] name="checkLiteral"
      right: FunctionExpression[129,243]
        params[0]: Identifier[139,144] name="label"
        params[1]: Identifier[146,150] name="make"
        body: BlockStatement[152,243]
          body: TryStatement[155,241]
            block: BlockStatement[159,190]
              body: ExpressionStatement[161,188]
                expression: CallExpression[161,187]
                  callee: MemberExpression[161,172]
                    object: Identifier[161,168] name="console"
                    property: Identifier[169,172] name="log"
                  arguments[0]: Identifier[173,178] name="label"
                  arguments[1]: CallExpression[180,186]
                    callee: Identifier[180,184] name="make"
            handler: CatchClause[192,241]
              param: Identifier[199,204] name="error"
              body: BlockStatement[206,241]
                body: ExpressionStatement[208,239]
                  expression: CallExpression[208,238]
                    callee: MemberExpression[208,219]
                      object: Identifier[208,215] name="console"
                      property: Identifier[216,219] name="log"
                    arguments[0]: Identifier[220,225] name="label"
                    arguments[1]: MemberExpression[227,237]
                      object: Identifier[227,232] name="error"
                      property: Identifier[233,237] name="name"
  body[3]: ExpressionStatement[245,406]
    expression: CallExpression[245,405]
      callee: MemberExpression[245,265]
        object: Identifier[245,252] name="console"
        property: Identifier[253,265] name="checkLiteral"
      arguments[0]: Literal[266,282] value="object effects" raw="\"object effects\""
      arguments[1]: FunctionExpression[284,404]
        body: BlockStatement[296,404]
          body[0]: VariableDeclaration[299,333] kind="let"
            declarations: VariableDeclarator[303,332]
              id: Identifier[303,308] name="value"
              init: CallExpression[311,332]
                callee: MemberExpression[311,330]
                  object: Identifier[311,318] name="console"
                  property: Identifier[319,330] name="readLiteral"
          body[1]: VariableDeclaration[335,377] kind="let"
            declarations: VariableDeclarator[339,376]
              id: Identifier[339,345] name="object"
              init: ObjectExpression[348,376]
                properties: Property[350,374] kind="init"
                  key: Identifier[350,354] name="item"
                  value: CallExpression[356,374]
                    callee: MemberExpression[356,367]
                      object: Identifier[356,363] name="console"
                      property: Identifier[364,367] name="log"
                    arguments: Identifier[368,373] name="value"
          body[2]: ExpressionStatement[379,391]
            expression: UnaryExpression[379,390] prefix operator="void"
              argument: Identifier[384,390] name="object"
          body[3]: ReturnStatement[393,402]
            argument: Literal[400,401] value=1 raw="1"
  body[4]: ExpressionStatement[407,557]
    expression: CallExpression[407,556]
      callee: MemberExpression[407,427]
        object: Identifier[407,414] name="console"
        property: Identifier[415,427] name="checkLiteral"
      arguments[0]: Literal[428,443] value="array effects" raw="\"array effects\""
      arguments[1]: FunctionExpression[445,555]
        body: BlockStatement[457,555]
          body[0]: VariableDeclaration[460,494] kind="let"
            declarations: VariableDeclarator[464,493]
              id: Identifier[464,469] name="value"
              init: CallExpression[472,493]
                callee: MemberExpression[472,491]
                  object: Identifier[472,479] name="console"
                  property: Identifier[480,491] name="readLiteral"
          body[1]: VariableDeclaration[496,529] kind="let"
            declarations: VariableDeclarator[500,528]
              id: Identifier[500,505] name="array"
              init: ArrayExpression[508,528]
                elements: CallExpression[509,527]
                  callee: MemberExpression[509,520]
                    object: Identifier[509,516] name="console"
                    property: Identifier[517,520] name="log"
                  arguments: Identifier[521,526] name="value"
          body[2]: ExpressionStatement[531,542]
            expression: UnaryExpression[531,541] prefix operator="void"
              argument: Identifier[536,541] name="array"
          body[3]: ReturnStatement[544,553]
            argument: Literal[551,552] value=2 raw="2"
  body[5]: ExpressionStatement[558,743]
    expression: CallExpression[558,742]
      callee: MemberExpression[558,578]
        object: Identifier[558,565] name="console"
        property: Identifier[566,578] name="checkLiteral"
      arguments[0]: Literal[579,591] value="still read" raw="\"still read\""
      arguments[1]: FunctionExpression[593,741]
        body: BlockStatement[605,741]
          body[0]: VariableDeclaration[608,642] kind="let"
            declarations: VariableDeclarator[612,641]
              id: Identifier[612,617] name="value"
              init: CallExpression[620,641]
                callee: MemberExpression[620,639]
                  object: Identifier[620,627] name="console"
                  property: Identifier[628,639] name="readLiteral"
          body[1]: VariableDeclaration[644,681] kind="let"
            declarations: VariableDeclarator[648,680]
              id: Identifier[648,654] name="object"
              init: ObjectExpression[657,680]
                properties: Property[659,678] computed kind="init"
                  key: TemplateLiteral[660,674]
                    quasis[0]: TemplateElement[661,661] value={"raw":"","cooked":""}
                    quasis[1]: TemplateElement[669,673] value={"raw":"_key","cooked":"_key"} tail
                    expressions: Identifier[663,668] name="value"
                  value: Literal[677,678] value=0 raw="0"
          body[2]: ExpressionStatement[683,695]
            expression: UnaryExpression[683,694] prefix operator="void"
              argument: Identifier[688,694] name="object"
          body[3]: ExpressionStatement[697,728]
            expression: CallExpression[697,727]
              callee: MemberExpression[697,708]
                object: Identifier[697,704] name="console"
                property: Identifier[705,708] name="log"
              arguments[0]: Literal[709,719] value="retained" raw="\"retained\""
              arguments[1]: Identifier[721,726] name="value"
          body[4]: ReturnStatement[730,739]
            argument: Literal[737,738] value=3 raw="3"
  body[6]: ExpressionStatement[744,906]
    expression: CallExpression[744,905]
      callee: MemberExpression[744,764]
        object: Identifier[744,751] name="console"
        property: Identifier[752,764] name="checkLiteral"
      arguments[0]: Literal[765,773] value="nested" raw="\"nested\""
      arguments[1]: FunctionExpression[775,904]
        body: BlockStatement[787,904]
          body[0]: VariableDeclaration[790,824] kind="let"
            declarations: VariableDeclarator[794,823]
              id: Identifier[794,799] name="value"
              init: CallExpression[802,823]
                callee: MemberExpression[802,821]
                  object: Identifier[802,809] name="console"
                  property: Identifier[810,821] name="readLiteral"
          body[1]: VariableDeclaration[826,846] kind="let"
            declarations: VariableDeclarator[830,845]
              id: Identifier[830,835] name="array"
              init: ArrayExpression[838,845]
                elements: Identifier[839,844] name="value"
          body[2]: VariableDeclaration[848,877] kind="let"
            declarations: VariableDeclarator[852,876]
              id: Identifier[852,858] name="object"
              init: ObjectExpression[861,876]
                properties: Property[863,874] kind="init"
                  key: Identifier[863,867] name="item"
                  value: Identifier[869,874] name="array"
          body[3]: ExpressionStatement[879,891]
            expression: UnaryExpression[879,890] prefix operator="void"
              argument: Identifier[884,890] name="object"
          body[4]: ReturnStatement[893,902]
            argument: Literal[900,901] value=4 raw="4"
  body[7]: ExpressionStatement[907,1098]
    expression: CallExpression[907,1097]
      callee: MemberExpression[907,927]
        object: Identifier[907,914] name="console"
        property: Identifier[915,927] name="checkLiteral"
      arguments[0]: Literal[928,950] value="surviving null check" raw="\"surviving null check\""
      arguments[1]: FunctionExpression[952,1096]
        body: BlockStatement[964,1096]
          body[0]: VariableDeclaration[967,1001] kind="let"
            declarations: VariableDeclarator[971,1000]
              id: Identifier[971,976] name="value"
              init: CallExpression[979,1000]
                callee: MemberExpression[979,998]
                  object: Identifier[979,986] name="console"
                  property: Identifier[987,998] name="readLiteral"
          body[1]: VariableDeclaration[1003,1032] kind="let"
            declarations: VariableDeclarator[1007,1031]
              id: Identifier[1007,1013] name="object"
              init: ObjectExpression[1016,1031]
                properties: Property[1018,1029] kind="init"
                  key: Identifier[1018,1022] name="item"
                  value: Identifier[1024,1029] name="value"
          body[2]: ReturnStatement[1034,1094]
            argument: MemberExpression[1041,1093]
              object: ConditionalExpression[1042,1087]
                test: BinaryExpression[1042,1056] operator="=="
                  left: Identifier[1042,1048] name="object"
                  right: Literal[1052,1056] raw="null"
                consequent: ObjectExpression[1059,1078]
                  properties: Property[1061,1076] kind="init"
                    key: Identifier[1061,1065] name="item"
                    value: Literal[1067,1076] value="missing" raw="\"missing\""
                alternate: Identifier[1081,1087] name="object"
              property: Identifier[1089,1093] name="item"
  body[8]: ExpressionStatement[1099,1264]
    expression: CallExpression[1099,1263]
      callee: MemberExpression[1099,1119]
        object: Identifier[1099,1106] name="console"
        property: Identifier[1107,1119] name="checkLiteral"
      arguments[0]: Literal[1120,1140] value="removed null check" raw="\"removed null check\""
      arguments[1]: FunctionExpression[1142,1262]
        body: BlockStatement[1154,1262]
          body[0]: VariableDeclaration[1157,1191] kind="let"
            declarations: VariableDeclarator[1161,1190]
              id: Identifier[1161,1166] name="value"
              init: CallExpression[1169,1190]
                callee: MemberExpression[1169,1188]
                  object: Identifier[1169,1176] name="console"
                  property: Identifier[1177,1188] name="readLiteral"
          body[1]: VariableDeclaration[1193,1222] kind="let"
            declarations: VariableDeclarator[1197,1221]
              id: Identifier[1197,1203] name="object"
              init: ObjectExpression[1206,1221]
                properties: Property[1208,1219] kind="init"
                  key: Identifier[1208,1212] name="item"
                  value: Identifier[1214,1219] name="value"
          body[2]: ExpressionStatement[1224,1249]
            expression: LogicalExpression[1224,1248] operator="&&"
              left: BinaryExpression[1224,1238] operator="!="
                left: Identifier[1224,1230] name="object"
                right: Literal[1234,1238] raw="null"
              right: Identifier[1242,1248] name="object"
          body[3]: ReturnStatement[1251,1260]
            argument: Literal[1258,1259] value=5 raw="5"
  body[9]: ExpressionStatement[1265,1465]
    expression: CallExpression[1265,1464]
      callee: MemberExpression[1265,1285]
        object: Identifier[1265,1272] name="console"
        property: Identifier[1273,1285] name="checkLiteral"
      arguments[0]: Literal[1286,1303] value="escaping method" raw="\"escaping method\""
      arguments[1]: FunctionExpression[1305,1463]
        body: BlockStatement[1317,1463]
          body[0]: VariableDeclaration[1320,1354] kind="let"
            declarations: VariableDeclarator[1324,1353]
              id: Identifier[1324,1329] name="value"
              init: CallExpression[1332,1353]
                callee: MemberExpression[1332,1351]
                  object: Identifier[1332,1339] name="console"
                  property: Identifier[1340,1351] name="readLiteral"
          body[1]: VariableDeclaration[1356,1411] kind="let"
            declarations: VariableDeclarator[1360,1410]
              id: Identifier[1360,1366] name="object"
              init: ObjectExpression[1369,1410]
                properties: Property[1371,1408] kind="init"
                  key: Identifier[1371,1377] name="method"
                  value: FunctionExpression[1379,1408]
                    body: BlockStatement[1391,1408]
                      body: ReturnStatement[1393,1406]
                        argument: Identifier[1400,1405] name="value"
          body[2]: ExpressionStatement[1413,1450]
            expression: AssignmentExpression[1413,1449] operator="="
              left: MemberExpression[1413,1433]
                object: Identifier[1413,1420] name="console"
                property: Identifier[1421,1433] name="savedLiteral"
              right: MemberExpression[1436,1449]
                object: Identifier[1436,1442] name="object"
                property: Identifier[1443,1449] name="method"
          body[3]: ReturnStatement[1452,1461]
            argument: Literal[1459,1460] value=6 raw="6"
  body[10]: ExpressionStatement[1466,1511]
    expression: CallExpression[1466,1510]
      callee: MemberExpression[1466,1477]
        object: Identifier[1466,1473] name="console"
        property: Identifier[1474,1477] name="log"
      arguments[0]: Literal[1478,1485] value="saved" raw="\"saved\""
      arguments[1]: CallExpression[1487,1509]
        callee: MemberExpression[1487,1507]
          object: Identifier[1487,1494] name="console"
          property: Identifier[1495,1507] name="savedLiteral"
  body[11]: ExpressionStatement[1512,1706]
    expression: CallExpression[1512,1705]
      callee: MemberExpression[1512,1532]
        object: Identifier[1512,1519] name="console"
        property: Identifier[1520,1532] name="checkLiteral"
      arguments[0]: Literal[1533,1548] value="unused getter" raw="\"unused getter\""
      arguments[1]: FunctionExpression[1550,1704]
        body: BlockStatement[1562,1704]
          body[0]: VariableDeclaration[1565,1599] kind="let"
            declarations: VariableDeclarator[1569,1598]
              id: Identifier[1569,1574] name="value"
              init: CallExpression[1577,1598]
                callee: MemberExpression[1577,1596]
                  object: Identifier[1577,1584] name="console"
                  property: Identifier[1585,1596] name="readLiteral"
          body[1]: VariableDeclaration[1601,1677] kind="let"
            declarations: VariableDeclarator[1605,1676]
              id: Identifier[1605,1611] name="object"
              init: ObjectExpression[1614,1676]
                properties: Property[1616,1674] kind="get"
                  key: Identifier[1620,1624] name="item"
                  value: FunctionExpression[1624,1674]
                    body: BlockStatement[1627,1674]
                      body[0]: ExpressionStatement[1629,1658]
                        expression: CallExpression[1629,1657]
                          callee: MemberExpression[1629,1640]
                            object: Identifier[1629,1636] name="console"
                            property: Identifier[1637,1640] name="log"
                          arguments[0]: Literal[1641,1649] value="getter" raw="\"getter\""
                          arguments[1]: Identifier[1651,1656] name="value"
                      body[1]: ReturnStatement[1659,1672]
                        argument: Identifier[1666,1671] name="value"
          body[2]: ExpressionStatement[1679,1691]
            expression: UnaryExpression[1679,1690] prefix operator="void"
              argument: Identifier[1684,1690] name="object"
          body[3]: ReturnStatement[1693,1702]
            argument: Literal[1700,1701] value=7 raw="7"
  body[12]: ExpressionStatement[1707,1854]
    expression: CallExpression[1707,1853]
      callee: MemberExpression[1707,1727]
        object: Identifier[1707,1714] name="console"
        property: Identifier[1715,1727] name="checkLiteral"
      arguments[0]: Literal[1728,1736] value="pinned" raw="\"pinned\""
      arguments[1]: FunctionExpression[1738,1852]
        body: BlockStatement[1750,1852]
          body[0]: VariableDeclaration[1753,1774] kind="let"
            declarations: VariableDeclarator[1757,1773]
              id: Identifier[1757,1762] name="value"
              init: Literal[1765,1773] value="pinned" raw="\"pinned\""
          body[1]: VariableDeclaration[1776,1813] kind="let"
            declarations: VariableDeclarator[1780,1812]
              id: Identifier[1780,1786] name="object"
              init: ObjectExpression[1789,1812]
                properties: Property[1791,1810] computed kind="init"
                  key: TemplateLiteral[1792,1806]
                    quasis[0]: TemplateElement[1793,1793] value={"raw":"","cooked":""}
                    quasis[1]: TemplateElement[1801,1805] value={"raw":"_key","cooked":"_key"} tail
                    expressions: Identifier[1795,1800] name="value"
                  value: Literal[1809,1810] value=0 raw="0"
          body[2]: ExpressionStatement[1815,1827]
            expression: UnaryExpression[1815,1826] prefix operator="void"
              argument: Identifier[1820,1826] name="object"
          body[3]: ReturnStatement[1829,1850]
            argument: CallExpression[1836,1849]
              callee: Identifier[1836,1840] name="eval"
              arguments: Literal[1841,1848] value="value" raw="\"value\""
  body[13]: ExpressionStatement[1855,1883]
    expression: UnaryExpression[1855,1882] prefix operator="delete"
      argument: MemberExpression[1862,1882]
        object: Identifier[1862,1869] name="console"
        property: Identifier[1870,1882] name="savedLiteral"
  body[14]: ExpressionStatement[1884,1912]
    expression: UnaryExpression[1884,1911] prefix operator="delete"
      argument: MemberExpression[1891,1911]
        object: Identifier[1891,1898] name="console"
        property: Identifier[1899,1911] name="checkLiteral"
  body[15]: ExpressionStatement[1913,1940]
    expression: UnaryExpression[1913,1939] prefix operator="delete"
      argument: MemberExpression[1920,1939]
        object: Identifier[1920,1927] name="console"
        property: Identifier[1928,1939] name="readLiteral"
  body[16]: ExpressionStatement[1941,1962]
    expression: UnaryExpression[1941,1961] prefix operator="delete"
      argument: MemberExpression[1948,1961]
        object: Identifier[1948,1955] name="console"
        property: Identifier[1956,1961] name="value"
```

## prints {"mode":"beautify"}: code

```
console.value = "keep";
console.readLiteral =
  function() {
    console.log("read");
    return console.value;
  };
console.checkLiteral =
  function(label, make) {
    try {
      console.log(label, make());
    } catch (error) {
      console.log(label, error.name);
    }
  };
console.checkLiteral(
  "object effects",
  function() {
    let value = console.readLiteral();
    let object = { item: console.log(value) };
    void object;
    return 1;
  }
);
console.checkLiteral(
  "array effects",
  function() {
    let value = console.readLiteral();
    let array = [console.log(value)];
    void array;
    return 2;
  }
);
console.checkLiteral(
  "still read",
  function() {
    let value = console.readLiteral();
    let object = { [`${value}_key`]: 0 };
    void object;
    console.log("retained", value);
    return 3;
  }
);
console.checkLiteral(
  "nested",
  function() {
    let value = console.readLiteral();
    let array = [value];
    let object = { item: array };
    void object;
    return 4;
  }
);
console.checkLiteral(
  "surviving null check",
  function() {
    let value = console.readLiteral();
    let object = { item: value };
    return (object == null ? { item: "missing" } : object).item;
  }
);
console.checkLiteral(
  "removed null check",
  function() {
    let value = console.readLiteral();
    let object = { item: value };
    object != null && object;
    return 5;
  }
);
console.checkLiteral(
  "escaping method",
  function() {
    let value = console.readLiteral();
    let object =
      {
        method: function() {
          return value;
        }
      };
    console.savedLiteral = object.method;
    return 6;
  }
);
console.log("saved", console.savedLiteral());
console.checkLiteral(
  "unused getter",
  function() {
    let value = console.readLiteral();
    let object =
      {
        get item() {
          console.log("getter", value);
          return value;
        }
      };
    void object;
    return 7;
  }
);
console.checkLiteral(
  "pinned",
  function() {
    let value = "pinned";
    let object = { [`${value}_key`]: 0 };
    void object;
    return eval("value");
  }
);
delete console.savedLiteral;
delete console.checkLiteral;
delete console.readLiteral;
delete console.value;
```

## prints {"mode":"minify"}: code

```
console.value="keep";console.readLiteral=function(){console.log("read");return console.value};console.checkLiteral=function(label,make){try{console.log(label,make())}catch(error){console.log(label,error.name)}};console.checkLiteral("object effects",function(){let value=console.readLiteral();let object={item:console.log(value)};void object;return 1});console.checkLiteral("array effects",function(){let value=console.readLiteral();let array=[console.log(value)];void array;return 2});console.checkLiteral("still read",function(){let value=console.readLiteral();let object={[`${value}_key`]:0};void object;console.log("retained",value);return 3});console.checkLiteral("nested",function(){let value=console.readLiteral();let array=[value];let object={item:array};void object;return 4});console.checkLiteral("surviving null check",function(){let value=console.readLiteral();let object={item:value};return(object==null?{item:"missing"}:object).item});console.checkLiteral("removed null check",function(){let value=console.readLiteral();let object={item:value};object!=null&&object;return 5});console.checkLiteral("escaping method",function(){let value=console.readLiteral();let object={method:function(){return value}};console.savedLiteral=object.method;return 6});console.log("saved",console.savedLiteral());console.checkLiteral("unused getter",function(){let value=console.readLiteral();let object={get item(){console.log("getter",value);return value}};void object;return 7});console.checkLiteral("pinned",function(){let value="pinned";let object={[`${value}_key`]:0};void object;return eval("value")});delete console.savedLiteral;delete console.checkLiteral;delete console.readLiteral;delete console.value;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.value="keep",console.readLiteral=function(){return console.log("read"),console.value},console.checkLiteral=function(label,make){try{console.log(label,make())}catch(error){console.log(label,error.name)}},console.checkLiteral("object effects",function(){let value=console.readLiteral();({item:console.log(value)});return 1}),console.checkLiteral("array effects",function(){let value=console.readLiteral();return[console.log(value)],2}),console.checkLiteral("still read",function(){let value=console.readLiteral();({[`${value}_key`]:0});return console.log("retained",value),3}),console.checkLiteral("nested",function(){({item:[console.readLiteral()]});return 4}),console.checkLiteral("surviving null check",function(){let object={item:console.readLiteral()};return object.item}),console.checkLiteral("removed null check",function(){return console.readLiteral(),5}),console.checkLiteral("escaping method",function(){let value=console.readLiteral();return console.savedLiteral={method:function(){return value}}.method,6}),console.log("saved",console.savedLiteral()),console.checkLiteral("unused getter",function(){return console.readLiteral(),7}),console.checkLiteral("pinned",function(){let value="pinned",object={[`${value}_key`]:0};return eval("value")}),delete console.savedLiteral,delete console.checkLiteral,delete console.readLiteral,delete console.value;
```

## prints {"mode":"copy"}: code

```
console.value = "keep";
console.readLiteral = function () { console.log("read"); return console.value; };
console.checkLiteral = function (label, make) {
	try { console.log(label, make()); }
	catch (error) { console.log(label, error.name); }
};
console.checkLiteral("object effects", function () {
	let value = console.readLiteral();
	let object = { item: console.log(value) };
	void object;
	return 1;
});
console.checkLiteral("array effects", function () {
	let value = console.readLiteral();
	let array = [console.log(value)];
	void array;
	return 2;
});
console.checkLiteral("still read", function () {
	let value = console.readLiteral();
	let object = { [`${value}_key`]: 0 };
	void object;
	console.log("retained", value);
	return 3;
});
console.checkLiteral("nested", function () {
	let value = console.readLiteral();
	let array = [value];
	let object = { item: array };
	void object;
	return 4;
});
console.checkLiteral("surviving null check", function () {
	let value = console.readLiteral();
	let object = { item: value };
	return (object == null ? { item: "missing" } : object).item;
});
console.checkLiteral("removed null check", function () {
	let value = console.readLiteral();
	let object = { item: value };
	object != null && object;
	return 5;
});
console.checkLiteral("escaping method", function () {
	let value = console.readLiteral();
	let object = { method: function () { return value; } };
	console.savedLiteral = object.method;
	return 6;
});
console.log("saved", console.savedLiteral());
console.checkLiteral("unused getter", function () {
	let value = console.readLiteral();
	let object = { get item() { console.log("getter", value); return value; } };
	void object;
	return 7;
});
console.checkLiteral("pinned", function () {
	let value = "pinned";
	let object = { [`${value}_key`]: 0 };
	void object;
	return eval("value");
});
delete console.savedLiteral;
delete console.checkLiteral;
delete console.readLiteral;
delete console.value;

```
