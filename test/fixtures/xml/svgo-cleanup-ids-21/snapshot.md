## tokenizes: tokens

```
attr[5,10|12,17|11,12|17,18]" attr[19,25|27,32|26,27|32,33]" attr[34,41|43,54|42,43|54,55]" attr[56,63|65,68|64,65|68,69]" attr[70,75|77,103|76,77|103,104]" attr[105,116|118,146|117,118|146,147]" open[0,148|1,4] text[148,153] attr[161,163|165,166|164,165|166,167]" attr[168,170|172,177|171,172|177,178]" attr[179,181|183,186|182,183|186,187]" attr[188,189|191,194|190,191|194,195]" open[153,196|154,160] text[196,205] attr[214,219|221,225|220,221|225,226]" attr[227,240|242,246|241,242|246,247]" attr[248,256|258,266|257,258|266,267]" attr[268,274|276,291|275,276|291,292]" attr[293,296|298,300|297,298|300,301]" attr[302,310|312,318|311,312|318,319]" attr[320,331|333,343|332,333|343,344]" open[205,346|206,213|344,345]/ text[346,351] close[351,360|353,359] text[360,365] attr[373,375|377,378|376,377|378,379]" attr[380,382|384,388|383,384|388,389]" attr[390,392|394,397|393,394|397,398]" attr[399,400|402,405|401,402|405,406]" open[365,407|366,372] text[407,416] attr[425,430|432,434|431,432|434,435]" attr[436,449|451,455|450,451|455,456]" attr[457,465|467,475|466,467|475,476]" attr[477,483|485,500|484,485|500,501]" attr[502,505|507,509|506,507|509,510]" attr[511,519|521,527|520,521|527,528]" attr[529,540|542,552|541,542|552,553]" open[416,555|417,424|553,554]/ text[555,560] close[560,569|562,568] text[569,574] attr[582,584|586,587|585,586|587,588]" attr[589,591|593,597|592,593|597,598]" attr[599,601|603,606|602,603|606,607]" attr[608,609|611,614|610,611|614,615]" open[574,616|575,581] text[616,625] attr[634,639|641,645|640,641|645,646]" attr[647,660|662,666|661,662|666,667]" attr[668,676|678,686|677,678|686,687]" attr[688,694|696,711|695,696|711,712]" attr[713,716|718,720|717,718|720,721]" attr[722,730|732,738|731,732|738,739]" attr[740,751|753,763|752,753|763,764]" open[625,766|626,633|764,765]/ text[766,771] close[771,780|773,779] text[780,785] attr[793,795|797,798|796,797|798,799]" attr[800,802|804,808|803,804|808,809]" attr[810,812|814,817|813,814|817,818]" attr[819,820|822,825|821,822|825,826]" open[785,827|786,792] text[827,836] attr[845,850|852,854|851,852|854,855]" attr[856,869|871,875|870,871|875,876]" attr[877,885|887,895|886,887|895,896]" attr[897,903|905,920|904,905|920,921]" attr[922,925|927,929|926,927|929,930]" attr[931,939|941,947|940,941|947,948]" attr[949,960|962,972|961,962|972,973]" open[836,975|837,844|973,974]/ text[975,980] close[980,989|982,988] text[989,994] attr[1002,1004|1006,1007|1005,1006|1007,1008]" attr[1009,1011|1013,1017|1012,1013|1017,1018]" attr[1019,1021|1023,1026|1022,1023|1026,1027]" attr[1028,1029|1031,1034|1030,1031|1034,1035]" open[994,1036|995,1001] text[1036,1045] attr[1054,1059|1061,1065|1060,1061|1065,1066]" attr[1067,1080|1082,1086|1081,1082|1086,1087]" attr[1088,1096|1098,1106|1097,1098|1106,1107]" attr[1108,1114|1116,1131|1115,1116|1131,1132]" attr[1133,1136|1138,1140|1137,1138|1140,1141]" attr[1142,1150|1152,1158|1151,1152|1158,1159]" attr[1160,1171|1173,1183|1172,1173|1183,1184]" open[1045,1186|1046,1053|1184,1185]/ text[1186,1191] close[1191,1200|1193,1199] text[1200,1205] attr[1213,1215|1217,1218|1216,1217|1218,1219]" attr[1220,1222|1224,1227|1223,1224|1227,1228]" attr[1229,1231|1233,1236|1232,1233|1236,1237]" attr[1238,1239|1241,1244|1240,1241|1244,1245]" open[1205,1246|1206,1212] text[1246,1255] attr[1264,1277|1279,1283|1278,1279|1283,1284]" attr[1285,1293|1295,1303|1294,1295|1303,1304]" attr[1305,1311|1313,1328|1312,1313|1328,1329]" attr[1330,1333|1335,1337|1334,1335|1337,1338]" attr[1339,1347|1349,1355|1348,1349|1355,1356]" attr[1357,1368|1370,1380|1369,1370|1380,1381]" open[1255,1383|1256,1263|1381,1382]/ text[1383,1388] close[1388,1397|1390,1396] text[1397,1398] close[1398,1404|1400,1403] text[1404,1405] end=1405
```

