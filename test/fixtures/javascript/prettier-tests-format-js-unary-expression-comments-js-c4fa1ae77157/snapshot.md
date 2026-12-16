## tokenizes: tokens

```
!/~[0,1] name[1,2] ;[2,3] !/~[4,5] ([5,6] name[6,7] comment[8,17|10,15|8,10]/* )[17,18] ;[18,19] !/~[20,21] ([21,22] comment[22,31|24,29|22,24]/* name[32,33] )[33,34] ;[34,35] !/~[36,37] ([37,38] comment[41,50|43,48|41,43]/* name[53,54] )[55,56] ;[56,57] !/~[58,59] ([59,60] name[63,64] comment[67,76|69,74|67,69]/* )[77,78] ;[78,79] !/~[80,81] ([81,82] name[85,86] comment[87,93|89,93|87,89]// )[94,95] ;[95,96] !/~[98,99] ([99,100] name[100,101] +/-[102,103] name[104,105] )[105,106] ;[106,107] !/~[108,109] ([109,110] name[110,111] +/-[112,113] name[114,115] comment[116,125|118,123|116,118]/* )[125,126] ;[126,127] !/~[128,129] ([129,130] comment[130,139|132,137|130,132]/* name[140,141] +/-[142,143] name[144,145] )[145,146] ;[146,147] !/~[148,149] ([149,150] comment[153,162|155,160|153,155]/* name[165,166] +/-[167,168] name[169,170] )[171,172] ;[172,173] !/~[174,175] ([175,176] name[179,180] +/-[181,182] name[183,184] comment[187,196|189,194|187,189]/* )[197,198] ;[198,199] !/~[200,201] ([201,202] name[205,206] +/-[207,208] name[209,210] comment[211,217|213,217|211,213]// )[218,219] ;[219,220] !/~[222,223] ([223,224] name[224,225] ||[226,228] name[229,230] )[230,231] ;[231,232] !/~[233,234] ([234,235] comment[235,244|237,242|235,237]/* name[245,246] ||[247,249] name[250,251] )[251,252] ;[252,253] !/~[254,255] ([255,256] name[256,257] ||[258,260] name[261,262] comment[263,272|265,270|263,265]/* )[272,273] ;[273,274] !/~[275,276] ([276,277] comment[280,289|282,287|280,282]/* name[292,293] ||[294,296] name[297,298] )[299,300] ;[300,301] !/~[302,303] ([303,304] name[307,308] ||[309,311] name[312,313] comment[316,325|318,323|316,318]/* )[326,327] ;[327,328] !/~[329,330] ([330,331] name[334,335] ||[336,338] name[339,340] comment[341,347|343,347|341,343]// )[348,349] ;[349,350] !/~[352,353] [[353,354] num[354,355] ,[355,356] num[357,358] ,[358,359] num[360,361] ][361,362] ;[362,363] !/~[364,365] ([365,366] [[366,367] num[367,368] ,[368,369] num[370,371] ,[371,372] num[373,374] ][374,375] comment[376,385|378,383|376,378]/* )[385,386] ;[386,387] !/~[388,389] ([389,390] comment[390,399|392,397|390,392]/* [[400,401] num[401,402] ,[402,403] num[404,405] ,[405,406] num[407,408] ][408,409] )[409,410] ;[410,411] !/~[412,413] ([413,414] comment[417,426|419,424|417,419]/* [[429,430] num[430,431] ,[431,432] num[433,434] ,[434,435] num[436,437] ][437,438] )[439,440] ;[440,441] !/~[442,443] ([443,444] [[447,448] num[448,449] ,[449,450] num[451,452] ,[452,453] num[454,455] ][455,456] comment[459,468|461,466|459,461]/* )[469,470] ;[470,471] !/~[472,473] ([473,474] [[477,478] num[478,479] ,[479,480] num[481,482] ,[482,483] num[484,485] ][485,486] comment[487,493|489,493|487,489]// )[494,495] ;[495,496] !/~[498,499] {[499,500] name[501,502] :[502,503] num[504,505] ,[505,506] name[507,508] :[508,509] num[510,511] }[512,513] ;[513,514] !/~[515,516] ([516,517] {[517,518] name[519,520] :[520,521] num[522,523] ,[523,524] name[525,526] :[526,527] num[528,529] }[530,531] comment[532,541|534,539|532,534]/* )[541,542] ;[542,543] !/~[544,545] ([545,546] comment[546,555|548,553|546,548]/* {[556,557] name[558,559] :[559,560] num[561,562] ,[562,563] name[564,565] :[565,566] num[567,568] }[569,570] )[570,571] ;[571,572] !/~[573,574] ([574,575] comment[578,587|580,585|578,580]/* {[590,591] name[592,593] :[593,594] num[595,596] ,[596,597] name[598,599] :[599,600] num[601,602] }[603,604] )[605,606] ;[606,607] !/~[608,609] ([609,610] {[613,614] name[615,616] :[616,617] num[618,619] ,[619,620] name[621,622] :[622,623] num[624,625] }[626,627] comment[630,639|632,637|630,632]/* )[640,641] ;[641,642] !/~[643,644] ([644,645] {[648,649] name[650,651] :[651,652] num[653,654] ,[654,655] name[656,657] :[657,658] num[659,660] }[661,662] comment[663,669|665,669|663,665]// )[670,671] !/~[673,674] function[674,682] ([682,683] )[683,684] {[685,686] return[689,695] name[696,697] ;[697,698] }[699,700] ;[700,701] !/~[702,703] ([703,704] function[707,715] ([715,716] )[716,717] {[718,719] return[724,730] name[731,732] ;[732,733] }[736,737] comment[738,747|740,745|738,740]/* )[748,749] ;[749,750] !/~[751,752] ([752,753] comment[756,765|758,763|756,758]/* function[766,774] ([774,775] )[775,776] {[777,778] return[783,789] name[790,791] ;[791,792] }[795,796] )[797,798] ;[798,799] !/~[800,801] ([801,802] comment[805,814|807,812|805,807]/* function[817,825] ([825,826] )[826,827] {[828,829] return[834,840] name[841,842] ;[842,843] }[846,847] )[848,849] ;[849,850] !/~[851,852] ([852,853] function[856,864] ([864,865] )[865,866] {[867,868] return[873,879] name[880,881] ;[881,882] }[885,886] comment[889,898|891,896|889,891]/* )[899,900] ;[900,901] !/~[902,903] ([903,904] function[907,915] ([915,916] )[916,917] {[918,919] return[924,930] name[931,932] ;[932,933] }[936,937] comment[938,944|940,944|938,940]// )[945,946] !/~[948,949] +/-[949,950] num[950,951] ;[951,952] !/~[953,954] ([954,955] +/-[955,956] num[956,957] comment[958,967|960,965|958,960]/* )[967,968] ;[968,969] !/~[970,971] ([971,972] comment[972,981|974,979|972,974]/* +/-[982,983] num[983,984] )[984,985] ;[985,986] !/~[987,988] ([988,989] comment[992,1001|994,999|992,994]/* +/-[1004,1005] num[1005,1006] )[1007,1008] ;[1008,1009] !/~[1010,1011] ([1011,1012] +/-[1015,1016] num[1016,1017] comment[1020,1029|1022,1027|1020,1022]/* )[1030,1031] ;[1031,1032] !/~[1033,1034] ([1034,1035] +/-[1038,1039] num[1039,1040] comment[1041,1047|1043,1047|1041,1043]// )[1048,1049] ;[1049,1050] !/~[1052,1053] +/-[1053,1054] ([1054,1055] comment[1058,1067|1060,1065|1058,1060]/* num[1070,1071] )[1072,1073] ;[1073,1074] !/~[1075,1076] ([1076,1077] comment[1077,1086|1079,1084|1077,1079]/* +/-[1087,1088] ([1088,1089] num[1089,1090] comment[1091,1100|1093,1098|1091,1093]/* )[1100,1101] )[1101,1102] ;[1102,1103] !/~[1104,1105] ([1105,1106] +/-[1106,1107] ([1107,1108] num[1108,1109] comment[1110,1119|1112,1117|1110,1112]/* )[1119,1120] comment[1121,1130|1123,1128|1121,1123]/* )[1130,1131] ;[1131,1132] !/~[1133,1134] ([1134,1135] comment[1138,1147|1140,1145|1138,1140]/* +/-[1150,1151] ([1151,1152] comment[1157,1166|1159,1164|1157,1159]/* num[1171,1172] )[1175,1176] )[1177,1178] ;[1178,1179] !/~[1180,1181] ([1181,1182] +/-[1185,1186] ([1186,1187] num[1192,1193] comment[1198,1207|1200,1205|1198,1200]/* )[1210,1211] comment[1214,1223|1216,1221|1214,1216]/* )[1224,1225] ;[1225,1226] !/~[1227,1228] ([1228,1229] +/-[1232,1233] ([1233,1234] num[1239,1240] comment[1241,1250|1243,1248|1241,1243]/* )[1253,1254] comment[1255,1261|1257,1261|1255,1257]// )[1262,1263] ;[1263,1264] !/~[1266,1267] ([1267,1268] name[1268,1269] =[1270,1271] name[1272,1273] )[1273,1274] ;[1274,1275] !/~[1276,1277] ([1277,1278] name[1278,1279] =[1280,1281] name[1282,1283] comment[1284,1293|1286,1291|1284,1286]/* )[1293,1294] ;[1294,1295] !/~[1296,1297] ([1297,1298] comment[1298,1307|1300,1305|1298,1300]/* name[1308,1309] =[1310,1311] name[1312,1313] )[1313,1314] ;[1314,1315] !/~[1316,1317] ([1317,1318] comment[1321,1330|1323,1328|1321,1323]/* name[1333,1334] =[1335,1336] name[1337,1338] )[1339,1340] ;[1340,1341] !/~[1342,1343] ([1343,1344] name[1347,1348] =[1349,1350] name[1351,1352] comment[1355,1364|1357,1362|1355,1357]/* )[1365,1366] ;[1366,1367] !/~[1368,1369] ([1369,1370] name[1373,1374] =[1375,1376] name[1377,1378] comment[1379,1385|1381,1385|1379,1381]// )[1386,1387] ;[1387,1388] !/~[1390,1391] name[1391,1392] .[1392,1393] name[1393,1394] ;[1394,1395] !/~[1396,1397] ([1397,1398] name[1398,1399] .[1399,1400] name[1400,1401] comment[1402,1411|1404,1409|1402,1404]/* )[1411,1412] ;[1412,1413] !/~[1414,1415] ([1415,1416] comment[1416,1425|1418,1423|1416,1418]/* name[1426,1427] .[1427,1428] name[1428,1429] )[1429,1430] ;[1430,1431] !/~[1432,1433] ([1433,1434] comment[1437,1446|1439,1444|1437,1439]/* name[1449,1450] .[1450,1451] name[1451,1452] )[1453,1454] ;[1454,1455] !/~[1456,1457] ([1457,1458] name[1461,1462] .[1462,1463] name[1463,1464] comment[1467,1476|1469,1474|1467,1469]/* )[1477,1478] ;[1478,1479] !/~[1480,1481] ([1481,1482] name[1485,1486] .[1486,1487] name[1487,1488] comment[1489,1495|1491,1495|1489,1491]// )[1496,1497] ;[1497,1498] !/~[1500,1501] ([1501,1502] name[1502,1503] ?[1504,1505] name[1506,1507] :[1508,1509] name[1510,1511] )[1511,1512] ;[1512,1513] !/~[1514,1515] ([1515,1516] name[1516,1517] ?[1518,1519] name[1520,1521] :[1522,1523] name[1524,1525] comment[1526,1535|1528,1533|1526,1528]/* )[1535,1536] ;[1536,1537] !/~[1538,1539] ([1539,1540] comment[1540,1549|1542,1547|1540,1542]/* name[1550,1551] ?[1552,1553] name[1554,1555] :[1556,1557] name[1558,1559] )[1559,1560] ;[1560,1561] !/~[1562,1563] ([1563,1564] comment[1567,1576|1569,1574|1567,1569]/* name[1579,1580] ?[1581,1582] name[1583,1584] :[1585,1586] name[1587,1588] )[1589,1590] ;[1590,1591] !/~[1592,1593] ([1593,1594] name[1597,1598] ?[1599,1600] name[1601,1602] :[1603,1604] name[1605,1606] comment[1609,1618|1611,1616|1609,1611]/* )[1619,1620] ;[1620,1621] !/~[1622,1623] ([1623,1624] name[1627,1628] ?[1629,1630] name[1631,1632] :[1633,1634] name[1635,1636] comment[1637,1643|1639,1643|1637,1639]// )[1644,1645] ;[1645,1646] !/~[1648,1649] name[1649,1650] ([1650,1651] )[1651,1652] ;[1652,1653] !/~[1654,1655] ([1655,1656] name[1656,1657] ([1657,1658] )[1658,1659] comment[1660,1669|1662,1667|1660,1662]/* )[1669,1670] ;[1670,1671] !/~[1672,1673] ([1673,1674] comment[1674,1683|1676,1681|1674,1676]/* name[1684,1685] ([1685,1686] )[1686,1687] )[1687,1688] ;[1688,1689] !/~[1690,1691] ([1691,1692] comment[1695,1704|1697,1702|1695,1697]/* name[1707,1708] ([1708,1709] )[1709,1710] )[1711,1712] ;[1712,1713] !/~[1714,1715] ([1715,1716] name[1719,1720] ([1720,1721] )[1721,1722] comment[1725,1734|1727,1732|1725,1727]/* )[1735,1736] ;[1736,1737] !/~[1738,1739] ([1739,1740] name[1743,1744] ([1744,1745] )[1745,1746] comment[1747,1753|1749,1753|1747,1749]// )[1754,1755] ;[1755,1756] !/~[1758,1759] new[1759,1762] name[1763,1764] ([1764,1765] )[1765,1766] ;[1766,1767] !/~[1768,1769] ([1769,1770] new[1770,1773] name[1774,1775] ([1775,1776] )[1776,1777] comment[1778,1787|1780,1785|1778,1780]/* )[1787,1788] ;[1788,1789] !/~[1790,1791] ([1791,1792] comment[1792,1801|1794,1799|1792,1794]/* new[1802,1805] name[1806,1807] ([1807,1808] )[1808,1809] )[1809,1810] ;[1810,1811] !/~[1812,1813] ([1813,1814] comment[1817,1826|1819,1824|1817,1819]/* new[1829,1832] name[1833,1834] ([1834,1835] )[1835,1836] )[1837,1838] ;[1838,1839] !/~[1840,1841] ([1841,1842] new[1845,1848] name[1849,1850] ([1850,1851] )[1851,1852] comment[1855,1864|1857,1862|1855,1857]/* )[1865,1866] ;[1866,1867] !/~[1868,1869] ([1869,1870] new[1873,1876] name[1877,1878] ([1878,1879] )[1879,1880] comment[1881,1887|1883,1887|1881,1883]// )[1888,1889] ;[1889,1890] !/~[1892,1893] ([1893,1894] name[1894,1895] ,[1895,1896] name[1897,1898] )[1898,1899] ;[1899,1900] !/~[1901,1902] ([1902,1903] name[1903,1904] ,[1904,1905] name[1906,1907] comment[1908,1917|1910,1915|1908,1910]/* )[1917,1918] ;[1918,1919] !/~[1920,1921] ([1921,1922] comment[1922,1931|1924,1929|1922,1924]/* name[1932,1933] ,[1933,1934] name[1935,1936] )[1936,1937] ;[1937,1938] !/~[1939,1940] ([1940,1941] comment[1944,1953|1946,1951|1944,1946]/* name[1956,1957] ,[1957,1958] name[1959,1960] )[1961,1962] ;[1962,1963] !/~[1964,1965] ([1965,1966] name[1969,1970] ,[1970,1971] name[1972,1973] comment[1976,1985|1978,1983|1976,1978]/* )[1986,1987] ;[1987,1988] !/~[1989,1990] ([1990,1991] name[1994,1995] .[1995,1996] name[1996,1997] comment[1998,2004|2000,2004|1998,2000]// )[2005,2006] ;[2006,2007] !/~[2009,2010] ([2010,2011] ([2011,2012] )[2012,2013] =>[2014,2016] num[2017,2018] )[2018,2019] ;[2019,2020] !/~[2021,2022] ([2022,2023] ([2023,2024] )[2024,2025] =>[2026,2028] num[2029,2030] comment[2031,2040|2033,2038|2031,2033]/* )[2040,2041] ;[2041,2042] !/~[2043,2044] ([2044,2045] comment[2045,2054|2047,2052|2045,2047]/* ([2055,2056] )[2056,2057] =>[2058,2060] num[2061,2062] )[2062,2063] ;[2063,2064] !/~[2065,2066] ([2066,2067] comment[2070,2079|2072,2077|2070,2072]/* ([2082,2083] )[2083,2084] =>[2085,2087] num[2088,2089] )[2090,2091] ;[2091,2092] !/~[2093,2094] ([2094,2095] ([2098,2099] )[2099,2100] =>[2101,2103] num[2104,2105] comment[2108,2117|2110,2115|2108,2110]/* )[2118,2119] ;[2119,2120] !/~[2121,2122] ([2122,2123] ([2126,2127] )[2127,2128] =>[2129,2131] num[2132,2133] comment[2134,2140|2136,2140|2134,2136]// )[2141,2142] ;[2142,2143] function[2145,2153] *[2153,2154] name[2155,2158] ([2158,2159] )[2159,2160] {[2161,2162] !/~[2165,2166] ([2166,2167] name[2167,2172] name[2173,2174] )[2174,2175] ;[2175,2176] !/~[2179,2180] ([2180,2181] name[2181,2186] name[2187,2188] comment[2189,2198|2191,2196|2189,2191]/* )[2198,2199] ;[2199,2200] !/~[2203,2204] ([2204,2205] comment[2205,2214|2207,2212|2205,2207]/* name[2215,2220] name[2221,2222] )[2222,2223] ;[2223,2224] !/~[2227,2228] ([2228,2229] comment[2234,2243|2236,2241|2234,2236]/* name[2248,2253] name[2254,2255] )[2258,2259] ;[2259,2260] !/~[2263,2264] ([2264,2265] name[2270,2275] name[2276,2277] comment[2282,2291|2284,2289|2282,2284]/* )[2294,2295] ;[2295,2296] !/~[2299,2300] ([2300,2301] name[2306,2311] name[2312,2313] comment[2314,2320|2316,2320|2314,2316]// )[2323,2324] ;[2324,2325] }[2326,2327] name[2329,2334] function[2335,2343] name[2344,2348] ([2348,2349] )[2349,2350] {[2351,2352] !/~[2355,2356] ([2356,2357] name[2357,2362] name[2363,2364] )[2364,2365] ;[2365,2366] !/~[2369,2370] ([2370,2371] name[2371,2376] name[2377,2378] comment[2379,2388|2381,2386|2379,2381]/* )[2388,2389] ;[2389,2390] !/~[2393,2394] ([2394,2395] comment[2395,2404|2397,2402|2395,2397]/* name[2405,2410] name[2411,2412] )[2412,2413] ;[2413,2414] !/~[2417,2418] ([2418,2419] comment[2422,2431|2424,2429|2422,2424]/* name[2434,2439] name[2440,2441] )[2444,2445] ;[2445,2446] !/~[2449,2450] ([2450,2451] name[2456,2461] name[2462,2463] comment[2468,2477|2470,2475|2468,2470]/* )[2480,2481] ;[2481,2482] !/~[2485,2486] ([2486,2487] name[2492,2497] name[2498,2499] comment[2500,2506|2502,2506|2500,2502]// )[2509,2510] ;[2510,2511] }[2512,2513] end=2514
```

