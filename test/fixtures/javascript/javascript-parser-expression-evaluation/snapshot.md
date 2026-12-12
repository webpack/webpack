## tokenizes: tokens

```
name[0,4] ([4,5] num[5,6] )[6,7] ;[7,8] name[9,13] ([13,14] num[14,15] )[15,16] ;[16,17] name[18,22] ([22,23] true[23,27] )[27,28] ;[28,29] name[30,34] ([34,35] false[35,40] )[40,41] ;[41,42] name[43,47] ([47,48] !/~[48,49] true[49,53] )[53,54] ;[54,55] name[56,60] ([60,61] !/~[61,62] false[62,67] )[67,68] ;[68,69] name[70,74] ([74,75] string[75,85|76,84]="strrring" )[85,86] ;[86,87] name[88,92] ([92,93] string[93,99|94,98]="strr" +/-[100,101] string[102,108|103,107]="ring" )[108,109] ;[109,110] name[111,115] ([115,116] string[116,119|117,118]="s" +/-[120,121] ([122,123] string[123,128|124,127]="trr" +/-[129,130] string[131,136|132,135]="rin" )[136,137] +/-[138,139] string[140,143|141,142]="g" )[143,144] ;[144,145] name[146,150] ([150,151] string[151,154|152,153]="S" +/-[155,156] ([157,158] string[158,164|159,163]="strr" +/-[165,166] string[167,173|168,172]="ring" )[173,174] +/-[175,176] string[177,180|178,179]="y" )[180,181] ;[181,182] name[183,187] ([187,188] regexp[188,193|189,192]=/abc/ )[193,194] ;[194,195] name[196,200] ([200,201] num[201,202] +/-[203,204] num[205,206] )[206,207] ;[207,208] name[209,213] ([213,214] num[214,215] +/-[216,217] num[218,219] )[219,220] ;[220,221] name[222,226] ([226,227] num[227,228] *[229,230] num[231,232] )[232,233] ;[233,234] name[235,239] ([239,240] num[240,241] /[242,243] num[244,245] )[245,246] ;[246,247] name[248,252] ([252,253] num[253,254] **[255,257] num[258,259] )[259,260] ;[260,261] name[262,266] ([266,267] num[267,269] &[270,271] num[272,273] )[273,274] ;[274,275] name[276,280] ([280,281] num[281,283] |[284,285] num[286,287] )[287,288] ;[288,289] name[290,294] ([294,295] num[295,297] ^[298,299] num[300,301] )[301,302] ;[302,303] name[304,308] ([308,309] num[309,310] <</>>/>>>[311,314] num[315,316] )[316,317] ;[317,318] name[319,323] ([323,324] num[324,325] <</>>/>>>[326,328] num[329,330] )[330,331] ;[331,332] name[333,337] ([337,338] num[338,339] <</>>/>>>[340,342] num[343,344] )[344,345] ;[345,346] name[347,351] ([351,352] !/~[352,353] num[353,354] )[354,355] ;[355,356] name[357,361] ([361,362] num[362,363] ==/!=/===/!==[364,366] num[367,368] )[368,369] ;[369,370] name[371,375] ([375,376] num[376,377] ==/!=/===/!==[378,381] num[382,383] )[383,384] ;[384,385] name[386,390] ([390,391] num[391,392] ==/!=/===/!==[393,395] num[396,397] )[397,398] ;[398,399] name[400,404] ([404,405] num[405,406] ==/!=/===/!==[407,410] num[411,412] )[412,413] ;[413,414] name[415,419] ([419,420] num[420,421] ==/!=/===/!==[422,424] num[425,426] )[426,427] ;[427,428] name[429,433] ([433,434] num[434,435] ==/!=/===/!==[436,439] num[440,441] )[441,442] ;[442,443] name[444,448] ([448,449] num[449,450] ==/!=/===/!==[451,453] num[454,455] )[455,456] ;[456,457] name[458,462] ([462,463] num[463,464] ==/!=/===/!==[465,468] num[469,470] )[470,471] ;[471,472] name[473,477] ([477,478] num[478,484] )[484,485] ;[485,486] name[487,491] ([491,492] !/~[492,493] num[493,499] )[499,500] ;[500,501] name[502,506] ([506,507] !/~[507,508] +/-[508,509] num[509,515] )[515,516] ;[516,517] name[518,522] ([522,523] !/~[523,524] +/-[524,525] num[525,531] )[531,532] ;[532,533] name[534,538] ([538,539] !/~[539,540] num[540,541] )[541,542] ;[542,543] name[544,548] ([548,549] !/~[549,550] +/-[550,551] num[551,552] )[552,553] ;[553,554] name[555,559] ([559,560] !/~[560,561] +/-[561,562] num[562,563] )[563,564] ;[564,565] name[566,570] ([570,571] num[571,574]=20n )[574,575] ;[575,576] name[577,581] ([581,582] num[582,585]=10n +/-[586,587] num[588,591]=10n )[591,592] ;[592,593] name[594,598] ([598,599] num[599,602]=10n +/-[603,604] num[605,607]=5n )[607,608] ;[608,609] name[610,614] ([614,615] num[615,618]=10n *[619,620] num[621,623]=5n )[623,624] ;[624,625] name[626,630] ([630,631] num[631,634]=10n /[635,636] num[637,639]=5n )[639,640] ;[640,641] name[642,646] ([646,647] num[647,649]=5n **[650,652] num[653,655]=2n )[655,656] ;[656,657] name[658,662] ([662,663] num[663,665]=5n ==/!=/===/!==[666,668] num[669,671]=5n )[671,672] ;[672,673] name[674,678] ([678,679] num[679,681]=5n ==/!=/===/!==[682,685] num[686,688]=5n )[688,689] ;[689,690] name[691,695] ([695,696] num[696,698]=5n ==/!=/===/!==[699,701] num[702,704]=5n )[704,705] ;[705,706] name[707,711] ([711,712] num[712,714]=5n ==/!=/===/!==[715,718] num[719,721]=5n )[721,722] ;[722,723] name[724,728] ([728,729] num[729,731]=5n ==/!=/===/!==[732,734] num[735,737]=1n )[737,738] ;[738,739] name[740,744] ([744,745] num[745,747]=5n ==/!=/===/!==[748,751] num[752,754]=1n )[754,755] ;[755,756] name[757,761] ([761,762] num[762,764]=5n &[765,766] num[767,769]=3n )[769,770] ;[770,771] name[772,776] ([776,777] num[777,779]=5n |[780,781] num[782,784]=2n )[784,785] ;[785,786] name[787,791] ([791,792] num[792,794]=5n ^[795,796] num[797,799]=2n )[799,800] ;[800,801] name[802,806] ([806,807] num[807,809]=5n <</>>/>>>[810,812] num[813,815]=2n )[815,816] ;[816,817] name[818,822] ([822,823] num[823,825]=5n <</>>/>>>[826,828] num[829,831]=2n )[831,832] ;[832,833] name[834,838] ([838,839] num[839,841]=1n +/-[842,843] num[844,845] )[845,846] ;[846,847] name[848,852] ([852,853] num[853,855]=1n &[856,857] num[858,859] )[859,860] ;[860,861] name[862,866] ([866,867] +/-[867,868] num[868,870]=1n )[870,871] ;[871,872] name[873,877] ([877,878] num[878,880]=1n /[881,882] num[883,885]=0n )[885,886] ;[886,887] name[888,892] ([892,893] !/~[893,894] num[894,896]=1n )[896,897] ;[897,898] name[899,903] ([903,904] null[904,908] ==/!=/===/!==[909,911] null[912,916] )[916,917] ;[917,918] name[919,923] ([923,924] null[924,928] ==/!=/===/!==[929,932] null[933,937] )[937,938] ;[938,939] name[940,944] ([944,945] null[945,949] ==/!=/===/!==[950,952] null[953,957] )[957,958] ;[958,959] name[960,964] ([964,965] null[965,969] ==/!=/===/!==[970,973] null[974,978] )[978,979] ;[979,980] name[981,985] ([985,986] true[986,990] ==/!=/===/!==[991,994] false[995,1000] )[1000,1001] ;[1001,1002] name[1003,1007] ([1007,1008] false[1008,1013] ==/!=/===/!==[1014,1017] false[1018,1023] )[1023,1024] ;[1024,1025] name[1026,1030] ([1030,1031] true[1031,1035] ==/!=/===/!==[1036,1038] true[1039,1043] )[1043,1044] ;[1044,1045] name[1046,1050] ([1050,1051] false[1051,1056] ==/!=/===/!==[1057,1059] true[1060,1064] )[1064,1065] ;[1065,1066] name[1067,1071] ([1071,1072] !/~[1072,1073] string[1073,1076|1074,1075]="a" )[1076,1077] ;[1077,1078] name[1079,1083] ([1083,1084] !/~[1084,1085] string[1085,1087|1086,1086]="" )[1087,1088] ;[1088,1089] name[1090,1094] ([1094,1095] !/~[1095,1096] null[1096,1100] )[1100,1101] ;[1101,1102] name[1103,1107] ([1107,1108] string[1108,1113|1109,1112]="pre" +/-[1114,1115] name[1116,1117] )[1117,1118] ;[1118,1119] name[1120,1124] ([1124,1125] name[1125,1126] +/-[1127,1128] string[1129,1135|1130,1134]="post" )[1135,1136] ;[1136,1137] name[1138,1142] ([1142,1143] string[1143,1148|1144,1147]="pre" +/-[1149,1150] name[1151,1152] +/-[1153,1154] string[1155,1161|1156,1160]="post" )[1161,1162] ;[1162,1163] name[1164,1168] ([1168,1169] num[1169,1170] +/-[1171,1172] name[1173,1174] +/-[1175,1176] num[1177,1178] )[1178,1179] ;[1179,1180] name[1181,1185] ([1185,1186] num[1186,1187] +/-[1188,1189] name[1190,1191] +/-[1192,1193] string[1194,1200|1195,1199]="post" )[1200,1201] ;[1201,1202] name[1203,1207] ([1207,1208] string[1208,1210|1209,1209]="" +/-[1211,1212] num[1213,1214] +/-[1215,1216] name[1217,1218] +/-[1219,1220] num[1221,1222] )[1222,1223] ;[1223,1224] name[1225,1229] ([1229,1230] string[1230,1232|1231,1231]="" +/-[1233,1234] num[1235,1236] +/-[1237,1238] name[1239,1240] +/-[1241,1242] num[1243,1244] +/-[1245,1246] num[1247,1248] )[1248,1249] ;[1249,1250] name[1251,1255] ([1255,1256] string[1256,1258|1257,1257]="" +/-[1259,1260] num[1261,1262] +/-[1263,1264] name[1265,1266] +/-[1267,1268] ([1269,1270] num[1270,1271] +/-[1272,1273] num[1274,1275] )[1275,1276] )[1276,1277] ;[1277,1278] name[1279,1283] ([1283,1284] string[1284,1289|1285,1288]="pre" +/-[1290,1291] ([1292,1293] num[1293,1294] +/-[1295,1296] name[1297,1298] )[1298,1299] +/-[1300,1301] ([1302,1303] num[1303,1304] +/-[1305,1306] num[1307,1308] )[1308,1309] )[1309,1310] ;[1310,1311] name[1312,1316] ([1316,1317] name[1317,1318] ?[1319,1320] string[1321,1325|1322,1324]="o1" :[1326,1327] string[1328,1332|1329,1331]="o2" )[1332,1333] ;[1333,1334] name[1335,1339] ([1339,1340] name[1340,1341] ?[1342,1343] string[1344,1348|1345,1347]="o1" :[1349,1350] name[1351,1352] ?[1353,1354] string[1355,1359|1356,1358]="o2" :[1360,1361] string[1362,1366|1363,1365]="o3" )[1366,1367] ;[1367,1368] name[1369,1373] ([1373,1374] name[1374,1375] ?[1376,1377] ([1378,1379] name[1379,1380] ?[1381,1382] string[1383,1387|1384,1386]="o1" :[1388,1389] string[1390,1394|1391,1393]="o2" )[1394,1395] :[1396,1397] string[1398,1402|1399,1401]="o3" )[1402,1403] ;[1403,1404] name[1405,1409] ([1409,1410] name[1410,1411] ?[1412,1413] ([1414,1415] name[1415,1416] ?[1417,1418] string[1419,1423|1420,1422]="o1" :[1424,1425] string[1426,1430|1427,1429]="o2" )[1430,1431] :[1432,1433] name[1434,1435] ?[1436,1437] string[1438,1442|1439,1441]="o3" :[1443,1444] string[1445,1449|1446,1448]="o4" )[1449,1450] ;[1450,1451] name[1452,1456] ([1456,1457] name[1457,1458] ?[1459,1460] string[1461,1465|1462,1464]="o1" :[1466,1467] name[1468,1469] ?[1470,1471] string[1472,1476|1473,1475]="o2" :[1477,1478] name[1479,1480] ?[1481,1482] string[1483,1487|1484,1486]="o3" :[1488,1489] string[1490,1494|1491,1493]="o4" )[1494,1495] ;[1495,1496] name[1497,1501] ([1501,1502] name[1502,1503] ?[1504,1505] string[1506,1510|1507,1509]="o1" :[1511,1512] name[1513,1514] ?[1515,1516] name[1517,1518] :[1519,1520] name[1521,1522] ?[1523,1524] string[1525,1529|1526,1528]="o3" :[1530,1531] name[1532,1533] )[1533,1534] ;[1534,1535] name[1536,1540] ([1540,1541] [[1541,1542] string[1542,1546|1543,1545]="i1" ,[1546,1547] string[1548,1552|1549,1551]="i2" ,[1552,1553] num[1554,1555] ,[1555,1556] name[1557,1558] ,[1558,1559] name[1560,1561] ?[1562,1563] num[1564,1565] :[1566,1567] num[1568,1569] ][1569,1570] )[1570,1571] ;[1571,1572] name[1573,1577] ([1577,1578] typeof[1578,1584] string[1585,1590|1586,1589]="str" )[1590,1591] ;[1591,1592] name[1593,1597] ([1597,1598] typeof[1598,1604] name[1605,1612] )[1612,1613] ;[1613,1614] name[1615,1619] ([1619,1620] typeof[1620,1626] name[1627,1628] .[1628,1629] name[1629,1635] )[1635,1636] ;[1636,1637] name[1638,1642] ([1642,1643] typeof[1643,1649] name[1650,1651] [[1651,1652] string[1652,1660|1653,1659]="Number" ][1660,1661] )[1661,1662] ;[1662,1663] name[1664,1668] ([1668,1669] typeof[1669,1675] name[1676,1677] [[1677,1678] name[1678,1684] ][1684,1685] )[1685,1686] ;[1686,1687] name[1688,1692] ([1692,1693] typeof[1693,1699] true[1700,1704] )[1704,1705] ;[1705,1706] name[1707,1711] ([1711,1712] typeof[1712,1718] null[1719,1723] )[1723,1724] ;[1724,1725] name[1726,1730] ([1730,1731] typeof[1731,1737] num[1738,1739] )[1739,1740] ;[1740,1741] name[1742,1746] ([1746,1747] typeof[1747,1753] num[1754,1756]=1n )[1756,1757] ;[1757,1758] name[1759,1763] ([1763,1764] typeof[1764,1770] void[1771,1775] num[1776,1777] )[1777,1778] ;[1778,1779] name[1780,1784] ([1784,1785] typeof[1785,1791] void[1792,1796] name[1797,1798] )[1798,1799] ;[1799,1800] name[1801,1805] ([1805,1806] name[1806,1807] .[1807,1808] name[1808,1814] )[1814,1815] ;[1815,1816] name[1817,1821] ([1821,1822] name[1822,1823] [[1823,1824] string[1824,1832|1825,1831]="Number" ][1832,1833] )[1833,1834] ;[1834,1835] name[1836,1840] ([1840,1841] name[1841,1842] [[1842,1843] name[1843,1849] ][1849,1850] )[1850,1851] ;[1851,1852] name[1853,1857] ([1857,1858] string[1858,1863|1859,1862]="str" .[1863,1864] name[1864,1870] ([1870,1871] )[1871,1872] )[1872,1873] ;[1873,1874] name[1875,1879] ([1879,1880] string[1880,1885|1881,1884]="str" .[1885,1886] name[1886,1892] ([1892,1893] string[1893,1898|1894,1897]="one" )[1898,1899] )[1899,1900] ;[1900,1901] name[1902,1906] ([1906,1907] string[1907,1912|1908,1911]="str" .[1912,1913] name[1913,1919] ([1919,1920] string[1920,1925|1921,1924]="one" )[1925,1926] .[1926,1927] name[1927,1933] ([1933,1934] string[1934,1939|1935,1938]="two" )[1939,1940] )[1940,1941] ;[1941,1942] name[1943,1947] ([1947,1948] string[1948,1953|1949,1952]="str" .[1953,1954] name[1954,1960] ([1960,1961] string[1961,1966|1962,1965]="one" )[1966,1967] .[1967,1968] name[1968,1974] ([1974,1975] string[1975,1980|1976,1979]="two" ,[1980,1981] string[1982,1989|1983,1988]="three" )[1989,1990] )[1990,1991] ;[1991,1992] name[1993,1997] ([1997,1998] string[1998,2003|1999,2002]="str" .[2003,2004] name[2004,2010] ([2010,2011] string[2011,2016|2012,2015]="one" ,[2016,2017] string[2018,2023|2019,2022]="two" )[2023,2024] )[2024,2025] ;[2025,2026] name[2027,2031] ([2031,2032] string[2032,2037|2033,2036]="str" .[2037,2038] name[2038,2044] ([2044,2045] string[2045,2050|2046,2049]="one" ,[2050,2051] string[2052,2057|2053,2056]="two" )[2057,2058] .[2058,2059] name[2059,2065] ([2065,2066] string[2066,2073|2067,2072]="three" )[2073,2074] )[2074,2075] ;[2075,2076] name[2077,2081] ([2081,2082] string[2082,2087|2083,2086]="str" .[2087,2088] name[2088,2094] ([2094,2095] string[2095,2100|2096,2099]="one" ,[2100,2101] string[2102,2107|2103,2106]="two" )[2107,2108] .[2108,2109] name[2109,2115] ([2115,2116] string[2116,2123|2117,2122]="three" ,[2123,2124] string[2125,2131|2126,2130]="four" )[2131,2132] )[2132,2133] ;[2133,2134] name[2135,2139] ([2139,2140] string[2140,2145|2141,2144]="str" .[2145,2146] name[2146,2152] ([2152,2153] string[2153,2158|2154,2157]="one" ,[2158,2159] name[2160,2163] )[2163,2164] )[2164,2165] ;[2165,2166] name[2167,2171] ([2171,2172] string[2172,2177|2173,2176]="str" .[2177,2178] name[2178,2184] ([2184,2185] string[2185,2190|2186,2189]="one" ,[2190,2191] name[2192,2195] )[2195,2196] .[2196,2197] name[2197,2203] ([2203,2204] )[2204,2205] )[2205,2206] ;[2206,2207] name[2208,2212] ([2212,2213] string[2213,2218|2214,2217]="str" .[2218,2219] name[2219,2225] ([2225,2226] string[2226,2231|2227,2230]="one" ,[2231,2232] name[2233,2236] ,[2236,2237] string[2238,2243|2239,2242]="two" )[2243,2244] )[2244,2245] ;[2245,2246] name[2247,2251] ([2251,2252] string[2252,2257|2253,2256]="str" .[2257,2258] name[2258,2264] ([2264,2265] string[2265,2270|2266,2269]="one" ,[2270,2271] name[2272,2275] ,[2275,2276] string[2277,2282|2278,2281]="two" )[2282,2283] .[2283,2284] name[2284,2290] ([2290,2291] )[2291,2292] )[2292,2293] ;[2293,2294] name[2295,2299] ([2299,2300] string[2300,2305|2301,2304]="str" .[2305,2306] name[2306,2312] ([2312,2313] string[2313,2318|2314,2317]="one" ,[2318,2319] name[2320,2323] ,[2323,2324] string[2325,2330|2326,2329]="two" )[2330,2331] .[2331,2332] name[2332,2338] ([2338,2339] string[2339,2346|2340,2345]="three" )[2346,2347] )[2347,2348] ;[2348,2349] name[2350,2354] ([2354,2355] string[2355,2360|2356,2359]="str" .[2360,2361] name[2361,2367] ([2367,2368] name[2368,2371] )[2371,2372] )[2372,2373] ;[2373,2374] name[2375,2379] ([2379,2380] string[2380,2385|2381,2384]="str" .[2385,2386] name[2386,2392] ([2392,2393] name[2393,2396] )[2396,2397] .[2397,2398] name[2398,2404] ([2404,2405] )[2405,2406] )[2406,2407] ;[2407,2408] name[2409,2413] ([2413,2414] string[2414,2419|2415,2418]="str" .[2419,2420] name[2420,2426] ([2426,2427] name[2427,2430] )[2430,2431] .[2431,2432] name[2432,2438] ([2438,2439] string[2439,2444|2440,2443]="one" ,[2444,2445] string[2446,2451|2447,2450]="two" )[2451,2452] )[2452,2453] ;[2453,2454] name[2455,2459] ([2459,2460] string[2460,2465|2461,2464]="str" .[2465,2466] name[2466,2472] ([2472,2473] name[2473,2476] )[2476,2477] .[2477,2478] name[2478,2484] ([2484,2485] name[2485,2488] ,[2488,2489] string[2490,2495|2491,2494]="one" )[2495,2496] )[2496,2497] ;[2497,2498] name[2499,2503] ([2503,2504] string[2504,2509|2505,2508]="str" .[2509,2510] name[2510,2516] ([2516,2517] name[2517,2520] )[2520,2521] .[2521,2522] name[2522,2528] ([2528,2529] name[2529,2532] ,[2532,2533] string[2534,2539|2535,2538]="one" ,[2539,2540] string[2541,2546|2542,2545]="two" )[2546,2547] )[2547,2548] ;[2548,2549] name[2550,2554] ([2554,2555] string[2555,2560|2556,2559]="str" .[2560,2561] name[2561,2567] ([2567,2568] name[2568,2571] )[2571,2572] .[2572,2573] name[2573,2579] ([2579,2580] string[2580,2585|2581,2584]="one" ,[2585,2586] name[2587,2590] ,[2590,2591] string[2592,2597|2593,2596]="one" )[2597,2598] )[2598,2599] ;[2599,2600] name[2601,2605] ([2605,2606] string[2606,2611|2607,2610]="str" .[2611,2612] name[2612,2618] ([2618,2619] name[2619,2622] )[2622,2623] .[2623,2624] name[2624,2630] ([2630,2631] string[2631,2636|2632,2635]="one" ,[2636,2637] name[2638,2641] ,[2641,2642] string[2643,2648|2644,2647]="two" ,[2648,2649] string[2650,2657|2651,2656]="three" )[2657,2658] )[2658,2659] ;[2659,2660] name[2661,2665] ([2665,2666] string[2666,2671|2667,2670]="str" .[2671,2672] name[2672,2678] ([2678,2679] name[2679,2682] ,[2682,2683] string[2684,2689|2685,2688]="one" )[2689,2690] )[2690,2691] ;[2691,2692] name[2693,2697] ([2697,2698] string[2698,2703|2699,2702]="str" .[2703,2704] name[2704,2710] ([2710,2711] name[2711,2714] ,[2714,2715] string[2716,2721|2717,2720]="one" )[2721,2722] .[2722,2723] name[2723,2729] ([2729,2730] )[2730,2731] )[2731,2732] ;[2732,2733] name[2734,2738] ([2738,2739] string[2739,2744|2740,2743]="str" .[2744,2745] name[2745,2751] ([2751,2752] name[2752,2755] ,[2755,2756] string[2757,2762|2758,2761]="one" )[2762,2763] .[2763,2764] name[2764,2770] ([2770,2771] string[2771,2776|2772,2775]="two" ,[2776,2777] string[2778,2785|2779,2784]="three" )[2785,2786] )[2786,2787] ;[2787,2788] name[2789,2793] ([2793,2794] string[2794,2799|2795,2798]="str" .[2799,2800] name[2800,2806] ([2806,2807] name[2807,2810] ,[2810,2811] string[2812,2817|2813,2816]="one" )[2817,2818] .[2818,2819] name[2819,2825] ([2825,2826] name[2826,2829] ,[2829,2830] string[2831,2836|2832,2835]="two" ,[2836,2837] string[2838,2845|2839,2844]="three" )[2845,2846] )[2846,2847] ;[2847,2848] name[2849,2853] ([2853,2854] string[2854,2859|2855,2858]="str" .[2859,2860] name[2860,2866] ([2866,2867] name[2867,2870] ,[2870,2871] string[2872,2877|2873,2876]="one" )[2877,2878] .[2878,2879] name[2879,2885] ([2885,2886] string[2886,2891|2887,2890]="two" ,[2891,2892] name[2893,2896] ,[2896,2897] string[2898,2905|2899,2904]="three" )[2905,2906] )[2906,2907] ;[2907,2908] name[2909,2913] ([2913,2914] string[2914,2919|2915,2918]="str" .[2919,2920] name[2920,2926] ([2926,2927] name[2927,2930] ,[2930,2931] string[2932,2937|2933,2936]="one" )[2937,2938] .[2938,2939] name[2939,2945] ([2945,2946] string[2946,2951|2947,2950]="two" ,[2951,2952] name[2953,2956] ,[2956,2957] string[2958,2965|2959,2964]="three" ,[2965,2966] string[2967,2973|2968,2972]="four" )[2973,2974] )[2974,2975] ;[2975,2976] name[2977,2981] ([2981,2982] string[2982,2987|2983,2986]="str" .[2987,2988] name[2988,2994] ([2994,2995] name[2995,2998] ,[2998,2999] string[3000,3005|3001,3004]="one" ,[3005,3006] string[3007,3012|3008,3011]="two" )[3012,3013] )[3013,3014] ;[3014,3015] name[3016,3020] ([3020,3021] string[3021,3026|3022,3025]="str" .[3026,3027] name[3027,3033] ([3033,3034] name[3034,3037] ,[3037,3038] string[3039,3044|3040,3043]="one" ,[3044,3045] string[3046,3051|3047,3050]="two" )[3051,3052] .[3052,3053] name[3053,3059] ([3059,3060] )[3060,3061] )[3061,3062] ;[3062,3063] name[3064,3068] ([3068,3069] string[3069,3074|3070,3073]="str" .[3074,3075] name[3075,3081] ([3081,3082] name[3082,3085] ,[3085,3086] string[3087,3092|3088,3091]="one" ,[3092,3093] string[3094,3099|3095,3098]="two" )[3099,3100] .[3100,3101] name[3101,3107] ([3107,3108] string[3108,3115|3109,3114]="three" ,[3115,3116] string[3117,3123|3118,3122]="four" )[3123,3124] )[3124,3125] ;[3125,3126] name[3127,3131] ([3131,3132] string[3132,3137|3133,3136]="str" .[3137,3138] name[3138,3144] ([3144,3145] name[3145,3148] ,[3148,3149] string[3150,3155|3151,3154]="one" ,[3155,3156] string[3157,3162|3158,3161]="two" )[3162,3163] .[3163,3164] name[3164,3170] ([3170,3171] name[3171,3174] ,[3174,3175] string[3176,3183|3177,3182]="three" ,[3183,3184] string[3185,3191|3186,3190]="four" )[3191,3192] )[3192,3193] ;[3193,3194] name[3195,3199] ([3199,3200] string[3200,3205|3201,3204]="str" .[3205,3206] name[3206,3212] ([3212,3213] name[3213,3216] ,[3216,3217] string[3218,3223|3219,3222]="one" ,[3223,3224] string[3225,3230|3226,3229]="two" )[3230,3231] .[3231,3232] name[3232,3238] ([3238,3239] string[3239,3246|3240,3245]="three" ,[3246,3247] name[3248,3251] ,[3251,3252] string[3253,3259|3254,3258]="four" )[3259,3260] )[3260,3261] ;[3261,3262] name[3263,3267] ([3267,3268] string[3268,3273|3269,3272]="str" .[3273,3274] name[3274,3280] ([3280,3281] name[3281,3284] ,[3284,3285] string[3286,3291|3287,3290]="one" ,[3291,3292] string[3293,3298|3294,3297]="two" )[3298,3299] .[3299,3300] name[3300,3306] ([3306,3307] string[3307,3314|3308,3313]="three" ,[3314,3315] name[3316,3319] ,[3319,3320] string[3321,3327|3322,3326]="four" ,[3327,3328] string[3329,3335|3330,3334]="five" )[3335,3336] )[3336,3337] ;[3337,3338] name[3339,3343] ([3343,3344] `[3344,3345] template[3345,3350] ${[3350,3352] name[3352,3355] }[3355,3356] template[3356,3359] ${[3359,3361] name[3361,3365] }[3365,3366] template[3366,3369] `[3369,3370] )[3370,3371] ;[3371,3372] name[3373,3377] ([3377,3378] `[3378,3379] template[3379,3384] ${[3384,3386] string[3386,3391|3387,3390]="str" }[3391,3392] template[3392,3395] ${[3395,3397] name[3397,3401] }[3401,3402] template[3402,3405] `[3405,3406] )[3406,3407] ;[3407,3408] name[3409,3413] ([3413,3414] `[3414,3415] template[3415,3416] ${[3416,3418] name[3418,3419] }[3419,3420] template[3420,3420] `[3420,3421] ==/!=/===/!==[3422,3425] `[3426,3427] template[3427,3428] ${[3428,3430] name[3430,3431] }[3431,3432] template[3432,3432] `[3432,3433] )[3433,3434] ;[3434,3435] name[3436,3440] ([3440,3441] `[3441,3442] template[3442,3442] ${[3442,3444] name[3444,3445] }[3445,3446] template[3446,3447] `[3447,3448] ==/!=/===/!==[3449,3452] `[3453,3454] template[3454,3454] ${[3454,3456] name[3456,3457] }[3457,3458] template[3458,3459] `[3459,3460] )[3460,3461] ;[3461,3462] name[3463,3467] ([3467,3468] `[3468,3469] template[3469,3469] ${[3469,3471] name[3471,3472] }[3472,3473] template[3473,3473] ${[3473,3475] name[3475,3476] }[3476,3477] template[3477,3477] `[3477,3478] ==/!=/===/!==[3479,3482] `[3483,3484] template[3484,3485] ${[3485,3487] name[3487,3488] }[3488,3489] template[3489,3489] `[3489,3490] )[3490,3491] ;[3491,3492] name[3493,3497] ([3497,3498] `[3498,3499] template[3499,3499] ${[3499,3501] name[3501,3502] }[3502,3503] template[3503,3503] ${[3503,3505] name[3505,3506] }[3506,3507] template[3507,3507] `[3507,3508] ==/!=/===/!==[3509,3512] `[3513,3514] template[3514,3514] ${[3514,3516] name[3516,3517] }[3517,3518] template[3518,3519] `[3519,3520] )[3520,3521] ;[3521,3522] name[3523,3527] ([3527,3528] string[3528,3533|3529,3532]="abc" .[3533,3534] name[3534,3539] ([3539,3540] num[3540,3541] )[3541,3542] )[3542,3543] ;[3543,3544] name[3545,3549] ([3549,3550] string[3550,3558|3551,3557]="abcdef" .[3558,3559] name[3559,3564] ([3564,3565] num[3565,3566] ,[3566,3567] num[3568,3569] )[3569,3570] )[3570,3571] ;[3571,3572] name[3573,3577] ([3577,3578] string[3578,3586|3579,3585]="abcdef" .[3586,3587] name[3587,3596] ([3596,3597] num[3597,3598] ,[3598,3599] num[3600,3601] )[3601,3602] )[3602,3603] ;[3603,3604] name[3605,3609] ([3609,3610] string[3610,3618|3611,3617]="abcdef" .[3618,3619] name[3619,3628] ([3628,3629] num[3629,3630] ,[3630,3631] num[3632,3633] ,[3633,3634] num[3635,3636] )[3636,3637] )[3637,3638] ;[3638,3639] name[3640,3644] ([3644,3645] string[3645,3650|3646,3649]="abc" [[3650,3651] string[3651,3658|3652,3657]="slice" ][3658,3659] ([3659,3660] num[3660,3661] )[3661,3662] )[3662,3663] ;[3663,3664] name[3665,3669] ([3669,3670] string[3670,3675|3671,3674]="abc" [[3675,3676] name[3676,3681] ][3681,3682] ([3682,3683] num[3683,3684] )[3684,3685] )[3685,3686] ;[3686,3687] name[3688,3692] ([3692,3693] string[3693,3700|3694,3699]="1,2+3" .[3700,3701] name[3701,3706] ([3706,3707] regexp[3707,3713|3708,3712]=/[,+]/ )[3713,3714] )[3714,3715] ;[3715,3716] name[3717,3721] ([3721,3722] string[3722,3729|3723,3728]="1,2+3" .[3729,3730] name[3730,3735] ([3735,3736] name[3736,3740] )[3740,3741] )[3741,3742] ;[3742,3743] name[3744,3748] ([3748,3749] string[3749,3752|3750,3751]="a" +/-[3753,3754] ([3755,3756] name[3756,3760] +/-[3761,3762] string[3763,3766|3764,3765]="c" )[3766,3767] )[3767,3768] ;[3768,3769] name[3770,3774] ([3774,3775] num[3775,3776] +/-[3777,3778] string[3779,3782|3780,3781]="a" )[3782,3783] ;[3783,3784] name[3785,3789] ([3789,3790] string[3790,3793|3791,3792]="a" +/-[3794,3795] num[3796,3797] )[3797,3798] ;[3798,3799] name[3800,3804] ([3804,3805] string[3805,3808|3806,3807]="a" +/-[3809,3810] name[3811,3815] +/-[3816,3817] num[3818,3819] )[3819,3820] ;[3820,3821] end=3821
```

