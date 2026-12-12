## tokenizes: tokens

```
attr[8,13|-1,-1] open[0,14|1,7] close[14,23|16,22] text[23,24] attr[32,37|39,39|38,39|39,40]" open[24,41|25,31] close[41,50|43,49] text[50,51] attr[59,64|66,69|65,66|69,70]" open[51,71|52,58] close[71,80|73,79] text[80,81] attr[89,94|96,99|95,96|99,100]" open[81,101|82,88] close[101,110|103,109] text[110,111] attr[119,124|126,137|125,126|137,138]" open[111,139|112,118] close[139,148|141,147] text[148,149] attr[157,162|164,173|163,164|173,174]" open[149,175|150,156] close[175,184|177,183] text[184,185] attr[193,198|200,223|199,200|223,224]" open[185,225|186,192] close[225,234|227,233] text[234,235] attr[243,248|250,275|249,250|275,276]" open[235,277|236,242] close[277,286|279,285] text[286,287] attr[295,300|302,350|301,302|350,351]" open[287,352|288,294] close[352,361|354,360] text[361,362] attr[370,375|377,422|376,377|422,423]" open[362,424|363,369] close[424,433|426,432] text[433,434] attr[442,447|449,494|448,449|494,495]" open[434,496|435,441] close[496,505|498,504] text[505,506] attr[514,519|521,751|520,521|751,752]" open[506,753|507,513] close[753,762|755,761] text[762,763] attr[771,776|778,865|777,778|865,866]" open[763,867|764,770] close[867,876|869,875] text[876,877] attr[885,890|892,1053|891,892|1053,1054]" open[877,1055|878,884] close[1055,1064|1057,1063] text[1064,1066] comment[1066,1086|1070,1083|1066,1070]<!-- text[1086,1087] attr[1095,1100|1102,1167|1101,1102|1167,1168]" open[1087,1169|1088,1094] close[1169,1178|1171,1177] text[1178,1179] attr[1187,1192|1194,1225|1193,1194|1225,1226]" open[1179,1227|1180,1186] close[1227,1236|1229,1235] text[1236,1238] comment[1238,1257|1242,1254|1238,1242]<!-- text[1257,1258] attr[1266,1271|1273,1316|1272,1273|1316,1317]" open[1258,1318|1259,1265] close[1318,1327|1320,1326] text[1327,1329] comment[1329,1348|1333,1345|1329,1333]<!-- text[1348,1349] attr[1357,1362|1364,1383|1363,1364|1383,1384]" open[1349,1385|1350,1356] close[1385,1394|1387,1393] text[1394,1395] attr[1403,1408|1410,1464|1409,1410|1464,1465]" open[1395,1466|1396,1402] close[1466,1475|1468,1474] text[1475,1477] comment[1477,1495|1481,1492|1477,1481]<!-- text[1495,1496] attr[1499,1504|1506,1558|1505,1506|1558,1559]" open[1496,1560|1497,1498] close[1560,1564|1562,1563] text[1564,1565] end=1565
```

## parses: tree

