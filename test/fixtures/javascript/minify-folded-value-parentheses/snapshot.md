## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[10,11] :[11,12] {[13,14] name[15,16] :[16,17] num[18,19] }[20,21] }[22,23] ;[23,24] function[25,33] name[34,35] ([35,36] )[36,37] {[38,39] this[41,45] .[45,46] name[46,47] =[48,49] num[50,51] ;[51,52] }[53,54] function[55,63] name[64,71] ([71,72] name[72,77] ,[77,78] name[79,82] )[82,83] {[84,85] try[87,90] {[91,92] name[95,102] .[102,103] name[103,106] ([106,107] name[107,112] ,[112,113] name[114,117] ([117,118] )[118,119] )[119,120] ;[120,121] }[123,124] catch[125,130] ([131,132] name[132,137] )[137,138] {[139,140] name[143,150] .[150,151] name[151,154] ([154,155] name[155,160] ,[160,161] string[162,169|163,168]="threw" ,[169,170] name[171,176] .[176,177] name[177,181] )[181,182] ;[182,183] }[185,186] }[187,188] name[190,197] ([197,198] string[198,215|199,214]="sequence member" ,[215,216] function[217,225] ([226,227] )[227,228] {[229,230] return[232,238] ([239,240] true[240,244] ,[244,245] name[246,255] )[255,256] .[256,257] name[257,258] ;[258,259] }[260,261] )[261,262] ;[262,263] name[264,271] ([271,272] string[272,291|273,290]="sequence computed" ,[291,292] function[293,301] ([302,303] )[303,304] {[305,306] return[308,314] delete[315,321] ([322,323] num[323,324] ,[324,325] name[326,335] )[335,336] [[336,337] num[337,338] ][338,339] ;[339,340] }[341,342] )[342,343] ;[343,344] name[345,352] ([352,353] string[353,372|354,371]="sequence infinity" ,[372,373] function[374,382] ([383,384] )[384,385] {[386,387] return[389,395] ([396,397] num[397,398] ,[398,399] name[400,408] )[408,409] [[409,410] num[410,411] ][411,412] ;[412,413] }[414,415] )[415,416] ;[416,417] name[418,425] ([425,426] string[426,452|427,451]="sequence optional member" ,[452,453] function[454,462] ([463,464] )[464,465] {[466,467] return[469,475] ([476,477] num[477,480] ,[480,481] name[482,490] )[490,491] ?.[491,493] name[493,494] ;[494,495] }[496,497] )[497,498] ;[498,499] name[500,507] ([507,508] string[508,522|509,521]="sequence new" ,[522,523] function[524,532] ([533,534] )[534,535] {[536,537] return[539,545] new[546,549] ([550,551] num[551,552] ,[552,553] name[554,563] )[563,564] ([564,565] )[565,566] ;[566,567] }[568,569] )[569,570] ;[570,571] name[572,579] ([579,580] string[580,602|581,601]="array element member" ,[602,603] function[604,612] ([613,614] )[614,615] {[616,617] return[619,625] [[626,627] ,[627,628] name[629,638] ][638,639] [[639,640] num[640,641] ][641,642] .[642,643] name[643,644] ;[644,645] }[646,647] )[647,648] ;[648,649] name[650,657] ([657,658] string[658,680|659,679]="array element nested" ,[680,681] function[682,690] ([691,692] )[692,693] {[694,695] return[697,703] [[704,705] [[705,706] name[706,715] ][715,716] ][716,717] [[717,718] num[718,719] ][719,720] [[720,721] num[721,722] ][722,723] .[723,724] name[724,725] ;[725,726] }[727,728] )[728,729] ;[729,730] name[731,738] ([738,739] string[739,761|740,760]="sequence member item" ,[761,762] function[763,771] ([772,773] )[773,774] {[775,776] return[778,784] ([785,786] num[786,787] ,[787,788] [[789,790] name[790,799] ][799,800] [[800,801] num[801,802] ][802,803] )[803,804] .[804,805] name[805,806] ;[806,807] }[808,809] )[809,810] ;[810,811] name[812,819] ([819,820] string[820,844|821,843]="sequence negative read" ,[844,845] function[846,854] ([855,856] )[856,857] {[858,859] var[861,864] name[865,866] =[867,868] +/-[869,870] num[870,871] ;[871,872] return[874,880] ([881,882] num[882,883] ,[883,884] name[885,886] )[886,887] .[887,888] name[888,889] ;[889,890] }[891,892] )[892,893] ;[893,894] name[895,902] ([902,903] string[903,924|904,923]="array negative read" ,[924,925] function[926,934] ([935,936] )[936,937] {[938,939] var[941,944] name[945,946] =[947,948] +/-[949,950] num[950,951] ;[951,952] name[954,961] ([961,962] string[965,992|966,991]="array negative read inner" ,[992,993] function[996,1004] ([1005,1006] name[1006,1007] )[1007,1008] {[1009,1010] return[1014,1020] name[1021,1022] ;[1022,1023] }[1026,1027] ,[1027,1028] name[1031,1032] ,[1032,1033] name[1036,1037] )[1039,1040] ;[1040,1041] return[1043,1049] [[1050,1051] name[1051,1052] ][1052,1053] [[1053,1054] num[1054,1055] ][1055,1056] .[1056,1057] name[1057,1058] ;[1058,1059] }[1060,1061] )[1061,1062] ;[1062,1063] name[1064,1071] ([1071,1072] string[1072,1095|1073,1094]="sequence boolean read" ,[1095,1096] function[1097,1105] ([1106,1107] )[1107,1108] {[1109,1110] var[1112,1115] name[1116,1117] =[1118,1119] true[1120,1124] ;[1124,1125] return[1127,1133] ([1134,1135] num[1135,1136] ,[1136,1137] name[1138,1139] )[1139,1140] .[1140,1141] name[1141,1142] ;[1142,1143] }[1144,1145] )[1145,1146] ;[1146,1147] name[1148,1155] ([1155,1156] string[1156,1183|1157,1182]="sequence conditional read" ,[1183,1184] function[1185,1193] ([1194,1195] )[1195,1196] {[1197,1198] var[1200,1203] name[1204,1205] =[1206,1207] name[1208,1209] .[1209,1210] name[1210,1211] ?[1212,1213] num[1214,1215] :[1216,1217] num[1218,1219] ;[1219,1220] return[1222,1228] ([1229,1230] num[1230,1231] ,[1231,1232] name[1233,1234] )[1234,1235] .[1235,1236] name[1236,1237] ;[1237,1238] }[1239,1240] )[1240,1241] ;[1241,1242] name[1243,1250] ([1250,1251] string[1251,1272|1252,1271]="sequence arrow read" ,[1272,1273] function[1274,1282] ([1283,1284] )[1284,1285] {[1286,1287] var[1289,1292] name[1293,1294] =[1295,1296] ([1297,1298] )[1298,1299] =>[1300,1302] num[1303,1304] ;[1304,1305] return[1307,1313] ([1314,1315] num[1315,1316] ,[1316,1317] name[1318,1319] )[1319,1320] .[1320,1321] name[1321,1322] ;[1322,1323] }[1324,1325] )[1325,1326] ;[1326,1327] name[1328,1335] ([1335,1336] string[1336,1355|1337,1354]="sequence new read" ,[1355,1356] function[1357,1365] ([1366,1367] )[1367,1368] {[1369,1370] var[1372,1375] name[1376,1377] =[1378,1379] true[1380,1384] ;[1384,1385] return[1387,1393] new[1394,1397] ([1398,1399] num[1399,1400] ,[1400,1401] name[1402,1403] )[1403,1404] ([1404,1405] )[1405,1406] ;[1406,1407] }[1408,1409] )[1409,1410] ;[1410,1411] name[1412,1419] ([1419,1420] string[1420,1444|1421,1443]="class heritage element" ,[1444,1445] function[1446,1454] ([1455,1456] )[1456,1457] {[1458,1459] return[1461,1467] typeof[1468,1474] class[1475,1480] name[1481,1482] extends[1483,1490] [[1491,1492] void[1492,1496] num[1497,1498] ][1498,1499] [[1499,1500] num[1500,1501] ][1501,1502] {[1503,1504] }[1504,1505] ;[1505,1506] }[1507,1508] )[1508,1509] ;[1509,1510] name[1511,1518] ([1518,1519] string[1519,1543|1520,1542]="class heritage boolean" ,[1543,1544] function[1545,1553] ([1554,1555] )[1555,1556] {[1557,1558] return[1560,1566] typeof[1567,1573] class[1574,1579] name[1580,1581] extends[1582,1589] [[1590,1591] true[1591,1595] ][1595,1596] [[1596,1597] num[1597,1598] ][1598,1599] {[1600,1601] }[1601,1602] ;[1602,1603] }[1604,1605] )[1605,1606] ;[1606,1607] name[1608,1615] ([1615,1616] string[1616,1637|1617,1636]="class heritage read" ,[1637,1638] function[1639,1647] ([1648,1649] )[1649,1650] {[1651,1652] var[1654,1657] name[1658,1659] =[1660,1661] false[1662,1667] ;[1667,1668] return[1670,1676] typeof[1677,1683] class[1684,1689] name[1690,1691] extends[1692,1699] name[1700,1701] {[1702,1703] }[1703,1704] ;[1704,1705] }[1706,1707] )[1707,1708] ;[1708,1709] name[1711,1718] .[1718,1719] name[1719,1722] ([1722,1723] string[1723,1736|1724,1735]="array unary" ,[1736,1737] typeof[1738,1744] [[1745,1746] void[1746,1750] num[1751,1752] ][1752,1753] [[1753,1754] num[1754,1755] ][1755,1756] ,[1756,1757] void[1758,1762] [[1763,1764] void[1764,1768] num[1769,1770] ][1770,1771] [[1771,1772] num[1772,1773] ][1773,1774] ,[1774,1775] !/~[1776,1777] [[1777,1778] void[1778,1782] num[1783,1784] ][1784,1785] [[1785,1786] num[1786,1787] ][1787,1788] )[1788,1789] ;[1789,1790] name[1791,1798] .[1798,1799] name[1799,1802] ([1802,1803] string[1803,1817|1804,1816]="array binary" ,[1817,1818] [[1819,1820] void[1820,1824] num[1825,1826] ][1826,1827] [[1827,1828] num[1828,1829] ][1829,1830] +/-[1831,1832] num[1833,1834] ,[1834,1835] num[1836,1837] +/-[1838,1839] [[1840,1841] void[1841,1845] num[1846,1847] ][1847,1848] [[1848,1849] num[1849,1850] ][1850,1851] )[1851,1852] ;[1852,1853] name[1854,1861] .[1861,1862] name[1862,1865] ([1865,1866] string[1866,1882|1867,1881]="array argument" ,[1882,1883] [[1884,1885] void[1885,1889] num[1890,1891] ][1891,1892] [[1892,1893] num[1893,1894] ][1894,1895] )[1895,1896] ;[1896,1897] name[1898,1905] .[1905,1906] name[1906,1909] ([1909,1910] string[1910,1926|1911,1925]="sequence value" ,[1926,1927] ([1928,1929] num[1929,1930] ,[1930,1931] name[1932,1941] )[1941,1942] ,[1942,1943] ([1944,1945] num[1945,1946] ,[1946,1947] name[1948,1956] )[1956,1957] [[1957,1958] num[1958,1959] ][1959,1960] )[1960,1961] ;[1961,1962] name[1963,1970] .[1970,1971] name[1971,1974] ([1974,1975] string[1975,1992|1976,1991]="sequence number" ,[1992,1993] ([1994,1995] num[1995,1998] ,[1998,1999] num[2000,2001] )[2001,2002] .[2002,2003] name[2003,2004] ,[2004,2005] ([2006,2007] num[2007,2008] ,[2008,2009] string[2010,2013|2011,2012]="s" )[2013,2014] .[2014,2015] name[2015,2021] )[2021,2022] ;[2022,2023] name[2024,2031] .[2031,2032] name[2032,2035] ([2035,2036] string[2036,2058|2037,2057]="sequence member kept" ,[2058,2059] ([2060,2061] num[2061,2062] ,[2062,2063] name[2064,2065] .[2065,2066] name[2066,2067] )[2067,2068] .[2068,2069] name[2069,2070] )[2070,2071] ;[2071,2072] name[2073,2080] .[2080,2081] name[2081,2084] ([2084,2085] string[2085,2104|2086,2103]="sequence new kept" ,[2104,2105] new[2106,2109] ([2110,2111] num[2111,2112] ,[2112,2113] name[2114,2115] )[2115,2116] ([2116,2117] )[2117,2118] .[2118,2119] name[2119,2120] )[2120,2121] ;[2121,2122] end=2123
```

## parses: tree

```
Program[0,2123] sourceType="module"
  body[0]: VariableDeclaration[0,24] kind="var"
    declarations: VariableDeclarator[4,23]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,23]
        properties: Property[10,21] kind="init"
          key: Identifier[10,11] name="p"
          value: ObjectExpression[13,21]
            properties: Property[15,19] kind="init"
              key: Identifier[15,16] name="q"
              value: Literal[18,19] value=1 raw="1"
  body[1]: FunctionDeclaration[25,54]
    id: Identifier[34,35] name="C"
    body: BlockStatement[38,54]
      body: ExpressionStatement[41,52]
        expression: AssignmentExpression[41,51] operator="="
          left: MemberExpression[41,47]
            object: ThisExpression[41,45]
            property: Identifier[46,47] name="z"
          right: Literal[50,51] value=1 raw="1"
  body[2]: FunctionDeclaration[55,188]
    id: Identifier[64,71] name="attempt"
    params[0]: Identifier[72,77] name="label"
    params[1]: Identifier[79,82] name="run"
    body: BlockStatement[84,188]
      body: TryStatement[87,186]
        block: BlockStatement[91,124]
          body: ExpressionStatement[95,121]
            expression: CallExpression[95,120]
              callee: MemberExpression[95,106]
                object: Identifier[95,102] name="console"
                property: Identifier[103,106] name="log"
              arguments[0]: Identifier[107,112] name="label"
              arguments[1]: CallExpression[114,119]
                callee: Identifier[114,117] name="run"
        handler: CatchClause[125,186]
          param: Identifier[132,137] name="error"
          body: BlockStatement[139,186]
            body: ExpressionStatement[143,183]
              expression: CallExpression[143,182]
                callee: MemberExpression[143,154]
                  object: Identifier[143,150] name="console"
                  property: Identifier[151,154] name="log"
                arguments[0]: Identifier[155,160] name="label"
                arguments[1]: Literal[162,169] value="threw" raw="\"threw\""
                arguments[2]: MemberExpression[171,181]
                  object: Identifier[171,176] name="error"
                  property: Identifier[177,181] name="name"
  body[3]: ExpressionStatement[190,263]
    expression: CallExpression[190,262]
      callee: Identifier[190,197] name="attempt"
      arguments[0]: Literal[198,215] value="sequence member" raw="\"sequence member\""
      arguments[1]: FunctionExpression[217,261]
        body: BlockStatement[229,261]
          body: ReturnStatement[232,259]
            argument: MemberExpression[239,258]
              object: SequenceExpression[240,255]
                expressions[0]: Literal[240,244] value=true raw="true"
                expressions[1]: Identifier[246,255] name="undefined"
              property: Identifier[257,258] name="x"
  body[4]: ExpressionStatement[264,344]
    expression: CallExpression[264,343]
      callee: Identifier[264,271] name="attempt"
      arguments[0]: Literal[272,291] value="sequence computed" raw="\"sequence computed\""
      arguments[1]: FunctionExpression[293,342]
        body: BlockStatement[305,342]
          body: ReturnStatement[308,340]
            argument: UnaryExpression[315,339] prefix operator="delete"
              argument: MemberExpression[322,339] computed
                object: SequenceExpression[323,335]
                  expressions[0]: Literal[323,324] value=1 raw="1"
                  expressions[1]: Identifier[326,335] name="undefined"
                property: Literal[337,338] value=0 raw="0"
  body[5]: ExpressionStatement[345,417]
    expression: CallExpression[345,416]
      callee: Identifier[345,352] name="attempt"
      arguments[0]: Literal[353,372] value="sequence infinity" raw="\"sequence infinity\""
      arguments[1]: FunctionExpression[374,415]
        body: BlockStatement[386,415]
          body: ReturnStatement[389,413]
            argument: MemberExpression[396,412] computed
              object: SequenceExpression[397,408]
                expressions[0]: Literal[397,398] value=1 raw="1"
                expressions[1]: Identifier[400,408] name="Infinity"
              property: Literal[410,411] value=0 raw="0"
  body[6]: ExpressionStatement[418,499]
    expression: CallExpression[418,498]
      callee: Identifier[418,425] name="attempt"
      arguments[0]: Literal[426,452] value="sequence optional member" raw="\"sequence optional member\""
      arguments[1]: FunctionExpression[454,497]
        body: BlockStatement[466,497]
          body: ReturnStatement[469,495]
            argument: ChainExpression[476,494]
              expression: MemberExpression[476,494] optional
                object: SequenceExpression[477,490]
                  expressions[0]: Literal[477,480] value=1.5 raw="1.5"
                  expressions[1]: Identifier[482,490] name="Infinity"
                property: Identifier[493,494] name="x"
  body[7]: ExpressionStatement[500,571]
    expression: CallExpression[500,570]
      callee: Identifier[500,507] name="attempt"
      arguments[0]: Literal[508,522] value="sequence new" raw="\"sequence new\""
      arguments[1]: FunctionExpression[524,569]
        body: BlockStatement[536,569]
          body: ReturnStatement[539,567]
            argument: NewExpression[546,566]
              callee: SequenceExpression[551,563]
                expressions[0]: Literal[551,552] value=0 raw="0"
                expressions[1]: Identifier[554,563] name="undefined"
  body[8]: ExpressionStatement[572,649]
    expression: CallExpression[572,648]
      callee: Identifier[572,579] name="attempt"
      arguments[0]: Literal[580,602] value="array element member" raw="\"array element member\""
      arguments[1]: FunctionExpression[604,647]
        body: BlockStatement[616,647]
          body: ReturnStatement[619,645]
            argument: MemberExpression[626,644]
              object: MemberExpression[626,642] computed
                object: ArrayExpression[626,639]
                  elements[0]: null
                  elements[1]: Identifier[629,638] name="undefined"
                property: Literal[640,641] value=1 raw="1"
              property: Identifier[643,644] name="x"
  body[9]: ExpressionStatement[650,730]
    expression: CallExpression[650,729]
      callee: Identifier[650,657] name="attempt"
      arguments[0]: Literal[658,680] value="array element nested" raw="\"array element nested\""
      arguments[1]: FunctionExpression[682,728]
        body: BlockStatement[694,728]
          body: ReturnStatement[697,726]
            argument: MemberExpression[704,725]
              object: MemberExpression[704,723] computed
                object: MemberExpression[704,720] computed
                  object: ArrayExpression[704,717]
                    elements: ArrayExpression[705,716]
                      elements: Identifier[706,715] name="undefined"
                  property: Literal[718,719] value=0 raw="0"
                property: Literal[721,722] value=0 raw="0"
              property: Identifier[724,725] name="x"
  body[10]: ExpressionStatement[731,811]
    expression: CallExpression[731,810]
      callee: Identifier[731,738] name="attempt"
      arguments[0]: Literal[739,761] value="sequence member item" raw="\"sequence member item\""
      arguments[1]: FunctionExpression[763,809]
        body: BlockStatement[775,809]
          body: ReturnStatement[778,807]
            argument: MemberExpression[785,806]
              object: SequenceExpression[786,803]
                expressions[0]: Literal[786,787] value=1 raw="1"
                expressions[1]: MemberExpression[789,803] computed
                  object: ArrayExpression[789,800]
                    elements: Identifier[790,799] name="undefined"
                  property: Literal[801,802] value=0 raw="0"
              property: Identifier[805,806] name="x"
  body[11]: ExpressionStatement[812,894]
    expression: CallExpression[812,893]
      callee: Identifier[812,819] name="attempt"
      arguments[0]: Literal[820,844] value="sequence negative read" raw="\"sequence negative read\""
      arguments[1]: FunctionExpression[846,892]
        body: BlockStatement[858,892]
          body[0]: VariableDeclaration[861,872] kind="var"
            declarations: VariableDeclarator[865,871]
              id: Identifier[865,866] name="a"
              init: UnaryExpression[869,871] prefix operator="-"
                argument: Literal[870,871] value=1 raw="1"
          body[1]: ReturnStatement[874,890]
            argument: MemberExpression[881,889]
              object: SequenceExpression[882,886]
                expressions[0]: Literal[882,883] value=0 raw="0"
                expressions[1]: Identifier[885,886] name="a"
              property: Identifier[888,889] name="x"
  body[12]: ExpressionStatement[895,1063]
    expression: CallExpression[895,1062]
      callee: Identifier[895,902] name="attempt"
      arguments[0]: Literal[903,924] value="array negative read" raw="\"array negative read\""
      arguments[1]: FunctionExpression[926,1061]
        body: BlockStatement[938,1061]
          body[0]: VariableDeclaration[941,952] kind="var"
            declarations: VariableDeclarator[945,951]
              id: Identifier[945,946] name="a"
              init: UnaryExpression[949,951] prefix operator="-"
                argument: Literal[950,951] value=1 raw="1"
          body[1]: ExpressionStatement[954,1041]
            expression: CallExpression[954,1040]
              callee: Identifier[954,961] name="attempt"
              arguments[0]: Literal[965,992] value="array negative read inner" raw="\"array negative read inner\""
              arguments[1]: FunctionExpression[996,1027]
                params: Identifier[1006,1007] name="v"
                body: BlockStatement[1009,1027]
                  body: ReturnStatement[1014,1023]
                    argument: Identifier[1021,1022] name="v"
              arguments[2]: Identifier[1031,1032] name="a"
              arguments[3]: Identifier[1036,1037] name="a"
          body[2]: ReturnStatement[1043,1059]
            argument: MemberExpression[1050,1058]
              object: MemberExpression[1050,1056] computed
                object: ArrayExpression[1050,1053]
                  elements: Identifier[1051,1052] name="a"
                property: Literal[1054,1055] value=0 raw="0"
              property: Identifier[1057,1058] name="x"
  body[13]: ExpressionStatement[1064,1147]
    expression: CallExpression[1064,1146]
      callee: Identifier[1064,1071] name="attempt"
      arguments[0]: Literal[1072,1095] value="sequence boolean read" raw="\"sequence boolean read\""
      arguments[1]: FunctionExpression[1097,1145]
        body: BlockStatement[1109,1145]
          body[0]: VariableDeclaration[1112,1125] kind="var"
            declarations: VariableDeclarator[1116,1124]
              id: Identifier[1116,1117] name="a"
              init: Literal[1120,1124] value=true raw="true"
          body[1]: ReturnStatement[1127,1143]
            argument: MemberExpression[1134,1142]
              object: SequenceExpression[1135,1139]
                expressions[0]: Literal[1135,1136] value=0 raw="0"
                expressions[1]: Identifier[1138,1139] name="a"
              property: Identifier[1141,1142] name="x"
  body[14]: ExpressionStatement[1148,1242]
    expression: CallExpression[1148,1241]
      callee: Identifier[1148,1155] name="attempt"
      arguments[0]: Literal[1156,1183] value="sequence conditional read" raw="\"sequence conditional read\""
      arguments[1]: FunctionExpression[1185,1240]
        body: BlockStatement[1197,1240]
          body[0]: VariableDeclaration[1200,1220] kind="var"
            declarations: VariableDeclarator[1204,1219]
              id: Identifier[1204,1205] name="a"
              init: ConditionalExpression[1208,1219]
                test: MemberExpression[1208,1211]
                  object: Identifier[1208,1209] name="o"
                  property: Identifier[1210,1211] name="p"
                consequent: Literal[1214,1215] value=1 raw="1"
                alternate: Literal[1218,1219] value=2 raw="2"
          body[1]: ReturnStatement[1222,1238]
            argument: MemberExpression[1229,1237]
              object: SequenceExpression[1230,1234]
                expressions[0]: Literal[1230,1231] value=0 raw="0"
                expressions[1]: Identifier[1233,1234] name="a"
              property: Identifier[1236,1237] name="x"
  body[15]: ExpressionStatement[1243,1327]
    expression: CallExpression[1243,1326]
      callee: Identifier[1243,1250] name="attempt"
      arguments[0]: Literal[1251,1272] value="sequence arrow read" raw="\"sequence arrow read\""
      arguments[1]: FunctionExpression[1274,1325]
        body: BlockStatement[1286,1325]
          body[0]: VariableDeclaration[1289,1305] kind="var"
            declarations: VariableDeclarator[1293,1304]
              id: Identifier[1293,1294] name="a"
              init: ArrowFunctionExpression[1297,1304] expression
                body: Literal[1303,1304] value=1 raw="1"
          body[1]: ReturnStatement[1307,1323]
            argument: MemberExpression[1314,1322]
              object: SequenceExpression[1315,1319]
                expressions[0]: Literal[1315,1316] value=0 raw="0"
                expressions[1]: Identifier[1318,1319] name="a"
              property: Identifier[1321,1322] name="x"
  body[16]: ExpressionStatement[1328,1411]
    expression: CallExpression[1328,1410]
      callee: Identifier[1328,1335] name="attempt"
      arguments[0]: Literal[1336,1355] value="sequence new read" raw="\"sequence new read\""
      arguments[1]: FunctionExpression[1357,1409]
        body: BlockStatement[1369,1409]
          body[0]: VariableDeclaration[1372,1385] kind="var"
            declarations: VariableDeclarator[1376,1384]
              id: Identifier[1376,1377] name="a"
              init: Literal[1380,1384] value=true raw="true"
          body[1]: ReturnStatement[1387,1407]
            argument: NewExpression[1394,1406]
              callee: SequenceExpression[1399,1403]
                expressions[0]: Literal[1399,1400] value=0 raw="0"
                expressions[1]: Identifier[1402,1403] name="a"
  body[17]: ExpressionStatement[1412,1510]
    expression: CallExpression[1412,1509]
      callee: Identifier[1412,1419] name="attempt"
      arguments[0]: Literal[1420,1444] value="class heritage element" raw="\"class heritage element\""
      arguments[1]: FunctionExpression[1446,1508]
        body: BlockStatement[1458,1508]
          body: ReturnStatement[1461,1506]
            argument: UnaryExpression[1468,1505] prefix operator="typeof"
              argument: ClassExpression[1475,1505]
                id: Identifier[1481,1482] name="A"
                superClass: MemberExpression[1491,1502] computed
                  object: ArrayExpression[1491,1499]
                    elements: UnaryExpression[1492,1498] prefix operator="void"
                      argument: Literal[1497,1498] value=0 raw="0"
                  property: Literal[1500,1501] value=0 raw="0"
                body: ClassBody[1503,1505]
  body[18]: ExpressionStatement[1511,1607]
    expression: CallExpression[1511,1606]
      callee: Identifier[1511,1518] name="attempt"
      arguments[0]: Literal[1519,1543] value="class heritage boolean" raw="\"class heritage boolean\""
      arguments[1]: FunctionExpression[1545,1605]
        body: BlockStatement[1557,1605]
          body: ReturnStatement[1560,1603]
            argument: UnaryExpression[1567,1602] prefix operator="typeof"
              argument: ClassExpression[1574,1602]
                id: Identifier[1580,1581] name="A"
                superClass: MemberExpression[1590,1599] computed
                  object: ArrayExpression[1590,1596]
                    elements: Literal[1591,1595] value=true raw="true"
                  property: Literal[1597,1598] value=0 raw="0"
                body: ClassBody[1600,1602]
  body[19]: ExpressionStatement[1608,1709]
    expression: CallExpression[1608,1708]
      callee: Identifier[1608,1615] name="attempt"
      arguments[0]: Literal[1616,1637] value="class heritage read" raw="\"class heritage read\""
      arguments[1]: FunctionExpression[1639,1707]
        body: BlockStatement[1651,1707]
          body[0]: VariableDeclaration[1654,1668] kind="var"
            declarations: VariableDeclarator[1658,1667]
              id: Identifier[1658,1659] name="a"
              init: Literal[1662,1667] value=false raw="false"
          body[1]: ReturnStatement[1670,1705]
            argument: UnaryExpression[1677,1704] prefix operator="typeof"
              argument: ClassExpression[1684,1704]
                id: Identifier[1690,1691] name="A"
                superClass: Identifier[1700,1701] name="a"
                body: ClassBody[1702,1704]
  body[20]: ExpressionStatement[1711,1790]
    expression: CallExpression[1711,1789]
      callee: MemberExpression[1711,1722]
        object: Identifier[1711,1718] name="console"
        property: Identifier[1719,1722] name="log"
      arguments[0]: Literal[1723,1736] value="array unary" raw="\"array unary\""
      arguments[1]: UnaryExpression[1738,1756] prefix operator="typeof"
        argument: MemberExpression[1745,1756] computed
          object: ArrayExpression[1745,1753]
            elements: UnaryExpression[1746,1752] prefix operator="void"
              argument: Literal[1751,1752] value=0 raw="0"
          property: Literal[1754,1755] value=0 raw="0"
      arguments[2]: UnaryExpression[1758,1774] prefix operator="void"
        argument: MemberExpression[1763,1774] computed
          object: ArrayExpression[1763,1771]
            elements: UnaryExpression[1764,1770] prefix operator="void"
              argument: Literal[1769,1770] value=0 raw="0"
          property: Literal[1772,1773] value=0 raw="0"
      arguments[3]: UnaryExpression[1776,1788] prefix operator="!"
        argument: MemberExpression[1777,1788] computed
          object: ArrayExpression[1777,1785]
            elements: UnaryExpression[1778,1784] prefix operator="void"
              argument: Literal[1783,1784] value=0 raw="0"
          property: Literal[1786,1787] value=0 raw="0"
  body[21]: ExpressionStatement[1791,1853]
    expression: CallExpression[1791,1852]
      callee: MemberExpression[1791,1802]
        object: Identifier[1791,1798] name="console"
        property: Identifier[1799,1802] name="log"
      arguments[0]: Literal[1803,1817] value="array binary" raw="\"array binary\""
      arguments[1]: BinaryExpression[1819,1834] operator="+"
        left: MemberExpression[1819,1830] computed
          object: ArrayExpression[1819,1827]
            elements: UnaryExpression[1820,1826] prefix operator="void"
              argument: Literal[1825,1826] value=0 raw="0"
          property: Literal[1828,1829] value=0 raw="0"
        right: Literal[1833,1834] value=1 raw="1"
      arguments[2]: BinaryExpression[1836,1851] operator="+"
        left: Literal[1836,1837] value=1 raw="1"
        right: MemberExpression[1840,1851] computed
          object: ArrayExpression[1840,1848]
            elements: UnaryExpression[1841,1847] prefix operator="void"
              argument: Literal[1846,1847] value=0 raw="0"
          property: Literal[1849,1850] value=0 raw="0"
  body[22]: ExpressionStatement[1854,1897]
    expression: CallExpression[1854,1896]
      callee: MemberExpression[1854,1865]
        object: Identifier[1854,1861] name="console"
        property: Identifier[1862,1865] name="log"
      arguments[0]: Literal[1866,1882] value="array argument" raw="\"array argument\""
      arguments[1]: MemberExpression[1884,1895] computed
        object: ArrayExpression[1884,1892]
          elements: UnaryExpression[1885,1891] prefix operator="void"
            argument: Literal[1890,1891] value=0 raw="0"
        property: Literal[1893,1894] value=0 raw="0"
  body[23]: ExpressionStatement[1898,1962]
    expression: CallExpression[1898,1961]
      callee: MemberExpression[1898,1909]
        object: Identifier[1898,1905] name="console"
        property: Identifier[1906,1909] name="log"
      arguments[0]: Literal[1910,1926] value="sequence value" raw="\"sequence value\""
      arguments[1]: SequenceExpression[1929,1941]
        expressions[0]: Literal[1929,1930] value=0 raw="0"
        expressions[1]: Identifier[1932,1941] name="undefined"
      arguments[2]: MemberExpression[1944,1960] computed
        object: SequenceExpression[1945,1956]
          expressions[0]: Literal[1945,1946] value=1 raw="1"
          expressions[1]: Identifier[1948,1956] name="Infinity"
        property: Literal[1958,1959] value=0 raw="0"
  body[24]: ExpressionStatement[1963,2023]
    expression: CallExpression[1963,2022]
      callee: MemberExpression[1963,1974]
        object: Identifier[1963,1970] name="console"
        property: Identifier[1971,1974] name="log"
      arguments[0]: Literal[1975,1992] value="sequence number" raw="\"sequence number\""
      arguments[1]: MemberExpression[1994,2004]
        object: SequenceExpression[1995,2001]
          expressions[0]: Literal[1995,1998] value=1.5 raw="1.5"
          expressions[1]: Literal[2000,2001] value=2 raw="2"
        property: Identifier[2003,2004] name="a"
      arguments[2]: MemberExpression[2006,2021]
        object: SequenceExpression[2007,2013]
          expressions[0]: Literal[2007,2008] value=1 raw="1"
          expressions[1]: Literal[2010,2013] value="s" raw="\"s\""
        property: Identifier[2015,2021] name="length"
  body[25]: ExpressionStatement[2024,2072]
    expression: CallExpression[2024,2071]
      callee: MemberExpression[2024,2035]
        object: Identifier[2024,2031] name="console"
        property: Identifier[2032,2035] name="log"
      arguments[0]: Literal[2036,2058] value="sequence member kept" raw="\"sequence member kept\""
      arguments[1]: MemberExpression[2060,2070]
        object: SequenceExpression[2061,2067]
          expressions[0]: Literal[2061,2062] value=0 raw="0"
          expressions[1]: MemberExpression[2064,2067]
            object: Identifier[2064,2065] name="o"
            property: Identifier[2066,2067] name="p"
        property: Identifier[2069,2070] name="q"
  body[26]: ExpressionStatement[2073,2122]
    expression: CallExpression[2073,2121]
      callee: MemberExpression[2073,2084]
        object: Identifier[2073,2080] name="console"
        property: Identifier[2081,2084] name="log"
      arguments[0]: Literal[2085,2104] value="sequence new kept" raw="\"sequence new kept\""
      arguments[1]: MemberExpression[2106,2120]
        object: NewExpression[2106,2118]
          callee: SequenceExpression[2111,2115]
            expressions[0]: Literal[2111,2112] value=0 raw="0"
            expressions[1]: Identifier[2114,2115] name="C"
        property: Identifier[2119,2120] name="z"