## parses: tree

```
Program[0,3821] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: CallExpression[0,7]
      callee: Identifier[0,4] name="test"
      arguments: Literal[5,6] value=0 raw="0"
  body[1]: ExpressionStatement[9,17]
    expression: CallExpression[9,16]
      callee: Identifier[9,13] name="test"
      arguments: Literal[14,15] value=1 raw="1"
  body[2]: ExpressionStatement[18,29]
    expression: CallExpression[18,28]
      callee: Identifier[18,22] name="test"
      arguments: Literal[23,27] value=true raw="true"
  body[3]: ExpressionStatement[30,42]
    expression: CallExpression[30,41]
      callee: Identifier[30,34] name="test"
      arguments: Literal[35,40] value=false raw="false"
  body[4]: ExpressionStatement[43,55]
    expression: CallExpression[43,54]
      callee: Identifier[43,47] name="test"
      arguments: UnaryExpression[48,53] prefix operator="!"
        argument: Literal[49,53] value=true raw="true"
  body[5]: ExpressionStatement[56,69]
    expression: CallExpression[56,68]
      callee: Identifier[56,60] name="test"
      arguments: UnaryExpression[61,67] prefix operator="!"
        argument: Literal[62,67] value=false raw="false"
  body[6]: ExpressionStatement[70,87]
    expression: CallExpression[70,86]
      callee: Identifier[70,74] name="test"
      arguments: Literal[75,85] value="strrring" raw="\"strrring\""
  body[7]: ExpressionStatement[88,110]
    expression: CallExpression[88,109]
      callee: Identifier[88,92] name="test"
      arguments: BinaryExpression[93,108] operator="+"
        left: Literal[93,99] value="strr" raw="\"strr\""
        right: Literal[102,108] value="ring" raw="\"ring\""
  body[8]: ExpressionStatement[111,145]
    expression: CallExpression[111,144]
      callee: Identifier[111,115] name="test"
      arguments: BinaryExpression[116,143] operator="+"
        left: BinaryExpression[116,137] operator="+"
          left: Literal[116,119] value="s" raw="\"s\""
          right: BinaryExpression[123,136] operator="+"
            left: Literal[123,128] value="trr" raw="\"trr\""
            right: Literal[131,136] value="rin" raw="\"rin\""
        right: Literal[140,143] value="g" raw="\"g\""
  body[9]: ExpressionStatement[146,182]
    expression: CallExpression[146,181]
      callee: Identifier[146,150] name="test"
      arguments: BinaryExpression[151,180] operator="+"
        left: BinaryExpression[151,174] operator="+"
          left: Literal[151,154] value="S" raw="'S'"
          right: BinaryExpression[158,173] operator="+"
            left: Literal[158,164] value="strr" raw="\"strr\""
            right: Literal[167,173] value="ring" raw="\"ring\""
        right: Literal[177,180] value="y" raw="'y'"
  body[10]: ExpressionStatement[183,195]
    expression: CallExpression[183,194]
      callee: Identifier[183,187] name="test"
      arguments: Literal[188,193] raw="/abc/"
  body[11]: ExpressionStatement[196,208]
    expression: CallExpression[196,207]
      callee: Identifier[196,200] name="test"
      arguments: BinaryExpression[201,206] operator="+"
        left: Literal[201,202] value=1 raw="1"
        right: Literal[205,206] value=3 raw="3"
  body[12]: ExpressionStatement[209,221]
    expression: CallExpression[209,220]
      callee: Identifier[209,213] name="test"
      arguments: BinaryExpression[214,219] operator="-"
        left: Literal[214,215] value=3 raw="3"
        right: Literal[218,219] value=1 raw="1"
  body[13]: ExpressionStatement[222,234]
    expression: CallExpression[222,233]
      callee: Identifier[222,226] name="test"
      arguments: BinaryExpression[227,232] operator="*"
        left: Literal[227,228] value=2 raw="2"
        right: Literal[231,232] value=3 raw="3"
  body[14]: ExpressionStatement[235,247]
    expression: CallExpression[235,246]
      callee: Identifier[235,239] name="test"
      arguments: BinaryExpression[240,245] operator="/"
        left: Literal[240,241] value=8 raw="8"
        right: Literal[244,245] value=2 raw="2"
  body[15]: ExpressionStatement[248,261]
    expression: CallExpression[248,260]
      callee: Identifier[248,252] name="test"
      arguments: BinaryExpression[253,259] operator="**"
        left: Literal[253,254] value=2 raw="2"
        right: Literal[258,259] value=3 raw="3"
  body[16]: ExpressionStatement[262,275]
    expression: CallExpression[262,274]
      callee: Identifier[262,266] name="test"
      arguments: BinaryExpression[267,273] operator="&"
        left: Literal[267,269] value=12 raw="12"
        right: Literal[272,273] value=5 raw="5"
  body[17]: ExpressionStatement[276,289]
    expression: CallExpression[276,288]
      callee: Identifier[276,280] name="test"
      arguments: BinaryExpression[281,287] operator="|"
        left: Literal[281,283] value=12 raw="12"
        right: Literal[286,287] value=5 raw="5"
  body[18]: ExpressionStatement[290,303]
    expression: CallExpression[290,302]
      callee: Identifier[290,294] name="test"
      arguments: BinaryExpression[295,301] operator="^"
        left: Literal[295,297] value=12 raw="12"
        right: Literal[300,301] value=5 raw="5"
  body[19]: ExpressionStatement[304,318]
    expression: CallExpression[304,317]
      callee: Identifier[304,308] name="test"
      arguments: BinaryExpression[309,316] operator=">>>"
        left: Literal[309,310] value=9 raw="9"
        right: Literal[315,316] value=2 raw="2"
  body[20]: ExpressionStatement[319,332]
    expression: CallExpression[319,331]
      callee: Identifier[319,323] name="test"
      arguments: BinaryExpression[324,330] operator=">>"
        left: Literal[324,325] value=9 raw="9"
        right: Literal[329,330] value=2 raw="2"
  body[21]: ExpressionStatement[333,346]
    expression: CallExpression[333,345]
      callee: Identifier[333,337] name="test"
      arguments: BinaryExpression[338,344] operator="<<"
        left: Literal[338,339] value=9 raw="9"
        right: Literal[343,344] value=2 raw="2"
  body[22]: ExpressionStatement[347,356]
    expression: CallExpression[347,355]
      callee: Identifier[347,351] name="test"
      arguments: UnaryExpression[352,354] prefix operator="~"
        argument: Literal[353,354] value=3 raw="3"
  body[23]: ExpressionStatement[357,370]
    expression: CallExpression[357,369]
      callee: Identifier[357,361] name="test"
      arguments: BinaryExpression[362,368] operator="=="
        left: Literal[362,363] value=1 raw="1"
        right: Literal[367,368] value=1 raw="1"
  body[24]: ExpressionStatement[371,385]
    expression: CallExpression[371,384]
      callee: Identifier[371,375] name="test"
      arguments: BinaryExpression[376,383] operator="==="
        left: Literal[376,377] value=1 raw="1"
        right: Literal[382,383] value=1 raw="1"
  body[25]: ExpressionStatement[386,399]
    expression: CallExpression[386,398]
      callee: Identifier[386,390] name="test"
      arguments: BinaryExpression[391,397] operator="!="
        left: Literal[391,392] value=3 raw="3"
        right: Literal[396,397] value=1 raw="1"
  body[26]: ExpressionStatement[400,414]
    expression: CallExpression[400,413]
      callee: Identifier[400,404] name="test"
      arguments: BinaryExpression[405,412] operator="!=="
        left: Literal[405,406] value=3 raw="3"
        right: Literal[411,412] value=1 raw="1"
  body[27]: ExpressionStatement[415,428]
    expression: CallExpression[415,427]
      callee: Identifier[415,419] name="test"
      arguments: BinaryExpression[420,426] operator="=="
        left: Literal[420,421] value=3 raw="3"
        right: Literal[425,426] value=1 raw="1"
  body[28]: ExpressionStatement[429,443]
    expression: CallExpression[429,442]
      callee: Identifier[429,433] name="test"
      arguments: BinaryExpression[434,441] operator="==="
        left: Literal[434,435] value=3 raw="3"
        right: Literal[440,441] value=1 raw="1"
  body[29]: ExpressionStatement[444,457]
    expression: CallExpression[444,456]
      callee: Identifier[444,448] name="test"
      arguments: BinaryExpression[449,455] operator="!="
        left: Literal[449,450] value=1 raw="1"
        right: Literal[454,455] value=1 raw="1"
  body[30]: ExpressionStatement[458,472]
    expression: CallExpression[458,471]
      callee: Identifier[458,462] name="test"
      arguments: BinaryExpression[463,470] operator="!=="
        left: Literal[463,464] value=1 raw="1"
        right: Literal[469,470] value=1 raw="1"
  body[31]: ExpressionStatement[473,486]
    expression: CallExpression[473,485]
      callee: Identifier[473,477] name="test"
      arguments: Literal[478,484] value=100.25 raw="100.25"
  body[32]: ExpressionStatement[487,501]
    expression: CallExpression[487,500]
      callee: Identifier[487,491] name="test"
      arguments: UnaryExpression[492,499] prefix operator="!"
        argument: Literal[493,499] value=100.25 raw="100.25"
  body[33]: ExpressionStatement[502,517]
    expression: CallExpression[502,516]
      callee: Identifier[502,506] name="test"
      arguments: UnaryExpression[507,515] prefix operator="!"
        argument: UnaryExpression[508,515] prefix operator="+"
          argument: Literal[509,515] value=100.25 raw="100.25"
  body[34]: ExpressionStatement[518,533]
    expression: CallExpression[518,532]
      callee: Identifier[518,522] name="test"
      arguments: UnaryExpression[523,531] prefix operator="!"
        argument: UnaryExpression[524,531] prefix operator="-"
          argument: Literal[525,531] value=100.25 raw="100.25"
  body[35]: ExpressionStatement[534,543]
    expression: CallExpression[534,542]
      callee: Identifier[534,538] name="test"
      arguments: UnaryExpression[539,541] prefix operator="!"
        argument: Literal[540,541] value=0 raw="0"
  body[36]: ExpressionStatement[544,554]
    expression: CallExpression[544,553]
      callee: Identifier[544,548] name="test"
      arguments: UnaryExpression[549,552] prefix operator="!"
        argument: UnaryExpression[550,552] prefix operator="-"
          argument: Literal[551,552] value=0 raw="0"
  body[37]: ExpressionStatement[555,565]
    expression: CallExpression[555,564]
      callee: Identifier[555,559] name="test"
      arguments: UnaryExpression[560,563] prefix operator="!"
        argument: UnaryExpression[561,563] prefix operator="+"
          argument: Literal[562,563] value=0 raw="0"
  body[38]: ExpressionStatement[566,576]
    expression: CallExpression[566,575]
      callee: Identifier[566,570] name="test"
      arguments: Literal[571,574] value=20n raw="20n"
  body[39]: ExpressionStatement[577,593]
    expression: CallExpression[577,592]
      callee: Identifier[577,581] name="test"
      arguments: BinaryExpression[582,591] operator="+"
        left: Literal[582,585] value=10n raw="10n"
        right: Literal[588,591] value=10n raw="10n"
  body[40]: ExpressionStatement[594,609]
    expression: CallExpression[594,608]
      callee: Identifier[594,598] name="test"
      arguments: BinaryExpression[599,607] operator="-"
        left: Literal[599,602] value=10n raw="10n"
        right: Literal[605,607] value=5n raw="5n"
  body[41]: ExpressionStatement[610,625]
    expression: CallExpression[610,624]
      callee: Identifier[610,614] name="test"
      arguments: BinaryExpression[615,623] operator="*"
        left: Literal[615,618] value=10n raw="10n"
        right: Literal[621,623] value=5n raw="5n"
  body[42]: ExpressionStatement[626,641]
    expression: CallExpression[626,640]
      callee: Identifier[626,630] name="test"
      arguments: BinaryExpression[631,639] operator="/"
        left: Literal[631,634] value=10n raw="10n"
        right: Literal[637,639] value=5n raw="5n"
  body[43]: ExpressionStatement[642,657]
    expression: CallExpression[642,656]
      callee: Identifier[642,646] name="test"
      arguments: BinaryExpression[647,655] operator="**"
        left: Literal[647,649] value=5n raw="5n"
        right: Literal[653,655] value=2n raw="2n"
  body[44]: ExpressionStatement[658,673]
    expression: CallExpression[658,672]
      callee: Identifier[658,662] name="test"
      arguments: BinaryExpression[663,671] operator="=="
        left: Literal[663,665] value=5n raw="5n"
        right: Literal[669,671] value=5n raw="5n"
  body[45]: ExpressionStatement[674,690]
    expression: CallExpression[674,689]
      callee: Identifier[674,678] name="test"
      arguments: BinaryExpression[679,688] operator="==="
        left: Literal[679,681] value=5n raw="5n"
        right: Literal[686,688] value=5n raw="5n"
  body[46]: ExpressionStatement[691,706]
    expression: CallExpression[691,705]
      callee: Identifier[691,695] name="test"
      arguments: BinaryExpression[696,704] operator="!="
        left: Literal[696,698] value=5n raw="5n"
        right: Literal[702,704] value=5n raw="5n"
  body[47]: ExpressionStatement[707,723]
    expression: CallExpression[707,722]
      callee: Identifier[707,711] name="test"
      arguments: BinaryExpression[712,721] operator="!=="
        left: Literal[712,714] value=5n raw="5n"
        right: Literal[719,721] value=5n raw="5n"
  body[48]: ExpressionStatement[724,739]
    expression: CallExpression[724,738]
      callee: Identifier[724,728] name="test"
      arguments: BinaryExpression[729,737] operator="!="
        left: Literal[729,731] value=5n raw="5n"
        right: Literal[735,737] value=1n raw="1n"
  body[49]: ExpressionStatement[740,756]
    expression: CallExpression[740,755]
      callee: Identifier[740,744] name="test"
      arguments: BinaryExpression[745,754] operator="!=="
        left: Literal[745,747] value=5n raw="5n"
        right: Literal[752,754] value=1n raw="1n"
  body[50]: ExpressionStatement[757,771]
    expression: CallExpression[757,770]
      callee: Identifier[757,761] name="test"
      arguments: BinaryExpression[762,769] operator="&"
        left: Literal[762,764] value=5n raw="5n"
        right: Literal[767,769] value=3n raw="3n"
  body[51]: ExpressionStatement[772,786]
    expression: CallExpression[772,785]
      callee: Identifier[772,776] name="test"
      arguments: BinaryExpression[777,784] operator="|"
        left: Literal[777,779] value=5n raw="5n"
        right: Literal[782,784] value=2n raw="2n"
  body[52]: ExpressionStatement[787,801]
    expression: CallExpression[787,800]
      callee: Identifier[787,791] name="test"
      arguments: BinaryExpression[792,799] operator="^"
        left: Literal[792,794] value=5n raw="5n"
        right: Literal[797,799] value=2n raw="2n"
  body[53]: ExpressionStatement[802,817]
    expression: CallExpression[802,816]
      callee: Identifier[802,806] name="test"
      arguments: BinaryExpression[807,815] operator=">>"
        left: Literal[807,809] value=5n raw="5n"
        right: Literal[813,815] value=2n raw="2n"
  body[54]: ExpressionStatement[818,833]
    expression: CallExpression[818,832]
      callee: Identifier[818,822] name="test"
      arguments: BinaryExpression[823,831] operator="<<"
        left: Literal[823,825] value=5n raw="5n"
        right: Literal[829,831] value=2n raw="2n"
  body[55]: ExpressionStatement[834,847]
    expression: CallExpression[834,846]
      callee: Identifier[834,838] name="test"
      arguments: BinaryExpression[839,845] operator="-"
        left: Literal[839,841] value=1n raw="1n"
        right: Literal[844,845] value=1 raw="1"
  body[56]: ExpressionStatement[848,861]
    expression: CallExpression[848,860]
      callee: Identifier[848,852] name="test"
      arguments: BinaryExpression[853,859] operator="&"
        left: Literal[853,855] value=1n raw="1n"
        right: Literal[858,859] value=1 raw="1"
  body[57]: ExpressionStatement[862,872]
    expression: CallExpression[862,871]
      callee: Identifier[862,866] name="test"
      arguments: UnaryExpression[867,870] prefix operator="+"
        argument: Literal[868,870] value=1n raw="1n"
  body[58]: ExpressionStatement[873,887]
    expression: CallExpression[873,886]
      callee: Identifier[873,877] name="test"
      arguments: BinaryExpression[878,885] operator="/"
        left: Literal[878,880] value=1n raw="1n"
        right: Literal[883,885] value=0n raw="0n"
  body[59]: ExpressionStatement[888,898]
    expression: CallExpression[888,897]
      callee: Identifier[888,892] name="test"
      arguments: UnaryExpression[893,896] prefix operator="~"
        argument: Literal[894,896] value=1n raw="1n"
  body[60]: ExpressionStatement[899,918]
    expression: CallExpression[899,917]
      callee: Identifier[899,903] name="test"
      arguments: BinaryExpression[904,916] operator="=="
        left: Literal[904,908] raw="null"
        right: Literal[912,916] raw="null"
  body[61]: ExpressionStatement[919,939]
    expression: CallExpression[919,938]
      callee: Identifier[919,923] name="test"
      arguments: BinaryExpression[924,937] operator="==="
        left: Literal[924,928] raw="null"
        right: Literal[933,937] raw="null"
  body[62]: ExpressionStatement[940,959]
    expression: CallExpression[940,958]
      callee: Identifier[940,944] name="test"
      arguments: BinaryExpression[945,957] operator="!="
        left: Literal[945,949] raw="null"
        right: Literal[953,957] raw="null"
  body[63]: ExpressionStatement[960,980]
    expression: CallExpression[960,979]
      callee: Identifier[960,964] name="test"
      arguments: BinaryExpression[965,978] operator="!=="
        left: Literal[965,969] raw="null"
        right: Literal[974,978] raw="null"
  body[64]: ExpressionStatement[981,1002]
    expression: CallExpression[981,1001]
      callee: Identifier[981,985] name="test"
      arguments: BinaryExpression[986,1000] operator="==="
        left: Literal[986,990] value=true raw="true"
        right: Literal[995,1000] value=false raw="false"
  body[65]: ExpressionStatement[1003,1025]
    expression: CallExpression[1003,1024]
      callee: Identifier[1003,1007] name="test"
      arguments: BinaryExpression[1008,1023] operator="!=="
        left: Literal[1008,1013] value=false raw="false"
        right: Literal[1018,1023] value=false raw="false"
  body[66]: ExpressionStatement[1026,1045]
    expression: CallExpression[1026,1044]
      callee: Identifier[1026,1030] name="test"
      arguments: BinaryExpression[1031,1043] operator="=="
        left: Literal[1031,1035] value=true raw="true"
        right: Literal[1039,1043] value=true raw="true"
  body[67]: ExpressionStatement[1046,1066]
    expression: CallExpression[1046,1065]
      callee: Identifier[1046,1050] name="test"
      arguments: BinaryExpression[1051,1064] operator="!="
        left: Literal[1051,1056] value=false raw="false"
        right: Literal[1060,1064] value=true raw="true"
  body[68]: ExpressionStatement[1067,1078]
    expression: CallExpression[1067,1077]
      callee: Identifier[1067,1071] name="test"
      arguments: UnaryExpression[1072,1076] prefix operator="!"
        argument: Literal[1073,1076] value="a" raw="'a'"
  body[69]: ExpressionStatement[1079,1089]
    expression: CallExpression[1079,1088]
      callee: Identifier[1079,1083] name="test"
      arguments: UnaryExpression[1084,1087] prefix operator="!"
        argument: Literal[1085,1087] raw="''"
  body[70]: ExpressionStatement[1090,1102]
    expression: CallExpression[1090,1101]
      callee: Identifier[1090,1094] name="test"
      arguments: UnaryExpression[1095,1100] prefix operator="!"
        argument: Literal[1096,1100] raw="null"
  body[71]: ExpressionStatement[1103,1119]
    expression: CallExpression[1103,1118]
      callee: Identifier[1103,1107] name="test"
      arguments: BinaryExpression[1108,1117] operator="+"
        left: Literal[1108,1113] value="pre" raw="'pre'"
        right: Identifier[1116,1117] name="a"
  body[72]: ExpressionStatement[1120,1137]
    expression: CallExpression[1120,1136]
      callee: Identifier[1120,1124] name="test"
      arguments: BinaryExpression[1125,1135] operator="+"
        left: Identifier[1125,1126] name="a"
        right: Literal[1129,1135] value="post" raw="'post'"
  body[73]: ExpressionStatement[1138,1163]
    expression: CallExpression[1138,1162]
      callee: Identifier[1138,1142] name="test"
      arguments: BinaryExpression[1143,1161] operator="+"
        left: BinaryExpression[1143,1152] operator="+"
          left: Literal[1143,1148] value="pre" raw="'pre'"
          right: Identifier[1151,1152] name="a"
        right: Literal[1155,1161] value="post" raw="'post'"
  body[74]: ExpressionStatement[1164,1180]
    expression: CallExpression[1164,1179]
      callee: Identifier[1164,1168] name="test"
      arguments: BinaryExpression[1169,1178] operator="+"
        left: BinaryExpression[1169,1174] operator="+"
          left: Literal[1169,1170] value=1 raw="1"
          right: Identifier[1173,1174] name="a"
        right: Literal[1177,1178] value=2 raw="2"
  body[75]: ExpressionStatement[1181,1202]
    expression: CallExpression[1181,1201]
      callee: Identifier[1181,1185] name="test"
      arguments: BinaryExpression[1186,1200] operator="+"
        left: BinaryExpression[1186,1191] operator="+"
          left: Literal[1186,1187] value=1 raw="1"
          right: Identifier[1190,1191] name="a"
        right: Literal[1194,1200] value="post" raw="'post'"
  body[76]: ExpressionStatement[1203,1224]
    expression: CallExpression[1203,1223]
      callee: Identifier[1203,1207] name="test"
      arguments: BinaryExpression[1208,1222] operator="+"
        left: BinaryExpression[1208,1218] operator="+"
          left: BinaryExpression[1208,1214] operator="+"
            left: Literal[1208,1210] raw="''"
            right: Literal[1213,1214] value=1 raw="1"
          right: Identifier[1217,1218] name="a"
        right: Literal[1221,1222] value=2 raw="2"
  body[77]: ExpressionStatement[1225,1250]
    expression: CallExpression[1225,1249]
      callee: Identifier[1225,1229] name="test"
      arguments: BinaryExpression[1230,1248] operator="+"
        left: BinaryExpression[1230,1244] operator="+"
          left: BinaryExpression[1230,1240] operator="+"
            left: BinaryExpression[1230,1236] operator="+"
              left: Literal[1230,1232] raw="''"
              right: Literal[1235,1236] value=1 raw="1"
            right: Identifier[1239,1240] name="a"
          right: Literal[1243,1244] value=2 raw="2"
        right: Literal[1247,1248] value=3 raw="3"
  body[78]: ExpressionStatement[1251,1278]
    expression: CallExpression[1251,1277]
      callee: Identifier[1251,1255] name="test"
      arguments: BinaryExpression[1256,1276] operator="+"
        left: BinaryExpression[1256,1266] operator="+"
          left: BinaryExpression[1256,1262] operator="+"
            left: Literal[1256,1258] raw="''"
            right: Literal[1261,1262] value=1 raw="1"
          right: Identifier[1265,1266] name="a"
        right: BinaryExpression[1270,1275] operator="+"
          left: Literal[1270,1271] value=2 raw="2"
          right: Literal[1274,1275] value=3 raw="3"
  body[79]: ExpressionStatement[1279,1311]
    expression: CallExpression[1279,1310]
      callee: Identifier[1279,1283] name="test"
      arguments: BinaryExpression[1284,1309] operator="+"
        left: BinaryExpression[1284,1299] operator="+"
          left: Literal[1284,1289] value="pre" raw="'pre'"
          right: BinaryExpression[1293,1298] operator="+"
            left: Literal[1293,1294] value=1 raw="1"
            right: Identifier[1297,1298] name="a"
        right: BinaryExpression[1303,1308] operator="+"
          left: Literal[1303,1304] value=2 raw="2"
          right: Literal[1307,1308] value=3 raw="3"
  body[80]: ExpressionStatement[1312,1334]
    expression: CallExpression[1312,1333]
      callee: Identifier[1312,1316] name="test"
      arguments: ConditionalExpression[1317,1332]
        test: Identifier[1317,1318] name="a"
        consequent: Literal[1321,1325] value="o1" raw="'o1'"
        alternate: Literal[1328,1332] value="o2" raw="'o2'"
  body[81]: ExpressionStatement[1335,1368]
    expression: CallExpression[1335,1367]
      callee: Identifier[1335,1339] name="test"
      arguments: ConditionalExpression[1340,1366]
        test: Identifier[1340,1341] name="a"
        consequent: Literal[1344,1348] value="o1" raw="'o1'"
        alternate: ConditionalExpression[1351,1366]
          test: Identifier[1351,1352] name="b"
          consequent: Literal[1355,1359] value="o2" raw="'o2'"
          alternate: Literal[1362,1366] value="o3" raw="'o3'"
  body[82]: ExpressionStatement[1369,1404]
    expression: CallExpression[1369,1403]
      callee: Identifier[1369,1373] name="test"
      arguments: ConditionalExpression[1374,1402]
        test: Identifier[1374,1375] name="a"
        consequent: ConditionalExpression[1379,1394]
          test: Identifier[1379,1380] name="b"
          consequent: Literal[1383,1387] value="o1" raw="'o1'"
          alternate: Literal[1390,1394] value="o2" raw="'o2'"
        alternate: Literal[1398,1402] value="o3" raw="'o3'"
  body[83]: ExpressionStatement[1405,1451]
    expression: CallExpression[1405,1450]
      callee: Identifier[1405,1409] name="test"
      arguments: ConditionalExpression[1410,1449]
        test: Identifier[1410,1411] name="a"
        consequent: ConditionalExpression[1415,1430]
          test: Identifier[1415,1416] name="b"
          consequent: Literal[1419,1423] value="o1" raw="'o1'"
          alternate: Literal[1426,1430] value="o2" raw="'o2'"
        alternate: ConditionalExpression[1434,1449]
          test: Identifier[1434,1435] name="c"
          consequent: Literal[1438,1442] value="o3" raw="'o3'"
          alternate: Literal[1445,1449] value="o4" raw="'o4'"
  body[84]: ExpressionStatement[1452,1496]
    expression: CallExpression[1452,1495]
      callee: Identifier[1452,1456] name="test"
      arguments: ConditionalExpression[1457,1494]
        test: Identifier[1457,1458] name="a"
        consequent: Literal[1461,1465] value="o1" raw="'o1'"
        alternate: ConditionalExpression[1468,1494]
          test: Identifier[1468,1469] name="b"
          consequent: Literal[1472,1476] value="o2" raw="'o2'"
          alternate: ConditionalExpression[1479,1494]
            test: Identifier[1479,1480] name="c"
            consequent: Literal[1483,1487] value="o3" raw="'o3'"
            alternate: Literal[1490,1494] value="o4" raw="'o4'"
  body[85]: ExpressionStatement[1497,1535]
    expression: CallExpression[1497,1534]
      callee: Identifier[1497,1501] name="test"
      arguments: ConditionalExpression[1502,1533]
        test: Identifier[1502,1503] name="a"
        consequent: Literal[1506,1510] value="o1" raw="'o1'"
        alternate: ConditionalExpression[1513,1533]
          test: Identifier[1513,1514] name="b"
          consequent: Identifier[1517,1518] name="b"
          alternate: ConditionalExpression[1521,1533]
            test: Identifier[1521,1522] name="c"
            consequent: Literal[1525,1529] value="o3" raw="'o3'"
            alternate: Identifier[1532,1533] name="c"
  body[86]: ExpressionStatement[1536,1572]
    expression: CallExpression[1536,1571]
      callee: Identifier[1536,1540] name="test"
      arguments: ArrayExpression[1541,1570]
        elements[0]: Literal[1542,1546] value="i1" raw="'i1'"
        elements[1]: Literal[1548,1552] value="i2" raw="'i2'"
        elements[2]: Literal[1554,1555] value=3 raw="3"
        elements[3]: Identifier[1557,1558] name="a"
        elements[4]: ConditionalExpression[1560,1569]
          test: Identifier[1560,1561] name="b"
          consequent: Literal[1564,1565] value=4 raw="4"
          alternate: Literal[1568,1569] value=5 raw="5"
  body[87]: ExpressionStatement[1573,1592]
    expression: CallExpression[1573,1591]
      callee: Identifier[1573,1577] name="test"
      arguments: UnaryExpression[1578,1590] prefix operator="typeof"
        argument: Literal[1585,1590] value="str" raw="'str'"
  body[88]: ExpressionStatement[1593,1614]
    expression: CallExpression[1593,1613]
      callee: Identifier[1593,1597] name="test"
      arguments: UnaryExpression[1598,1612] prefix operator="typeof"
        argument: Identifier[1605,1612] name="aString"
  body[89]: ExpressionStatement[1615,1637]
    expression: CallExpression[1615,1636]
      callee: Identifier[1615,1619] name="test"
      arguments: UnaryExpression[1620,1635] prefix operator="typeof"
        argument: MemberExpression[1627,1635]
          object: Identifier[1627,1628] name="b"
          property: Identifier[1629,1635] name="Number"
  body[90]: ExpressionStatement[1638,1663]
    expression: CallExpression[1638,1662]
      callee: Identifier[1638,1642] name="test"
      arguments: UnaryExpression[1643,1661] prefix operator="typeof"
        argument: MemberExpression[1650,1661] computed
          object: Identifier[1650,1651] name="b"
          property: Literal[1652,1660] value="Number" raw="'Number'"
  body[91]: ExpressionStatement[1664,1687]
    expression: CallExpression[1664,1686]
      callee: Identifier[1664,1668] name="test"
      arguments: UnaryExpression[1669,1685] prefix operator="typeof"
        argument: MemberExpression[1676,1685] computed
          object: Identifier[1676,1677] name="b"
          property: Identifier[1678,1684] name="Number"
  body[92]: ExpressionStatement[1688,1706]
    expression: CallExpression[1688,1705]
      callee: Identifier[1688,1692] name="test"
      arguments: UnaryExpression[1693,1704] prefix operator="typeof"
        argument: Literal[1700,1704] value=true raw="true"
  body[93]: ExpressionStatement[1707,1725]
    expression: CallExpression[1707,1724]
      callee: Identifier[1707,1711] name="test"
      arguments: UnaryExpression[1712,1723] prefix operator="typeof"
        argument: Literal[1719,1723] raw="null"
  body[94]: ExpressionStatement[1726,1741]
    expression: CallExpression[1726,1740]
      callee: Identifier[1726,1730] name="test"
      arguments: UnaryExpression[1731,1739] prefix operator="typeof"
        argument: Literal[1738,1739] value=1 raw="1"
  body[95]: ExpressionStatement[1742,1758]
    expression: CallExpression[1742,1757]
      callee: Identifier[1742,1746] name="test"
      arguments: UnaryExpression[1747,1756] prefix operator="typeof"
        argument: Literal[1754,1756] value=1n raw="1n"
  body[96]: ExpressionStatement[1759,1779]
    expression: CallExpression[1759,1778]
      callee: Identifier[1759,1763] name="test"
      arguments: UnaryExpression[1764,1777] prefix operator="typeof"
        argument: UnaryExpression[1771,1777] prefix operator="void"
          argument: Literal[1776,1777] value=0 raw="0"
  body[97]: ExpressionStatement[1780,1800]
    expression: CallExpression[1780,1799]
      callee: Identifier[1780,1784] name="test"
      arguments: UnaryExpression[1785,1798] prefix operator="typeof"
        argument: UnaryExpression[1792,1798] prefix operator="void"
          argument: Identifier[1797,1798] name="a"
  body[98]: ExpressionStatement[1801,1816]
    expression: CallExpression[1801,1815]
      callee: Identifier[1801,1805] name="test"
      arguments: MemberExpression[1806,1814]
        object: Identifier[1806,1807] name="b"
        property: Identifier[1808,1814] name="Number"
  body[99]: ExpressionStatement[1817,1835]
    expression: CallExpression[1817,1834]
      callee: Identifier[1817,1821] name="test"
      arguments: MemberExpression[1822,1833] computed
        object: Identifier[1822,1823] name="b"
        property: Literal[1824,1832] value="Number" raw="'Number'"
  body[100]: ExpressionStatement[1836,1852]
    expression: CallExpression[1836,1851]
      callee: Identifier[1836,1840] name="test"
      arguments: MemberExpression[1841,1850] computed
        object: Identifier[1841,1842] name="b"
        property: Identifier[1843,1849] name="Number"
  body[101]: ExpressionStatement[1853,1874]
    expression: CallExpression[1853,1873]
      callee: Identifier[1853,1857] name="test"
      arguments: CallExpression[1858,1872]
        callee: MemberExpression[1858,1870]
          object: Literal[1858,1863] value="str" raw="'str'"
          property: Identifier[1864,1870] name="concat"
  body[102]: ExpressionStatement[1875,1901]
    expression: CallExpression[1875,1900]
      callee: Identifier[1875,1879] name="test"
      arguments: CallExpression[1880,1899]
        callee: MemberExpression[1880,1892]
          object: Literal[1880,1885] value="str" raw="'str'"
          property: Identifier[1886,1892] name="concat"
        arguments: Literal[1893,1898] value="one" raw="'one'"
  body[103]: ExpressionStatement[1902,1942]
    expression: CallExpression[1902,1941]
      callee: Identifier[1902,1906] name="test"
      arguments: CallExpression[1907,1940]
        callee: MemberExpression[1907,1933]
          object: CallExpression[1907,1926]
            callee: MemberExpression[1907,1919]
              object: Literal[1907,1912] value="str" raw="'str'"
              property: Identifier[1913,1919] name="concat"
            arguments: Literal[1920,1925] value="one" raw="'one'"
          property: Identifier[1927,1933] name="concat"
        arguments: Literal[1934,1939] value="two" raw="'two'"
  body[104]: ExpressionStatement[1943,1992]
    expression: CallExpression[1943,1991]
      callee: Identifier[1943,1947] name="test"
      arguments: CallExpression[1948,1990]
        callee: MemberExpression[1948,1974]
          object: CallExpression[1948,1967]
            callee: MemberExpression[1948,1960]
              object: Literal[1948,1953] value="str" raw="'str'"
              property: Identifier[1954,1960] name="concat"
            arguments: Literal[1961,1966] value="one" raw="'one'"
          property: Identifier[1968,1974] name="concat"
        arguments[0]: Literal[1975,1980] value="two" raw="'two'"
        arguments[1]: Literal[1982,1989] value="three" raw="'three'"
  body[105]: ExpressionStatement[1993,2026]
    expression: CallExpression[1993,2025]
      callee: Identifier[1993,1997] name="test"
      arguments: CallExpression[1998,2024]
        callee: MemberExpression[1998,2010]
          object: Literal[1998,2003] value="str" raw="'str'"
          property: Identifier[2004,2010] name="concat"
        arguments[0]: Literal[2011,2016] value="one" raw="'one'"
        arguments[1]: Literal[2018,2023] value="two" raw="'two'"
  body[106]: ExpressionStatement[2027,2076]
    expression: CallExpression[2027,2075]
      callee: Identifier[2027,2031] name="test"
      arguments: CallExpression[2032,2074]
        callee: MemberExpression[2032,2065]
          object: CallExpression[2032,2058]
            callee: MemberExpression[2032,2044]
              object: Literal[2032,2037] value="str" raw="'str'"
              property: Identifier[2038,2044] name="concat"
            arguments[0]: Literal[2045,2050] value="one" raw="'one'"
            arguments[1]: Literal[2052,2057] value="two" raw="'two'"
          property: Identifier[2059,2065] name="concat"
        arguments: Literal[2066,2073] value="three" raw="'three'"
  body[107]: ExpressionStatement[2077,2134]
    expression: CallExpression[2077,2133]
      callee: Identifier[2077,2081] name="test"
      arguments: CallExpression[2082,2132]
        callee: MemberExpression[2082,2115]
          object: CallExpression[2082,2108]
            callee: MemberExpression[2082,2094]
              object: Literal[2082,2087] value="str" raw="'str'"
              property: Identifier[2088,2094] name="concat"
            arguments[0]: Literal[2095,2100] value="one" raw="'one'"
            arguments[1]: Literal[2102,2107] value="two" raw="'two'"
          property: Identifier[2109,2115] name="concat"
        arguments[0]: Literal[2116,2123] value="three" raw="'three'"
        arguments[1]: Literal[2125,2131] value="four" raw="'four'"
  body[108]: ExpressionStatement[2135,2166]
    expression: CallExpression[2135,2165]
      callee: Identifier[2135,2139] name="test"
      arguments: CallExpression[2140,2164]
        callee: MemberExpression[2140,2152]
          object: Literal[2140,2145] value="str" raw="'str'"
          property: Identifier[2146,2152] name="concat"
        arguments[0]: Literal[2153,2158] value="one" raw="'one'"
        arguments[1]: Identifier[2160,2163] name="obj"
  body[109]: ExpressionStatement[2167,2207]
    expression: CallExpression[2167,2206]
      callee: Identifier[2167,2171] name="test"
      arguments: CallExpression[2172,2205]
        callee: MemberExpression[2172,2203]
          object: CallExpression[2172,2196]
            callee: MemberExpression[2172,2184]
              object: Literal[2172,2177] value="str" raw="'str'"
              property: Identifier[2178,2184] name="concat"
            arguments[0]: Literal[2185,2190] value="one" raw="'one'"
            arguments[1]: Identifier[2192,2195] name="obj"
          property: Identifier[2197,2203] name="concat"
  body[110]: ExpressionStatement[2208,2246]
    expression: CallExpression[2208,2245]
      callee: Identifier[2208,2212] name="test"
      arguments: CallExpression[2213,2244]
        callee: MemberExpression[2213,2225]
          object: Literal[2213,2218] value="str" raw="'str'"
          property: Identifier[2219,2225] name="concat"
        arguments[0]: Literal[2226,2231] value="one" raw="'one'"
        arguments[1]: Identifier[2233,2236] name="obj"
        arguments[2]: Literal[2238,2243] value="two" raw="'two'"
  body[111]: ExpressionStatement[2247,2294]
    expression: CallExpression[2247,2293]
      callee: Identifier[2247,2251] name="test"
      arguments: CallExpression[2252,2292]
        callee: MemberExpression[2252,2290]
          object: CallExpression[2252,2283]
            callee: MemberExpression[2252,2264]
              object: Literal[2252,2257] value="str" raw="'str'"
              property: Identifier[2258,2264] name="concat"
            arguments[0]: Literal[2265,2270] value="one" raw="'one'"
            arguments[1]: Identifier[2272,2275] name="obj"
            arguments[2]: Literal[2277,2282] value="two" raw="'two'"
          property: Identifier[2284,2290] name="concat"
  body[112]: ExpressionStatement[2295,2349]
    expression: CallExpression[2295,2348]
      callee: Identifier[2295,2299] name="test"
      arguments: CallExpression[2300,2347]
        callee: MemberExpression[2300,2338]
          object: CallExpression[2300,2331]
            callee: MemberExpression[2300,2312]
              object: Literal[2300,2305] value="str" raw="'str'"
              property: Identifier[2306,2312] name="concat"
            arguments[0]: Literal[2313,2318] value="one" raw="'one'"
            arguments[1]: Identifier[2320,2323] name="obj"
            arguments[2]: Literal[2325,2330] value="two" raw="'two'"
          property: Identifier[2332,2338] name="concat"
        arguments: Literal[2339,2346] value="three" raw="'three'"
  body[113]: ExpressionStatement[2350,2374]
    expression: CallExpression[2350,2373]
      callee: Identifier[2350,2354] name="test"
      arguments: CallExpression[2355,2372]
        callee: MemberExpression[2355,2367]
          object: Literal[2355,2360] value="str" raw="'str'"
          property: Identifier[2361,2367] name="concat"
        arguments: Identifier[2368,2371] name="obj"
  body[114]: ExpressionStatement[2375,2408]
    expression: CallExpression[2375,2407]
      callee: Identifier[2375,2379] name="test"
      arguments: CallExpression[2380,2406]
        callee: MemberExpression[2380,2404]
          object: CallExpression[2380,2397]
            callee: MemberExpression[2380,2392]
              object: Literal[2380,2385] value="str" raw="'str'"
              property: Identifier[2386,2392] name="concat"
            arguments: Identifier[2393,2396] name="obj"
          property: Identifier[2398,2404] name="concat"
  body[115]: ExpressionStatement[2409,2454]
    expression: CallExpression[2409,2453]
      callee: Identifier[2409,2413] name="test"
      arguments: CallExpression[2414,2452]
        callee: MemberExpression[2414,2438]
          object: CallExpression[2414,2431]
            callee: MemberExpression[2414,2426]
              object: Literal[2414,2419] value="str" raw="'str'"
              property: Identifier[2420,2426] name="concat"
            arguments: Identifier[2427,2430] name="obj"
          property: Identifier[2432,2438] name="concat"
        arguments[0]: Literal[2439,2444] value="one" raw="'one'"
        arguments[1]: Literal[2446,2451] value="two" raw="'two'"
  body[116]: ExpressionStatement[2455,2498]
    expression: CallExpression[2455,2497]
      callee: Identifier[2455,2459] name="test"
      arguments: CallExpression[2460,2496]
        callee: MemberExpression[2460,2484]
          object: CallExpression[2460,2477]
            callee: MemberExpression[2460,2472]
              object: Literal[2460,2465] value="str" raw="'str'"
              property: Identifier[2466,2472] name="concat"
            arguments: Identifier[2473,2476] name="obj"
          property: Identifier[2478,2484] name="concat"
        arguments[0]: Identifier[2485,2488] name="obj"
        arguments[1]: Literal[2490,2495] value="one" raw="'one'"
  body[117]: ExpressionStatement[2499,2549]
    expression: CallExpression[2499,2548]
      callee: Identifier[2499,2503] name="test"
      arguments: CallExpression[2504,2547]
        callee: MemberExpression[2504,2528]
          object: CallExpression[2504,2521]
            callee: MemberExpression[2504,2516]
              object: Literal[2504,2509] value="str" raw="'str'"
              property: Identifier[2510,2516] name="concat"
            arguments: Identifier[2517,2520] name="obj"
          property: Identifier[2522,2528] name="concat"
        arguments[0]: Identifier[2529,2532] name="obj"
        arguments[1]: Literal[2534,2539] value="one" raw="'one'"
        arguments[2]: Literal[2541,2546] value="two" raw="'two'"
  body[118]: ExpressionStatement[2550,2600]
    expression: CallExpression[2550,2599]
      callee: Identifier[2550,2554] name="test"
      arguments: CallExpression[2555,2598]
        callee: MemberExpression[2555,2579]
          object: CallExpression[2555,2572]
            callee: MemberExpression[2555,2567]
              object: Literal[2555,2560] value="str" raw="'str'"
              property: Identifier[2561,2567] name="concat"
            arguments: Identifier[2568,2571] name="obj"
          property: Identifier[2573,2579] name="concat"
        arguments[0]: Literal[2580,2585] value="one" raw="'one'"
        arguments[1]: Identifier[2587,2590] name="obj"
        arguments[2]: Literal[2592,2597] value="one" raw="'one'"
  body[119]: ExpressionStatement[2601,2660]
    expression: CallExpression[2601,2659]
      callee: Identifier[2601,2605] name="test"
      arguments: CallExpression[2606,2658]
        callee: MemberExpression[2606,2630]
          object: CallExpression[2606,2623]
            callee: MemberExpression[2606,2618]
              object: Literal[2606,2611] value="str" raw="'str'"
              property: Identifier[2612,2618] name="concat"
            arguments: Identifier[2619,2622] name="obj"
          property: Identifier[2624,2630] name="concat"
        arguments[0]: Literal[2631,2636] value="one" raw="'one'"
        arguments[1]: Identifier[2638,2641] name="obj"
        arguments[2]: Literal[2643,2648] value="two" raw="'two'"
        arguments[3]: Literal[2650,2657] value="three" raw="'three'"
  body[120]: ExpressionStatement[2661,2692]
    expression: CallExpression[2661,2691]
      callee: Identifier[2661,2665] name="test"
      arguments: CallExpression[2666,2690]
        callee: MemberExpression[2666,2678]
          object: Literal[2666,2671] value="str" raw="'str'"
          property: Identifier[2672,2678] name="concat"
        arguments[0]: Identifier[2679,2682] name="obj"
        arguments[1]: Literal[2684,2689] value="one" raw="'one'"
  body[121]: ExpressionStatement[2693,2733]
    expression: CallExpression[2693,2732]
      callee: Identifier[2693,2697] name="test"
      arguments: CallExpression[2698,2731]
        callee: MemberExpression[2698,2729]
          object: CallExpression[2698,2722]
            callee: MemberExpression[2698,2710]
              object: Literal[2698,2703] value="str" raw="'str'"
              property: Identifier[2704,2710] name="concat"
            arguments[0]: Identifier[2711,2714] name="obj"
            arguments[1]: Literal[2716,2721] value="one" raw="'one'"
          property: Identifier[2723,2729] name="concat"
  body[122]: ExpressionStatement[2734,2788]
    expression: CallExpression[2734,2787]
      callee: Identifier[2734,2738] name="test"
      arguments: CallExpression[2739,2786]
        callee: MemberExpression[2739,2770]
          object: CallExpression[2739,2763]
            callee: MemberExpression[2739,2751]
              object: Literal[2739,2744] value="str" raw="'str'"
              property: Identifier[2745,2751] name="concat"
            arguments[0]: Identifier[2752,2755] name="obj"
            arguments[1]: Literal[2757,2762] value="one" raw="'one'"
          property: Identifier[2764,2770] name="concat"
        arguments[0]: Literal[2771,2776] value="two" raw="'two'"
        arguments[1]: Literal[2778,2785] value="three" raw="'three'"
  body[123]: ExpressionStatement[2789,2848]
    expression: CallExpression[2789,2847]
      callee: Identifier[2789,2793] name="test"
      arguments: CallExpression[2794,2846]
        callee: MemberExpression[2794,2825]
          object: CallExpression[2794,2818]
            callee: MemberExpression[2794,2806]
              object: Literal[2794,2799] value="str" raw="'str'"
              property: Identifier[2800,2806] name="concat"
            arguments[0]: Identifier[2807,2810] name="obj"
            arguments[1]: Literal[2812,2817] value="one" raw="'one'"
          property: Identifier[2819,2825] name="concat"
        arguments[0]: Identifier[2826,2829] name="obj"
        arguments[1]: Literal[2831,2836] value="two" raw="'two'"
        arguments[2]: Literal[2838,2845] value="three" raw="'three'"
  body[124]: ExpressionStatement[2849,2908]
    expression: CallExpression[2849,2907]
      callee: Identifier[2849,2853] name="test"
      arguments: CallExpression[2854,2906]
        callee: MemberExpression[2854,2885]
          object: CallExpression[2854,2878]
            callee: MemberExpression[2854,2866]
              object: Literal[2854,2859] value="str" raw="'str'"
              property: Identifier[2860,2866] name="concat"
            arguments[0]: Identifier[2867,2870] name="obj"
            arguments[1]: Literal[2872,2877] value="one" raw="'one'"
          property: Identifier[2879,2885] name="concat"
        arguments[0]: Literal[2886,2891] value="two" raw="'two'"
        arguments[1]: Identifier[2893,2896] name="obj"
        arguments[2]: Literal[2898,2905] value="three" raw="'three'"
  body[125]: ExpressionStatement[2909,2976]
    expression: CallExpression[2909,2975]
      callee: Identifier[2909,2913] name="test"
      arguments: CallExpression[2914,2974]
        callee: MemberExpression[2914,2945]
          object: CallExpression[2914,2938]
            callee: MemberExpression[2914,2926]
              object: Literal[2914,2919] value="str" raw="'str'"
              property: Identifier[2920,2926] name="concat"
            arguments[0]: Identifier[2927,2930] name="obj"
            arguments[1]: Literal[2932,2937] value="one" raw="'one'"
          property: Identifier[2939,2945] name="concat"
        arguments[0]: Literal[2946,2951] value="two" raw="'two'"
        arguments[1]: Identifier[2953,2956] name="obj"
        arguments[2]: Literal[2958,2965] value="three" raw="'three'"
        arguments[3]: Literal[2967,2973] value="four" raw="'four'"
  body[126]: ExpressionStatement[2977,3015]
    expression: CallExpression[2977,3014]
      callee: Identifier[2977,2981] name="test"
      arguments: CallExpression[2982,3013]
        callee: MemberExpression[2982,2994]
          object: Literal[2982,2987] value="str" raw="'str'"
          property: Identifier[2988,2994] name="concat"
        arguments[0]: Identifier[2995,2998] name="obj"
        arguments[1]: Literal[3000,3005] value="one" raw="'one'"
        arguments[2]: Literal[3007,3012] value="two" raw="'two'"
  body[127]: ExpressionStatement[3016,3063]
    expression: CallExpression[3016,3062]
      callee: Identifier[3016,3020] name="test"
      arguments: CallExpression[3021,3061]
        callee: MemberExpression[3021,3059]
          object: CallExpression[3021,3052]
            callee: MemberExpression[3021,3033]
              object: Literal[3021,3026] value="str" raw="'str'"
              property: Identifier[3027,3033] name="concat"
            arguments[0]: Identifier[3034,3037] name="obj"
            arguments[1]: Literal[3039,3044] value="one" raw="'one'"
            arguments[2]: Literal[3046,3051] value="two" raw="'two'"
          property: Identifier[3053,3059] name="concat"
  body[128]: ExpressionStatement[3064,3126]
    expression: CallExpression[3064,3125]
      callee: Identifier[3064,3068] name="test"
      arguments: CallExpression[3069,3124]
        callee: MemberExpression[3069,3107]
          object: CallExpression[3069,3100]
            callee: MemberExpression[3069,3081]
              object: Literal[3069,3074] value="str" raw="'str'"
              property: Identifier[3075,3081] name="concat"
            arguments[0]: Identifier[3082,3085] name="obj"
            arguments[1]: Literal[3087,3092] value="one" raw="'one'"
            arguments[2]: Literal[3094,3099] value="two" raw="'two'"
          property: Identifier[3101,3107] name="concat"
        arguments[0]: Literal[3108,3115] value="three" raw="'three'"
        arguments[1]: Literal[3117,3123] value="four" raw="'four'"
  body[129]: ExpressionStatement[3127,3194]
    expression: CallExpression[3127,3193]
      callee: Identifier[3127,3131] name="test"
      arguments: CallExpression[3132,3192]
        callee: MemberExpression[3132,3170]
          object: CallExpression[3132,3163]
            callee: MemberExpression[3132,3144]
              object: Literal[3132,3137] value="str" raw="'str'"
              property: Identifier[3138,3144] name="concat"
            arguments[0]: Identifier[3145,3148] name="obj"
            arguments[1]: Literal[3150,3155] value="one" raw="'one'"
            arguments[2]: Literal[3157,3162] value="two" raw="'two'"
          property: Identifier[3164,3170] name="concat"
        arguments[0]: Identifier[3171,3174] name="obj"
        arguments[1]: Literal[3176,3183] value="three" raw="'three'"
        arguments[2]: Literal[3185,3191] value="four" raw="'four'"
  body[130]: ExpressionStatement[3195,3262]
    expression: CallExpression[3195,3261]
      callee: Identifier[3195,3199] name="test"
      arguments: CallExpression[3200,3260]
        callee: MemberExpression[3200,3238]
          object: CallExpression[3200,3231]
            callee: MemberExpression[3200,3212]
              object: Literal[3200,3205] value="str" raw="'str'"
              property: Identifier[3206,3212] name="concat"
            arguments[0]: Identifier[3213,3216] name="obj"
            arguments[1]: Literal[3218,3223] value="one" raw="'one'"
            arguments[2]: Literal[3225,3230] value="two" raw="'two'"
          property: Identifier[3232,3238] name="concat"
        arguments[0]: Literal[3239,3246] value="three" raw="'three'"
        arguments[1]: Identifier[3248,3251] name="obj"
        arguments[2]: Literal[3253,3259] value="four" raw="'four'"
  body[131]: ExpressionStatement[3263,3338]
    expression: CallExpression[3263,3337]
      callee: Identifier[3263,3267] name="test"
      arguments: CallExpression[3268,3336]
        callee: MemberExpression[3268,3306]
          object: CallExpression[3268,3299]
            callee: MemberExpression[3268,3280]
              object: Literal[3268,3273] value="str" raw="'str'"
              property: Identifier[3274,3280] name="concat"
            arguments[0]: Identifier[3281,3284] name="obj"
            arguments[1]: Literal[3286,3291] value="one" raw="'one'"
            arguments[2]: Literal[3293,3298] value="two" raw="'two'"
          property: Identifier[3300,3306] name="concat"
        arguments[0]: Literal[3307,3314] value="three" raw="'three'"
        arguments[1]: Identifier[3316,3319] name="obj"
        arguments[2]: Literal[3321,3327] value="four" raw="'four'"
        arguments[3]: Literal[3329,3335] value="five" raw="'five'"
  body[132]: ExpressionStatement[3339,3372]
    expression: CallExpression[3339,3371]
      callee: Identifier[3339,3343] name="test"
      arguments: TemplateLiteral[3344,3370]
        quasis[0]: TemplateElement[3345,3350] value={"raw":"start","cooked":"start"}
        quasis[1]: TemplateElement[3356,3359] value={"raw":"mid","cooked":"mid"}
        quasis[2]: TemplateElement[3366,3369] value={"raw":"end","cooked":"end"} tail
        expressions[0]: Identifier[3352,3355] name="obj"
        expressions[1]: Identifier[3361,3365] name="obj2"
  body[133]: ExpressionStatement[3373,3408]
    expression: CallExpression[3373,3407]
      callee: Identifier[3373,3377] name="test"
      arguments: TemplateLiteral[3378,3406]
        quasis[0]: TemplateElement[3379,3384] value={"raw":"start","cooked":"start"}
        quasis[1]: TemplateElement[3392,3395] value={"raw":"mid","cooked":"mid"}
        quasis[2]: TemplateElement[3402,3405] value={"raw":"end","cooked":"end"} tail
        expressions[0]: Literal[3386,3391] value="str" raw="'str'"
        expressions[1]: Identifier[3397,3401] name="obj2"
  body[134]: ExpressionStatement[3409,3435]
    expression: CallExpression[3409,3434]
      callee: Identifier[3409,3413] name="test"
      arguments: BinaryExpression[3414,3433] operator="==="
        left: TemplateLiteral[3414,3421]
          quasis[0]: TemplateElement[3415,3416] value={"raw":"a","cooked":"a"}
          quasis[1]: TemplateElement[3420,3420] value={"raw":"","cooked":""} tail
          expressions: Identifier[3418,3419] name="x"
        right: TemplateLiteral[3426,3433]
          quasis[0]: TemplateElement[3427,3428] value={"raw":"b","cooked":"b"}
          quasis[1]: TemplateElement[3432,3432] value={"raw":"","cooked":""} tail
          expressions: Identifier[3430,3431] name="x"
  body[135]: ExpressionStatement[3436,3462]
    expression: CallExpression[3436,3461]
      callee: Identifier[3436,3440] name="test"
      arguments: BinaryExpression[3441,3460] operator="==="
        left: TemplateLiteral[3441,3448]
          quasis[0]: TemplateElement[3442,3442] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[3446,3447] value={"raw":"a","cooked":"a"} tail
          expressions: Identifier[3444,3445] name="x"
        right: TemplateLiteral[3453,3460]
          quasis[0]: TemplateElement[3454,3454] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[3458,3459] value={"raw":"b","cooked":"b"} tail
          expressions: Identifier[3456,3457] name="x"
  body[136]: ExpressionStatement[3463,3492]
    expression: CallExpression[3463,3491]
      callee: Identifier[3463,3467] name="test"
      arguments: BinaryExpression[3468,3490] operator="==="
        left: TemplateLiteral[3468,3478]
          quasis[0]: TemplateElement[3469,3469] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[3473,3473] value={"raw":"","cooked":""}
          quasis[2]: TemplateElement[3477,3477] value={"raw":"","cooked":""} tail
          expressions[0]: Identifier[3471,3472] name="a"
          expressions[1]: Identifier[3475,3476] name="b"
        right: TemplateLiteral[3483,3490]
          quasis[0]: TemplateElement[3484,3485] value={"raw":"a","cooked":"a"}
          quasis[1]: TemplateElement[3489,3489] value={"raw":"","cooked":""} tail
          expressions: Identifier[3487,3488] name="b"
  body[137]: ExpressionStatement[3493,3522]
    expression: CallExpression[3493,3521]
      callee: Identifier[3493,3497] name="test"
      arguments: BinaryExpression[3498,3520] operator="==="
        left: TemplateLiteral[3498,3508]
          quasis[0]: TemplateElement[3499,3499] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[3503,3503] value={"raw":"","cooked":""}
          quasis[2]: TemplateElement[3507,3507] value={"raw":"","cooked":""} tail
          expressions[0]: Identifier[3501,3502] name="a"
          expressions[1]: Identifier[3505,3506] name="b"
        right: TemplateLiteral[3513,3520]
          quasis[0]: TemplateElement[3514,3514] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[3518,3519] value={"raw":"b","cooked":"b"} tail
          expressions: Identifier[3516,3517] name="a"
  body[138]: ExpressionStatement[3523,3544]
    expression: CallExpression[3523,3543]
      callee: Identifier[3523,3527] name="test"
      arguments: CallExpression[3528,3542]
        callee: MemberExpression[3528,3539]
          object: Literal[3528,3533] value="abc" raw="'abc'"
          property: Identifier[3534,3539] name="slice"
        arguments: Literal[3540,3541] value=1 raw="1"
  body[139]: ExpressionStatement[3545,3572]
    expression: CallExpression[3545,3571]
      callee: Identifier[3545,3549] name="test"
      arguments: CallExpression[3550,3570]
        callee: MemberExpression[3550,3564]
          object: Literal[3550,3558] value="abcdef" raw="'abcdef'"
          property: Identifier[3559,3564] name="slice"
        arguments[0]: Literal[3565,3566] value=2 raw="2"
        arguments[1]: Literal[3568,3569] value=5 raw="5"
  body[140]: ExpressionStatement[3573,3604]
    expression: CallExpression[3573,3603]
      callee: Identifier[3573,3577] name="test"
      arguments: CallExpression[3578,3602]
        callee: MemberExpression[3578,3596]
          object: Literal[3578,3586] value="abcdef" raw="'abcdef'"
          property: Identifier[3587,3596] name="substring"
        arguments[0]: Literal[3597,3598] value=2 raw="2"
        arguments[1]: Literal[3600,3601] value=3 raw="3"
  body[141]: ExpressionStatement[3605,3639]
    expression: CallExpression[3605,3638]
      callee: Identifier[3605,3609] name="test"
      arguments: CallExpression[3610,3637]
        callee: MemberExpression[3610,3628]
          object: Literal[3610,3618] value="abcdef" raw="'abcdef'"
          property: Identifier[3619,3628] name="substring"
        arguments[0]: Literal[3629,3630] value=2 raw="2"
        arguments[1]: Literal[3632,3633] value=3 raw="3"
        arguments[2]: Literal[3635,3636] value=4 raw="4"
  body[142]: ExpressionStatement[3640,3664]
    expression: CallExpression[3640,3663]
      callee: Identifier[3640,3644] name="test"
      arguments: CallExpression[3645,3662]
        callee: MemberExpression[3645,3659] computed
          object: Literal[3645,3650] value="abc" raw="'abc'"
          property: Literal[3651,3658] value="slice" raw="\"slice\""
        arguments: Literal[3660,3661] value=1 raw="1"
  body[143]: ExpressionStatement[3665,3687]
    expression: CallExpression[3665,3686]
      callee: Identifier[3665,3669] name="test"
      arguments: CallExpression[3670,3685]
        callee: MemberExpression[3670,3682] computed
          object: Literal[3670,3675] value="abc" raw="'abc'"
          property: Identifier[3676,3681] name="slice"
        arguments: Literal[3683,3684] value=1 raw="1"
  body[144]: ExpressionStatement[3688,3716]
    expression: CallExpression[3688,3715]
      callee: Identifier[3688,3692] name="test"
      arguments: CallExpression[3693,3714]
        callee: MemberExpression[3693,3706]
          object: Literal[3693,3700] value="1,2+3" raw="'1,2+3'"
          property: Identifier[3701,3706] name="split"
        arguments: Literal[3707,3713] raw="/[,+]/"
  body[145]: ExpressionStatement[3717,3743]
    expression: CallExpression[3717,3742]
      callee: Identifier[3717,3721] name="test"
      arguments: CallExpression[3722,3741]
        callee: MemberExpression[3722,3735]
          object: Literal[3722,3729] value="1,2+3" raw="'1,2+3'"
          property: Identifier[3730,3735] name="split"
        arguments: Identifier[3736,3740] name="expr"
  body[146]: ExpressionStatement[3744,3769]
    expression: CallExpression[3744,3768]
      callee: Identifier[3744,3748] name="test"
      arguments: BinaryExpression[3749,3767] operator="+"
        left: Literal[3749,3752] value="a" raw="'a'"
        right: BinaryExpression[3756,3766] operator="+"
          left: Identifier[3756,3760] name="expr"
          right: Literal[3763,3766] value="c" raw="'c'"
  body[147]: ExpressionStatement[3770,3784]
    expression: CallExpression[3770,3783]
      callee: Identifier[3770,3774] name="test"
      arguments: BinaryExpression[3775,3782] operator="+"
        left: Literal[3775,3776] value=1 raw="1"
        right: Literal[3779,3782] value="a" raw="'a'"
  body[148]: ExpressionStatement[3785,3799]
    expression: CallExpression[3785,3798]
      callee: Identifier[3785,3789] name="test"
      arguments: BinaryExpression[3790,3797] operator="+"
        left: Literal[3790,3793] value="a" raw="'a'"
        right: Literal[3796,3797] value=1 raw="1"
  body[149]: ExpressionStatement[3800,3821]
    expression: CallExpression[3800,3820]
      callee: Identifier[3800,3804] name="test"
      arguments: BinaryExpression[3805,3819] operator="+"
        left: BinaryExpression[3805,3815] operator="+"
          left: Literal[3805,3808] value="a" raw="'a'"
          right: Identifier[3811,3815] name="expr"
        right: Literal[3818,3819] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
test(0);
test(1);
test(true);
test(false);
test(!true);
test(!false);
test("strrring");
test("strr" + "ring");
test("s" + ("trr" + "rin") + "g");
test("S" + ("strr" + "ring") + "y");
test(/abc/);
test(1 + 3);
test(3 - 1);
test(2 * 3);
test(8 / 2);
test(2 ** 3);
test(12 & 5);
test(12 | 5);
test(12 ^ 5);
test(9 >>> 2);
test(9 >> 2);
test(9 << 2);
test(~3);
test(1 == 1);
test(1 === 1);
test(3 != 1);
test(3 !== 1);
test(3 == 1);
test(3 === 1);
test(1 != 1);
test(1 !== 1);
test(100.25);
test(!100.25);
test(!+100.25);
test(!-100.25);
test(!0);
test(!-0);
test(!+0);
test(20n);
test(10n + 10n);
test(10n - 5n);
test(10n * 5n);
test(10n / 5n);
test(5n ** 2n);
test(5n == 5n);
test(5n === 5n);
test(5n != 5n);
test(5n !== 5n);
test(5n != 1n);
test(5n !== 1n);
test(5n & 3n);
test(5n | 2n);
test(5n ^ 2n);
test(5n >> 2n);
test(5n << 2n);
test(1n - 1);
test(1n & 1);
test(+1n);
test(1n / 0n);
test(~1n);
test(null == null);
test(null === null);
test(null != null);
test(null !== null);
test(true === false);
test(false !== false);
test(true == true);
test(false != true);
test(!"a");
test(!"");
test(!null);
test("pre" + a);
test(a + "post");
test("pre" + a + "post");
test(1 + a + 2);
test(1 + a + "post");
test("" + 1 + a + 2);
test("" + 1 + a + 2 + 3);
test("" + 1 + a + (2 + 3));
test("pre" + (1 + a) + (2 + 3));
test(a ? "o1" : "o2");
test(a ? "o1" : b ? "o2" : "o3");
test(a ? b ? "o1" : "o2" : "o3");
test(a ? b ? "o1" : "o2" : c ? "o3" : "o4");
test(a ? "o1" : b ? "o2" : c ? "o3" : "o4");
test(a ? "o1" : b ? b : c ? "o3" : c);
test(["i1", "i2", 3, a, b ? 4 : 5]);
test(typeof "str");
test(typeof aString);
test(typeof b.Number);
test(typeof b["Number"]);
test(typeof b[Number]);
test(typeof true);
test(typeof null);
test(typeof 1);
test(typeof 1n);
test(typeof void 0);
test(typeof void a);
test(b.Number);
test(b["Number"]);
test(b[Number]);
test("str".concat());
test("str".concat("one"));
test("str".concat("one").concat("two"));
test("str".concat("one").concat("two", "three"));
test("str".concat("one", "two"));
test("str".concat("one", "two").concat("three"));
test("str".concat("one", "two").concat("three", "four"));
test("str".concat("one", obj));
test("str".concat("one", obj).concat());
test("str".concat("one", obj, "two"));
test("str".concat("one", obj, "two").concat());
test("str".concat("one", obj, "two").concat("three"));
test("str".concat(obj));
test("str".concat(obj).concat());
test("str".concat(obj).concat("one", "two"));
test("str".concat(obj).concat(obj, "one"));
test("str".concat(obj).concat(obj, "one", "two"));
test("str".concat(obj).concat("one", obj, "one"));
test("str".concat(obj).concat("one", obj, "two", "three"));
test("str".concat(obj, "one"));
test("str".concat(obj, "one").concat());
test("str".concat(obj, "one").concat("two", "three"));
test("str".concat(obj, "one").concat(obj, "two", "three"));
test("str".concat(obj, "one").concat("two", obj, "three"));
test("str".concat(obj, "one").concat("two", obj, "three", "four"));
test("str".concat(obj, "one", "two"));
test("str".concat(obj, "one", "two").concat());
test("str".concat(obj, "one", "two").concat("three", "four"));
test("str".concat(obj, "one", "two").concat(obj, "three", "four"));
test("str".concat(obj, "one", "two").concat("three", obj, "four"));
test("str".concat(obj, "one", "two").concat("three", obj, "four", "five"));
test(`start${obj}mid${obj2}end`);
test(`start${"str"}mid${obj2}end`);
test(`a${x}` === `b${x}`);
test(`${x}a` === `${x}b`);
test(`${a}${b}` === `a${b}`);
test(`${a}${b}` === `${a}b`);
test("abc".slice(1));
test("abcdef".slice(2, 5));
test("abcdef".substring(2, 3));
test("abcdef".substring(2, 3, 4));
test("abc"["slice"](1));
test("abc"[slice](1));
test("1,2+3".split(/[,+]/));
test("1,2+3".split(expr));
test("a" + (expr + "c"));
test(1 + "a");
test("a" + 1);
test("a" + expr + 1);
```