```
Document[0,1565]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,23] name="iframe" name[1,7] content[14,14] startTag[0,14] endTag[14,23]
        attributes: Attribute[8,13] name="allow" name[8,13]
      childNodes[1]: Text[23,24] value="\n"
      childNodes[2]: Element[24,50] name="iframe" name[25,31] content[41,41] startTag[24,41] endTag[41,50]
        attributes: Attribute[32,40] name="allow" name[32,37] value[39,39]
      childNodes[3]: Text[50,51] value="\n"
      childNodes[4]: Element[51,80] name="iframe" name[52,58] content[71,71] startTag[51,71] endTag[71,80]
        attributes: Attribute[59,70] name="allow" value="   " name[59,64] value[66,69]
      childNodes[5]: Text[80,81] value="\n"
      childNodes[6]: Element[81,110] name="iframe" name[82,88] content[101,101] startTag[81,101] endTag[101,110]
        attributes: Attribute[89,100] name="allow" value=" ; " name[89,94] value[96,99]
      childNodes[7]: Text[110,111] value="\n"
      childNodes[8]: Element[111,148] name="iframe" name[112,118] content[139,139] startTag[111,139] endTag[139,148]
        attributes: Attribute[119,138] name="allow" value=" ;   ;   ; " name[119,124] value[126,137]
      childNodes[9]: Text[148,149] value="\n"
      childNodes[10]: Element[149,184] name="iframe" name[150,156] content[175,175] startTag[149,175] endTag[175,184]
        attributes: Attribute[157,174] name="allow" value="   camera" name[157,162] value[164,173]
      childNodes[11]: Text[184,185] value="\n"
      childNodes[12]: Element[185,234] name="iframe" name[186,192] content[225,225] startTag[185,225] endTag[225,234]
        attributes: Attribute[193,224] name="allow" value="payment;    usb; serial" name[193,198] value[200,223]
      childNodes[13]: Text[234,235] value="\n"
      childNodes[14]: Element[235,286] name="iframe" name[236,242] content[277,277] startTag[235,277] endTag[277,286]
        attributes: Attribute[243,276] name="allow" value="   camera;; microphone;;;" name[243,248] value[250,275]
      childNodes[15]: Text[286,287] value="\n"
      childNodes[16]: Element[287,361] name="iframe" name[288,294] content[352,352] startTag[287,352] endTag[352,361]
        attributes: Attribute[295,351] name="allow" value="   camera 'self';    ambient-light-sensor 'self'" name[295,300] value[302,350]
      childNodes[17]: Text[361,362] value="\n"
      childNodes[18]: Element[362,433] name="iframe" name[363,369] content[424,424] startTag[362,424] endTag[424,433]
        attributes: Attribute[370,423] name="allow" value="   camera 'self'; ambient-light-sensor 'self'" name[370,375] value[377,422]
      childNodes[19]: Text[433,434] value="\n"
      childNodes[20]: Element[434,505] name="iframe" name[435,441] content[496,496] startTag[434,496] endTag[496,505]
        attributes: Attribute[442,495] name="allow" value="   camera\n'self';\nambient-light-sensor 'self'" name[442,447] value[449,494]
      childNodes[21]: Text[505,506] value="\n"
      childNodes[22]: Element[506,762] name="iframe" name[507,513] content[753,753] startTag[506,753] endTag[753,762]
        attributes: Attribute[514,752] name="allow" value="camera https://very-long-subdomain.very-long-domain-name.example.com https://another-very-long-subdomain.another-very-long-domain.example.org; microphone https://extremely-long-subdomain-name.extremely-long-domain-name.example.net" name[514,519] value[521,751]
      childNodes[23]: Text[762,763] value="\n"
      childNodes[24]: Element[763,876] name="iframe" name[764,770] content[867,867] startTag[763,867] endTag[867,876]
        attributes: Attribute[771,866] name="allow" value="camera https://sub-domain.example.com:8080/path?query=value#fragment; microphone 'self'" name[771,776] value[778,865]
      childNodes[25]: Text[876,877] value="\n"
      childNodes[26]: Element[877,1064] name="iframe" name[878,884] content[1055,1055] startTag[877,1055] endTag[1055,1064]
        attributes: Attribute[885,1054] name="allow" value="camera https://subdomain1.example.com https://subdomain2.example.com https://subdomain3.example.com https://subdomain4.example.com https://subdomain5.example.com" name[885,890] value[892,1053]
      childNodes[27]: Text[1064,1066] value="\n\n"
      childNodes[28]: Comment[1066,1086] value=" Uppper case "
      childNodes[29]: Text[1086,1087] value="\n"
      childNodes[30]: Element[1087,1178] name="iframe" name[1088,1094] content[1169,1169] startTag[1087,1169] endTag[1169,1178]
        attributes: Attribute[1095,1168] name="allow" value="CAMERA 'self'; MICROPHONE 'none'; GEOlocation https://example.com" name[1095,1100] value[1102,1167]
      childNodes[31]: Text[1178,1179] value="\n"
      childNodes[32]: Element[1179,1236] name="iframe" name[1180,1186] content[1227,1227] startTag[1179,1227] endTag[1227,1236]
        attributes: Attribute[1187,1226] name="allow" value="CAMERA 'self'; UNKOWN-DIRECTIVE" name[1187,1192] value[1194,1225]
      childNodes[33]: Text[1236,1238] value="\n\n"
      childNodes[34]: Comment[1238,1257] value=" Duplicated "
      childNodes[35]: Text[1257,1258] value="\n"
      childNodes[36]: Element[1258,1327] name="iframe" name[1259,1265] content[1318,1318] startTag[1258,1318] endTag[1318,1327]
        attributes: Attribute[1266,1317] name="allow" value="camera 'none'; camera 'self'; CAMERA 'self'" name[1266,1271] value[1273,1316]
      childNodes[37]: Text[1327,1329] value="\n\n"
      childNodes[38]: Comment[1329,1348] value=" None ASCII "
      childNodes[39]: Text[1348,1349] value="\n"
      childNodes[40]: Element[1349,1394] name="iframe" name[1350,1356] content[1385,1385] startTag[1349,1385] endTag[1385,1394]
        attributes: Attribute[1357,1384] name="allow" value="   中文-dirctive-name" name[1357,1362] value[1364,1383]
      childNodes[41]: Text[1394,1395] value="\n"
      childNodes[42]: Element[1395,1475] name="iframe" name[1396,1402] content[1466,1466] startTag[1395,1466] endTag[1466,1475]
        attributes: Attribute[1403,1465] name="allow" value=" 中文-dirctive-name   'self'  ;   microphone   中文-origin" name[1403,1408] value[1410,1464]
      childNodes[43]: Text[1475,1477] value="\n\n"
      childNodes[44]: Comment[1477,1495] value=" Not iframe"
      childNodes[45]: Text[1495,1496] value="\n"
      childNodes[46]: Element[1496,1564] name="a" name[1497,1498] content[1560,1560] startTag[1496,1560] endTag[1560,1564]
        attributes: Attribute[1499,1559] name="allow" value="\n        camera 'self';\nambient-light-sensor 'self'\n" name[1499,1504] value[1506,1558]
      childNodes[47]: Text[1564,1565] value="\n"
```

