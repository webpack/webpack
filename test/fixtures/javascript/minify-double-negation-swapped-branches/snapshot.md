## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,22] ,[22,23] name[24,29] )[29,30] {[31,32] if[34,36] ([37,38] !/~[38,39] !/~[39,40] ([40,41] name[41,45] ==/!=/===/!==[46,48] name[49,54] )[54,55] )[55,56] {[57,58] num[61,62] ;[62,63] }[65,66] else[67,71] {[72,73] return[76,82] string[83,94|84,93]="different" ;[94,95] }[97,98] }[99,100] function[102,110] name[111,125] ([125,126] name[126,130] ,[130,131] name[132,137] )[137,138] {[139,140] if[142,144] ([145,146] !/~[146,147] !/~[147,148] ([148,149] name[149,153] ==/!=/===/!==[154,157] name[158,163] )[163,164] )[164,165] return[166,172] ;[172,173] return[175,181] string[182,193|183,192]="different" ;[193,194] }[195,196] function[198,206] name[207,217] ([217,218] name[218,222] ,[222,223] name[224,229] )[229,230] {[231,232] if[234,236] ([237,238] !/~[238,239] !/~[239,240] ([240,241] name[241,245] ==/!=/===/!==[246,248] name[249,254] )[254,255] )[255,256] {[257,258] num[261,262] ;[262,263] }[265,266] else[267,271] {[272,273] return[276,282] string[283,290|284,289]="equal" ;[290,291] }[293,294] }[295,296] function[298,306] name[307,323] ([323,324] name[324,328] ,[328,329] name[330,335] )[335,336] {[337,338] if[340,342] ([343,344] !/~[344,345] !/~[345,346] ([346,347] name[347,351] ==/!=/===/!==[352,355] name[356,361] )[361,362] )[362,363] return[364,370] ;[370,371] return[373,379] string[380,387|381,386]="equal" ;[387,388] }[389,390] name[392,395] name[396,403] =[404,405] num[406,407] ;[407,408] function[410,418] name[419,426] ([426,427] name[427,431] ,[431,432] name[433,438] )[438,439] {[440,441] if[443,445] ([446,447] !/~[447,448] !/~[448,449] ([449,450] name[450,454] ==/!=/===/!==[455,457] name[458,463] )[463,464] )[464,465] {[466,467] name[470,477] ++/--[477,479] ;[479,480] }[482,483] else[484,488] {[489,490] return[493,499] string[500,506|501,505]="kept" ;[506,507] }[509,510] }[511,512] function[514,522] name[523,531] ([531,532] name[532,536] ,[536,537] name[538,543] )[543,544] {[545,546] if[548,550] ([551,552] !/~[552,553] !/~[553,554] ([554,555] name[555,559] </>/<=/>=[560,561] name[562,567] )[567,568] )[568,569] return[570,576] ;[576,577] return[579,585] string[586,596|587,595]="not less" ;[596,597] }[598,599] function[601,609] name[610,613] ([613,614] name[614,618] ,[618,619] name[620,625] )[625,626] {[627,628] if[630,632] ([633,634] !/~[634,635] !/~[635,636] ([636,637] name[637,641] +/-[642,643] name[644,649] )[649,650] )[650,651] return[652,658] ;[658,659] return[661,667] string[668,674|669,673]="zero" ;[674,675] }[676,677] function[679,687] name[688,694] ([694,695] name[695,699] ,[699,700] name[701,706] )[706,707] {[708,709] const[711,716] name[717,721] =[722,723] !/~[724,725] !/~[725,726] ([726,727] name[727,731] ==/!=/===/!==[732,735] name[736,741] )[741,742] ;[742,743] if[745,747] ([748,749] name[749,753] )[753,754] return[755,761] ;[761,762] return[764,770] string[771,782|772,781]="different" ;[782,783] }[784,785] function[787,795] name[796,805] ([805,806] name[806,810] ,[810,811] name[812,817] )[817,818] {[819,820] const[822,827] name[828,835] =[836,837] !/~[838,839] !/~[839,840] ([840,841] name[841,845] +/-[846,847] name[848,853] )[853,854] ;[854,855] if[857,859] ([860,861] name[861,868] )[868,869] return[870,876] ;[876,877] return[879,885] string[886,892|887,891]="zero" ;[892,893] }[894,895] function[897,905] name[906,917] ([917,918] name[918,922] ,[922,923] name[924,929] )[929,930] {[931,932] const[934,939] name[940,944] =[945,946] !/~[947,948] !/~[948,949] ([949,950] name[950,954] ==/!=/===/!==[955,958] name[959,964] )[964,965] ;[965,966] return[968,974] !/~[975,976] name[976,980] ;[980,981] }[982,983] function[985,993] name[994,1008] ([1008,1009] name[1009,1013] ,[1013,1014] name[1015,1020] )[1020,1021] {[1022,1023] const[1025,1030] name[1031,1040] =[1041,1042] !/~[1043,1044] ([1044,1045] name[1045,1049] ==/!=/===/!==[1050,1052] name[1053,1058] )[1058,1059] ;[1059,1060] if[1062,1064] ([1065,1066] name[1066,1075] )[1075,1076] {[1077,1078] name[1081,1088] ++/--[1088,1090] ;[1090,1091] }[1093,1094] else[1095,1099] {[1100,1101] return[1104,1110] string[1111,1117|1112,1116]="same" ;[1117,1118] }[1120,1121] }[1122,1123] function[1125,1133] name[1134,1139] ([1139,1140] name[1140,1145] )[1145,1146] {[1147,1148] if[1150,1152] ([1153,1154] !/~[1154,1155] !/~[1155,1156] name[1156,1161] )[1161,1162] return[1163,1169] ;[1169,1170] return[1172,1178] string[1179,1186|1180,1185]="falsy" ;[1186,1187] }[1188,1189] name[1191,1198] .[1198,1199] name[1199,1202] ([1202,1203] name[1203,1211] ([1211,1212] num[1212,1213] ,[1213,1214] num[1215,1216] )[1216,1217] ,[1217,1218] name[1219,1227] ([1227,1228] num[1228,1229] ,[1229,1230] num[1231,1232] )[1232,1233] )[1233,1234] ;[1234,1235] name[1236,1243] .[1243,1244] name[1244,1247] ([1247,1248] name[1248,1262] ([1262,1263] num[1263,1264] ,[1264,1265] num[1266,1267] )[1267,1268] ,[1268,1269] name[1270,1284] ([1284,1285] num[1285,1286] ,[1286,1287] num[1288,1289] )[1289,1290] )[1290,1291] ;[1291,1292] name[1293,1300] .[1300,1301] name[1301,1304] ([1304,1305] name[1305,1315] ([1315,1316] num[1316,1317] ,[1317,1318] num[1319,1320] )[1320,1321] ,[1321,1322] name[1323,1333] ([1333,1334] num[1334,1335] ,[1335,1336] num[1337,1338] )[1338,1339] )[1339,1340] ;[1340,1341] name[1342,1349] .[1349,1350] name[1350,1353] ([1353,1354] name[1354,1370] ([1370,1371] num[1371,1372] ,[1372,1373] num[1374,1375] )[1375,1376] ,[1376,1377] name[1378,1394] ([1394,1395] num[1395,1396] ,[1396,1397] num[1398,1399] )[1399,1400] )[1400,1401] ;[1401,1402] name[1403,1410] .[1410,1411] name[1411,1414] ([1414,1415] name[1415,1422] ([1422,1423] num[1423,1424] ,[1424,1425] num[1426,1427] )[1427,1428] ,[1428,1429] name[1430,1437] ([1437,1438] num[1438,1439] ,[1439,1440] num[1441,1442] )[1442,1443] ,[1443,1444] name[1445,1452] )[1452,1453] ;[1453,1454] name[1455,1462] .[1462,1463] name[1463,1466] ([1466,1467] name[1467,1475] ([1475,1476] num[1476,1477] ,[1477,1478] num[1479,1480] )[1480,1481] ,[1481,1482] name[1483,1491] ([1491,1492] num[1492,1493] ,[1493,1494] num[1495,1496] )[1496,1497] ,[1497,1498] name[1499,1507] ([1507,1508] name[1508,1511] ,[1511,1512] num[1513,1514] )[1514,1515] )[1515,1516] ;[1516,1517] name[1518,1525] .[1525,1526] name[1526,1529] ([1529,1530] name[1530,1533] ([1533,1534] num[1534,1535] ,[1535,1536] num[1537,1538] )[1538,1539] ,[1539,1540] name[1541,1544] ([1544,1545] num[1545,1546] ,[1546,1547] +/-[1548,1549] num[1549,1550] )[1550,1551] )[1551,1552] ;[1552,1553] name[1554,1561] .[1561,1562] name[1562,1565] ([1565,1566] name[1566,1572] ([1572,1573] num[1573,1574] ,[1574,1575] num[1576,1577] )[1577,1578] ,[1578,1579] name[1580,1586] ([1586,1587] num[1587,1588] ,[1588,1589] num[1590,1591] )[1591,1592] )[1592,1593] ;[1593,1594] name[1595,1602] .[1602,1603] name[1603,1606] ([1606,1607] name[1607,1616] ([1616,1617] num[1617,1618] ,[1618,1619] num[1620,1621] )[1621,1622] ,[1622,1623] name[1624,1633] ([1633,1634] num[1634,1635] ,[1635,1636] +/-[1637,1638] num[1638,1639] )[1639,1640] )[1640,1641] ;[1641,1642] name[1643,1650] .[1650,1651] name[1651,1654] ([1654,1655] name[1655,1666] ([1666,1667] num[1667,1668] ,[1668,1669] num[1670,1671] )[1671,1672] ,[1672,1673] name[1674,1685] ([1685,1686] num[1686,1687] ,[1687,1688] num[1689,1690] )[1690,1691] )[1691,1692] ;[1692,1693] name[1694,1701] .[1701,1702] name[1702,1705] ([1705,1706] name[1706,1720] ([1720,1721] num[1721,1722] ,[1722,1723] num[1724,1725] )[1725,1726] ,[1726,1727] name[1728,1742] ([1742,1743] num[1743,1744] ,[1744,1745] num[1746,1747] )[1747,1748] ,[1748,1749] name[1750,1757] )[1757,1758] ;[1758,1759] name[1760,1767] .[1767,1768] name[1768,1771] ([1771,1772] name[1772,1777] ([1777,1778] num[1778,1779] )[1779,1780] ,[1780,1781] name[1782,1787] ([1787,1788] num[1788,1789] )[1789,1790] )[1790,1791] ;[1791,1792] end=1793
```

## parses: tree

```
Program[0,1793] sourceType="module"
  body[0]: FunctionDeclaration[0,100]
    id: Identifier[9,17] name="equality"
    params[0]: Identifier[18,22] name="left"
    params[1]: Identifier[24,29] name="right"
    body: BlockStatement[31,100]
      body: IfStatement[34,98]
        test: UnaryExpression[38,55] prefix operator="!"
          argument: UnaryExpression[39,55] prefix operator="!"
            argument: BinaryExpression[41,54] operator="=="
              left: Identifier[41,45] name="left"
              right: Identifier[49,54] name="right"
        consequent: BlockStatement[57,66]
          body: ExpressionStatement[61,63]
            expression: Literal[61,62] value=1 raw="1"
        alternate: BlockStatement[72,98]
          body: ReturnStatement[76,95]
            argument: Literal[83,94] value="different" raw="\"different\""
  body[1]: FunctionDeclaration[102,196]
    id: Identifier[111,125] name="strictEquality"
    params[0]: Identifier[126,130] name="left"
    params[1]: Identifier[132,137] name="right"
    body: BlockStatement[139,196]
      body[0]: IfStatement[142,173]
        test: UnaryExpression[146,164] prefix operator="!"
          argument: UnaryExpression[147,164] prefix operator="!"
            argument: BinaryExpression[149,163] operator="==="
              left: Identifier[149,153] name="left"
              right: Identifier[158,163] name="right"
        consequent: ReturnStatement[166,173]
      body[1]: ReturnStatement[175,194]
        argument: Literal[182,193] value="different" raw="\"different\""
  body[2]: FunctionDeclaration[198,296]
    id: Identifier[207,217] name="inequality"
    params[0]: Identifier[218,222] name="left"
    params[1]: Identifier[224,229] name="right"
    body: BlockStatement[231,296]
      body: IfStatement[234,294]
        test: UnaryExpression[238,255] prefix operator="!"
          argument: UnaryExpression[239,255] prefix operator="!"
            argument: BinaryExpression[241,254] operator="!="
              left: Identifier[241,245] name="left"
              right: Identifier[249,254] name="right"
        consequent: BlockStatement[257,266]
          body: ExpressionStatement[261,263]
            expression: Literal[261,262] value=1 raw="1"
        alternate: BlockStatement[272,294]
          body: ReturnStatement[276,291]
            argument: Literal[283,290] value="equal" raw="\"equal\""
  body[3]: FunctionDeclaration[298,390]
    id: Identifier[307,323] name="strictInequality"
    params[0]: Identifier[324,328] name="left"
    params[1]: Identifier[330,335] name="right"
    body: BlockStatement[337,390]
      body[0]: IfStatement[340,371]
        test: UnaryExpression[344,362] prefix operator="!"
          argument: UnaryExpression[345,362] prefix operator="!"
            argument: BinaryExpression[347,361] operator="!=="
              left: Identifier[347,351] name="left"
              right: Identifier[356,361] name="right"
        consequent: ReturnStatement[364,371]
      body[1]: ReturnStatement[373,388]
        argument: Literal[380,387] value="equal" raw="\"equal\""
  body[4]: VariableDeclaration[392,408] kind="let"
    declarations: VariableDeclarator[396,407]
      id: Identifier[396,403] name="updates"
      init: Literal[406,407] value=0 raw="0"
  body[5]: FunctionDeclaration[410,512]
    id: Identifier[419,426] name="counted"
    params[0]: Identifier[427,431] name="left"
    params[1]: Identifier[433,438] name="right"
    body: BlockStatement[440,512]
      body: IfStatement[443,510]
        test: UnaryExpression[447,464] prefix operator="!"
          argument: UnaryExpression[448,464] prefix operator="!"
            argument: BinaryExpression[450,463] operator="=="
              left: Identifier[450,454] name="left"
              right: Identifier[458,463] name="right"
        consequent: BlockStatement[466,483]
          body: ExpressionStatement[470,480]
            expression: UpdateExpression[470,479] operator="++"
              argument: Identifier[470,477] name="updates"
        alternate: BlockStatement[489,510]
          body: ReturnStatement[493,507]
            argument: Literal[500,506] value="kept" raw="\"kept\""
  body[6]: FunctionDeclaration[514,599]
    id: Identifier[523,531] name="ordering"
    params[0]: Identifier[532,536] name="left"
    params[1]: Identifier[538,543] name="right"
    body: BlockStatement[545,599]
      body[0]: IfStatement[548,577]
        test: UnaryExpression[552,568] prefix operator="!"
          argument: UnaryExpression[553,568] prefix operator="!"
            argument: BinaryExpression[555,567] operator="<"
              left: Identifier[555,559] name="left"
              right: Identifier[562,567] name="right"
        consequent: ReturnStatement[570,577]
      body[1]: ReturnStatement[579,597]
        argument: Literal[586,596] value="not less" raw="\"not less\""
  body[7]: FunctionDeclaration[601,677]
    id: Identifier[610,613] name="sum"
    params[0]: Identifier[614,618] name="left"
    params[1]: Identifier[620,625] name="right"
    body: BlockStatement[627,677]
      body[0]: IfStatement[630,659]
        test: UnaryExpression[634,650] prefix operator="!"
          argument: UnaryExpression[635,650] prefix operator="!"
            argument: BinaryExpression[637,649] operator="+"
              left: Identifier[637,641] name="left"
              right: Identifier[644,649] name="right"
        consequent: ReturnStatement[652,659]
      body[1]: ReturnStatement[661,675]
        argument: Literal[668,674] value="zero" raw="\"zero\""
  body[8]: FunctionDeclaration[679,785]
    id: Identifier[688,694] name="stored"
    params[0]: Identifier[695,699] name="left"
    params[1]: Identifier[701,706] name="right"
    body: BlockStatement[708,785]
      body[0]: VariableDeclaration[711,743] kind="const"
        declarations: VariableDeclarator[717,742]
          id: Identifier[717,721] name="same"
          init: UnaryExpression[724,742] prefix operator="!"
            argument: UnaryExpression[725,742] prefix operator="!"
              argument: BinaryExpression[727,741] operator="==="
                left: Identifier[727,731] name="left"
                right: Identifier[736,741] name="right"
      body[1]: IfStatement[745,762]
        test: Identifier[749,753] name="same"
        consequent: ReturnStatement[755,762]
      body[2]: ReturnStatement[764,783]
        argument: Literal[771,782] value="different" raw="\"different\""
  body[9]: FunctionDeclaration[787,895]
    id: Identifier[796,805] name="storedSum"
    params[0]: Identifier[806,810] name="left"
    params[1]: Identifier[812,817] name="right"
    body: BlockStatement[819,895]
      body[0]: VariableDeclaration[822,855] kind="const"
        declarations: VariableDeclarator[828,854]
          id: Identifier[828,835] name="nonZero"
          init: UnaryExpression[838,854] prefix operator="!"
            argument: UnaryExpression[839,854] prefix operator="!"
              argument: BinaryExpression[841,853] operator="+"
                left: Identifier[841,845] name="left"
                right: Identifier[848,853] name="right"
      body[1]: IfStatement[857,877]
        test: Identifier[861,868] name="nonZero"
        consequent: ReturnStatement[870,877]
      body[2]: ReturnStatement[879,893]
        argument: Literal[886,892] value="zero" raw="\"zero\""
  body[10]: FunctionDeclaration[897,983]
    id: Identifier[906,917] name="storedValue"
    params[0]: Identifier[918,922] name="left"
    params[1]: Identifier[924,929] name="right"
    body: BlockStatement[931,983]
      body[0]: VariableDeclaration[934,966] kind="const"
        declarations: VariableDeclarator[940,965]
          id: Identifier[940,944] name="same"
          init: UnaryExpression[947,965] prefix operator="!"
            argument: UnaryExpression[948,965] prefix operator="!"
              argument: BinaryExpression[950,964] operator="==="
                left: Identifier[950,954] name="left"
                right: Identifier[959,964] name="right"
      body[1]: ReturnStatement[968,981]
        argument: UnaryExpression[975,980] prefix operator="!"
          argument: Identifier[976,980] name="same"
  body[11]: FunctionDeclaration[985,1123]
    id: Identifier[994,1008] name="storedNegation"
    params[0]: Identifier[1009,1013] name="left"
    params[1]: Identifier[1015,1020] name="right"
    body: BlockStatement[1022,1123]
      body[0]: VariableDeclaration[1025,1060] kind="const"
        declarations: VariableDeclarator[1031,1059]
          id: Identifier[1031,1040] name="different"
          init: UnaryExpression[1043,1059] prefix operator="!"
            argument: BinaryExpression[1045,1058] operator="=="
              left: Identifier[1045,1049] name="left"
              right: Identifier[1053,1058] name="right"
      body[1]: IfStatement[1062,1121]
        test: Identifier[1066,1075] name="different"
        consequent: BlockStatement[1077,1094]
          body: ExpressionStatement[1081,1091]
            expression: UpdateExpression[1081,1090] operator="++"
              argument: Identifier[1081,1088] name="updates"
        alternate: BlockStatement[1100,1121]
          body: ReturnStatement[1104,1118]
            argument: Literal[1111,1117] value="same" raw="\"same\""
  body[12]: FunctionDeclaration[1125,1189]
    id: Identifier[1134,1139] name="truth"
    params: Identifier[1140,1145] name="value"
    body: BlockStatement[1147,1189]
      body[0]: IfStatement[1150,1170]
        test: UnaryExpression[1154,1161] prefix operator="!"
          argument: UnaryExpression[1155,1161] prefix operator="!"
            argument: Identifier[1156,1161] name="value"
        consequent: ReturnStatement[1163,1170]
      body[1]: ReturnStatement[1172,1187]
        argument: Literal[1179,1186] value="falsy" raw="\"falsy\""
  body[13]: ExpressionStatement[1191,1235]
    expression: CallExpression[1191,1234]
      callee: MemberExpression[1191,1202]
        object: Identifier[1191,1198] name="console"
        property: Identifier[1199,1202] name="log"
      arguments[0]: CallExpression[1203,1217]
        callee: Identifier[1203,1211] name="equality"
        arguments[0]: Literal[1212,1213] value=1 raw="1"
        arguments[1]: Literal[1215,1216] value=2 raw="2"
      arguments[1]: CallExpression[1219,1233]
        callee: Identifier[1219,1227] name="equality"
        arguments[0]: Literal[1228,1229] value=1 raw="1"
        arguments[1]: Literal[1231,1232] value=1 raw="1"
  body[14]: ExpressionStatement[1236,1292]
    expression: CallExpression[1236,1291]
      callee: MemberExpression[1236,1247]
        object: Identifier[1236,1243] name="console"
        property: Identifier[1244,1247] name="log"
      arguments[0]: CallExpression[1248,1268]
        callee: Identifier[1248,1262] name="strictEquality"
        arguments[0]: Literal[1263,1264] value=1 raw="1"
        arguments[1]: Literal[1266,1267] value=2 raw="2"
      arguments[1]: CallExpression[1270,1290]
        callee: Identifier[1270,1284] name="strictEquality"
        arguments[0]: Literal[1285,1286] value=1 raw="1"
        arguments[1]: Literal[1288,1289] value=1 raw="1"
  body[15]: ExpressionStatement[1293,1341]
    expression: CallExpression[1293,1340]
      callee: MemberExpression[1293,1304]
        object: Identifier[1293,1300] name="console"
        property: Identifier[1301,1304] name="log"
      arguments[0]: CallExpression[1305,1321]
        callee: Identifier[1305,1315] name="inequality"
        arguments[0]: Literal[1316,1317] value=1 raw="1"
        arguments[1]: Literal[1319,1320] value=2 raw="2"
      arguments[1]: CallExpression[1323,1339]
        callee: Identifier[1323,1333] name="inequality"
        arguments[0]: Literal[1334,1335] value=1 raw="1"
        arguments[1]: Literal[1337,1338] value=1 raw="1"
  body[16]: ExpressionStatement[1342,1402]
    expression: CallExpression[1342,1401]
      callee: MemberExpression[1342,1353]
        object: Identifier[1342,1349] name="console"
        property: Identifier[1350,1353] name="log"
      arguments[0]: CallExpression[1354,1376]
        callee: Identifier[1354,1370] name="strictInequality"
        arguments[0]: Literal[1371,1372] value=1 raw="1"
        arguments[1]: Literal[1374,1375] value=2 raw="2"
      arguments[1]: CallExpression[1378,1400]
        callee: Identifier[1378,1394] name="strictInequality"
        arguments[0]: Literal[1395,1396] value=1 raw="1"
        arguments[1]: Literal[1398,1399] value=1 raw="1"
  body[17]: ExpressionStatement[1403,1454]
    expression: CallExpression[1403,1453]
      callee: MemberExpression[1403,1414]
        object: Identifier[1403,1410] name="console"
        property: Identifier[1411,1414] name="log"
      arguments[0]: CallExpression[1415,1428]
        callee: Identifier[1415,1422] name="counted"
        arguments[0]: Literal[1423,1424] value=1 raw="1"
        arguments[1]: Literal[1426,1427] value=2 raw="2"
      arguments[1]: CallExpression[1430,1443]
        callee: Identifier[1430,1437] name="counted"
        arguments[0]: Literal[1438,1439] value=1 raw="1"
        arguments[1]: Literal[1441,1442] value=1 raw="1"
      arguments[2]: Identifier[1445,1452] name="updates"
  body[18]: ExpressionStatement[1455,1517]
    expression: CallExpression[1455,1516]
      callee: MemberExpression[1455,1466]
        object: Identifier[1455,1462] name="console"
        property: Identifier[1463,1466] name="log"
      arguments[0]: CallExpression[1467,1481]
        callee: Identifier[1467,1475] name="ordering"
        arguments[0]: Literal[1476,1477] value=1 raw="1"
        arguments[1]: Literal[1479,1480] value=2 raw="2"
      arguments[1]: CallExpression[1483,1497]
        callee: Identifier[1483,1491] name="ordering"
        arguments[0]: Literal[1492,1493] value=2 raw="2"
        arguments[1]: Literal[1495,1496] value=1 raw="1"
      arguments[2]: CallExpression[1499,1515]
        callee: Identifier[1499,1507] name="ordering"
        arguments[0]: Identifier[1508,1511] name="NaN"
        arguments[1]: Literal[1513,1514] value=1 raw="1"
  body[19]: ExpressionStatement[1518,1553]
    expression: CallExpression[1518,1552]
      callee: MemberExpression[1518,1529]
        object: Identifier[1518,1525] name="console"
        property: Identifier[1526,1529] name="log"
      arguments[0]: CallExpression[1530,1539]
        callee: Identifier[1530,1533] name="sum"
        arguments[0]: Literal[1534,1535] value=1 raw="1"
        arguments[1]: Literal[1537,1538] value=2 raw="2"
      arguments[1]: CallExpression[1541,1551]
        callee: Identifier[1541,1544] name="sum"
        arguments[0]: Literal[1545,1546] value=1 raw="1"
        arguments[1]: UnaryExpression[1548,1550] prefix operator="-"
          argument: Literal[1549,1550] value=1 raw="1"
  body[20]: ExpressionStatement[1554,1594]
    expression: CallExpression[1554,1593]
      callee: MemberExpression[1554,1565]
        object: Identifier[1554,1561] name="console"
        property: Identifier[1562,1565] name="log"
      arguments[0]: CallExpression[1566,1578]
        callee: Identifier[1566,1572] name="stored"
        arguments[0]: Literal[1573,1574] value=1 raw="1"
        arguments[1]: Literal[1576,1577] value=2 raw="2"
      arguments[1]: CallExpression[1580,1592]
        callee: Identifier[1580,1586] name="stored"
        arguments[0]: Literal[1587,1588] value=1 raw="1"
        arguments[1]: Literal[1590,1591] value=1 raw="1"
  body[21]: ExpressionStatement[1595,1642]
    expression: CallExpression[1595,1641]
      callee: MemberExpression[1595,1606]
        object: Identifier[1595,1602] name="console"
        property: Identifier[1603,1606] name="log"
      arguments[0]: CallExpression[1607,1622]
        callee: Identifier[1607,1616] name="storedSum"
        arguments[0]: Literal[1617,1618] value=1 raw="1"
        arguments[1]: Literal[1620,1621] value=2 raw="2"
      arguments[1]: CallExpression[1624,1640]
        callee: Identifier[1624,1633] name="storedSum"
        arguments[0]: Literal[1634,1635] value=1 raw="1"
        arguments[1]: UnaryExpression[1637,1639] prefix operator="-"
          argument: Literal[1638,1639] value=1 raw="1"
  body[22]: ExpressionStatement[1643,1693]
    expression: CallExpression[1643,1692]
      callee: MemberExpression[1643,1654]
        object: Identifier[1643,1650] name="console"
        property: Identifier[1651,1654] name="log"
      arguments[0]: CallExpression[1655,1672]
        callee: Identifier[1655,1666] name="storedValue"
        arguments[0]: Literal[1667,1668] value=1 raw="1"
        arguments[1]: Literal[1670,1671] value=2 raw="2"
      arguments[1]: CallExpression[1674,1691]
        callee: Identifier[1674,1685] name="storedValue"
        arguments[0]: Literal[1686,1687] value=1 raw="1"
        arguments[1]: Literal[1689,1690] value=1 raw="1"
  body[23]: ExpressionStatement[1694,1759]
    expression: CallExpression[1694,1758]
      callee: MemberExpression[1694,1705]
        object: Identifier[1694,1701] name="console"
        property: Identifier[1702,1705] name="log"
      arguments[0]: CallExpression[1706,1726]
        callee: Identifier[1706,1720] name="storedNegation"
        arguments[0]: Literal[1721,1722] value=1 raw="1"
        arguments[1]: Literal[1724,1725] value=2 raw="2"
      arguments[1]: CallExpression[1728,1748]
        callee: Identifier[1728,1742] name="storedNegation"
        arguments[0]: Literal[1743,1744] value=1 raw="1"
        arguments[1]: Literal[1746,1747] value=1 raw="1"
      arguments[2]: Identifier[1750,1757] name="updates"
  body[24]: ExpressionStatement[1760,1792]
    expression: CallExpression[1760,1791]
      callee: MemberExpression[1760,1771]
        object: Identifier[1760,1767] name="console"
        property: Identifier[1768,1771] name="log"
      arguments[0]: CallExpression[1772,1780]
        callee: Identifier[1772,1777] name="truth"
        arguments: Literal[1778,1779] value=1 raw="1"
      arguments[1]: CallExpression[1782,1790]
        callee: Identifier[1782,1787] name="truth"
        arguments: Literal[1788,1789] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function equality(left, right) {
  if (!!(left == right)) {
    1;
  } else {
    return "different";
  }
}

