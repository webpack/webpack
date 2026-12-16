## tokenizes: tokens

```
comment[0,76|2,76|0,2]// var[77,80] name[81,89] =[90,91] string[92,98|93,97]="PASS" ;[98,99] try[100,103] {[104,105] throw[107,112] string[113,120|114,119]="FAIL1" ;[120,121] }[122,123] catch[124,129] ([130,131] name[131,139] )[139,140] {[141,142] var[144,147] name[148,156] =[157,158] string[159,166|160,165]="FAIL2" ;[166,167] }[168,169] name[170,177] .[177,178] name[178,181] ([181,182] name[182,190] )[190,191] ;[191,192] name[193,200] .[200,201] name[201,204] ([204,205] ([207,208] function[208,216] ([217,218] name[218,221] )[221,222] {[223,224] var[227,230] name[231,235] =[236,237] num[238,239] ;[239,240] try[243,246] {[247,248] throw[252,257] num[258,259] ;[259,260] }[263,264] catch[265,270] ([271,272] name[272,276] )[276,277] {[278,279] var[283,286] name[287,291] =[292,293] name[294,297] .[297,298] name[298,302] ([302,303] string[303,308|304,307]="set" )[308,309] ;[309,310] }[313,314] return[317,323] [[324,325] name[325,329] ,[329,330] name[331,334] ][334,335] ;[335,336] }[338,339] )[339,340] ([340,341] [[341,342] ][342,343] )[343,344] )[345,346] ;[346,347] name[348,355] .[355,356] name[356,359] ([359,360] ([362,363] function[363,371] ([372,373] )[373,374] {[375,376] name[379,384] ++/--[384,386] ;[386,387] try[390,393] {[394,395] throw[399,404] num[405,406] ;[406,407] }[410,411] catch[412,417] ([418,419] name[419,424] )[424,425] {[426,427] var[431,434] name[435,440] ;[440,441] }[444,445] return[448,454] string[455,464|456,463]="dropped" ;[464,465] }[467,468] )[468,469] ([469,470] )[470,471] )[472,473] ;[473,474] comment[475,546|477,546|475,477]// name[547,554] .[554,555] name[555,558] ([558,559] ([561,562] function[562,570] ([571,572] )[572,573] {[574,575] try[578,581] {[582,583] throw[587,592] num[593,594] ;[594,595] }[598,599] catch[600,605] ([606,607] name[607,611] )[611,612] {[613,614] var[618,621] name[622,626] =[627,628] string[629,636|630,635]="inner" ;[636,637] return[641,647] name[648,652] ;[652,653] }[656,657] }[659,660] )[660,661] ([661,662] )[662,663] )[664,665] ;[665,666] name[667,674] .[674,675] name[675,678] ([678,679] ([681,682] function[682,690] ([691,692] )[692,693] {[694,695] try[698,701] {[702,703] throw[707,712] num[713,714] ;[714,715] }[718,719] catch[720,725] ([726,727] name[727,732] )[732,733] {[734,735] var[739,742] name[743,748] =[749,750] string[751,758|752,757]="inner" ;[758,759] }[762,763] return[766,772] name[773,778] ;[778,779] }[781,782] )[782,783] ([783,784] )[784,785] )[786,787] ;[787,788] comment[789,836|791,836|789,791]// name[837,844] .[844,845] name[845,848] ([848,849] ([851,852] function[852,860] ([861,862] name[862,867] )[867,868] {[869,870] var[873,876] name[877,882] ;[882,883] return[886,892] name[893,898] ;[898,899] }[901,902] )[902,903] ([903,904] string[904,911|905,910]="param" )[911,912] )[913,914] ;[914,915] comment[916,984|918,984|916,918]// name[985,992] .[992,993] name[993,996] ([996,997] ([999,1000] function[1000,1008] ([1009,1010] name[1010,1015] )[1015,1016] {[1017,1018] return[1021,1027] ([1028,1029] ([1029,1030] name[1030,1035] )[1035,1036] =>[1037,1039] [[1040,1041] ([1041,1042] name[1042,1047] =[1048,1049] string[1050,1055|1051,1054]="foo" )[1055,1056] ,[1056,1057] name[1058,1067] [[1067,1068] num[1068,1069] ][1069,1070] ][1070,1071] )[1071,1072] ([1072,1073] string[1073,1078|1074,1077]="bar" )[1078,1079] ;[1079,1080] }[1082,1083] )[1083,1084] ([1084,1085] string[1085,1092|1086,1091]="outer" )[1092,1093] )[1094,1095] ;[1095,1096] name[1097,1104] .[1104,1105] name[1105,1108] ([1108,1109] ([1111,1112] function[1112,1120] ([1121,1122] name[1122,1127] =[1128,1129] string[1130,1135|1131,1134]="baz" )[1135,1136] {[1137,1138] return[1141,1147] [[1148,1149] ([1149,1150] name[1150,1155] =[1156,1157] string[1158,1163|1159,1162]="foo" )[1163,1164] ,[1164,1165] name[1166,1175] [[1175,1176] num[1176,1177] ][1177,1178] ][1178,1179] ;[1179,1180] }[1182,1183] )[1183,1184] ([1184,1185] string[1185,1190|1186,1189]="bar" )[1190,1191] )[1192,1193] ;[1193,1194] name[1195,1202] .[1202,1203] name[1203,1206] ([1206,1207] ([1209,1210] function[1210,1218] ([1219,1220] name[1220,1225] )[1225,1226] {[1227,1228] return[1231,1237] [[1238,1239] ([1239,1240] name[1240,1245] =[1246,1247] string[1248,1253|1249,1252]="foo" )[1253,1254] ,[1254,1255] name[1256,1265] [[1265,1266] num[1266,1267] ][1267,1268] ][1268,1269] ;[1269,1270] }[1272,1273] )[1273,1274] ([1274,1275] string[1275,1280|1276,1279]="bar" )[1280,1281] )[1282,1283] ;[1283,1284] comment[1285,1346|1287,1346|1285,1287]// function[1347,1355] *[1355,1356] name[1357,1365] ([1365,1366] )[1366,1367] {[1368,1369] var[1371,1374] name[1375,1381] =[1382,1383] {[1384,1385] }[1385,1386] ;[1386,1387] name[1389,1395] .[1395,1396] name[1396,1400] =[1401,1402] name[1403,1408] num[1409,1410] ;[1410,1411] }[1412,1413] name[1414,1421] .[1421,1422] name[1422,1425] ([1425,1426] name[1426,1434] ([1434,1435] )[1435,1436] .[1436,1437] name[1437,1441] ([1441,1442] )[1442,1443] .[1443,1444] name[1444,1449] )[1449,1450] ;[1450,1451] name[1452,1459] .[1459,1460] name[1460,1463] ([1463,1464] ([1466,1467] function[1467,1475] ([1476,1477] )[1477,1478] {[1479,1480] var[1483,1486] name[1487,1490] =[1491,1492] [[1493,1494] ][1494,1495] ;[1495,1496] var[1499,1502] name[1503,1510] =[1511,1512] function[1513,1521] ([1522,1523] )[1523,1524] {[1525,1526] return[1530,1536] name[1537,1540] ;[1540,1541] }[1544,1545] ;[1545,1546] name[1549,1556] .[1556,1557] name[1557,1568] =[1569,1570] name[1571,1574] .[1574,1575] name[1575,1579] ([1579,1580] string[1580,1587|1581,1586]="value" )[1587,1588] ;[1588,1589] ([1592,1593] {[1593,1594] name[1595,1596] :[1596,1597] num[1598,1599] }[1600,1601] )[1601,1602] .[1602,1603] name[1603,1604] =[1605,1606] name[1607,1610] .[1610,1611] name[1611,1615] ([1615,1616] string[1616,1621|1617,1620]="own" )[1621,1622] ;[1622,1623] ([1626,1627] {[1627,1628] }[1628,1629] )[1629,1630] [[1630,1631] num[1631,1632] ][1632,1633] =[1634,1635] num[1636,1637] ;[1637,1638] ([1641,1642] ([1642,1643] )[1643,1644] =>[1645,1647] num[1648,1649] )[1649,1650] .[1650,1651] name[1651,1654] =[1655,1656] name[1657,1660] .[1660,1661] name[1661,1665] ([1665,1666] string[1666,1673|1667,1672]="arrow" )[1673,1674] ;[1674,1675] return[1678,1684] name[1685,1688] .[1688,1689] name[1689,1693] ([1693,1694] )[1694,1695] ;[1695,1696] }[1698,1699] )[1699,1700] ([1700,1701] )[1701,1702] )[1703,1704] ;[1704,1705] comment[1706,1783|1708,1783|1706,1708]// name[1784,1791] .[1791,1792] name[1792,1795] ([1795,1796] ([1798,1799] function[1799,1807] ([1808,1809] )[1809,1810] {[1811,1812] var[1815,1818] name[1819,1822] =[1823,1824] [[1825,1826] ][1826,1827] ;[1827,1828] ([1831,1832] {[1832,1833] name[1837,1840] name[1841,1842] ([1842,1843] name[1843,1848] )[1848,1849] {[1850,1851] name[1856,1859] .[1859,1860] name[1860,1864] ([1864,1865] name[1865,1870] )[1870,1871] ;[1871,1872] }[1876,1877] }[1880,1881] )[1881,1882] .[1882,1883] name[1883,1884] =[1885,1886] string[1887,1895|1888,1894]="setter" ;[1895,1896] ([1899,1900] {[1900,1901] name[1902,1911] :[1911,1912] {[1913,1914] name[1915,1918] name[1919,1920] ([1920,1921] name[1921,1926] )[1926,1927] {[1928,1929] name[1930,1933] .[1933,1934] name[1934,1938] ([1938,1939] name[1939,1944] )[1944,1945] ;[1945,1946] }[1947,1948] }[1949,1950] }[1951,1952] )[1952,1953] .[1953,1954] name[1954,1955] =[1956,1957] string[1958,1965|1959,1964]="proto" ;[1965,1966] var[1969,1972] name[1973,1977] =[1978,1979] {[1980,1981] }[1981,1982] ;[1982,1983] name[1986,1990] .[1990,1991] name[1991,1992] =[1993,1994] string[1995,2001|1996,2000]="read" ;[2001,2002] name[2005,2008] .[2008,2009] name[2009,2013] ([2013,2014] name[2014,2018] .[2018,2019] name[2019,2020] )[2020,2021] ;[2021,2022] try[2025,2028] {[2029,2030] ([2034,2035] function[2035,2043] ([2044,2045] )[2045,2046] {[2047,2048] string[2053,2065|2054,2064]="use strict" ;[2065,2066] ([2071,2072] function[2072,2080] ([2081,2082] )[2082,2083] {[2084,2085] }[2085,2086] )[2086,2087] .[2087,2088] name[2088,2092] =[2093,2094] string[2095,2098|2096,2097]="x" ;[2098,2099] }[2103,2104] )[2104,2105] ([2105,2106] )[2106,2107] ;[2107,2108] }[2111,2112] catch[2113,2118] ([2119,2120] name[2120,2125] )[2125,2126] {[2127,2128] name[2132,2135] .[2135,2136] name[2136,2140] ([2140,2141] name[2141,2146] .[2146,2147] name[2147,2151] )[2151,2152] ;[2152,2153] }[2156,2157] var[2160,2163] name[2164,2166] =[2167,2168] function[2169,2177] ([2178,2179] )[2179,2180] {[2181,2182] }[2182,2183] ;[2183,2184] try[2187,2190] {[2191,2192] name[2196,2198] .[2198,2199] name[2199,2205] =[2206,2207] num[2208,2209] ;[2209,2210] }[2213,2214] catch[2215,2220] ([2221,2222] name[2222,2227] )[2227,2228] {[2229,2230] name[2234,2237] .[2237,2238] name[2238,2242] ([2242,2243] name[2243,2248] .[2248,2249] name[2249,2253] )[2253,2254] ;[2254,2255] }[2258,2259] name[2262,2265] .[2265,2266] name[2266,2270] ([2270,2271] name[2271,2273] .[2273,2274] name[2274,2280] )[2280,2281] ;[2281,2282] return[2285,2291] name[2292,2295] .[2295,2296] name[2296,2300] ([2300,2301] )[2301,2302] ;[2302,2303] }[2305,2306] )[2306,2307] ([2307,2308] )[2308,2309] )[2310,2311] ;[2311,2312] comment[2313,2374|2315,2374|2313,2315]// name[2375,2382] .[2382,2383] name[2383,2386] ([2386,2387] ([2389,2390] function[2390,2398] ([2399,2400] )[2400,2401] {[2402,2403] var[2406,2409] name[2410,2413] =[2414,2415] [[2416,2417] ][2417,2418] ;[2418,2419] ([2422,2423] {[2423,2424] ...[2425,2428] name[2428,2431] ,[2431,2432] name[2433,2434] :[2434,2435] num[2436,2437] }[2438,2439] )[2439,2440] .[2440,2441] name[2441,2442] =[2443,2444] name[2445,2448] .[2448,2449] name[2449,2453] ([2453,2454] string[2454,2462|2455,2461]="spread" )[2462,2463] ;[2463,2464] return[2467,2473] name[2474,2477] .[2477,2478] name[2478,2482] ([2482,2483] )[2483,2484] ;[2484,2485] }[2487,2488] )[2488,2489] ([2489,2490] )[2490,2491] )[2492,2493] ;[2493,2494] comment[2495,2546|2497,2546|2495,2497]// name[2547,2554] .[2554,2555] name[2555,2558] ([2558,2559] ([2561,2562] function[2562,2570] ([2571,2572] )[2572,2573] {[2574,2575] var[2578,2581] name[2582,2585] =[2586,2587] [[2588,2589] ][2589,2590] ;[2590,2591] var[2594,2597] name[2598,2603] =[2604,2605] comment[2606,2617|2608,2615|2606,2608]/* {[2618,2619] }[2619,2620] ;[2620,2621] name[2624,2629] .[2629,2630] name[2630,2631] =[2632,2633] name[2634,2637] .[2637,2638] name[2638,2642] ([2642,2643] string[2643,2652|2644,2651]="comment" )[2652,2653] ;[2653,2654] return[2657,2663] name[2664,2667] .[2667,2668] name[2668,2672] ([2672,2673] )[2673,2674] ;[2674,2675] }[2677,2678] )[2678,2679] ([2679,2680] )[2680,2681] )[2682,2683] ;[2683,2684] end=2685
```