## parses: errors

```
warning[0,14]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<iframe allow></iframe>
<iframe allow=""></iframe>
<iframe allow="   "></iframe>
<iframe allow=" ; "></iframe>
<iframe allow=" ;   ;   ; "></iframe>
<iframe allow="   camera"></iframe>
<iframe allow="payment;    usb; serial"></iframe>
<iframe allow="   camera;; microphone;;;"></iframe>
<iframe allow="   camera 'self';    ambient-light-sensor 'self'"></iframe>
<iframe allow="   camera 'self'; ambient-light-sensor 'self'"></iframe>
<iframe allow="   camera
'self';
ambient-light-sensor 'self'"></iframe>
<iframe
  allow="camera https://very-long-subdomain.very-long-domain-name.example.com https://another-very-long-subdomain.another-very-long-domain.example.org; microphone https://extremely-long-subdomain-name.extremely-long-domain-name.example.net"
></iframe>
<iframe
  allow="camera https://sub-domain.example.com:8080/path?query=value#fragment; microphone 'self'"
></iframe>
<iframe
  allow="camera https://subdomain1.example.com https://subdomain2.example.com https://subdomain3.example.com https://subdomain4.example.com https://subdomain5.example.com"
></iframe>

<!-- Uppper case -->
<iframe
  allow="CAMERA 'self'; MICROPHONE 'none'; GEOlocation https://example.com"
></iframe>
<iframe allow="CAMERA 'self'; UNKOWN-DIRECTIVE"></iframe>

<!-- Duplicated -->
<iframe allow="camera 'none'; camera 'self'; CAMERA 'self'"></iframe>

<!-- None ASCII -->
<iframe allow="   中文-dirctive-name"></iframe>
<iframe allow=" 中文-dirctive-name   'self'  ;   microphone   中文-origin"></iframe>

<!-- Not iframe-->
<a allow="
        camera 'self';
ambient-light-sensor 'self'
"></a>

```

