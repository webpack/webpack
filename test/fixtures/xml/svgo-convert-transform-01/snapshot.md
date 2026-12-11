## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,50|46,47|50,51]" attr[52,58|60,63|59,60|63,64]" open[0,65|1,4] text[65,70] attr[76,81|83,85|82,83|85,86]" attr[87,93|95,97|94,95|97,98]" attr[99,108|110,156|109,110|156,157]" open[70,159|71,75|157,158]/ text[159,164] attr[170,175|177,179|176,177|179,180]" attr[181,187|189,191|188,189|191,192]" attr[193,202|204,287|203,204|287,288]" open[164,290|165,169|288,289]/ text[290,295] attr[301,306|308,310|307,308|310,311]" attr[312,318|320,322|319,320|322,323]" attr[324,333|335,386|334,335|386,387]" open[295,389|296,300|387,388]/ text[389,394] attr[400,405|407,409|406,407|409,410]" attr[411,417|419,421|418,419|421,422]" attr[423,432|434,489|433,434|489,490]" open[394,492|395,399|490,491]/ text[492,497] attr[503,508|510,512|509,510|512,513]" attr[514,520|522,524|521,522|524,525]" attr[526,535|537,593|536,537|593,594]" open[497,596|498,502|594,595]/ text[596,601] attr[607,612|614,616|613,614|616,617]" attr[618,624|626,628|625,626|628,629]" attr[630,639|641,701|640,641|701,702]" open[601,704|602,606|702,703]/ text[704,709] attr[715,720|722,724|721,722|724,725]" attr[726,732|734,736|733,734|736,737]" attr[738,747|749,768|748,749|768,769]" open[709,771|710,714|769,770]/ text[771,776] attr[782,787|789,791|788,789|791,792]" attr[793,799|801,803|800,801|803,804]" attr[805,814|816,858|815,816|858,859]" open[776,861|777,781|859,860]/ text[861,866] attr[872,877|879,881|878,879|881,882]" attr[883,889|891,893|890,891|893,894]" attr[895,904|906,990|905,906|990,991]" open[866,993|867,871|991,992]/ text[993,998] attr[1004,1009|1011,1013|1010,1011|1013,1014]" attr[1015,1021|1023,1025|1022,1023|1025,1026]" attr[1027,1036|1038,1058|1037,1038|1058,1059]" open[998,1061|999,1003|1059,1060]/ text[1061,1066] attr[1072,1077|1079,1081|1078,1079|1081,1082]" attr[1083,1089|1091,1093|1090,1091|1093,1094]" attr[1095,1104|1106,1126|1105,1106|1126,1127]" open[1066,1129|1067,1071|1127,1128]/ text[1129,1134] attr[1140,1145|1147,1149|1146,1147|1149,1150]" attr[1151,1157|1159,1161|1158,1159|1161,1162]" attr[1163,1172|1174,1193|1173,1174|1193,1194]" open[1134,1196|1135,1139|1194,1195]/ text[1196,1201] attr[1207,1212|1214,1216|1213,1214|1216,1217]" attr[1218,1224|1226,1228|1225,1226|1228,1229]" attr[1230,1239|1241,1260|1240,1241|1260,1261]" open[1201,1263|1202,1206|1261,1262]/ text[1263,1268] attr[1274,1279|1281,1283|1280,1281|1283,1284]" attr[1285,1291|1293,1295|1292,1293|1295,1296]" attr[1297,1306|1308,1346|1307,1308|1346,1347]" open[1268,1349|1269,1273|1347,1348]/ text[1349,1354] attr[1360,1365|1367,1369|1366,1367|1369,1370]" attr[1371,1377|1379,1381|1378,1379|1381,1382]" attr[1383,1392|1394,1430|1393,1394|1430,1431]" open[1354,1433|1355,1359|1431,1432]/ text[1433,1438] attr[1444,1449|1451,1453|1450,1451|1453,1454]" attr[1455,1461|1463,1465|1462,1463|1465,1466]" attr[1467,1476|1478,1516|1477,1478|1516,1517]" open[1438,1519|1439,1443|1517,1518]/ text[1519,1524] attr[1530,1535|1537,1539|1536,1537|1539,1540]" attr[1541,1547|1549,1551|1548,1549|1551,1552]" attr[1553,1562|1564,1600|1563,1564|1600,1601]" open[1524,1603|1525,1529|1601,1602]/ text[1603,1608] attr[1614,1619|1621,1623|1620,1621|1623,1624]" attr[1625,1631|1633,1635|1632,1633|1635,1636]" attr[1637,1646|1648,1684|1647,1648|1684,1685]" open[1608,1687|1609,1613|1685,1686]/ text[1687,1688] close[1688,1694|1690,1693] text[1694,1695] end=1695
```

## parses: tree

```
Document[0,1695]
  childNodes: Element[0,1694] name="svg" name[1,4] content[65,1688] startTag[0,65] endTag[1688,1694]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,51] name="width" value="300" name[40,45] value[47,50]
    attributes[2]: Attribute[52,64] name="height" value="300" name[52,58] value[60,63]
    childNodes[0]: Text[65,70] value="\n    "
    childNodes[1]: Element[70,159] name="rect" selfClosing name[71,75] content[159,159] startTag[70,159]
      attributes[0]: Attribute[76,86] name="width" value="10" name[76,81] value[83,85]
      attributes[1]: Attribute[87,98] name="height" value="20" name[87,93] value[95,97]
      attributes[2]: Attribute[99,157] name="transform" value="matrix(0.707 -0.707 0.707 0.707 255.03 111.21)" name[99,108] value[110,156]
    childNodes[2]: Text[159,164] value="\n    "
    childNodes[3]: Element[164,290] name="rect" selfClosing name[165,169] content[290,290] startTag[164,290]
      attributes[0]: Attribute[170,180] name="width" value="10" name[170,175] value[177,179]
      attributes[1]: Attribute[181,192] name="height" value="20" name[181,187] value[189,191]
      attributes[2]: Attribute[193,288] name="transform" value="matrix(1 0 0 1 50 90),matrix(0.707 -0.707 0.707 0.707 0 0) ,matrix(1 0 0 1 130 160)" name[193,202] value[204,287]
    childNodes[4]: Text[290,295] value="\n    "
    childNodes[5]: Element[295,389] name="rect" selfClosing name[296,300] content[389,389] startTag[295,389]
      attributes[0]: Attribute[301,311] name="width" value="10" name[301,306] value[308,310]
      attributes[1]: Attribute[312,323] name="height" value="20" name[312,318] value[320,322]
      attributes[2]: Attribute[324,387] name="transform" value="translate(50 90) , rotate(-45)   translate(130 160)" name[324,333] value[335,386]
    childNodes[6]: Text[389,394] value="\n    "
    childNodes[7]: Element[394,492] name="rect" selfClosing name[395,399] content[492,492] startTag[394,492]
      attributes[0]: Attribute[400,410] name="width" value="10" name[400,405] value[407,409]
      attributes[1]: Attribute[411,422] name="height" value="20" name[411,417] value[419,421]
      attributes[2]: Attribute[423,490] name="transform" value="matrix(0.707 -0.707 0.707 0.707 255.03 111.21) scale(2)" name[423,432] value[434,489]
    childNodes[8]: Text[492,497] value="\n    "
    childNodes[9]: Element[497,596] name="rect" selfClosing name[498,502] content[596,596] startTag[497,596]
      attributes[0]: Attribute[503,513] name="width" value="10" name[503,508] value[510,512]
      attributes[1]: Attribute[514,525] name="height" value="20" name[514,520] value[522,524]
      attributes[2]: Attribute[526,594] name="transform" value="matrix(0.707 -0.707 0.707 0.707 255.03 111.21) skewX(45)" name[526,535] value[537,593]
    childNodes[10]: Text[596,601] value="\n    "
    childNodes[11]: Element[601,704] name="rect" selfClosing name[602,606] content[704,704] startTag[601,704]
      attributes[0]: Attribute[607,617] name="width" value="10" name[607,612] value[614,616]
      attributes[1]: Attribute[618,629] name="height" value="20" name[618,624] value[626,628]
      attributes[2]: Attribute[630,702] name="transform" value="matrix( 0.707 -0.707 0.707 0.707 255.03 111.21 ) skewY( 45 )" name[630,639] value[641,701]
    childNodes[12]: Text[704,709] value="\n    "
    childNodes[13]: Element[709,771] name="rect" selfClosing name[710,714] content[771,771] startTag[709,771]
      attributes[0]: Attribute[715,725] name="width" value="10" name[715,720] value[722,724]
      attributes[1]: Attribute[726,737] name="height" value="20" name[726,732] value[734,736]
      attributes[2]: Attribute[738,769] name="transform" value="matrix(1 0 1 1 0 0)" name[738,747] value[749,768]
    childNodes[14]: Text[771,776] value="\n    "
    childNodes[15]: Element[776,861] name="rect" selfClosing name[777,781] content[861,861] startTag[776,861]
      attributes[0]: Attribute[782,792] name="width" value="10" name[782,787] value[789,791]
      attributes[1]: Attribute[793,804] name="height" value="20" name[793,799] value[801,803]
      attributes[2]: Attribute[805,859] name="transform" value="matrix(1.25,0,0,-1.25,0,56.26) scale(1,-1)" name[805,814] value[816,858]
    childNodes[16]: Text[861,866] value="\n    "
    childNodes[17]: Element[866,993] name="rect" selfClosing name[867,871] content[993,993] startTag[866,993]
      attributes[0]: Attribute[872,882] name="width" value="10" name[872,877] value[879,881]
      attributes[1]: Attribute[883,894] name="height" value="20" name[883,889] value[891,893]
      attributes[2]: Attribute[895,991] name="transform" value="matrix(1.25,0,0,-1.25,0,56.26) matrix(0.1325312,0,0,-0.1325312,-31.207631,89.011662)" name[895,904] value[906,990]
    childNodes[18]: Text[993,998] value="\n    "
    childNodes[19]: Element[998,1061] name="rect" selfClosing name[999,1003] content[1061,1061] startTag[998,1061]
      attributes[0]: Attribute[1004,1014] name="width" value="10" name[1004,1009] value[1011,1013]
      attributes[1]: Attribute[1015,1026] name="height" value="20" name[1015,1021] value[1023,1025]
      attributes[2]: Attribute[1027,1059] name="transform" value="matrix(1 0 0 -1 0 0)" name[1027,1036] value[1038,1058]
    childNodes[20]: Text[1061,1066] value="\n    "
    childNodes[21]: Element[1066,1129] name="rect" selfClosing name[1067,1071] content[1129,1129] startTag[1066,1129]
      attributes[0]: Attribute[1072,1082] name="width" value="10" name[1072,1077] value[1079,1081]
      attributes[1]: Attribute[1083,1094] name="height" value="20" name[1083,1089] value[1091,1093]
      attributes[2]: Attribute[1095,1127] name="transform" value="matrix(-1 0 0 1 0 0)" name[1095,1104] value[1106,1126]
    childNodes[22]: Text[1129,1134] value="\n    "
    childNodes[23]: Element[1134,1196] name="rect" selfClosing name[1135,1139] content[1196,1196] startTag[1134,1196]
      attributes[0]: Attribute[1140,1150] name="width" value="10" name[1140,1145] value[1147,1149]
      attributes[1]: Attribute[1151,1162] name="height" value="20" name[1151,1157] value[1159,1161]
      attributes[2]: Attribute[1163,1194] name="transform" value="matrix(0 1-1 0 0 0)" name[1163,1172] value[1174,1193]
    childNodes[24]: Text[1196,1201] value="\n    "
    childNodes[25]: Element[1201,1263] name="rect" selfClosing name[1202,1206] content[1263,1263] startTag[1201,1263]
      attributes[0]: Attribute[1207,1217] name="width" value="10" name[1207,1212] value[1214,1216]
      attributes[1]: Attribute[1218,1229] name="height" value="20" name[1218,1224] value[1226,1228]
      attributes[2]: Attribute[1230,1261] name="transform" value="matrix(0-1 1 0 0 0)" name[1230,1239] value[1241,1260]
    childNodes[26]: Text[1263,1268] value="\n    "
    childNodes[27]: Element[1268,1349] name="rect" selfClosing name[1269,1273] content[1349,1349] startTag[1268,1349]
      attributes[0]: Attribute[1274,1284] name="width" value="10" name[1274,1279] value[1281,1283]
      attributes[1]: Attribute[1285,1296] name="height" value="20" name[1285,1291] value[1293,1295]
      attributes[2]: Attribute[1297,1347] name="transform" value="matrix(0.707 -0.707 -0.707 -0.707 0 0)" name[1297,1306] value[1308,1346]
    childNodes[28]: Text[1349,1354] value="\n    "
    childNodes[29]: Element[1354,1433] name="rect" selfClosing name[1355,1359] content[1433,1433] startTag[1354,1433]
      attributes[0]: Attribute[1360,1370] name="width" value="10" name[1360,1365] value[1367,1369]
      attributes[1]: Attribute[1371,1382] name="height" value="20" name[1371,1377] value[1379,1381]
      attributes[2]: Attribute[1383,1431] name="transform" value="matrix(-0.707 0.707 0.707 0.707 0 0)" name[1383,1392] value[1394,1430]
    childNodes[30]: Text[1433,1438] value="\n    "
    childNodes[31]: Element[1438,1519] name="rect" selfClosing name[1439,1443] content[1519,1519] startTag[1438,1519]
      attributes[0]: Attribute[1444,1454] name="width" value="10" name[1444,1449] value[1451,1453]
      attributes[1]: Attribute[1455,1466] name="height" value="20" name[1455,1461] value[1463,1465]
      attributes[2]: Attribute[1467,1517] name="transform" value="matrix(-0.707 0.707 -0.707 -0.707 0 0)" name[1467,1476] value[1478,1516]
    childNodes[32]: Text[1519,1524] value="\n    "
    childNodes[33]: Element[1524,1603] name="rect" selfClosing name[1525,1529] content[1603,1603] startTag[1524,1603]
      attributes[0]: Attribute[1530,1540] name="width" value="10" name[1530,1535] value[1537,1539]
      attributes[1]: Attribute[1541,1552] name="height" value="20" name[1541,1547] value[1549,1551]
      attributes[2]: Attribute[1553,1601] name="transform" value="matrix(0.707 0.707 -0.707 0.707 0 0)" name[1553,1562] value[1564,1600]
    childNodes[34]: Text[1603,1608] value="\n    "
    childNodes[35]: Element[1608,1687] name="rect" selfClosing name[1609,1613] content[1687,1687] startTag[1608,1687]
      attributes[0]: Attribute[1614,1624] name="width" value="10" name[1614,1619] value[1621,1623]
      attributes[1]: Attribute[1625,1636] name="height" value="20" name[1625,1631] value[1633,1635]
      attributes[2]: Attribute[1637,1685] name="transform" value="matrix(.647 -.647 -.6443 -.6443 0 0)" name[1637,1646] value[1648,1684]
    childNodes[36]: Text[1687,1688] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300">
    <rect
  width="10" height="20"
  transform="matrix(0.707 -0.707 0.707 0.707 255.03 111.21)"