## parses: tree

```
Program[0,2685] sourceType="module"
  body[0]: VariableDeclaration[77,99] kind="var"
    declarations: VariableDeclarator[81,98]
      id: Identifier[81,89] name="shadowed"
      init: Literal[92,98] value="PASS" raw="\"PASS\""
  body[1]: TryStatement[100,169]
    block: BlockStatement[104,123]
      body: ThrowStatement[107,121]
        argument: Literal[113,120] value="FAIL1" raw="\"FAIL1\""
    handler: CatchClause[124,169]
      param: Identifier[131,139] name="shadowed"
      body: BlockStatement[141,169]
        body: VariableDeclaration[144,167] kind="var"
          declarations: VariableDeclarator[148,166]
            id: Identifier[148,156] name="shadowed"
            init: Literal[159,166] value="FAIL2" raw="\"FAIL2\""
  body[2]: ExpressionStatement[170,192]
    expression: CallExpression[170,191]
      callee: MemberExpression[170,181]
        object: Identifier[170,177] name="console"
        property: Identifier[178,181] name="log"
      arguments: Identifier[182,190] name="shadowed"
  body[3]: ExpressionStatement[193,347]
    expression: CallExpression[193,346]
      callee: MemberExpression[193,204]
        object: Identifier[193,200] name="console"
        property: Identifier[201,204] name="log"
      arguments: CallExpression[207,344]
        callee: FunctionExpression[208,339]
          params: Identifier[218,221] name="log"
          body: BlockStatement[223,339]
            body[0]: VariableDeclaration[227,240] kind="var"
              declarations: VariableDeclarator[231,239]
                id: Identifier[231,235] name="kept"
                init: Literal[238,239] value=1 raw="1"
            body[1]: TryStatement[243,314]
              block: BlockStatement[247,264]
                body: ThrowStatement[252,260]
                  argument: Literal[258,259] value=0 raw="0"
              handler: CatchClause[265,314]
                param: Identifier[272,276] name="kept"
                body: BlockStatement[278,314]
                  body: VariableDeclaration[283,310] kind="var"
                    declarations: VariableDeclarator[287,309]
                      id: Identifier[287,291] name="kept"
                      init: CallExpression[294,309]
                        callee: MemberExpression[294,302]
                          object: Identifier[294,297] name="log"
                          property: Identifier[298,302] name="push"
                        arguments: Literal[303,308] value="set" raw="\"set\""
            body[2]: ReturnStatement[317,336]
              argument: ArrayExpression[324,335]
                elements[0]: Identifier[325,329] name="kept"
                elements[1]: Identifier[331,334] name="log"
        arguments: ArrayExpression[341,343]
  body[4]: ExpressionStatement[348,474]
    expression: CallExpression[348,473]
      callee: MemberExpression[348,359]
        object: Identifier[348,355] name="console"
        property: Identifier[356,359] name="log"
      arguments: CallExpression[362,471]
        callee: FunctionExpression[363,468]
          body: BlockStatement[375,468]
            body[0]: ExpressionStatement[379,387]
              expression: UpdateExpression[379,386] operator="++"
                argument: Identifier[379,384] name="count"
            body[1]: TryStatement[390,445]
              block: BlockStatement[394,411]
                body: ThrowStatement[399,407]
                  argument: Literal[405,406] value=0 raw="0"
              handler: CatchClause[412,445]
                param: Identifier[419,424] name="count"
                body: BlockStatement[426,445]
                  body: VariableDeclaration[431,441] kind="var"
                    declarations: VariableDeclarator[435,440]
                      id: Identifier[435,440] name="count"
            body[2]: ReturnStatement[448,465]
              argument: Literal[455,464] value="dropped" raw="\"dropped\""
  body[5]: ExpressionStatement[547,666]
    expression: CallExpression[547,665]
      callee: MemberExpression[547,558]
        object: Identifier[547,554] name="console"
        property: Identifier[555,558] name="log"
      arguments: CallExpression[561,663]
        callee: FunctionExpression[562,660]
          body: BlockStatement[574,660]
            body: TryStatement[578,657]
              block: BlockStatement[582,599]
                body: ThrowStatement[587,595]
                  argument: Literal[593,594] value=0 raw="0"
              handler: CatchClause[600,657]
                param: Identifier[607,611] name="read"
                body: BlockStatement[613,657]
                  body[0]: VariableDeclaration[618,637] kind="var"
                    declarations: VariableDeclarator[622,636]
                      id: Identifier[622,626] name="read"
                      init: Literal[629,636] value="inner" raw="\"inner\""
                  body[1]: ReturnStatement[641,653]
                    argument: Identifier[648,652] name="read"
  body[6]: ExpressionStatement[667,788]
    expression: CallExpression[667,787]
      callee: MemberExpression[667,678]
        object: Identifier[667,674] name="console"
        property: Identifier[675,678] name="log"
      arguments: CallExpression[681,785]
        callee: FunctionExpression[682,782]
          body: BlockStatement[694,782]
            body[0]: TryStatement[698,763]
              block: BlockStatement[702,719]
                body: ThrowStatement[707,715]
                  argument: Literal[713,714] value=0 raw="0"
              handler: CatchClause[720,763]
                param: Identifier[727,732] name="after"
                body: BlockStatement[734,763]
                  body: VariableDeclaration[739,759] kind="var"
                    declarations: VariableDeclarator[743,758]
                      id: Identifier[743,748] name="after"
                      init: Literal[751,758] value="inner" raw="\"inner\""
            body[1]: ReturnStatement[766,779]
              argument: Identifier[773,778] name="after"
  body[7]: ExpressionStatement[837,915]
    expression: CallExpression[837,914]
      callee: MemberExpression[837,848]
        object: Identifier[837,844] name="console"
        property: Identifier[845,848] name="log"
      arguments: CallExpression[851,912]
        callee: FunctionExpression[852,902]
          params: Identifier[862,867] name="value"
          body: BlockStatement[869,902]
            body[0]: VariableDeclaration[873,883] kind="var"
              declarations: VariableDeclarator[877,882]
                id: Identifier[877,882] name="value"
            body[1]: ReturnStatement[886,899]
              argument: Identifier[893,898] name="value"
        arguments: Literal[904,911] value="param" raw="\"param\""
  body[8]: ExpressionStatement[985,1096]
    expression: CallExpression[985,1095]
      callee: MemberExpression[985,996]
        object: Identifier[985,992] name="console"
        property: Identifier[993,996] name="log"
      arguments: CallExpression[999,1093]
        callee: FunctionExpression[1000,1083]
          params: Identifier[1010,1015] name="outer"
          body: BlockStatement[1017,1083]
            body: ReturnStatement[1021,1080]
              argument: CallExpression[1028,1079]
                callee: ArrowFunctionExpression[1029,1071] expression
                  params: Identifier[1030,1035] name="value"
                  body: ArrayExpression[1040,1071]
                    elements[0]: AssignmentExpression[1042,1055] operator="="
                      left: Identifier[1042,1047] name="value"
                      right: Literal[1050,1055] value="foo" raw="\"foo\""
                    elements[1]: MemberExpression[1058,1070] computed
                      object: Identifier[1058,1067] name="arguments"
                      property: Literal[1068,1069] value=0 raw="0"
                arguments: Literal[1073,1078] value="bar" raw="\"bar\""
        arguments: Literal[1085,1092] value="outer" raw="\"outer\""
  body[9]: ExpressionStatement[1097,1194]
    expression: CallExpression[1097,1193]
      callee: MemberExpression[1097,1108]
        object: Identifier[1097,1104] name="console"
        property: Identifier[1105,1108] name="log"
      arguments: CallExpression[1111,1191]
        callee: FunctionExpression[1112,1183]
          params: AssignmentPattern[1122,1135]
            left: Identifier[1122,1127] name="value"
            right: Literal[1130,1135] value="baz" raw="\"baz\""
          body: BlockStatement[1137,1183]
            body: ReturnStatement[1141,1180]
              argument: ArrayExpression[1148,1179]
                elements[0]: AssignmentExpression[1150,1163] operator="="
                  left: Identifier[1150,1155] name="value"
                  right: Literal[1158,1163] value="foo" raw="\"foo\""
                elements[1]: MemberExpression[1166,1178] computed
                  object: Identifier[1166,1175] name="arguments"
                  property: Literal[1176,1177] value=0 raw="0"
        arguments: Literal[1185,1190] value="bar" raw="\"bar\""
  body[10]: ExpressionStatement[1195,1284]
    expression: CallExpression[1195,1283]
      callee: MemberExpression[1195,1206]
        object: Identifier[1195,1202] name="console"
        property: Identifier[1203,1206] name="log"
      arguments: CallExpression[1209,1281]
        callee: FunctionExpression[1210,1273]
          params: Identifier[1220,1225] name="value"
          body: BlockStatement[1227,1273]
            body: ReturnStatement[1231,1270]
              argument: ArrayExpression[1238,1269]
                elements[0]: AssignmentExpression[1240,1253] operator="="
                  left: Identifier[1240,1245] name="value"
                  right: Literal[1248,1253] value="foo" raw="\"foo\""
                elements[1]: MemberExpression[1256,1268] computed
                  object: Identifier[1256,1265] name="arguments"
                  property: Literal[1266,1267] value=0 raw="0"
        arguments: Literal[1275,1280] value="bar" raw="\"bar\""
  body[11]: FunctionDeclaration[1347,1413] generator
    id: Identifier[1357,1365] name="generate"
    body: BlockStatement[1368,1413]
      body[0]: VariableDeclaration[1371,1387] kind="var"
        declarations: VariableDeclarator[1375,1386]
          id: Identifier[1375,1381] name="target"
          init: ObjectExpression[1384,1386]
      body[1]: ExpressionStatement[1389,1411]
        expression: AssignmentExpression[1389,1410] operator="="
          left: MemberExpression[1389,1400]
            object: Identifier[1389,1395] name="target"
            property: Identifier[1396,1400] name="prop"
          right: YieldExpression[1403,1410]
            argument: Literal[1409,1410] value=5 raw="5"
  body[12]: ExpressionStatement[1414,1451]
    expression: CallExpression[1414,1450]
      callee: MemberExpression[1414,1425]
        object: Identifier[1414,1421] name="console"
        property: Identifier[1422,1425] name="log"
      arguments: MemberExpression[1426,1449]
        object: CallExpression[1426,1443]
          callee: MemberExpression[1426,1441]
            object: CallExpression[1426,1436]
              callee: Identifier[1426,1434] name="generate"
            property: Identifier[1437,1441] name="next"
        property: Identifier[1444,1449] name="value"
  body[13]: ExpressionStatement[1452,1705]
    expression: CallExpression[1452,1704]
      callee: MemberExpression[1452,1463]
        object: Identifier[1452,1459] name="console"
        property: Identifier[1460,1463] name="log"
      arguments: CallExpression[1466,1702]
        callee: FunctionExpression[1467,1699]
          body: BlockStatement[1479,1699]
            body[0]: VariableDeclaration[1483,1496] kind="var"
              declarations: VariableDeclarator[1487,1495]
                id: Identifier[1487,1490] name="log"
                init: ArrayExpression[1493,1495]
            body[1]: VariableDeclaration[1499,1546] kind="var"
              declarations: VariableDeclarator[1503,1545]
                id: Identifier[1503,1510] name="handler"
                init: FunctionExpression[1513,1545]
                  body: BlockStatement[1525,1545]
                    body: ReturnStatement[1530,1541]
                      argument: Identifier[1537,1540] name="log"
            body[2]: ExpressionStatement[1549,1589]
              expression: AssignmentExpression[1549,1588] operator="="
                left: MemberExpression[1549,1568]
                  object: Identifier[1549,1556] name="handler"
                  property: Identifier[1557,1568] name="displayName"
                right: CallExpression[1571,1588]
                  callee: MemberExpression[1571,1579]
                    object: Identifier[1571,1574] name="log"
                    property: Identifier[1575,1579] name="push"
                  arguments: Literal[1580,1587] value="value" raw="\"value\""
            body[3]: ExpressionStatement[1592,1623]
              expression: AssignmentExpression[1592,1622] operator="="
                left: MemberExpression[1592,1604]
                  object: ObjectExpression[1593,1601]
                    properties: Property[1595,1599] kind="init"
                      key: Identifier[1595,1596] name="x"
                      value: Literal[1598,1599] value=0 raw="0"
                  property: Identifier[1603,1604] name="x"
                right: CallExpression[1607,1622]
                  callee: MemberExpression[1607,1615]
                    object: Identifier[1607,1610] name="log"
                    property: Identifier[1611,1615] name="push"
                  arguments: Literal[1616,1621] value="own" raw="\"own\""
            body[4]: ExpressionStatement[1626,1638]
              expression: AssignmentExpression[1626,1637] operator="="
                left: MemberExpression[1626,1633] computed
                  object: ObjectExpression[1627,1629]
                  property: Literal[1631,1632] value=1 raw="1"
                right: Literal[1636,1637] value=2 raw="2"
            body[5]: ExpressionStatement[1641,1675]
              expression: AssignmentExpression[1641,1674] operator="="
                left: MemberExpression[1641,1654]
                  object: ArrowFunctionExpression[1642,1649] expression
                    body: Literal[1648,1649] value=0 raw="0"
                  property: Identifier[1651,1654] name="tag"
                right: CallExpression[1657,1674]
                  callee: MemberExpression[1657,1665]
                    object: Identifier[1657,1660] name="log"
                    property: Identifier[1661,1665] name="push"
                  arguments: Literal[1666,1673] value="arrow" raw="\"arrow\""
            body[6]: ReturnStatement[1678,1696]
              argument: CallExpression[1685,1695]
                callee: MemberExpression[1685,1693]
                  object: Identifier[1685,1688] name="log"
                  property: Identifier[1689,1693] name="join"
  body[14]: ExpressionStatement[1784,2312]
    expression: CallExpression[1784,2311]
      callee: MemberExpression[1784,1795]
        object: Identifier[1784,1791] name="console"
        property: Identifier[1792,1795] name="log"
      arguments: CallExpression[1798,2309]
        callee: FunctionExpression[1799,2306]
          body: BlockStatement[1811,2306]
            body[0]: VariableDeclaration[1815,1828] kind="var"
              declarations: VariableDeclarator[1819,1827]
                id: Identifier[1819,1822] name="log"
                init: ArrayExpression[1825,1827]
            body[1]: ExpressionStatement[1831,1896]
              expression: AssignmentExpression[1831,1895] operator="="
                left: MemberExpression[1831,1884]
                  object: ObjectExpression[1832,1881]
                    properties: Property[1837,1877] kind="set"
                      key: Identifier[1841,1842] name="x"
                      value: FunctionExpression[1842,1877]
                        params: Identifier[1843,1848] name="value"
                        body: BlockStatement[1850,1877]
                          body: ExpressionStatement[1856,1872]
                            expression: CallExpression[1856,1871]
                              callee: MemberExpression[1856,1864]
                                object: Identifier[1856,1859] name="log"
                                property: Identifier[1860,1864] name="push"
                              arguments: Identifier[1865,1870] name="value"
                  property: Identifier[1883,1884] name="x"
                right: Literal[1887,1895] value="setter" raw="\"setter\""
            body[2]: ExpressionStatement[1899,1966]
              expression: AssignmentExpression[1899,1965] operator="="
                left: MemberExpression[1899,1955]
                  object: ObjectExpression[1900,1952]
                    properties: Property[1902,1950] kind="init"
                      key: Identifier[1902,1911] name="__proto__"
                      value: ObjectExpression[1913,1950]
                        properties: Property[1915,1948] kind="set"
                          key: Identifier[1919,1920] name="y"
                          value: FunctionExpression[1920,1948]
                            params: Identifier[1921,1926] name="value"
                            body: BlockStatement[1928,1948]
                              body: ExpressionStatement[1930,1946]
                                expression: CallExpression[1930,1945]
                                  callee: MemberExpression[1930,1938]
                                    object: Identifier[1930,1933] name="log"
                                    property: Identifier[1934,1938] name="push"
                                  arguments: Identifier[1939,1944] name="value"
                  property: Identifier[1954,1955] name="y"
                right: Literal[1958,1965] value="proto" raw="\"proto\""
            body[3]: VariableDeclaration[1969,1983] kind="var"
              declarations: VariableDeclarator[1973,1982]
                id: Identifier[1973,1977] name="kept"
                init: ObjectExpression[1980,1982]
            body[4]: ExpressionStatement[1986,2002]
              expression: AssignmentExpression[1986,2001] operator="="
                left: MemberExpression[1986,1992]
                  object: Identifier[1986,1990] name="kept"
                  property: Identifier[1991,1992] name="z"
                right: Literal[1995,2001] value="read" raw="\"read\""
            body[5]: ExpressionStatement[2005,2022]
              expression: CallExpression[2005,2021]
                callee: MemberExpression[2005,2013]
                  object: Identifier[2005,2008] name="log"
                  property: Identifier[2009,2013] name="push"
                arguments: MemberExpression[2014,2020]
                  object: Identifier[2014,2018] name="kept"
                  property: Identifier[2019,2020] name="z"
            body[6]: TryStatement[2025,2157]
              block: BlockStatement[2029,2112]
                body: ExpressionStatement[2034,2108]
                  expression: CallExpression[2034,2107]
                    callee: FunctionExpression[2035,2104]
                      body: BlockStatement[2047,2104]
                        body[0]: ExpressionStatement[2053,2066] directive="use strict"
                          expression: Literal[2053,2065] value="use strict" raw="\"use strict\""
                        body[1]: ExpressionStatement[2071,2099]
                          expression: AssignmentExpression[2071,2098] operator="="
                            left: MemberExpression[2071,2092]
                              object: FunctionExpression[2072,2086]
                                body: BlockStatement[2084,2086]
                              property: Identifier[2088,2092] name="name"
                            right: Literal[2095,2098] value="x" raw="\"x\""
              handler: CatchClause[2113,2157]
                param: Identifier[2120,2125] name="error"
                body: BlockStatement[2127,2157]
                  body: ExpressionStatement[2132,2153]
                    expression: CallExpression[2132,2152]
                      callee: MemberExpression[2132,2140]
                        object: Identifier[2132,2135] name="log"
                        property: Identifier[2136,2140] name="push"
                      arguments: MemberExpression[2141,2151]
                        object: Identifier[2141,2146] name="error"
                        property: Identifier[2147,2151] name="name"
            body[7]: VariableDeclaration[2160,2184] kind="var"
              declarations: VariableDeclarator[2164,2183]
                id: Identifier[2164,2166] name="fn"
                init: FunctionExpression[2169,2183]
                  body: BlockStatement[2181,2183]
            body[8]: TryStatement[2187,2259]
              block: BlockStatement[2191,2214]
                body: ExpressionStatement[2196,2210]
                  expression: AssignmentExpression[2196,2209] operator="="
                    left: MemberExpression[2196,2205]
                      object: Identifier[2196,2198] name="fn"
                      property: Identifier[2199,2205] name="length"
                    right: Literal[2208,2209] value=5 raw="5"
              handler: CatchClause[2215,2259]
                param: Identifier[2222,2227] name="error"
                body: BlockStatement[2229,2259]
                  body: ExpressionStatement[2234,2255]
                    expression: CallExpression[2234,2254]
                      callee: MemberExpression[2234,2242]
                        object: Identifier[2234,2237] name="log"
                        property: Identifier[2238,2242] name="push"
                      arguments: MemberExpression[2243,2253]
                        object: Identifier[2243,2248] name="error"
                        property: Identifier[2249,2253] name="name"
            body[9]: ExpressionStatement[2262,2282]
              expression: CallExpression[2262,2281]
                callee: MemberExpression[2262,2270]
                  object: Identifier[2262,2265] name="log"
                  property: Identifier[2266,2270] name="push"
                arguments: MemberExpression[2271,2280]
                  object: Identifier[2271,2273] name="fn"
                  property: Identifier[2274,2280] name="length"
            body[10]: ReturnStatement[2285,2303]
              argument: CallExpression[2292,2302]
                callee: MemberExpression[2292,2300]
                  object: Identifier[2292,2295] name="log"
                  property: Identifier[2296,2300] name="join"
  body[15]: ExpressionStatement[2375,2494]
    expression: CallExpression[2375,2493]
      callee: MemberExpression[2375,2386]
        object: Identifier[2375,2382] name="console"
        property: Identifier[2383,2386] name="log"
      arguments: CallExpression[2389,2491]
        callee: FunctionExpression[2390,2488]
          body: BlockStatement[2402,2488]
            body[0]: VariableDeclaration[2406,2419] kind="var"
              declarations: VariableDeclarator[2410,2418]
                id: Identifier[2410,2413] name="log"
                init: ArrayExpression[2416,2418]
            body[1]: ExpressionStatement[2422,2464]
              expression: AssignmentExpression[2422,2463] operator="="
                left: MemberExpression[2422,2442]
                  object: ObjectExpression[2423,2439]
                    properties[0]: SpreadElement[2425,2431]
                      argument: Identifier[2428,2431] name="log"
                    properties[1]: Property[2433,2437] kind="init"
                      key: Identifier[2433,2434] name="a"
                      value: Literal[2436,2437] value=1 raw="1"
                  property: Identifier[2441,2442] name="b"
                right: CallExpression[2445,2463]
                  callee: MemberExpression[2445,2453]
                    object: Identifier[2445,2448] name="log"
                    property: Identifier[2449,2453] name="push"
                  arguments: Literal[2454,2462] value="spread" raw="\"spread\""
            body[2]: ReturnStatement[2467,2485]
              argument: CallExpression[2474,2484]
                callee: MemberExpression[2474,2482]
                  object: Identifier[2474,2477] name="log"
                  property: Identifier[2478,2482] name="join"
  body[16]: ExpressionStatement[2547,2684]
    expression: CallExpression[2547,2683]
      callee: MemberExpression[2547,2558]
        object: Identifier[2547,2554] name="console"
        property: Identifier[2555,2558] name="log"
      arguments: CallExpression[2561,2681]
        callee: FunctionExpression[2562,2678]
          body: BlockStatement[2574,2678]
            body[0]: VariableDeclaration[2578,2591] kind="var"
              declarations: VariableDeclarator[2582,2590]
                id: Identifier[2582,2585] name="log"
                init: ArrayExpression[2588,2590]
            body[1]: VariableDeclaration[2594,2621] kind="var"
              declarations: VariableDeclarator[2598,2620]
                id: Identifier[2598,2603] name="fresh"
                init: ObjectExpression[2618,2620]
            body[2]: ExpressionStatement[2624,2654]
              expression: AssignmentExpression[2624,2653] operator="="
                left: MemberExpression[2624,2631]
                  object: Identifier[2624,2629] name="fresh"
                  property: Identifier[2630,2631] name="c"
                right: CallExpression[2634,2653]
                  callee: MemberExpression[2634,2642]
                    object: Identifier[2634,2637] name="log"
                    property: Identifier[2638,2642] name="push"
                  arguments: Literal[2643,2652] value="comment" raw="\"comment\""
            body[3]: ReturnStatement[2657,2675]
              argument: CallExpression[2664,2674]
                callee: MemberExpression[2664,2672]
                  object: Identifier[2664,2667] name="log"
                  property: Identifier[2668,2672] name="join"
```