```

## prints {"mode":"beautify"}: code

```
var o = { p: { q: 1 } };
function C() {
  this.z = 1;
}
function attempt(label, run) {
  try {
    console.log(label, run());
  } catch (error) {
    console.log(label, "threw", error.name);
  }
}
attempt(
  "sequence member",
  function() {
    return (true, undefined).x;
  }
);
attempt(
  "sequence computed",
  function() {
    return delete (1, undefined)[0];
  }
);
attempt(
  "sequence infinity",
  function() {
    return (1, Infinity)[0];
  }
);
attempt(
  "sequence optional member",
  function() {
    return (1.5, Infinity)?.x;
  }
);
attempt(
  "sequence new",
  function() {
    return new (0, undefined);
  }
);
attempt(
  "array element member",
  function() {
    return [, undefined][1].x;
  }
);
attempt(
  "array element nested",
  function() {
    return [[undefined]][0][0].x;
  }
);
attempt(
  "sequence member item",
  function() {
    return (1, [undefined][0]).x;
  }
);
attempt(
  "sequence negative read",
  function() {
    var a = -1;
    return (0, a).x;
  }
);
attempt(
  "array negative read",
  function() {
    var a = -1;
    attempt(
      "array negative read inner",
      function(v) {
        return v;
      },
      a,
      a
    );
    return [a][0].x;
  }
);
attempt(
  "sequence boolean read",
  function() {
    var a = true;
    return (0, a).x;
  }
);
attempt(
  "sequence conditional read",
  function() {
    var a = o.p ? 1 : 2;
    return (0, a).x;
  }
);
attempt(
  "sequence arrow read",
  function() {
    var a = () => 1;
    return (0, a).x;
  }
);
attempt(
  "sequence new read",
  function() {
    var a = true;
    return new (0, a);
  }
);
attempt(
  "class heritage element",
  function() {
    return typeof class A extends [void 0][0] {};
  }
);
attempt(
  "class heritage boolean",
  function() {
    return typeof class A extends [true][0] {};
  }
);
attempt(
  "class heritage read",
  function() {
    var a = false;
    return typeof class A extends a {};
  }
);
console.log("array unary", typeof [void 0][0], void [void 0][0], ![void 0][0]);
console.log("array binary", [void 0][0] + 1, 1 + [void 0][0]);
console.log("array argument", [void 0][0]);
console.log("sequence value", (0, undefined), (1, Infinity)[0]);
console.log("sequence number", (1.5, 2).a, (1, "s").length);
console.log("sequence member kept", (0, o.p).q);
console.log("sequence new kept", (new (0, C)).z);
```

## prints {"mode":"minify"}: code

```
var o={p:{q:1}};function C(){this.z=1}function attempt(label,run){try{console.log(label,run())}catch(error){console.log(label,"threw",error.name)}}attempt("sequence member",function(){return(true,undefined).x});attempt("sequence computed",function(){return delete(1,undefined)[0]});attempt("sequence infinity",function(){return(1,Infinity)[0]});attempt("sequence optional member",function(){return(1.5,Infinity)?.x});attempt("sequence new",function(){return new(0,undefined)});attempt("array element member",function(){return[,undefined][1].x});attempt("array element nested",function(){return[[undefined]][0][0].x});attempt("sequence member item",function(){return(1,[undefined][0]).x});attempt("sequence negative read",function(){var a=-1;return(0,a).x});attempt("array negative read",function(){var a=-1;attempt("array negative read inner",function(v){return v},a,a);return[a][0].x});attempt("sequence boolean read",function(){var a=true;return(0,a).x});attempt("sequence conditional read",function(){var a=o.p?1:2;return(0,a).x});attempt("sequence arrow read",function(){var a=()=>1;return(0,a).x});attempt("sequence new read",function(){var a=true;return new(0,a)});attempt("class heritage element",function(){return typeof class A extends[void 0][0]{}});attempt("class heritage boolean",function(){return typeof class A extends[true][0]{}});attempt("class heritage read",function(){var a=false;return typeof class A extends a{}});console.log("array unary",typeof[void 0][0],void[void 0][0],![void 0][0]);console.log("array binary",[void 0][0]+1,1+[void 0][0]);console.log("array argument",[void 0][0]);console.log("sequence value",(0,undefined),(1,Infinity)[0]);console.log("sequence number",(1.5,2).a,(1,"s").length);console.log("sequence member kept",(0,o.p).q);console.log("sequence new kept",(new(0,C)).z);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var o={p:{q:1}};function C(){this.z=1}function attempt(label,run){try{console.log(label,run())}catch(error){console.log(label,"threw",error.name)}}attempt("sequence member",function(){return(!0,void 0).x}),attempt("sequence computed",function(){return delete(1,void 0)[0]}),attempt("sequence infinity",function(){return(1,1/0)[0]}),attempt("sequence optional member",function(){return(1.5,1/0)?.x}),attempt("sequence new",function(){return new(0,void 0)}),attempt("array element member",function(){return(void 0).x}),attempt("array element nested",function(){return(void 0).x}),attempt("sequence member item",function(){return(1,void 0).x}),attempt("sequence negative read",function(){return(0,-1).x}),attempt("array negative read",function(){var a=-1;return attempt("array negative read inner",function(v){return v}),a.x}),attempt("sequence boolean read",function(){return(0,!0).x}),attempt("sequence conditional read",function(){return(0,o.p?1:2).x}),attempt("sequence arrow read",function(){return(0,()=>1).x}),attempt("sequence new read",function(){return new(0,!0)}),attempt("class heritage element",function(){return typeof class extends(void 0){}}),attempt("class heritage boolean",function(){return typeof class extends(!0){}}),attempt("class heritage read",function(){return typeof class extends(!1){}}),console.log("array unary",typeof void 0,void void 0,!void 0),console.log("array binary",void 0+1,1+void 0),console.log("array argument",void 0),console.log("sequence value",void 0,(1,1/0)[0]),console.log("sequence number",2..a,"s".length),console.log("sequence member kept",o.p.q),console.log("sequence new kept",(new C).z);
```

## prints {"mode":"copy"}: code

```
var o = { p: { q: 1 } };
function C() {
	this.z = 1;
}
function attempt(label, run) {
	try {
		console.log(label, run());
	} catch (error) {
		console.log(label, "threw", error.name);
	}
}