function strictEquality(left, right) {
  if (!!(left === right)) return;
  return "different";
}

function inequality(left, right) {
  if (!!(left != right)) {
    1;
  } else {
    return "equal";
  }
}

function strictInequality(left, right) {
  if (!!(left !== right)) return;
  return "equal";
}

let updates = 0;

function counted(left, right) {
  if (!!(left == right)) {
    updates++;
  } else {
    return "kept";
  }
}

function ordering(left, right) {
  if (!!(left < right)) return;
  return "not less";
}

function sum(left, right) {
  if (!!(left + right)) return;
  return "zero";
}

function stored(left, right) {
  const same = !!(left === right);
  if (same) return;
  return "different";
}

function storedSum(left, right) {
  const nonZero = !!(left + right);
  if (nonZero) return;
  return "zero";
}

function storedValue(left, right) {
  const same = !!(left === right);
  return !same;
}

function storedNegation(left, right) {
  const different = !(left == right);
  if (different) {
    updates++;
  } else {
    return "same";
  }
}

function truth(value) {
  if (!!value) return;
  return "falsy";
}

console.log(equality(1, 2), equality(1, 1));
console.log(strictEquality(1, 2), strictEquality(1, 1));
console.log(inequality(1, 2), inequality(1, 1));
console.log(strictInequality(1, 2), strictInequality(1, 1));
console.log(counted(1, 2), counted(1, 1), updates);
console.log(ordering(1, 2), ordering(2, 1), ordering(NaN, 1));
console.log(sum(1, 2), sum(1, -1));
console.log(stored(1, 2), stored(1, 1));
console.log(storedSum(1, 2), storedSum(1, -1));
console.log(storedValue(1, 2), storedValue(1, 1));
console.log(storedNegation(1, 2), storedNegation(1, 1), updates);
console.log(truth(1), truth(0));
```

## prints {"mode":"minify"}: code

```
function equality(left,right){if(!!(left==right)){1}else{return"different"}}function strictEquality(left,right){if(!!(left===right))return;return"different"}function inequality(left,right){if(!!(left!=right)){1}else{return"equal"}}function strictInequality(left,right){if(!!(left!==right))return;return"equal"}let updates=0;function counted(left,right){if(!!(left==right)){updates++}else{return"kept"}}function ordering(left,right){if(!!(left<right))return;return"not less"}function sum(left,right){if(!!(left+right))return;return"zero"}function stored(left,right){const same=!!(left===right);if(same)return;return"different"}function storedSum(left,right){const nonZero=!!(left+right);if(nonZero)return;return"zero"}function storedValue(left,right){const same=!!(left===right);return!same}function storedNegation(left,right){const different=!(left==right);if(different){updates++}else{return"same"}}function truth(value){if(!!value)return;return"falsy"}console.log(equality(1,2),equality(1,1));console.log(strictEquality(1,2),strictEquality(1,1));console.log(inequality(1,2),inequality(1,1));console.log(strictInequality(1,2),strictInequality(1,1));console.log(counted(1,2),counted(1,1),updates);console.log(ordering(1,2),ordering(2,1),ordering(NaN,1));console.log(sum(1,2),sum(1,-1));console.log(stored(1,2),stored(1,1));console.log(storedSum(1,2),storedSum(1,-1));console.log(storedValue(1,2),storedValue(1,1));console.log(storedNegation(1,2),storedNegation(1,1),updates);console.log(truth(1),truth(0));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function equality(left,right){if(left!=right)return"different"}function strictEquality(left,right){if(left!==right)return"different"}function inequality(left,right){if(left==right)return"equal"}function strictInequality(left,right){if(left===right)return"equal"}let updates=0;function counted(left,right){if(left!=right)return"kept";updates++}function ordering(left,right){if(!(left<right))return"not less"}function sum(left,right){if(!(left+right))return"zero"}function stored(left,right){if(!(left===right))return"different"}function storedSum(left,right){if(!!!(left+right))return"zero"}function storedValue(left,right){return!(left===right)}function storedNegation(left,right){if(!(left!=right))return"same";updates++}function truth(value){if(!value)return"falsy"}console.log(equality(1,2),equality(1,1)),console.log(strictEquality(1,2),strictEquality(1,1)),console.log(inequality(1,2),inequality(1,1)),console.log(strictInequality(1,2),strictInequality(1,1)),console.log(counted(1,2),counted(1,1),updates),console.log(ordering(1,2),ordering(2,1),ordering(NaN,1)),console.log(sum(1,2),sum(1,-1)),console.log(stored(1,2),stored(1,1)),console.log(storedSum(1,2),storedSum(1,-1)),console.log(storedValue(1,2),storedValue(1,1)),console.log(storedNegation(1,2),storedNegation(1,1),updates),console.log(truth(1),truth(0));
```

## prints {"mode":"copy"}: code

```
function equality(left, right) {
	if (!!(left == right)) {
		1;
	} else {
		return "different";
	}
}