## prints {"mode":"beautify"}: code

```
var shadowed = "PASS";
try {
  throw "FAIL1";
} catch (shadowed) {
  var shadowed = "FAIL2";
}
console.log(shadowed);
console.log(
  function (log) {
    var kept = 1;
    try {
      throw 0;
    } catch (kept) {
      var kept = log.push("set");
    }
    return [kept, log];
  }([])
);
console.log(
  function () {
    count++;
    try {
      throw 0;
    } catch (count) {
      var count;
    }
    return "dropped";
  }()
);
console.log(
  function () {
    try {
      throw 0;
    } catch (read) {
      var read = "inner";
      return read;
    }
  }()
);
console.log(
  function () {
    try {
      throw 0;
    } catch (after) {
      var after = "inner";
    }
    return after;
  }()
);
console.log(
  function (value) {
    var value;
    return value;
  }("param")
);
console.log(
  function (outer) {
    return ((value) => [value = "foo", arguments[0]])("bar");
  }("outer")
);
console.log(
  function (value = "baz") {
    return [value = "foo", arguments[0]];
  }("bar")
);
console.log(
  function (value) {
    return [value = "foo", arguments[0]];
  }("bar")
);
function* generate() {
  var target = {};
  target.prop = yield 5;
}
console.log(generate().next().value);
console.log(
  function () {
    var log = [];
    var handler = function () {
      return log;
    };
    handler.displayName = log.push("value");
    ({ x: 0 }).x = log.push("own");
    ({})[1] = 2;
    (() => 0).tag = log.push("arrow");
    return log.join();
  }()
);
console.log(
  function () {
    var log = [];
    (
      {
        set x(value) {
          log.push(value);
        }
      }
    ).x =
      "setter";
    (
      {
        __proto__: {
          set y(value) {
            log.push(value);
          },
        }
      }
    ).y =
      "proto";
    var kept = {};
    kept.z = "read";
    log.push(kept.z);
    try {
      (
        function () {
          "use strict";
          (function () {}).name = "x";
        }
      )();
    } catch (error) {
      log.push(error.name);
    }
    var fn = function () {};
    try {
      fn.length = 5;
    } catch (error) {
      log.push(error.name);
    }
    log.push(fn.length);
    return log.join();
  }()
);
console.log(
  function () {
    var log = [];
    ({ ...log, a: 1 }).b = log.push("spread");
    return log.join();
  }()
);
console.log(
  function () {
    var log = [];
    var fresh = {};
    fresh.c = log.push("comment");
    return log.join();
  }()
);
```