/>
    <rect
  width="10" height="20"
  transform="matrix(1 0 0 1 50 90),matrix(0.707 -0.707 0.707 0.707 0 0) ,matrix(1 0 0 1 130 160)"
/>
    <rect
  width="10" height="20"
  transform="translate(50 90) , rotate(-45)   translate(130 160)"
/>
    <rect
  width="10" height="20"
  transform="matrix(0.707 -0.707 0.707 0.707 255.03 111.21) scale(2)"
/>
    <rect
  width="10" height="20"
  transform="matrix(0.707 -0.707 0.707 0.707 255.03 111.21) skewX(45)"
/>
    <rect
  width="10" height="20"
  transform="matrix( 0.707 -0.707 0.707 0.707 255.03 111.21 ) skewY( 45 )"
/>
    <rect width="10" height="20" transform="matrix(1 0 1 1 0 0)"/>
    <rect
  width="10" height="20" transform="matrix(1.25,0,0,-1.25,0,56.26) scale(1,-1)"
/>
    <rect
  width="10" height="20"
  transform="matrix(1.25,0,0,-1.25,0,56.26) matrix(0.1325312,0,0,-0.1325312,-31.207631,89.011662)"
/>
    <rect width="10" height="20" transform="matrix(1 0 0 -1 0 0)"/>
    <rect width="10" height="20" transform="matrix(-1 0 0 1 0 0)"/>
    <rect width="10" height="20" transform="matrix(0 1-1 0 0 0)"/>
    <rect width="10" height="20" transform="matrix(0-1 1 0 0 0)"/>
    <rect
  width="10" height="20" transform="matrix(0.707 -0.707 -0.707 -0.707 0 0)"