function strictEquality(left, right) {
	if (!!(left === right)) return;
	return "different";
}

function inequality(left, right) {
	if (!!(left != right)) {
		1;
	} else {
		return "equal";
	}
}

function strictInequality(left, right) {
	if (!!(left !== right)) return;
	return "equal";
}

let updates = 0;

function counted(left, right) {
	if (!!(left == right)) {
		updates++;
	} else {
		return "kept";
	}
}

function ordering(left, right) {
	if (!!(left < right)) return;
	return "not less";
}

function sum(left, right) {
	if (!!(left + right)) return;
	return "zero";
}

function stored(left, right) {
	const same = !!(left === right);
	if (same) return;
	return "different";
}

function storedSum(left, right) {
	const nonZero = !!(left + right);
	if (nonZero) return;
	return "zero";
}

function storedValue(left, right) {
	const same = !!(left === right);
	return !same;
}

function storedNegation(left, right) {
	const different = !(left == right);
	if (different) {
		updates++;
	} else {
		return "same";
	}
}

function truth(value) {
	if (!!value) return;
	return "falsy";
}

console.log(equality(1, 2), equality(1, 1));
console.log(strictEquality(1, 2), strictEquality(1, 1));
console.log(inequality(1, 2), inequality(1, 1));
console.log(strictInequality(1, 2), strictInequality(1, 1));
console.log(counted(1, 2), counted(1, 1), updates);
console.log(ordering(1, 2), ordering(2, 1), ordering(NaN, 1));
console.log(sum(1, 2), sum(1, -1));
console.log(stored(1, 2), stored(1, 1));
console.log(storedSum(1, 2), storedSum(1, -1));
console.log(storedValue(1, 2), storedValue(1, 1));
console.log(storedNegation(1, 2), storedNegation(1, 1), updates);
console.log(truth(1), truth(0));

```