## prints {"mode":"minify"}: code

```
<iframe allow></iframe>
<iframe allow></iframe>
<iframe allow="   "></iframe>
<iframe allow=" ; "></iframe>
<iframe allow=" ;   ;   ; "></iframe>
<iframe allow="   camera"></iframe>
<iframe allow="payment;    usb; serial"></iframe>
<iframe allow="   camera;; microphone;;;"></iframe>
<iframe allow="   camera 'self';    ambient-light-sensor 'self'"></iframe>
<iframe allow="   camera 'self'; ambient-light-sensor 'self'"></iframe>
<iframe allow="   camera
'self';
ambient-light-sensor 'self'"></iframe>
<iframe allow="camera https://very-long-subdomain.very-long-domain-name.example.com https://another-very-long-subdomain.another-very-long-domain.example.org; microphone https://extremely-long-subdomain-name.extremely-long-domain-name.example.net"></iframe>
<iframe allow="camera https://sub-domain.example.com:8080/path?query=value#fragment; microphone 'self'"></iframe>
<iframe allow="camera https://subdomain1.example.com https://subdomain2.example.com https://subdomain3.example.com https://subdomain4.example.com https://subdomain5.example.com"></iframe>


<iframe allow="CAMERA 'self'; MICROPHONE 'none'; GEOlocation https://example.com"></iframe>
<iframe allow="CAMERA 'self'; UNKOWN-DIRECTIVE"></iframe>


<iframe allow="camera 'none'; camera 'self'; CAMERA 'self'"></iframe>


<iframe allow="   中文-dirctive-name"></iframe>
<iframe allow=" 中文-dirctive-name   'self'  ;   microphone   中文-origin"></iframe>


<a allow="
        camera 'self';
ambient-light-sensor 'self'
"></a>

```

## prints {"mode":"copy"}: code

```
<iframe allow></iframe>
<iframe allow=""></iframe>
<iframe allow="   "></iframe>
<iframe allow=" ; "></iframe>
<iframe allow=" ;   ;   ; "></iframe>
<iframe allow="   camera"></iframe>
<iframe allow="payment;    usb; serial"></iframe>
<iframe allow="   camera;; microphone;;;"></iframe>
<iframe allow="   camera 'self';    ambient-light-sensor 'self'"></iframe>
<iframe allow="   camera 'self'; ambient-light-sensor 'self'"></iframe>
<iframe allow="   camera
'self';
ambient-light-sensor 'self'"></iframe>
<iframe allow="camera https://very-long-subdomain.very-long-domain-name.example.com https://another-very-long-subdomain.another-very-long-domain.example.org; microphone https://extremely-long-subdomain-name.extremely-long-domain-name.example.net"></iframe>
<iframe allow="camera https://sub-domain.example.com:8080/path?query=value#fragment; microphone 'self'"></iframe>
<iframe allow="camera https://subdomain1.example.com https://subdomain2.example.com https://subdomain3.example.com https://subdomain4.example.com https://subdomain5.example.com"></iframe>

<!-- Uppper case -->
<iframe allow="CAMERA 'self'; MICROPHONE 'none'; GEOlocation https://example.com"></iframe>
<iframe allow="CAMERA 'self'; UNKOWN-DIRECTIVE"></iframe>

<!-- Duplicated -->
<iframe allow="camera 'none'; camera 'self'; CAMERA 'self'"></iframe>

<!-- None ASCII -->
<iframe allow="   中文-dirctive-name"></iframe>
<iframe allow=" 中文-dirctive-name   'self'  ;   microphone   中文-origin"></iframe>

<!-- Not iframe-->
<a allow="
        camera 'self';
ambient-light-sensor 'self'
"></a>

```