## prints {"mode":"minify"}: code

```
var shadowed="PASS";try{throw"FAIL1"}catch(shadowed){var shadowed="FAIL2"}console.log(shadowed);console.log(function(log){var kept=1;try{throw 0}catch(kept){var kept=log.push("set")}return[kept,log]}([]));console.log(function(){count++;try{throw 0}catch(count){var count}return"dropped"}());console.log(function(){try{throw 0}catch(read){var read="inner";return read}}());console.log(function(){try{throw 0}catch(after){var after="inner"}return after}());console.log(function(value){var value;return value}("param"));console.log(function(outer){return(value=>[value="foo",arguments[0]])("bar")}("outer"));console.log(function(value="baz"){return[value="foo",arguments[0]]}("bar"));console.log(function(value){return[value="foo",arguments[0]]}("bar"));function*generate(){var target={};target.prop=yield 5}console.log(generate().next().value);console.log(function(){var log=[];var handler=function(){return log};handler.displayName=log.push("value");({x:0}).x=log.push("own");({})[1]=2;(()=>0).tag=log.push("arrow");return log.join()}());console.log(function(){var log=[];({set x(value){log.push(value)}}).x="setter";({__proto__:{set y(value){log.push(value)}}}).y="proto";var kept={};kept.z="read";log.push(kept.z);try{(function(){"use strict";(function(){}).name="x"})()}catch(error){log.push(error.name)}var fn=function(){};try{fn.length=5}catch(error){log.push(error.name)}log.push(fn.length);return log.join()}());console.log(function(){var log=[];({...log,a:1}).b=log.push("spread");return log.join()}());console.log(function(){var log=[];var fresh={};fresh.c=log.push("comment");return log.join()}());
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
try{throw"FAIL1"}catch(o){}console.log("PASS"),console.log(function(o){try{throw 0}catch(r){o.push("set")}return[1,o]}([])),console.log(function(){try{throw 0}catch(o){}return"dropped"}()),console.log(function(){try{throw 0}catch(o){var o="inner";return o}}()),console.log(function(){try{throw 0}catch(o){var o="inner"}return o}()),console.log("param"),console.log(function(o){return(o=>["foo",arguments[0]])("bar")}("outer")),console.log(function(o="baz"){return["foo",arguments[0]]}("bar")),console.log(function(o){return[o="foo",arguments[0]]}("bar")),console.log(function*(){({}).prop=yield 5}().next().value),console.log(function(){var o=[];return function(){return o}.displayName=o.push("value"),{x:0}.x=o.push("own"),{}[1]=2,(()=>0).tag=o.push("arrow"),o.join()}()),console.log(function(){var o=[];({set x(r){o.push(r)}}).x="setter";({__proto__:{set y(r){o.push(r)}}}).y="proto";var r={};r.z="read",o.push(r.z);try{!function(){"use strict";(function(){}).name="x"}()}catch(r){o.push(r.name)}var e=function(){};try{e.length=5}catch(r){o.push(r.name)}return o.push(e.length),o.join()}()),console.log(function(){var o=[];return{...o,a:1}.b=o.push("spread"),o.join()}()),console.log(function(){var o=[];({}).c=o.push("comment");return o.join()}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var shadowed="PASS";try{throw"FAIL1"}catch(shadowed){}console.log(shadowed),console.log(function(log){try{throw 0}catch(kept){log.push("set")}return[1,log]}([])),console.log(function(){try{throw 0}catch(count){}return"dropped"}()),console.log(function(){try{throw 0}catch(read){var read="inner";return read}}()),console.log(function(){try{throw 0}catch(after){var after="inner"}return after}()),console.log("param"),console.log(function(outer){return(value=>["foo",arguments[0]])("bar")}("outer")),console.log(function(value="baz"){return["foo",arguments[0]]}("bar")),console.log(function(value){return[value="foo",arguments[0]]}("bar"));function*generate(){({}).prop=yield 5}console.log(generate().next().value),console.log(function(){var log=[];return function(){return log}.displayName=log.push("value"),{x:0}.x=log.push("own"),{}[1]=2,(()=>0).tag=log.push("arrow"),log.join()}()),console.log(function(){var log=[];({set x(value){log.push(value)}}).x="setter";({__proto__:{set y(value){log.push(value)}}}).y="proto";var kept={};kept.z="read",log.push(kept.z);try{!function(){"use strict";(function(){}).name="x"}()}catch(error){log.push(error.name)}var fn=function(){};try{fn.length=5}catch(error){log.push(error.name)}return log.push(fn.length),log.join()}()),console.log(function(){var log=[];return{...log,a:1}.b=log.push("spread"),log.join()}()),console.log(function(){var log=[];({}).c=log.push("comment");return log.join()}());
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
try{throw"FAIL1"}catch(shadowed){}console.log("PASS"),console.log(function(log){try{throw 0}catch(kept){log.push("set")}return[1,log]}([])),console.log(function(){try{throw 0}catch(count){}return"dropped"}()),console.log(function(){try{throw 0}catch(read){var read="inner";return read}}()),console.log(function(){try{throw 0}catch(after){var after="inner"}return after}()),console.log(function(){return"param"}()),console.log(function(outer){return(value=>["foo",arguments[0]])("bar")}("outer")),console.log(function(value="baz"){return["foo",arguments[0]]}("bar")),console.log(function(value){return[value="foo",arguments[0]]}("bar"));function*generate(){({}).prop=yield 5}console.log(generate().next().value),console.log(function(){var log=[];(function(){return log}).displayName=log.push("value");return{x:0}.x=log.push("own"),{}[1]=2,(()=>0).tag=log.push("arrow"),log.join()}()),console.log(function(){var log=[];({set x(value){log.push(value)}}).x="setter";({__proto__:{set y(value){log.push(value)}}}).y="proto";var kept={};kept.z="read",log.push(kept.z);try{!function(){"use strict";(function(){}).name="x"}()}catch(error){log.push(error.name)}var fn=function(){};try{fn.length=5}catch(error){log.push(error.name)}return log.push(fn.length),log.join()}()),console.log(function(){var log=[];return{...log,a:1}.b=log.push("spread"),log.join()}()),console.log(function(){var log=[];({}).c=log.push("comment");return log.join()}());
```