## prints {"mode":"minify"}: code

```
test(0);test(1);test(true);test(false);test(!true);test(!false);test("strrring");test("strr"+"ring");test("s"+("trr"+"rin")+"g");test("S"+("strr"+"ring")+"y");test(/abc/);test(1+3);test(3-1);test(2*3);test(8/2);test(2**3);test(12&5);test(12|5);test(12^5);test(9>>>2);test(9>>2);test(9<<2);test(~3);test(1==1);test(1===1);test(3!=1);test(3!==1);test(3==1);test(3===1);test(1!=1);test(1!==1);test(100.25);test(!100.25);test(!+100.25);test(!-100.25);test(!0);test(!-0);test(!+0);test(20n);test(10n+10n);test(10n-5n);test(10n*5n);test(10n/5n);test(5n**2n);test(5n==5n);test(5n===5n);test(5n!=5n);test(5n!==5n);test(5n!=1n);test(5n!==1n);test(5n&3n);test(5n|2n);test(5n^2n);test(5n>>2n);test(5n<<2n);test(1n-1);test(1n&1);test(+1n);test(1n/0n);test(~1n);test(null==null);test(null===null);test(null!=null);test(null!==null);test(true===false);test(false!==false);test(true==true);test(false!=true);test(!"a");test(!"");test(!null);test("pre"+a);test(a+"post");test("pre"+a+"post");test(1+a+2);test(1+a+"post");test(""+1+a+2);test(""+1+a+2+3);test(""+1+a+(2+3));test("pre"+(1+a)+(2+3));test(a?"o1":"o2");test(a?"o1":b?"o2":"o3");test(a?b?"o1":"o2":"o3");test(a?b?"o1":"o2":c?"o3":"o4");test(a?"o1":b?"o2":c?"o3":"o4");test(a?"o1":b?b:c?"o3":c);test(["i1","i2",3,a,b?4:5]);test(typeof"str");test(typeof aString);test(typeof b.Number);test(typeof b["Number"]);test(typeof b[Number]);test(typeof true);test(typeof null);test(typeof 1);test(typeof 1n);test(typeof void 0);test(typeof void a);test(b.Number);test(b["Number"]);test(b[Number]);test("str".concat());test("str".concat("one"));test("str".concat("one").concat("two"));test("str".concat("one").concat("two","three"));test("str".concat("one","two"));test("str".concat("one","two").concat("three"));test("str".concat("one","two").concat("three","four"));test("str".concat("one",obj));test("str".concat("one",obj).concat());test("str".concat("one",obj,"two"));test("str".concat("one",obj,"two").concat());test("str".concat("one",obj,"two").concat("three"));test("str".concat(obj));test("str".concat(obj).concat());test("str".concat(obj).concat("one","two"));test("str".concat(obj).concat(obj,"one"));test("str".concat(obj).concat(obj,"one","two"));test("str".concat(obj).concat("one",obj,"one"));test("str".concat(obj).concat("one",obj,"two","three"));test("str".concat(obj,"one"));test("str".concat(obj,"one").concat());test("str".concat(obj,"one").concat("two","three"));test("str".concat(obj,"one").concat(obj,"two","three"));test("str".concat(obj,"one").concat("two",obj,"three"));test("str".concat(obj,"one").concat("two",obj,"three","four"));test("str".concat(obj,"one","two"));test("str".concat(obj,"one","two").concat());test("str".concat(obj,"one","two").concat("three","four"));test("str".concat(obj,"one","two").concat(obj,"three","four"));test("str".concat(obj,"one","two").concat("three",obj,"four"));test("str".concat(obj,"one","two").concat("three",obj,"four","five"));test(`start${obj}mid${obj2}end`);test(`start${"str"}mid${obj2}end`);test(`a${x}`===`b${x}`);test(`${x}a`===`${x}b`);test(`${a}${b}`===`a${b}`);test(`${a}${b}`===`${a}b`);test("abc".slice(1));test("abcdef".slice(2,5));test("abcdef".substring(2,3));test("abcdef".substring(2,3,4));test("abc"["slice"](1));test("abc"[slice](1));test("1,2+3".split(/[,+]/));test("1,2+3".split(expr));test("a"+(expr+"c"));test(1+"a");test("a"+1);test("a"+expr+1);
```