## parses: tree

```
Document[0,1405]
  childNodes: Element[0,1404] name="svg" name[1,4] content[148,1398] startTag[0,148] endTag[1398,1404]
    attributes[0]: Attribute[5,18] name="width" value="379px" name[5,10] value[12,17]
    attributes[1]: Attribute[19,33] name="height" value="134px" name[19,25] value[27,32]
    attributes[2]: Attribute[34,55] name="viewBox" value="0 0 379 134" name[34,41] value[43,54]
    attributes[3]: Attribute[56,69] name="version" value="1.1" name[56,63] value[65,68]
    attributes[4]: Attribute[70,104] name="xmlns" value="http://www.w3.org/2000/svg" name[70,75] value[77,103]
    attributes[5]: Attribute[105,147] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[105,116] value[118,146]
    childNodes[0]: Text[148,153] value="\n    "
    childNodes[1]: Element[153,360] name="circle" name[154,160] content[196,351] startTag[153,196] endTag[351,360]
      attributes[0]: Attribute[161,167] name="id" value="6" name[161,163] value[165,166]
      attributes[1]: Attribute[168,178] name="cx" value="110.5" name[168,170] value[172,177]
      attributes[2]: Attribute[179,187] name="cy" value="5.5" name[179,181] value[183,186]
      attributes[3]: Attribute[188,195] name="r" value="5.5" name[188,189] value[191,194]
      childNodes[0]: Text[196,205] value="\n        "
      childNodes[1]: Element[205,346] name="animate" selfClosing name[206,213] content[346,346] startTag[205,346]
        attributes[0]: Attribute[214,226] name="begin" value="2.5s" name[214,219] value[221,225]
        attributes[1]: Attribute[227,247] name="attributeName" value="fill" name[227,240] value[242,246]
        attributes[2]: Attribute[248,267] name="calcMode" value="discrete" name[248,256] value[258,266]
        attributes[3]: Attribute[268,292] name="values" value="#6ebe28;#D8D8D8" name[268,274] value[276,291]
        attributes[4]: Attribute[293,301] name="dur" value="5s" name[293,296] value[298,300]
        attributes[5]: Attribute[302,319] name="keyTimes" value="0;0.15" name[302,310] value[312,318]
        attributes[6]: Attribute[320,344] name="repeatCount" value="indefinite" name[320,331] value[333,343]
      childNodes[2]: Text[346,351] value="\n    "
    childNodes[2]: Text[360,365] value="\n    "
    childNodes[3]: Element[365,569] name="circle" name[366,372] content[407,560] startTag[365,407] endTag[560,569]
      attributes[0]: Attribute[373,379] name="id" value="5" name[373,375] value[377,378]
      attributes[1]: Attribute[380,389] name="cx" value="89.5" name[380,382] value[384,388]
      attributes[2]: Attribute[390,398] name="cy" value="5.5" name[390,392] value[394,397]
      attributes[3]: Attribute[399,406] name="r" value="5.5" name[399,400] value[402,405]
      childNodes[0]: Text[407,416] value="\n        "
      childNodes[1]: Element[416,555] name="animate" selfClosing name[417,424] content[555,555] startTag[416,555]
        attributes[0]: Attribute[425,435] name="begin" value="2s" name[425,430] value[432,434]
        attributes[1]: Attribute[436,456] name="attributeName" value="fill" name[436,449] value[451,455]
        attributes[2]: Attribute[457,476] name="calcMode" value="discrete" name[457,465] value[467,475]
        attributes[3]: Attribute[477,501] name="values" value="#6ebe28;#D8D8D8" name[477,483] value[485,500]
        attributes[4]: Attribute[502,510] name="dur" value="5s" name[502,505] value[507,509]
        attributes[5]: Attribute[511,528] name="keyTimes" value="0;0.15" name[511,519] value[521,527]
        attributes[6]: Attribute[529,553] name="repeatCount" value="indefinite" name[529,540] value[542,552]
      childNodes[2]: Text[555,560] value="\n    "
    childNodes[4]: Text[569,574] value="\n    "
    childNodes[5]: Element[574,780] name="circle" name[575,581] content[616,771] startTag[574,616] endTag[771,780]
      attributes[0]: Attribute[582,588] name="id" value="4" name[582,584] value[586,587]
      attributes[1]: Attribute[589,598] name="cx" value="68.5" name[589,591] value[593,597]
      attributes[2]: Attribute[599,607] name="cy" value="5.5" name[599,601] value[603,606]
      attributes[3]: Attribute[608,615] name="r" value="5.5" name[608,609] value[611,614]
      childNodes[0]: Text[616,625] value="\n        "
      childNodes[1]: Element[625,766] name="animate" selfClosing name[626,633] content[766,766] startTag[625,766]
        attributes[0]: Attribute[634,646] name="begin" value="1.5s" name[634,639] value[641,645]
        attributes[1]: Attribute[647,667] name="attributeName" value="fill" name[647,660] value[662,666]
        attributes[2]: Attribute[668,687] name="calcMode" value="discrete" name[668,676] value[678,686]
        attributes[3]: Attribute[688,712] name="values" value="#6ebe28;#D8D8D8" name[688,694] value[696,711]
        attributes[4]: Attribute[713,721] name="dur" value="5s" name[713,716] value[718,720]
        attributes[5]: Attribute[722,739] name="keyTimes" value="0;0.15" name[722,730] value[732,738]
        attributes[6]: Attribute[740,764] name="repeatCount" value="indefinite" name[740,751] value[753,763]
      childNodes[2]: Text[766,771] value="\n    "
    childNodes[6]: Text[780,785] value="\n    "
    childNodes[7]: Element[785,989] name="circle" name[786,792] content[827,980] startTag[785,827] endTag[980,989]
      attributes[0]: Attribute[793,799] name="id" value="3" name[793,795] value[797,798]
      attributes[1]: Attribute[800,809] name="cx" value="47.5" name[800,802] value[804,808]
      attributes[2]: Attribute[810,818] name="cy" value="5.5" name[810,812] value[814,817]
      attributes[3]: Attribute[819,826] name="r" value="5.5" name[819,820] value[822,825]
      childNodes[0]: Text[827,836] value="\n        "
      childNodes[1]: Element[836,975] name="animate" selfClosing name[837,844] content[975,975] startTag[836,975]
        attributes[0]: Attribute[845,855] name="begin" value="1s" name[845,850] value[852,854]
        attributes[1]: Attribute[856,876] name="attributeName" value="fill" name[856,869] value[871,875]
        attributes[2]: Attribute[877,896] name="calcMode" value="discrete" name[877,885] value[887,895]
        attributes[3]: Attribute[897,921] name="values" value="#6ebe28;#D8D8D8" name[897,903] value[905,920]
        attributes[4]: Attribute[922,930] name="dur" value="5s" name[922,925] value[927,929]
        attributes[5]: Attribute[931,948] name="keyTimes" value="0;0.15" name[931,939] value[941,947]
        attributes[6]: Attribute[949,973] name="repeatCount" value="indefinite" name[949,960] value[962,972]
      childNodes[2]: Text[975,980] value="\n    "
    childNodes[8]: Text[989,994] value="\n    "
    childNodes[9]: Element[994,1200] name="circle" name[995,1001] content[1036,1191] startTag[994,1036] endTag[1191,1200]
      attributes[0]: Attribute[1002,1008] name="id" value="2" name[1002,1004] value[1006,1007]
      attributes[1]: Attribute[1009,1018] name="cx" value="26.5" name[1009,1011] value[1013,1017]
      attributes[2]: Attribute[1019,1027] name="cy" value="5.5" name[1019,1021] value[1023,1026]
      attributes[3]: Attribute[1028,1035] name="r" value="5.5" name[1028,1029] value[1031,1034]
      childNodes[0]: Text[1036,1045] value="\n        "
      childNodes[1]: Element[1045,1186] name="animate" selfClosing name[1046,1053] content[1186,1186] startTag[1045,1186]
        attributes[0]: Attribute[1054,1066] name="begin" value="0.5s" name[1054,1059] value[1061,1065]
        attributes[1]: Attribute[1067,1087] name="attributeName" value="fill" name[1067,1080] value[1082,1086]
        attributes[2]: Attribute[1088,1107] name="calcMode" value="discrete" name[1088,1096] value[1098,1106]
        attributes[3]: Attribute[1108,1132] name="values" value="#6ebe28;#D8D8D8" name[1108,1114] value[1116,1131]
        attributes[4]: Attribute[1133,1141] name="dur" value="5s" name[1133,1136] value[1138,1140]
        attributes[5]: Attribute[1142,1159] name="keyTimes" value="0;0.15" name[1142,1150] value[1152,1158]
        attributes[6]: Attribute[1160,1184] name="repeatCount" value="indefinite" name[1160,1171] value[1173,1183]
      childNodes[2]: Text[1186,1191] value="\n    "
    childNodes[10]: Text[1200,1205] value="\n    "
    childNodes[11]: Element[1205,1397] name="circle" name[1206,1212] content[1246,1388] startTag[1205,1246] endTag[1388,1397]
      attributes[0]: Attribute[1213,1219] name="id" value="1" name[1213,1215] value[1217,1218]
      attributes[1]: Attribute[1220,1228] name="cx" value="5.5" name[1220,1222] value[1224,1227]
      attributes[2]: Attribute[1229,1237] name="cy" value="5.5" name[1229,1231] value[1233,1236]
      attributes[3]: Attribute[1238,1245] name="r" value="5.5" name[1238,1239] value[1241,1244]
      childNodes[0]: Text[1246,1255] value="\n        "
      childNodes[1]: Element[1255,1383] name="animate" selfClosing name[1256,1263] content[1383,1383] startTag[1255,1383]
        attributes[0]: Attribute[1264,1284] name="attributeName" value="fill" name[1264,1277] value[1279,1283]
        attributes[1]: Attribute[1285,1304] name="calcMode" value="discrete" name[1285,1293] value[1295,1303]
        attributes[2]: Attribute[1305,1329] name="values" value="#6ebe28;#D8D8D8" name[1305,1311] value[1313,1328]
        attributes[3]: Attribute[1330,1338] name="dur" value="5s" name[1330,1333] value[1335,1337]
        attributes[4]: Attribute[1339,1356] name="keyTimes" value="0;0.15" name[1339,1347] value[1349,1355]
        attributes[5]: Attribute[1357,1381] name="repeatCount" value="indefinite" name[1357,1368] value[1370,1380]
      childNodes[2]: Text[1383,1388] value="\n    "
    childNodes[12]: Text[1397,1398] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  width="379px" height="134px" viewBox="0 0 379 134" version="1.1"
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
    <circle id="6" cx="110.5" cy="5.5" r="5.5">
        <animate
  begin="2.5s" attributeName="fill" calcMode="discrete" values="#6ebe28;#D8D8D8"
  dur="5s" keyTimes="0;0.15" repeatCount="indefinite"
/>
    </circle>
    <circle id="5" cx="89.5" cy="5.5" r="5.5">
        <animate
  begin="2s" attributeName="fill" calcMode="discrete" values="#6ebe28;#D8D8D8"
  dur="5s" keyTimes="0;0.15" repeatCount="indefinite"
/>
    </circle>
    <circle id="4" cx="68.5" cy="5.5" r="5.5">
        <animate
  begin="1.5s" attributeName="fill" calcMode="discrete" values="#6ebe28;#D8D8D8"
  dur="5s" keyTimes="0;0.15" repeatCount="indefinite"
/>
    </circle>
    <circle id="3" cx="47.5" cy="5.5" r="5.5">
        <animate
  begin="1s" attributeName="fill" calcMode="discrete" values="#6ebe28;#D8D8D8"
  dur="5s" keyTimes="0;0.15" repeatCount="indefinite"
/>
    </circle>
    <circle id="2" cx="26.5" cy="5.5" r="5.5">
        <animate
  begin="0.5s" attributeName="fill" calcMode="discrete" values="#6ebe28;#D8D8D8"
  dur="5s" keyTimes="0;0.15" repeatCount="indefinite"
/>
    </circle>
    <circle id="1" cx="5.5" cy="5.5" r="5.5">
        <animate
  attributeName="fill" calcMode="discrete" values="#6ebe28;#D8D8D8" dur="5s"
  keyTimes="0;0.15" repeatCount="indefinite"
/>
    </circle>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"sortAttributes":true,"removeUnusedSvgNamespaces":true}: code

```
<svg height="134" version="1.1" viewBox="0 0 379 134" width="379" xmlns="http://www.w3.org/2000/svg"><circle cx="110.5" cy="5.5" id="6" r="5.5">
        <animate attributeName="fill" calcMode="discrete" dur="5s" keyTimes="0;0.15" repeatCount="indefinite" values="#6ebe28;#D8D8D8" begin="2.5s"/>
    </circle><circle cx="89.5" cy="5.5" id="5" r="5.5">
        <animate attributeName="fill" calcMode="discrete" dur="5s" keyTimes="0;0.15" repeatCount="indefinite" values="#6ebe28;#D8D8D8" begin="2s"/>
    </circle><circle cx="68.5" cy="5.5" id="4" r="5.5">
        <animate attributeName="fill" calcMode="discrete" dur="5s" keyTimes="0;0.15" repeatCount="indefinite" values="#6ebe28;#D8D8D8" begin="1.5s"/>
    </circle><circle cx="47.5" cy="5.5" id="3" r="5.5">
        <animate attributeName="fill" calcMode="discrete" dur="5s" keyTimes="0;0.15" repeatCount="indefinite" values="#6ebe28;#D8D8D8" begin="1s"/>
    </circle><circle cx="26.5" cy="5.5" id="2" r="5.5">
        <animate attributeName="fill" calcMode="discrete" dur="5s" keyTimes="0;0.15" repeatCount="indefinite" values="#6ebe28;#D8D8D8" begin="0.5s"/>
    </circle><circle cx="5.5" cy="5.5" id="1" r="5.5">
        <animate attributeName="fill" calcMode="discrete" dur="5s" keyTimes="0;0.15" repeatCount="indefinite" values="#6ebe28;#D8D8D8"/>
    </circle></svg>