## parses: tree

```
Program[0,2514] sourceType="module"
  body[0]: ExpressionStatement[0,3]
    expression: UnaryExpression[0,2] prefix operator="!"
      argument: Identifier[1,2] name="x"
  body[1]: ExpressionStatement[4,19]
    expression: UnaryExpression[4,18] prefix operator="!"
      argument: Identifier[6,7] name="x"
  body[2]: ExpressionStatement[20,35]
    expression: UnaryExpression[20,34] prefix operator="!"
      argument: Identifier[32,33] name="x"
  body[3]: ExpressionStatement[36,57]
    expression: UnaryExpression[36,56] prefix operator="!"
      argument: Identifier[53,54] name="x"
  body[4]: ExpressionStatement[58,79]
    expression: UnaryExpression[58,78] prefix operator="!"
      argument: Identifier[63,64] name="x"
  body[5]: ExpressionStatement[80,96]
    expression: UnaryExpression[80,95] prefix operator="!"
      argument: Identifier[85,86] name="x"
  body[6]: ExpressionStatement[98,107]
    expression: UnaryExpression[98,106] prefix operator="!"
      argument: BinaryExpression[100,105] operator="+"
        left: Identifier[100,101] name="x"
        right: Identifier[104,105] name="y"
  body[7]: ExpressionStatement[108,127]
    expression: UnaryExpression[108,126] prefix operator="!"
      argument: BinaryExpression[110,115] operator="+"
        left: Identifier[110,111] name="x"
        right: Identifier[114,115] name="y"
  body[8]: ExpressionStatement[128,147]
    expression: UnaryExpression[128,146] prefix operator="!"
      argument: BinaryExpression[140,145] operator="+"
        left: Identifier[140,141] name="x"
        right: Identifier[144,145] name="y"
  body[9]: ExpressionStatement[148,173]
    expression: UnaryExpression[148,172] prefix operator="!"
      argument: BinaryExpression[165,170] operator="+"
        left: Identifier[165,166] name="x"
        right: Identifier[169,170] name="y"
  body[10]: ExpressionStatement[174,199]
    expression: UnaryExpression[174,198] prefix operator="!"
      argument: BinaryExpression[179,184] operator="+"
        left: Identifier[179,180] name="x"
        right: Identifier[183,184] name="y"
  body[11]: ExpressionStatement[200,220]
    expression: UnaryExpression[200,219] prefix operator="!"
      argument: BinaryExpression[205,210] operator="+"
        left: Identifier[205,206] name="x"
        right: Identifier[209,210] name="y"
  body[12]: ExpressionStatement[222,232]
    expression: UnaryExpression[222,231] prefix operator="!"
      argument: LogicalExpression[224,230] operator="||"
        left: Identifier[224,225] name="x"
        right: Identifier[229,230] name="y"
  body[13]: ExpressionStatement[233,253]
    expression: UnaryExpression[233,252] prefix operator="!"
      argument: LogicalExpression[245,251] operator="||"
        left: Identifier[245,246] name="x"
        right: Identifier[250,251] name="y"
  body[14]: ExpressionStatement[254,274]
    expression: UnaryExpression[254,273] prefix operator="!"
      argument: LogicalExpression[256,262] operator="||"
        left: Identifier[256,257] name="x"
        right: Identifier[261,262] name="y"
  body[15]: ExpressionStatement[275,301]
    expression: UnaryExpression[275,300] prefix operator="!"
      argument: LogicalExpression[292,298] operator="||"
        left: Identifier[292,293] name="x"
        right: Identifier[297,298] name="y"
  body[16]: ExpressionStatement[302,328]
    expression: UnaryExpression[302,327] prefix operator="!"
      argument: LogicalExpression[307,313] operator="||"
        left: Identifier[307,308] name="x"
        right: Identifier[312,313] name="y"
  body[17]: ExpressionStatement[329,350]
    expression: UnaryExpression[329,349] prefix operator="!"
      argument: LogicalExpression[334,340] operator="||"
        left: Identifier[334,335] name="x"
        right: Identifier[339,340] name="y"
  body[18]: ExpressionStatement[352,363]
    expression: UnaryExpression[352,362] prefix operator="!"
      argument: ArrayExpression[353,362]
        elements[0]: Literal[354,355] value=1 raw="1"
        elements[1]: Literal[357,358] value=2 raw="2"
        elements[2]: Literal[360,361] value=3 raw="3"
  body[19]: ExpressionStatement[364,387]
    expression: UnaryExpression[364,386] prefix operator="!"
      argument: ArrayExpression[366,375]
        elements[0]: Literal[367,368] value=1 raw="1"
        elements[1]: Literal[370,371] value=2 raw="2"
        elements[2]: Literal[373,374] value=3 raw="3"
  body[20]: ExpressionStatement[388,411]
    expression: UnaryExpression[388,410] prefix operator="!"
      argument: ArrayExpression[400,409]
        elements[0]: Literal[401,402] value=1 raw="1"
        elements[1]: Literal[404,405] value=2 raw="2"
        elements[2]: Literal[407,408] value=3 raw="3"
  body[21]: ExpressionStatement[412,441]
    expression: UnaryExpression[412,440] prefix operator="!"
      argument: ArrayExpression[429,438]
        elements[0]: Literal[430,431] value=1 raw="1"
        elements[1]: Literal[433,434] value=2 raw="2"
        elements[2]: Literal[436,437] value=3 raw="3"
  body[22]: ExpressionStatement[442,471]
    expression: UnaryExpression[442,470] prefix operator="!"
      argument: ArrayExpression[447,456]
        elements[0]: Literal[448,449] value=1 raw="1"
        elements[1]: Literal[451,452] value=2 raw="2"
        elements[2]: Literal[454,455] value=3 raw="3"
  body[23]: ExpressionStatement[472,496]
    expression: UnaryExpression[472,495] prefix operator="!"
      argument: ArrayExpression[477,486]
        elements[0]: Literal[478,479] value=1 raw="1"
        elements[1]: Literal[481,482] value=2 raw="2"
        elements[2]: Literal[484,485] value=3 raw="3"
  body[24]: ExpressionStatement[498,514]
    expression: UnaryExpression[498,513] prefix operator="!"
      argument: ObjectExpression[499,513]
        properties[0]: Property[501,505] kind="init"
          key: Identifier[501,502] name="a"
          value: Literal[504,505] value=1 raw="1"
        properties[1]: Property[507,511] kind="init"
          key: Identifier[507,508] name="b"
          value: Literal[510,511] value=2 raw="2"
  body[25]: ExpressionStatement[515,543]
    expression: UnaryExpression[515,542] prefix operator="!"
      argument: ObjectExpression[517,531]
        properties[0]: Property[519,523] kind="init"
          key: Identifier[519,520] name="a"
          value: Literal[522,523] value=1 raw="1"
        properties[1]: Property[525,529] kind="init"
          key: Identifier[525,526] name="b"
          value: Literal[528,529] value=2 raw="2"
  body[26]: ExpressionStatement[544,572]
    expression: UnaryExpression[544,571] prefix operator="!"
      argument: ObjectExpression[556,570]
        properties[0]: Property[558,562] kind="init"
          key: Identifier[558,559] name="a"
          value: Literal[561,562] value=1 raw="1"
        properties[1]: Property[564,568] kind="init"
          key: Identifier[564,565] name="b"
          value: Literal[567,568] value=2 raw="2"
  body[27]: ExpressionStatement[573,607]
    expression: UnaryExpression[573,606] prefix operator="!"
      argument: ObjectExpression[590,604]
        properties[0]: Property[592,596] kind="init"
          key: Identifier[592,593] name="a"
          value: Literal[595,596] value=1 raw="1"
        properties[1]: Property[598,602] kind="init"
          key: Identifier[598,599] name="b"
          value: Literal[601,602] value=2 raw="2"
  body[28]: ExpressionStatement[608,642]
    expression: UnaryExpression[608,641] prefix operator="!"
      argument: ObjectExpression[613,627]
        properties[0]: Property[615,619] kind="init"
          key: Identifier[615,616] name="a"
          value: Literal[618,619] value=1 raw="1"
        properties[1]: Property[621,625] kind="init"
          key: Identifier[621,622] name="b"
          value: Literal[624,625] value=2 raw="2"
  body[29]: ExpressionStatement[643,671]
    expression: UnaryExpression[643,671] prefix operator="!"
      argument: ObjectExpression[648,662]
        properties[0]: Property[650,654] kind="init"
          key: Identifier[650,651] name="a"
          value: Literal[653,654] value=1 raw="1"
        properties[1]: Property[656,660] kind="init"
          key: Identifier[656,657] name="b"
          value: Literal[659,660] value=2 raw="2"
  body[30]: ExpressionStatement[673,701]
    expression: UnaryExpression[673,700] prefix operator="!"
      argument: FunctionExpression[674,700]
        body: BlockStatement[685,700]
          body: ReturnStatement[689,698]
            argument: Identifier[696,697] name="x"
  body[31]: ExpressionStatement[702,750]
    expression: UnaryExpression[702,749] prefix operator="!"
      argument: FunctionExpression[707,737]
        body: BlockStatement[718,737]
          body: ReturnStatement[724,733]
            argument: Identifier[731,732] name="x"
  body[32]: ExpressionStatement[751,799]
    expression: UnaryExpression[751,798] prefix operator="!"
      argument: FunctionExpression[766,796]
        body: BlockStatement[777,796]
          body: ReturnStatement[783,792]
            argument: Identifier[790,791] name="x"
  body[33]: ExpressionStatement[800,850]
    expression: UnaryExpression[800,849] prefix operator="!"
      argument: FunctionExpression[817,847]
        body: BlockStatement[828,847]
          body: ReturnStatement[834,843]
            argument: Identifier[841,842] name="x"
  body[34]: ExpressionStatement[851,901]
    expression: UnaryExpression[851,900] prefix operator="!"
      argument: FunctionExpression[856,886]
        body: BlockStatement[867,886]
          body: ReturnStatement[873,882]
            argument: Identifier[880,881] name="x"
  body[35]: ExpressionStatement[902,946]
    expression: UnaryExpression[902,946] prefix operator="!"
      argument: FunctionExpression[907,937]
        body: BlockStatement[918,937]
          body: ReturnStatement[924,933]
            argument: Identifier[931,932] name="x"
  body[36]: ExpressionStatement[948,952]
    expression: UnaryExpression[948,951] prefix operator="!"
      argument: UnaryExpression[949,951] prefix operator="+"
        argument: Literal[950,951] value=3 raw="3"
  body[37]: ExpressionStatement[953,969]
    expression: UnaryExpression[953,968] prefix operator="!"
      argument: UnaryExpression[955,957] prefix operator="+"
        argument: Literal[956,957] value=3 raw="3"
  body[38]: ExpressionStatement[970,986]
    expression: UnaryExpression[970,985] prefix operator="!"
      argument: UnaryExpression[982,984] prefix operator="+"
        argument: Literal[983,984] value=3 raw="3"
  body[39]: ExpressionStatement[987,1009]
    expression: UnaryExpression[987,1008] prefix operator="!"
      argument: UnaryExpression[1004,1006] prefix operator="+"
        argument: Literal[1005,1006] value=3 raw="3"
  body[40]: ExpressionStatement[1010,1032]
    expression: UnaryExpression[1010,1031] prefix operator="!"
      argument: UnaryExpression[1015,1017] prefix operator="+"
        argument: Literal[1016,1017] value=3 raw="3"
  body[41]: ExpressionStatement[1033,1050]
    expression: UnaryExpression[1033,1049] prefix operator="!"
      argument: UnaryExpression[1038,1040] prefix operator="+"
        argument: Literal[1039,1040] value=3 raw="3"
  body[42]: ExpressionStatement[1052,1074]
    expression: UnaryExpression[1052,1073] prefix operator="!"
      argument: UnaryExpression[1053,1073] prefix operator="+"
        argument: Literal[1070,1071] value=3 raw="3"
  body[43]: ExpressionStatement[1075,1103]
    expression: UnaryExpression[1075,1102] prefix operator="!"
      argument: UnaryExpression[1087,1101] prefix operator="+"
        argument: Literal[1089,1090] value=3 raw="3"
  body[44]: ExpressionStatement[1104,1132]
    expression: UnaryExpression[1104,1131] prefix operator="!"
      argument: UnaryExpression[1106,1120] prefix operator="+"
        argument: Literal[1108,1109] value=3 raw="3"
  body[45]: ExpressionStatement[1133,1179]
    expression: UnaryExpression[1133,1178] prefix operator="!"
      argument: UnaryExpression[1150,1176] prefix operator="+"
        argument: Literal[1171,1172] value=3 raw="3"
  body[46]: ExpressionStatement[1180,1226]
    expression: UnaryExpression[1180,1225] prefix operator="!"
      argument: UnaryExpression[1185,1211] prefix operator="+"
        argument: Literal[1192,1193] value=3 raw="3"
  body[47]: ExpressionStatement[1227,1264]
    expression: UnaryExpression[1227,1263] prefix operator="!"
      argument: UnaryExpression[1232,1254] prefix operator="+"
        argument: Literal[1239,1240] value=3 raw="3"
  body[48]: ExpressionStatement[1266,1275]
    expression: UnaryExpression[1266,1274] prefix operator="!"
      argument: AssignmentExpression[1268,1273] operator="="
        left: Identifier[1268,1269] name="x"
        right: Identifier[1272,1273] name="y"
  body[49]: ExpressionStatement[1276,1295]
    expression: UnaryExpression[1276,1294] prefix operator="!"
      argument: AssignmentExpression[1278,1283] operator="="
        left: Identifier[1278,1279] name="x"
        right: Identifier[1282,1283] name="y"
  body[50]: ExpressionStatement[1296,1315]
    expression: UnaryExpression[1296,1314] prefix operator="!"
      argument: AssignmentExpression[1308,1313] operator="="
        left: Identifier[1308,1309] name="x"
        right: Identifier[1312,1313] name="y"
  body[51]: ExpressionStatement[1316,1341]
    expression: UnaryExpression[1316,1340] prefix operator="!"
      argument: AssignmentExpression[1333,1338] operator="="
        left: Identifier[1333,1334] name="x"
        right: Identifier[1337,1338] name="y"
  body[52]: ExpressionStatement[1342,1367]
    expression: UnaryExpression[1342,1366] prefix operator="!"
      argument: AssignmentExpression[1347,1352] operator="="
        left: Identifier[1347,1348] name="x"
        right: Identifier[1351,1352] name="y"
  body[53]: ExpressionStatement[1368,1388]
    expression: UnaryExpression[1368,1387] prefix operator="!"
      argument: AssignmentExpression[1373,1378] operator="="
        left: Identifier[1373,1374] name="x"
        right: Identifier[1377,1378] name="y"
  body[54]: ExpressionStatement[1390,1395]
    expression: UnaryExpression[1390,1394] prefix operator="!"
      argument: MemberExpression[1391,1394]
        object: Identifier[1391,1392] name="x"
        property: Identifier[1393,1394] name="y"
  body[55]: ExpressionStatement[1396,1413]
    expression: UnaryExpression[1396,1412] prefix operator="!"
      argument: MemberExpression[1398,1401]
        object: Identifier[1398,1399] name="x"
        property: Identifier[1400,1401] name="y"
  body[56]: ExpressionStatement[1414,1431]
    expression: UnaryExpression[1414,1430] prefix operator="!"
      argument: MemberExpression[1426,1429]
        object: Identifier[1426,1427] name="x"
        property: Identifier[1428,1429] name="y"
  body[57]: ExpressionStatement[1432,1455]
    expression: UnaryExpression[1432,1454] prefix operator="!"
      argument: MemberExpression[1449,1452]
        object: Identifier[1449,1450] name="x"
        property: Identifier[1451,1452] name="y"
  body[58]: ExpressionStatement[1456,1479]
    expression: UnaryExpression[1456,1478] prefix operator="!"
      argument: MemberExpression[1461,1464]
        object: Identifier[1461,1462] name="x"
        property: Identifier[1463,1464] name="y"
  body[59]: ExpressionStatement[1480,1498]
    expression: UnaryExpression[1480,1497] prefix operator="!"
      argument: MemberExpression[1485,1488]
        object: Identifier[1485,1486] name="x"
        property: Identifier[1487,1488] name="y"
  body[60]: ExpressionStatement[1500,1513]
    expression: UnaryExpression[1500,1512] prefix operator="!"
      argument: ConditionalExpression[1502,1511]
        test: Identifier[1502,1503] name="x"
        consequent: Identifier[1506,1507] name="y"
        alternate: Identifier[1510,1511] name="z"
  body[61]: ExpressionStatement[1514,1537]
    expression: UnaryExpression[1514,1536] prefix operator="!"
      argument: ConditionalExpression[1516,1525]
        test: Identifier[1516,1517] name="x"
        consequent: Identifier[1520,1521] name="y"
        alternate: Identifier[1524,1525] name="z"
  body[62]: ExpressionStatement[1538,1561]
    expression: UnaryExpression[1538,1560] prefix operator="!"
      argument: ConditionalExpression[1550,1559]
        test: Identifier[1550,1551] name="x"
        consequent: Identifier[1554,1555] name="y"
        alternate: Identifier[1558,1559] name="z"
  body[63]: ExpressionStatement[1562,1591]
    expression: UnaryExpression[1562,1590] prefix operator="!"
      argument: ConditionalExpression[1579,1588]
        test: Identifier[1579,1580] name="x"
        consequent: Identifier[1583,1584] name="y"
        alternate: Identifier[1587,1588] name="z"
  body[64]: ExpressionStatement[1592,1621]
    expression: UnaryExpression[1592,1620] prefix operator="!"
      argument: ConditionalExpression[1597,1606]
        test: Identifier[1597,1598] name="x"
        consequent: Identifier[1601,1602] name="y"
        alternate: Identifier[1605,1606] name="z"
  body[65]: ExpressionStatement[1622,1646]
    expression: UnaryExpression[1622,1645] prefix operator="!"
      argument: ConditionalExpression[1627,1636]
        test: Identifier[1627,1628] name="x"
        consequent: Identifier[1631,1632] name="y"
        alternate: Identifier[1635,1636] name="z"
  body[66]: ExpressionStatement[1648,1653]
    expression: UnaryExpression[1648,1652] prefix operator="!"
      argument: CallExpression[1649,1652]
        callee: Identifier[1649,1650] name="x"
  body[67]: ExpressionStatement[1654,1671]
    expression: UnaryExpression[1654,1670] prefix operator="!"
      argument: CallExpression[1656,1659]
        callee: Identifier[1656,1657] name="x"
  body[68]: ExpressionStatement[1672,1689]
    expression: UnaryExpression[1672,1688] prefix operator="!"
      argument: CallExpression[1684,1687]
        callee: Identifier[1684,1685] name="x"
  body[69]: ExpressionStatement[1690,1713]
    expression: UnaryExpression[1690,1712] prefix operator="!"
      argument: CallExpression[1707,1710]
        callee: Identifier[1707,1708] name="x"
  body[70]: ExpressionStatement[1714,1737]
    expression: UnaryExpression[1714,1736] prefix operator="!"
      argument: CallExpression[1719,1722]
        callee: Identifier[1719,1720] name="x"
  body[71]: ExpressionStatement[1738,1756]
    expression: UnaryExpression[1738,1755] prefix operator="!"
      argument: CallExpression[1743,1746]
        callee: Identifier[1743,1744] name="x"
  body[72]: ExpressionStatement[1758,1767]
    expression: UnaryExpression[1758,1766] prefix operator="!"
      argument: NewExpression[1759,1766]
        callee: Identifier[1763,1764] name="x"
  body[73]: ExpressionStatement[1768,1789]
    expression: UnaryExpression[1768,1788] prefix operator="!"
      argument: NewExpression[1770,1777]
        callee: Identifier[1774,1775] name="x"
  body[74]: ExpressionStatement[1790,1811]
    expression: UnaryExpression[1790,1810] prefix operator="!"
      argument: NewExpression[1802,1809]
        callee: Identifier[1806,1807] name="x"
  body[75]: ExpressionStatement[1812,1839]
    expression: UnaryExpression[1812,1838] prefix operator="!"
      argument: NewExpression[1829,1836]
        callee: Identifier[1833,1834] name="x"
  body[76]: ExpressionStatement[1840,1867]
    expression: UnaryExpression[1840,1866] prefix operator="!"
      argument: NewExpression[1845,1852]
        callee: Identifier[1849,1850] name="x"
  body[77]: ExpressionStatement[1868,1890]
    expression: UnaryExpression[1868,1889] prefix operator="!"
      argument: NewExpression[1873,1880]
        callee: Identifier[1877,1878] name="x"
  body[78]: ExpressionStatement[1892,1900]
    expression: UnaryExpression[1892,1899] prefix operator="!"
      argument: SequenceExpression[1894,1898]
        expressions[0]: Identifier[1894,1895] name="x"
        expressions[1]: Identifier[1897,1898] name="y"
  body[79]: ExpressionStatement[1901,1919]
    expression: UnaryExpression[1901,1918] prefix operator="!"
      argument: SequenceExpression[1903,1907]
        expressions[0]: Identifier[1903,1904] name="x"
        expressions[1]: Identifier[1906,1907] name="y"
  body[80]: ExpressionStatement[1920,1938]
    expression: UnaryExpression[1920,1937] prefix operator="!"
      argument: SequenceExpression[1932,1936]
        expressions[0]: Identifier[1932,1933] name="x"
        expressions[1]: Identifier[1935,1936] name="y"
  body[81]: ExpressionStatement[1939,1963]
    expression: UnaryExpression[1939,1962] prefix operator="!"
      argument: SequenceExpression[1956,1960]
        expressions[0]: Identifier[1956,1957] name="x"
        expressions[1]: Identifier[1959,1960] name="y"
  body[82]: ExpressionStatement[1964,1988]
    expression: UnaryExpression[1964,1987] prefix operator="!"
      argument: SequenceExpression[1969,1973]
        expressions[0]: Identifier[1969,1970] name="x"
        expressions[1]: Identifier[1972,1973] name="y"
  body[83]: ExpressionStatement[1989,2007]
    expression: UnaryExpression[1989,2006] prefix operator="!"
      argument: MemberExpression[1994,1997]
        object: Identifier[1994,1995] name="x"
        property: Identifier[1996,1997] name="y"
  body[84]: ExpressionStatement[2009,2020]
    expression: UnaryExpression[2009,2019] prefix operator="!"
      argument: ArrowFunctionExpression[2011,2018] expression
        body: Literal[2017,2018] value=3 raw="3"
  body[85]: ExpressionStatement[2021,2042]
    expression: UnaryExpression[2021,2041] prefix operator="!"
      argument: ArrowFunctionExpression[2023,2030] expression
        body: Literal[2029,2030] value=3 raw="3"
  body[86]: ExpressionStatement[2043,2064]
    expression: UnaryExpression[2043,2063] prefix operator="!"
      argument: ArrowFunctionExpression[2055,2062] expression
        body: Literal[2061,2062] value=3 raw="3"
  body[87]: ExpressionStatement[2065,2092]
    expression: UnaryExpression[2065,2091] prefix operator="!"
      argument: ArrowFunctionExpression[2082,2089] expression
        body: Literal[2088,2089] value=3 raw="3"
  body[88]: ExpressionStatement[2093,2120]
    expression: UnaryExpression[2093,2119] prefix operator="!"
      argument: ArrowFunctionExpression[2098,2105] expression
        body: Literal[2104,2105] value=3 raw="3"
  body[89]: ExpressionStatement[2121,2143]
    expression: UnaryExpression[2121,2142] prefix operator="!"
      argument: ArrowFunctionExpression[2126,2133] expression
        body: Literal[2132,2133] value=3 raw="3"
  body[90]: FunctionDeclaration[2145,2327] generator
    id: Identifier[2155,2158] name="bar"
    body: BlockStatement[2161,2327]
      body[0]: ExpressionStatement[2165,2176]
        expression: UnaryExpression[2165,2175] prefix operator="!"
          argument: YieldExpression[2167,2174]
            argument: Identifier[2173,2174] name="x"
      body[1]: ExpressionStatement[2179,2200]
        expression: UnaryExpression[2179,2199] prefix operator="!"
          argument: YieldExpression[2181,2188]
            argument: Identifier[2187,2188] name="x"
      body[2]: ExpressionStatement[2203,2224]
        expression: UnaryExpression[2203,2223] prefix operator="!"
          argument: YieldExpression[2215,2222]
            argument: Identifier[2221,2222] name="x"
      body[3]: ExpressionStatement[2227,2260]
        expression: UnaryExpression[2227,2259] prefix operator="!"
          argument: YieldExpression[2248,2255]
            argument: Identifier[2254,2255] name="x"
      body[4]: ExpressionStatement[2263,2296]
        expression: UnaryExpression[2263,2295] prefix operator="!"
          argument: YieldExpression[2270,2277]
            argument: Identifier[2276,2277] name="x"
      body[5]: ExpressionStatement[2299,2325]
        expression: UnaryExpression[2299,2324] prefix operator="!"
          argument: YieldExpression[2306,2313]
            argument: Identifier[2312,2313] name="x"
  body[91]: FunctionDeclaration[2329,2513] async
    id: Identifier[2344,2348] name="bar2"
    body: BlockStatement[2351,2513]
      body[0]: ExpressionStatement[2355,2366]
        expression: UnaryExpression[2355,2365] prefix operator="!"
          argument: AwaitExpression[2357,2364]
            argument: Identifier[2363,2364] name="x"
      body[1]: ExpressionStatement[2369,2390]
        expression: UnaryExpression[2369,2389] prefix operator="!"
          argument: AwaitExpression[2371,2378]
            argument: Identifier[2377,2378] name="x"
      body[2]: ExpressionStatement[2393,2414]
        expression: UnaryExpression[2393,2413] prefix operator="!"
          argument: AwaitExpression[2405,2412]
            argument: Identifier[2411,2412] name="x"
      body[3]: ExpressionStatement[2417,2446]
        expression: UnaryExpression[2417,2445] prefix operator="!"
          argument: AwaitExpression[2434,2441]
            argument: Identifier[2440,2441] name="x"
      body[4]: ExpressionStatement[2449,2482]
        expression: UnaryExpression[2449,2481] prefix operator="!"
          argument: AwaitExpression[2456,2463]
            argument: Identifier[2462,2463] name="x"
      body[5]: ExpressionStatement[2485,2511]
        expression: UnaryExpression[2485,2510] prefix operator="!"
          argument: AwaitExpression[2492,2499]
            argument: Identifier[2498,2499] name="x"
```