## prints {"mode":"copy"}: code

```
// A `var` naming a catch parameter sets the parameter, which nothing reads.
var shadowed = "PASS";
try {
	throw "FAIL1";
} catch (shadowed) {
	var shadowed = "FAIL2";
}
console.log(shadowed);
console.log(
	(function (log) {
		var kept = 1;
		try {
			throw 0;
		} catch (kept) {
			var kept = log.push("set");
		}
		return [kept, log];
	})([])
);
console.log(
	(function () {
		count++;
		try {
			throw 0;
		} catch (count) {
			var count;
		}
		return "dropped";
	})()
);
// Read in the clause, or declared only there and read after, it stays.
console.log(
	(function () {
		try {
			throw 0;
		} catch (read) {
			var read = "inner";
			return read;
		}
	})()
);
console.log(
	(function () {
		try {
			throw 0;
		} catch (after) {
			var after = "inner";
		}
		return after;
	})()
);
// A `var` of a parameter declares nothing new.
console.log(
	(function (value) {
		var value;
		return value;
	})("param")
);
// An arrow, or a function with a default, does not map `arguments`.
console.log(
	(function (outer) {
		return ((value) => [(value = "foo"), arguments[0]])("bar");
	})("outer")
);
console.log(
	(function (value = "baz") {
		return [(value = "foo"), arguments[0]];
	})("bar")
);
console.log(
	(function (value) {
		return [(value = "foo"), arguments[0]];
	})("bar")
);
// Setting a property of a fresh literal runs only its value.
function* generate() {
	var target = {};
	target.prop = yield 5;
}
console.log(generate().next().value);
console.log(
	(function () {
		var log = [];
		var handler = function () {
			return log;
		};
		handler.displayName = log.push("value");
		({ x: 0 }).x = log.push("own");
		({})[1] = 2;
		(() => 0).tag = log.push("arrow");
		return log.join();
	})()
);
// An accessor, a prototype, a read-only key or a later read keeps the write.
console.log(
	(function () {
		var log = [];
		({
			set x(value) {
				log.push(value);
			}
		}).x = "setter";
		({ __proto__: { set y(value) { log.push(value); } } }).y = "proto";
		var kept = {};
		kept.z = "read";
		log.push(kept.z);
		try {
			(function () {
				"use strict";
				(function () {}).name = "x";
			})();
		} catch (error) {
			log.push(error.name);
		}
		var fn = function () {};
		try {
			fn.length = 5;
		} catch (error) {
			log.push(error.name);
		}
		log.push(fn.length);
		return log.join();
	})()
);
// A spread may run a getter: the literal and its write stay.
console.log(
	(function () {
		var log = [];
		({ ...log, a: 1 }).b = log.push("spread");
		return log.join();
	})()
);
// A comment on the folded literal keeps the write.
console.log(
	(function () {
		var log = [];
		var fresh = /*! kept */ {};
		fresh.c = log.push("comment");
		return log.join();
	})()
);

```