```

## prints {"mode":"minify"}: code

```
<svg width="379px" height="134px" viewBox="0 0 379 134" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <circle id="6" cx="110.5" cy="5.5" r="5.5">
        <animate begin="2.5s" attributeName="fill" calcMode="discrete" values="#6ebe28;#D8D8D8" dur="5s" keyTimes="0;0.15" repeatCount="indefinite"/>
    </circle>
    <circle id="5" cx="89.5" cy="5.5" r="5.5">
        <animate begin="2s" attributeName="fill" calcMode="discrete" values="#6ebe28;#D8D8D8" dur="5s" keyTimes="0;0.15" repeatCount="indefinite"/>
    </circle>
    <circle id="4" cx="68.5" cy="5.5" r="5.5">
        <animate begin="1.5s" attributeName="fill" calcMode="discrete" values="#6ebe28;#D8D8D8" dur="5s" keyTimes="0;0.15" repeatCount="indefinite"/>
    </circle>
    <circle id="3" cx="47.5" cy="5.5" r="5.5">
        <animate begin="1s" attributeName="fill" calcMode="discrete" values="#6ebe28;#D8D8D8" dur="5s" keyTimes="0;0.15" repeatCount="indefinite"/>
    </circle>
    <circle id="2" cx="26.5" cy="5.5" r="5.5">
        <animate begin="0.5s" attributeName="fill" calcMode="discrete" values="#6ebe28;#D8D8D8" dur="5s" keyTimes="0;0.15" repeatCount="indefinite"/>
    </circle>
    <circle id="1" cx="5.5" cy="5.5" r="5.5">
        <animate attributeName="fill" calcMode="discrete" values="#6ebe28;#D8D8D8" dur="5s" keyTimes="0;0.15" repeatCount="indefinite"/>
    </circle>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg width="379px" height="134px" viewBox="0 0 379 134" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <circle id="6" cx="110.5" cy="5.5" r="5.5">
        <animate begin="2.5s" attributeName="fill" calcMode="discrete" values="#6ebe28;#D8D8D8" dur="5s" keyTimes="0;0.15" repeatCount="indefinite"/>
    </circle>
    <circle id="5" cx="89.5" cy="5.5" r="5.5">
        <animate begin="2s" attributeName="fill" calcMode="discrete" values="#6ebe28;#D8D8D8" dur="5s" keyTimes="0;0.15" repeatCount="indefinite"/>
    </circle>
    <circle id="4" cx="68.5" cy="5.5" r="5.5">
        <animate begin="1.5s" attributeName="fill" calcMode="discrete" values="#6ebe28;#D8D8D8" dur="5s" keyTimes="0;0.15" repeatCount="indefinite"/>
    </circle>
    <circle id="3" cx="47.5" cy="5.5" r="5.5">
        <animate begin="1s" attributeName="fill" calcMode="discrete" values="#6ebe28;#D8D8D8" dur="5s" keyTimes="0;0.15" repeatCount="indefinite"/>
    </circle>
    <circle id="2" cx="26.5" cy="5.5" r="5.5">
        <animate begin="0.5s" attributeName="fill" calcMode="discrete" values="#6ebe28;#D8D8D8" dur="5s" keyTimes="0;0.15" repeatCount="indefinite"/>
    </circle>
    <circle id="1" cx="5.5" cy="5.5" r="5.5">
        <animate attributeName="fill" calcMode="discrete" values="#6ebe28;#D8D8D8" dur="5s" keyTimes="0;0.15" repeatCount="indefinite"/>
    </circle>
</svg>

```