## prints {"mode":"beautify"}: code

```
!x;
!x;
!x;
!x;
!x;
!x;

!(x + y);
!(x + y);
!(x + y);
!(x + y);
!(x + y);
!(x + y);

!(x || y);
!(x || y);
!(x || y);
!(x || y);
!(x || y);
!(x || y);

![1, 2, 3];
![1, 2, 3];
![1, 2, 3];
![1, 2, 3];
![1, 2, 3];
![1, 2, 3];

!{ a: 1, b: 2 };
!{ a: 1, b: 2 };
!{ a: 1, b: 2 };
!{ a: 1, b: 2 };
!{ a: 1, b: 2 };
!{ a: 1, b: 2 };

!function () {
  return x;
};
!function () {
  return x;
};
!function () {
  return x;
};
!function () {
  return x;
};
!function () {
  return x;
};
!function () {
  return x;
};

!+3;
!+3;
!+3;
!+3;
!+3;
!+3;

!+3;
!+3;
!+3;
!+3;
!+3;
!+3;

!(x = y);
!(x = y);
!(x = y);
!(x = y);
!(x = y);
!(x = y);

!x.y;
!x.y;
!x.y;
!x.y;
!x.y;
!x.y;

!(x ? y : z);
!(x ? y : z);
!(x ? y : z);
!(x ? y : z);
!(x ? y : z);
!(x ? y : z);

!x();
!x();
!x();
!x();
!x();
!x();

!new x();
!new x();
!new x();
!new x();
!new x();
!new x();

!(x, y);
!(x, y);
!(x, y);
!(x, y);
!(x, y);
!x.y;

!(() => 3);
!(() => 3);
!(() => 3);
!(() => 3);
!(() => 3);
!(() => 3);

function* bar() {
  !(yield x);
  !(yield x);
  !(yield x);
  !(yield x);
  !(yield x);
  !(yield x);
}

async function bar2() {
  !await x;
  !await x;
  !await x;
  !await x;
  !await x;
  !await x;
}
```