/>
    <rect width="10" height="20" transform="matrix(-0.707 0.707 0.707 0.707 0 0)"/>
    <rect
  width="10" height="20" transform="matrix(-0.707 0.707 -0.707 -0.707 0 0)"
/>
    <rect width="10" height="20" transform="matrix(0.707 0.707 -0.707 0.707 0 0)"/>
    <rect width="10" height="20" transform="matrix(.647 -.647 -.6443 -.6443 0 0)"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"convertSvgShapes":true,"sortAttributes":true}: code

```
<svg height="300" width="300" xmlns="http://www.w3.org/2000/svg"><path d="M0 0H10V20H0" transform="matrix(.707 -.707 .707 .707 255.03 111.21)"/><path d="M0 0H10V20H0" transform="translate(50 90) matrix(.707 -.707 .707 .707 0 0) translate(130 160)"/><path d="M0 0H10V20H0" transform="translate(50 90) rotate(-45) translate(130 160)"/><path d="M0 0H10V20H0" transform="matrix(.707 -.707 .707 .707 255.03 111.21) scale(2)"/><path d="M0 0H10V20H0" transform="matrix(.707 -.707 .707 .707 255.03 111.21) skewX(45)"/><path d="M0 0H10V20H0" transform="matrix(.707 -.707 .707 .707 255.03 111.21) skewY(45)"/><path d="M0 0H10V20H0" transform="matrix(1 0 1 1 0 0)"/><path d="M0 0H10V20H0" transform="matrix(1.25,0,0,-1.25,0,56.26) scale(1,-1)"/><path d="M0 0H10V20H0" transform="matrix(1.25 0 0 -1.25 0 56.26) matrix(.1325312 0 0 -.1325312 -31.207631 89.011662)"/><path d="M0 0H10V20H0" transform="scale(1 -1)"/><path d="M0 0H10V20H0" transform="scale(-1 1)"/><path d="M0 0H10V20H0" transform="matrix(0 1-1 0 0 0)"/><path d="M0 0H10V20H0" transform="matrix(0-1 1 0 0 0)"/><path d="M0 0H10V20H0" transform="matrix(.707 -.707 -.707 -.707 0 0)"/><path d="M0 0H10V20H0" transform="matrix(-.707 .707 .707 .707 0 0)"/><path d="M0 0H10V20H0" transform="matrix(-.707 .707 -.707 -.707 0 0)"/><path d="M0 0H10V20H0" transform="matrix(.707 .707 -.707 .707 0 0)"/><path d="M0 0H10V20H0" transform="matrix(.647 -.647 -.6443 -.6443 0 0)"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300">
    <rect width="10" height="20" transform="matrix(0.707 -0.707 0.707 0.707 255.03 111.21)"/>
    <rect width="10" height="20" transform="matrix(1 0 0 1 50 90),matrix(0.707 -0.707 0.707 0.707 0 0) ,matrix(1 0 0 1 130 160)"/>
    <rect width="10" height="20" transform="translate(50 90) , rotate(-45)   translate(130 160)"/>
    <rect width="10" height="20" transform="matrix(0.707 -0.707 0.707 0.707 255.03 111.21) scale(2)"/>
    <rect width="10" height="20" transform="matrix(0.707 -0.707 0.707 0.707 255.03 111.21) skewX(45)"/>
    <rect width="10" height="20" transform="matrix( 0.707 -0.707 0.707 0.707 255.03 111.21 ) skewY( 45 )"/>
    <rect width="10" height="20" transform="matrix(1 0 1 1 0 0)"/>
    <rect width="10" height="20" transform="matrix(1.25,0,0,-1.25,0,56.26) scale(1,-1)"/>
    <rect width="10" height="20" transform="matrix(1.25,0,0,-1.25,0,56.26) matrix(0.1325312,0,0,-0.1325312,-31.207631,89.011662)"/>
    <rect width="10" height="20" transform="matrix(1 0 0 -1 0 0)"/>
    <rect width="10" height="20" transform="matrix(-1 0 0 1 0 0)"/>
    <rect width="10" height="20" transform="matrix(0 1-1 0 0 0)"/>
    <rect width="10" height="20" transform="matrix(0-1 1 0 0 0)"/>
    <rect width="10" height="20" transform="matrix(0.707 -0.707 -0.707 -0.707 0 0)"/>
    <rect width="10" height="20" transform="matrix(-0.707 0.707 0.707 0.707 0 0)"/>
    <rect width="10" height="20" transform="matrix(-0.707 0.707 -0.707 -0.707 0 0)"/>
    <rect width="10" height="20" transform="matrix(0.707 0.707 -0.707 0.707 0 0)"/>
    <rect width="10" height="20" transform="matrix(.647 -.647 -.6443 -.6443 0 0)"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300">
    <rect width="10" height="20" transform="matrix(0.707 -0.707 0.707 0.707 255.03 111.21)"/>
    <rect width="10" height="20" transform="matrix(1 0 0 1 50 90),matrix(0.707 -0.707 0.707 0.707 0 0) ,matrix(1 0 0 1 130 160)"/>
    <rect width="10" height="20" transform="translate(50 90) , rotate(-45)   translate(130 160)"/>
    <rect width="10" height="20" transform="matrix(0.707 -0.707 0.707 0.707 255.03 111.21) scale(2)"/>
    <rect width="10" height="20" transform="matrix(0.707 -0.707 0.707 0.707 255.03 111.21) skewX(45)"/>
    <rect width="10" height="20" transform="matrix( 0.707 -0.707 0.707 0.707 255.03 111.21 ) skewY( 45 )"/>
    <rect width="10" height="20" transform="matrix(1 0 1 1 0 0)"/>
    <rect width="10" height="20" transform="matrix(1.25,0,0,-1.25,0,56.26) scale(1,-1)"/>
    <rect width="10" height="20" transform="matrix(1.25,0,0,-1.25,0,56.26) matrix(0.1325312,0,0,-0.1325312,-31.207631,89.011662)"/>
    <rect width="10" height="20" transform="matrix(1 0 0 -1 0 0)"/>
    <rect width="10" height="20" transform="matrix(-1 0 0 1 0 0)"/>
    <rect width="10" height="20" transform="matrix(0 1-1 0 0 0)"/>
    <rect width="10" height="20" transform="matrix(0-1 1 0 0 0)"/>
    <rect width="10" height="20" transform="matrix(0.707 -0.707 -0.707 -0.707 0 0)"/>
    <rect width="10" height="20" transform="matrix(-0.707 0.707 0.707 0.707 0 0)"/>
    <rect width="10" height="20" transform="matrix(-0.707 0.707 -0.707 -0.707 0 0)"/>
    <rect width="10" height="20" transform="matrix(0.707 0.707 -0.707 0.707 0 0)"/>
    <rect width="10" height="20" transform="matrix(.647 -.647 -.6443 -.6443 0 0)"/>
</svg>

```