attempt("sequence member", function () {
	return (true, undefined).x;
});
attempt("sequence computed", function () {
	return delete (1, undefined)[0];
});
attempt("sequence infinity", function () {
	return (1, Infinity)[0];
});
attempt("sequence optional member", function () {
	return (1.5, Infinity)?.x;
});
attempt("sequence new", function () {
	return new (0, undefined)();
});
attempt("array element member", function () {
	return [, undefined][1].x;
});
attempt("array element nested", function () {
	return [[undefined]][0][0].x;
});
attempt("sequence member item", function () {
	return (1, [undefined][0]).x;
});
attempt("sequence negative read", function () {
	var a = -1;
	return (0, a).x;
});
attempt("array negative read", function () {
	var a = -1;
	attempt(
		"array negative read inner",
		function (v) {
			return v;
		},
		a,
		a
	);
	return [a][0].x;
});
attempt("sequence boolean read", function () {
	var a = true;
	return (0, a).x;
});
attempt("sequence conditional read", function () {
	var a = o.p ? 1 : 2;
	return (0, a).x;
});
attempt("sequence arrow read", function () {
	var a = () => 1;
	return (0, a).x;
});
attempt("sequence new read", function () {
	var a = true;
	return new (0, a)();
});
attempt("class heritage element", function () {
	return typeof class A extends [void 0][0] {};
});
attempt("class heritage boolean", function () {
	return typeof class A extends [true][0] {};
});
attempt("class heritage read", function () {
	var a = false;
	return typeof class A extends a {};
});

console.log("array unary", typeof [void 0][0], void [void 0][0], ![void 0][0]);
console.log("array binary", [void 0][0] + 1, 1 + [void 0][0]);
console.log("array argument", [void 0][0]);
console.log("sequence value", (0, undefined), (1, Infinity)[0]);
console.log("sequence number", (1.5, 2).a, (1, "s").length);
console.log("sequence member kept", (0, o.p).q);
console.log("sequence new kept", new (0, C)().z);

```