## prints {"mode":"minify"}: code

```
!x;!x;!x;!x;!x;!x;!(x+y);!(x+y);!(x+y);!(x+y);!(x+y);!(x+y);!(x||y);!(x||y);!(x||y);!(x||y);!(x||y);!(x||y);![1,2,3];![1,2,3];![1,2,3];![1,2,3];![1,2,3];![1,2,3];!{a:1,b:2};!{a:1,b:2};!{a:1,b:2};!{a:1,b:2};!{a:1,b:2};!{a:1,b:2};!function(){return x};!function(){return x};!function(){return x};!function(){return x};!function(){return x};!function(){return x};!+3;!+3;!+3;!+3;!+3;!+3;!+3;!+3;!+3;!+3;!+3;!+3;!(x=y);!(x=y);!(x=y);!(x=y);!(x=y);!(x=y);!x.y;!x.y;!x.y;!x.y;!x.y;!x.y;!(x?y:z);!(x?y:z);!(x?y:z);!(x?y:z);!(x?y:z);!(x?y:z);!x();!x();!x();!x();!x();!x();!new x;!new x;!new x;!new x;!new x;!new x;!(x,y);!(x,y);!(x,y);!(x,y);!(x,y);!x.y;!(()=>3);!(()=>3);!(()=>3);!(()=>3);!(()=>3);!(()=>3);function*bar(){!(yield x);!(yield x);!(yield x);!(yield x);!(yield x);!(yield x)}async function bar2(){!await x;!await x;!await x;!await x;!await x;!await x}
```