## prints {"mode":"copy"}: code

```
test(0);
test(1);
test(true);
test(false);
test(!true);
test(!false);
test("strrring");
test("strr" + "ring");
test("s" + ("trr" + "rin") + "g");
test('S' + ("strr" + "ring") + 'y');
test(/abc/);
test(1 + 3);
test(3 - 1);
test(2 * 3);
test(8 / 2);
test(2 ** 3);
test(12 & 5);
test(12 | 5);
test(12 ^ 5);
test(9 >>> 2);
test(9 >> 2);
test(9 << 2);
test(~3);
test(1 == 1);
test(1 === 1);
test(3 != 1);
test(3 !== 1);
test(3 == 1);
test(3 === 1);
test(1 != 1);
test(1 !== 1);
test(100.25);
test(!100.25);
test(!+100.25);
test(!-100.25);
test(!0);
test(!-0);
test(!+0);
test(20n);
test(10n + 10n);
test(10n - 5n);
test(10n * 5n);
test(10n / 5n);
test(5n ** 2n);
test(5n == 5n);
test(5n === 5n);
test(5n != 5n);
test(5n !== 5n);
test(5n != 1n);
test(5n !== 1n);
test(5n & 3n);
test(5n | 2n);
test(5n ^ 2n);
test(5n >> 2n);
test(5n << 2n);
test(1n - 1);
test(1n & 1);
test(+1n);
test(1n / 0n);
test(~1n);
test(null == null);
test(null === null);
test(null != null);
test(null !== null);
test(true === false);
test(false !== false);
test(true == true);
test(false != true);
test(!'a');
test(!'');
test(!null);
test('pre' + a);
test(a + 'post');
test('pre' + a + 'post');
test(1 + a + 2);
test(1 + a + 'post');
test('' + 1 + a + 2);
test('' + 1 + a + 2 + 3);
test('' + 1 + a + (2 + 3));
test('pre' + (1 + a) + (2 + 3));
test(a ? 'o1' : 'o2');
test(a ? 'o1' : b ? 'o2' : 'o3');
test(a ? (b ? 'o1' : 'o2') : 'o3');
test(a ? (b ? 'o1' : 'o2') : c ? 'o3' : 'o4');
test(a ? 'o1' : b ? 'o2' : c ? 'o3' : 'o4');
test(a ? 'o1' : b ? b : c ? 'o3' : c);
test(['i1', 'i2', 3, a, b ? 4 : 5]);
test(typeof 'str');
test(typeof aString);
test(typeof b.Number);
test(typeof b['Number']);
test(typeof b[Number]);
test(typeof true);
test(typeof null);
test(typeof 1);
test(typeof 1n);
test(typeof void 0);
test(typeof void a);
test(b.Number);
test(b['Number']);
test(b[Number]);
test('str'.concat());
test('str'.concat('one'));
test('str'.concat('one').concat('two'));
test('str'.concat('one').concat('two', 'three'));
test('str'.concat('one', 'two'));
test('str'.concat('one', 'two').concat('three'));
test('str'.concat('one', 'two').concat('three', 'four'));
test('str'.concat('one', obj));
test('str'.concat('one', obj).concat());
test('str'.concat('one', obj, 'two'));
test('str'.concat('one', obj, 'two').concat());
test('str'.concat('one', obj, 'two').concat('three'));
test('str'.concat(obj));
test('str'.concat(obj).concat());
test('str'.concat(obj).concat('one', 'two'));
test('str'.concat(obj).concat(obj, 'one'));
test('str'.concat(obj).concat(obj, 'one', 'two'));
test('str'.concat(obj).concat('one', obj, 'one'));
test('str'.concat(obj).concat('one', obj, 'two', 'three'));
test('str'.concat(obj, 'one'));
test('str'.concat(obj, 'one').concat());
test('str'.concat(obj, 'one').concat('two', 'three'));
test('str'.concat(obj, 'one').concat(obj, 'two', 'three'));
test('str'.concat(obj, 'one').concat('two', obj, 'three'));
test('str'.concat(obj, 'one').concat('two', obj, 'three', 'four'));
test('str'.concat(obj, 'one', 'two'));
test('str'.concat(obj, 'one', 'two').concat());
test('str'.concat(obj, 'one', 'two').concat('three', 'four'));
test('str'.concat(obj, 'one', 'two').concat(obj, 'three', 'four'));
test('str'.concat(obj, 'one', 'two').concat('three', obj, 'four'));
test('str'.concat(obj, 'one', 'two').concat('three', obj, 'four', 'five'));
test(`start${obj}mid${obj2}end`);
test(`start${'str'}mid${obj2}end`);
test(`a${x}` === `b${x}`);
test(`${x}a` === `${x}b`);
test(`${a}${b}` === `a${b}`);
test(`${a}${b}` === `${a}b`);
test('abc'.slice(1));
test('abcdef'.slice(2, 5));
test('abcdef'.substring(2, 3));
test('abcdef'.substring(2, 3, 4));
test('abc'["slice"](1));
test('abc'[slice](1));
test('1,2+3'.split(/[,+]/));
test('1,2+3'.split(expr));
test('a' + (expr + 'c'));
test(1 + 'a');
test('a' + 1);
test('a' + expr + 1);
```