## prints {"mode":"copy"}: code

```
!x;
!(x /* foo */);
!(/* foo */ x);
!(
  /* foo */
  x
);
!(
  x
  /* foo */
);
!(
  x // foo
);

!(x + y);
!(x + y /* foo */);
!(/* foo */ x + y);
!(
  /* foo */
  x + y
);
!(
  x + y
  /* foo */
);
!(
  x + y // foo
);

!(x || y);
!(/* foo */ x || y);
!(x || y /* foo */);
!(
  /* foo */
  x || y
);
!(
  x || y
  /* foo */
);
!(
  x || y // foo
);

![1, 2, 3];
!([1, 2, 3] /* foo */);
!(/* foo */ [1, 2, 3]);
!(
  /* foo */
  [1, 2, 3]
);
!(
  [1, 2, 3]
  /* foo */
);
!(
  [1, 2, 3] // foo
);

!{ a: 1, b: 2 };
!({ a: 1, b: 2 } /* foo */);
!(/* foo */ { a: 1, b: 2 });
!(
  /* foo */
  { a: 1, b: 2 }
);
!(
  { a: 1, b: 2 }
  /* foo */
);
!(
  { a: 1, b: 2 } // foo
)

!function() {
  return x;
};
!(
  function() {
    return x;
  } /* foo */
);
!(
  /* foo */ function() {
    return x;
  }
);
!(
  /* foo */
  function() {
    return x;
  }
);
!(
  function() {
    return x;
  }
  /* foo */
);
!(
  function() {
    return x;
  } // foo
)

!+3;
!(+3 /* foo */);
!(/* foo */ +3);
!(
  /* foo */
  +3
);
!(
  +3
  /* foo */
);
!(
  +3 // foo
);

!+(
  /* foo */
  3
);
!(/* foo */ +(3 /* foo */));
!(+(3 /* foo */) /* foo */);
!(
  /* foo */
  +(
    /* foo */
    3
  )
);
!(
  +(
    3
    /* foo */
  )
  /* foo */
);
!(
  +(
    3 /* foo */
  ) // foo
);

!(x = y);
!(x = y /* foo */);
!(/* foo */ x = y);
!(
  /* foo */
  x = y
);
!(
  x = y
  /* foo */
);
!(
  x = y // foo
);

!x.y;
!(x.y /* foo */);
!(/* foo */ x.y);
!(
  /* foo */
  x.y
);
!(
  x.y
  /* foo */
);
!(
  x.y // foo
);

!(x ? y : z);
!(x ? y : z /* foo */);
!(/* foo */ x ? y : z);
!(
  /* foo */
  x ? y : z
);
!(
  x ? y : z
  /* foo */
);
!(
  x ? y : z // foo
);

!x();
!(x() /* foo */);
!(/* foo */ x());
!(
  /* foo */
  x()
);
!(
  x()
  /* foo */
);
!(
  x() // foo
);

!new x();
!(new x() /* foo */);
!(/* foo */ new x());
!(
  /* foo */
  new x()
);
!(
  new x()
  /* foo */
);
!(
  new x() // foo
);

!(x, y);
!(x, y /* foo */);
!(/* foo */ x, y);
!(
  /* foo */
  x, y
);
!(
  x, y
  /* foo */
);
!(
  x.y // foo
);

!(() => 3);
!(() => 3 /* foo */);
!(/* foo */ () => 3);
!(
  /* foo */
  () => 3
);
!(
  () => 3
  /* foo */
);
!(
  () => 3 // foo
);

function* bar() {
  !(yield x);
  !(yield x /* foo */);
  !(/* foo */ yield x);
  !(
    /* foo */
    yield x
  );
  !(
    yield x
    /* foo */
  );
  !(
    yield x // foo
  );
}

async function bar2() {
  !(await x);
  !(await x /* foo */);
  !(/* foo */ await x);
  !(
  /* foo */
  await x
  );
  !(
    await x
    /* foo */
  );
  !(
    await x // foo
  );
}

```
