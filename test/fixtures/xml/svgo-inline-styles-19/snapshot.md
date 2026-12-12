## tokenizes: tokens

```
attr[5,7|9,18|8,9|18,19]" attr[20,29|31,40|30,31|40,41]" attr[42,47|49,75|48,49|75,76]" attr[77,82|84,86|83,84|86,87]" attr[88,94|96,98|95,96|98,99]" attr[100,107|109,118|108,109|118,119]" open[0,120|1,4] text[120,123] open[123,129|124,128] text[129,134] open[134,141|135,140] text[141,392] close[392,400|394,399] text[400,403] close[403,410|405,409] text[410,413] attr[421,426|428,433|427,428|433,434]" attr[435,437|439,443|438,439|443,444]" attr[445,447|449,453|448,449|453,454]" attr[455,456|458,460|457,458|460,461]" open[413,463|414,420|461,462]/ text[463,466] open[466,469|467,468] text[469,474] attr[480,485|487,492|486,487|492,493]" attr[494,495|497,551|496,497|551,552]" attr[553,562|564,590|563,564|590,591]" open[474,593|475,479|591,592]/ text[593,598] attr[604,606|608,623|607,608|623,624]" attr[625,634|636,651|635,636|651,652]" attr[653,658|660,665|659,660|665,666]" attr[667,668|670,724|669,670|724,725]" attr[726,735|737,763|736,737|763,764]" open[598,766|599,603|764,765]/ text[766,771] attr[777,782|784,789|783,784|789,790]" attr[791,792|794,817|793,794|817,818]" attr[819,828|830,856|829,830|856,857]" open[771,859|772,776|857,858]/ text[859,864] attr[870,872|874,887|873,874|887,888]" attr[889,898|900,913|899,900|913,914]" attr[915,920|922,927|921,922|927,928]" attr[929,930|932,955|931,932|955,956]" attr[957,966|968,994|967,968|994,995]" open[864,997|865,869|995,996]/ text[997,1002] attr[1010,1012|1014,1029|1013,1014|1029,1030]" attr[1031,1040|1042,1057|1041,1042|1057,1058]" attr[1059,1064|1066,1071|1065,1066|1071,1072]" attr[1073,1075|1077,1081|1076,1077|1081,1082]" attr[1083,1085|1087,1091|1086,1087|1091,1092]" attr[1093,1094|1096,1097|1095,1096|1097,1098]" open[1002,1100|1003,1009|1098,1099]/ text[1100,1105] attr[1113,1115|1117,1134|1116,1117|1134,1135]" attr[1136,1145|1147,1164|1146,1147|1164,1165]" attr[1166,1171|1173,1178|1172,1173|1178,1179]" attr[1180,1182|1184,1188|1183,1184|1188,1189]" attr[1190,1192|1194,1198|1193,1194|1198,1199]" attr[1200,1201|1203,1204|1202,1203|1204,1205]" open[1105,1207|1106,1112|1205,1206]/ text[1207,1212] attr[1220,1222|1224,1241|1223,1224|1241,1242]" attr[1243,1252|1254,1271|1253,1254|1271,1272]" attr[1273,1278|1280,1285|1279,1280|1285,1286]" attr[1287,1289|1291,1295|1290,1291|1295,1296]" attr[1297,1299|1301,1305|1300,1301|1305,1306]" attr[1307,1308|1310,1311|1309,1310|1311,1312]" open[1212,1314|1213,1219|1312,1313]/ text[1314,1317] close[1317,1321|1319,1320] text[1321,1322] close[1322,1328|1324,1327] text[1328,1329] end=1329
```

## parses: tree

```
Document[0,1329]
  childNodes: Element[0,1328] name="svg" name[1,4] content[120,1322] startTag[0,120] endTag[1322,1328]
    attributes[0]: Attribute[5,19] name="id" value="icon_time" name[5,7] value[9,18]
    attributes[1]: Attribute[20,41] name="data-name" value="icon time" name[20,29] value[31,40]
    attributes[2]: Attribute[42,76] name="xmlns" value="http://www.w3.org/2000/svg" name[42,47] value[49,75]
    attributes[3]: Attribute[77,87] name="width" value="51" name[77,82] value[84,86]
    attributes[4]: Attribute[88,99] name="height" value="51" name[88,94] value[96,98]
    attributes[5]: Attribute[100,119] name="viewBox" value="0 0 51 51" name[100,107] value[109,118]
    childNodes[0]: Text[120,123] value="\n  "
    childNodes[1]: Element[123,410] name="defs" name[124,128] content[129,403] startTag[123,129] endTag[403,410]
      childNodes[0]: Text[129,134] value="\n    "
      childNodes[1]: Element[134,400] name="style" name[135,140] content[141,392] startTag[134,141] endTag[392,400]
        childNodes: Text[141,392] value="\n      .cls-1, .cls-2, .cls-3 {\n        fill: #f5f5f5;\n        stroke: gray;\n      }\n\n      .cls-1, .cls-2 {\n        stroke-width: 1px;\n      }\n\n      .cls-2 {\n        fill-rule: evenodd;\n      }\n\n      .cls-3 {\n        stroke-width: 2px;\n      }\n    "
      childNodes[2]: Text[400,403] value="\n  "
    childNodes[2]: Text[410,413] value="\n  "
    childNodes[3]: Element[413,463] name="circle" selfClosing name[414,420] content[463,463] startTag[413,463]
      attributes[0]: Attribute[421,434] name="class" value="cls-1" name[421,426] value[428,433]
      attributes[1]: Attribute[435,444] name="cx" value="25.5" name[435,437] value[439,443]
      attributes[2]: Attribute[445,454] name="cy" value="25.5" name[445,447] value[449,453]
      attributes[3]: Attribute[455,461] name="r" value="25" name[455,456] value[458,460]
    childNodes[4]: Text[463,466] value="\n  "
    childNodes[5]: Element[466,1321] name="g" name[467,468] content[469,1317] startTag[466,469] endTag[1317,1321]
      childNodes[0]: Text[469,474] value="\n    "
      childNodes[1]: Element[474,593] name="path" selfClosing name[475,479] content[593,593] startTag[474,593]
        attributes[0]: Attribute[480,493] name="class" value="cls-2" name[480,485] value[487,492]
        attributes[1]: Attribute[494,552] name="d" value="M1098,2415a8,8,0,0,1,8,8v2h-16v-2A8,8,0,0,1,1098,2415Z" name[494,495] value[497,551]
        attributes[2]: Attribute[553,591] name="transform" value="translate(-1072.5 -2389.5)" name[553,562] value[564,590]
      childNodes[2]: Text[593,598] value="\n    "
      childNodes[3]: Element[598,766] name="path" selfClosing name[599,603] content[766,766] startTag[598,766]
        attributes[0]: Attribute[604,624] name="id" value="Ellipse_14_copy" name[604,606] value[608,623]
        attributes[1]: Attribute[625,652] name="data-name" value="Ellipse 14 copy" name[625,634] value[636,651]
        attributes[2]: Attribute[653,666] name="class" value="cls-2" name[653,658] value[660,665]
        attributes[3]: Attribute[667,725] name="d" value="M1098,2415a8,8,0,0,0,8-8v-2h-16v2A8,8,0,0,0,1098,2415Z" name[667,668] value[670,724]
        attributes[4]: Attribute[726,764] name="transform" value="translate(-1072.5 -2389.5)" name[726,735] value[737,763]
      childNodes[4]: Text[766,771] value="\n    "
      childNodes[5]: Element[771,859] name="path" selfClosing name[772,776] content[859,859] startTag[771,859]
        attributes[0]: Attribute[777,790] name="class" value="cls-2" name[777,782] value[784,789]
        attributes[1]: Attribute[791,818] name="d" value="M1089,2427v-1h18v1h-18Z" name[791,792] value[794,817]
        attributes[2]: Attribute[819,857] name="transform" value="translate(-1072.5 -2389.5)" name[819,828] value[830,856]
      childNodes[6]: Text[859,864] value="\n    "
      childNodes[7]: Element[864,997] name="path" selfClosing name[865,869] content[997,997] startTag[864,997]
        attributes[0]: Attribute[870,888] name="id" value="Shape_10_copy" name[870,872] value[874,887]
        attributes[1]: Attribute[889,914] name="data-name" value="Shape 10 copy" name[889,898] value[900,913]
        attributes[2]: Attribute[915,928] name="class" value="cls-2" name[915,920] value[922,927]
        attributes[3]: Attribute[929,956] name="d" value="M1089,2404v-1h18v1h-18Z" name[929,930] value[932,955]
        attributes[4]: Attribute[957,995] name="transform" value="translate(-1072.5 -2389.5)" name[957,966] value[968,994]
      childNodes[8]: Text[997,1002] value="\n    "
      childNodes[9]: Element[1002,1100] name="circle" selfClosing name[1003,1009] content[1100,1100] startTag[1002,1100]
        attributes[0]: Attribute[1010,1030] name="id" value="Ellipse_13_copy" name[1010,1012] value[1014,1029]
        attributes[1]: Attribute[1031,1058] name="data-name" value="Ellipse 13 copy" name[1031,1040] value[1042,1057]
        attributes[2]: Attribute[1059,1072] name="class" value="cls-3" name[1059,1064] value[1066,1071]
        attributes[3]: Attribute[1073,1082] name="cx" value="25.5" name[1073,1075] value[1077,1081]
        attributes[4]: Attribute[1083,1092] name="cy" value="31.5" name[1083,1085] value[1087,1091]
        attributes[5]: Attribute[1093,1098] name="r" value="1" name[1093,1094] value[1096,1097]
      childNodes[10]: Text[1100,1105] value="\n    "
      childNodes[11]: Element[1105,1207] name="circle" selfClosing name[1106,1112] content[1207,1207] startTag[1105,1207]
        attributes[0]: Attribute[1113,1135] name="id" value="Ellipse_13_copy_3" name[1113,1115] value[1117,1134]
        attributes[1]: Attribute[1136,1165] name="data-name" value="Ellipse 13 copy 3" name[1136,1145] value[1147,1164]
        attributes[2]: Attribute[1166,1179] name="class" value="cls-3" name[1166,1171] value[1173,1178]
        attributes[3]: Attribute[1180,1189] name="cx" value="28.5" name[1180,1182] value[1184,1188]
        attributes[4]: Attribute[1190,1199] name="cy" value="31.5" name[1190,1192] value[1194,1198]
        attributes[5]: Attribute[1200,1205] name="r" value="1" name[1200,1201] value[1203,1204]
      childNodes[12]: Text[1207,1212] value="\n    "
      childNodes[13]: Element[1212,1314] name="circle" selfClosing name[1213,1219] content[1314,1314] startTag[1212,1314]
        attributes[0]: Attribute[1220,1242] name="id" value="Ellipse_13_copy_2" name[1220,1222] value[1224,1241]
        attributes[1]: Attribute[1243,1272] name="data-name" value="Ellipse 13 copy 2" name[1243,1252] value[1254,1271]
        attributes[2]: Attribute[1273,1286] name="class" value="cls-3" name[1273,1278] value[1280,1285]
        attributes[3]: Attribute[1287,1296] name="cx" value="22.5" name[1287,1289] value[1291,1295]
        attributes[4]: Attribute[1297,1306] name="cy" value="31.5" name[1297,1299] value[1301,1305]
        attributes[5]: Attribute[1307,1312] name="r" value="1" name[1307,1308] value[1310,1311]
      childNodes[14]: Text[1314,1317] value="\n  "
    childNodes[6]: Text[1321,1322] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  id="icon_time" data-name="icon time" xmlns="http://www.w3.org/2000/svg"
  width="51" height="51" viewBox="0 0 51 51"
>
  <defs>
    <style>
      .cls-1, .cls-2, .cls-3 {
        fill: #f5f5f5;
        stroke: gray;
      }

      .cls-1, .cls-2 {
        stroke-width: 1px;
      }

      .cls-2 {
        fill-rule: evenodd;
      }

      .cls-3 {
        stroke-width: 2px;
      }
    </style>
  </defs>
  <circle class="cls-1" cx="25.5" cy="25.5" r="25"/>
  <g>
    <path
  class="cls-2" d="M1098,2415a8,8,0,0,1,8,8v2h-16v-2A8,8,0,0,1,1098,2415Z"
  transform="translate(-1072.5 -2389.5)"
/>
    <path
  id="Ellipse_14_copy" data-name="Ellipse 14 copy" class="cls-2"
  d="M1098,2415a8,8,0,0,0,8-8v-2h-16v2A8,8,0,0,0,1098,2415Z"
  transform="translate(-1072.5 -2389.5)"
/>
    <path
  class="cls-2" d="M1089,2427v-1h18v1h-18Z"
  transform="translate(-1072.5 -2389.5)"
/>
    <path
  id="Shape_10_copy" data-name="Shape 10 copy" class="cls-2"
  d="M1089,2404v-1h18v1h-18Z" transform="translate(-1072.5 -2389.5)"
/>
    <circle
  id="Ellipse_13_copy" data-name="Ellipse 13 copy" class="cls-3" cx="25.5"
  cy="31.5" r="1"
/>
    <circle
  id="Ellipse_13_copy_3" data-name="Ellipse 13 copy 3" class="cls-3" cx="28.5"
  cy="31.5" r="1"
/>
    <circle
  id="Ellipse_13_copy_2" data-name="Ellipse 13 copy 2" class="cls-3" cx="22.5"
  cy="31.5" r="1"
/>
  </g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg data-name="icon time" id="icon_time" height="51" viewBox="0 0 51 51" width="51" xmlns="http://www.w3.org/2000/svg"><defs><style>.cls-1,.cls-2,.cls-3{fill:#f5f5f5;stroke:gray}.cls-1,.cls-2{stroke-width:1}.cls-2{fill-rule:evenodd}.cls-3{stroke-width:2}</style></defs><circle class="cls-1" cx="25.5" cy="25.5" r="25"/><g><path class="cls-2" d="M1098 2415a8 8 0 018 8v2h-16v-2a8 8 0 018-8z" transform="translate(-1072.5 -2389.5)"/><path class="cls-2" data-name="Ellipse 14 copy" id="Ellipse_14_copy" d="M1098 2415a8 8 0 008-8v-2h-16v2a8 8 0 008 8z" transform="translate(-1072.5 -2389.5)"/><path class="cls-2" d="M1089 2427v-1h18v1h-18z" transform="translate(-1072.5 -2389.5)"/><path class="cls-2" data-name="Shape 10 copy" id="Shape_10_copy" d="M1089 2404v-1h18v1h-18z" transform="translate(-1072.5 -2389.5)"/><circle class="cls-3" data-name="Ellipse 13 copy" id="Ellipse_13_copy" cx="25.5" cy="31.5" r="1"/><circle class="cls-3" data-name="Ellipse 13 copy 3" id="Ellipse_13_copy_3" cx="28.5" cy="31.5" r="1"/><circle class="cls-3" data-name="Ellipse 13 copy 2" id="Ellipse_13_copy_2" cx="22.5" cy="31.5" r="1"/></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg id="icon_time" data-name="icon time" xmlns="http://www.w3.org/2000/svg" width="51" height="51" viewBox="0 0 51 51">
  <defs>
    <style>
      .cls-1, .cls-2, .cls-3 {
        fill: #f5f5f5;
        stroke: gray;
      }

      .cls-1, .cls-2 {
        stroke-width: 1px;
      }

      .cls-2 {
        fill-rule: evenodd;
      }

      .cls-3 {
        stroke-width: 2px;
      }
    </style>
  </defs>
  <circle class="cls-1" cx="25.5" cy="25.5" r="25"/>
  <g>
    <path class="cls-2" d="M1098,2415a8,8,0,0,1,8,8v2h-16v-2A8,8,0,0,1,1098,2415Z" transform="translate(-1072.5 -2389.5)"/>
    <path id="Ellipse_14_copy" data-name="Ellipse 14 copy" class="cls-2" d="M1098,2415a8,8,0,0,0,8-8v-2h-16v2A8,8,0,0,0,1098,2415Z" transform="translate(-1072.5 -2389.5)"/>
    <path class="cls-2" d="M1089,2427v-1h18v1h-18Z" transform="translate(-1072.5 -2389.5)"/>
    <path id="Shape_10_copy" data-name="Shape 10 copy" class="cls-2" d="M1089,2404v-1h18v1h-18Z" transform="translate(-1072.5 -2389.5)"/>
    <circle id="Ellipse_13_copy" data-name="Ellipse 13 copy" class="cls-3" cx="25.5" cy="31.5" r="1"/>
    <circle id="Ellipse_13_copy_3" data-name="Ellipse 13 copy 3" class="cls-3" cx="28.5" cy="31.5" r="1"/>
    <circle id="Ellipse_13_copy_2" data-name="Ellipse 13 copy 2" class="cls-3" cx="22.5" cy="31.5" r="1"/>
  </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg id="icon_time" data-name="icon time" xmlns="http://www.w3.org/2000/svg" width="51" height="51" viewBox="0 0 51 51">
  <defs>
    <style>
      .cls-1, .cls-2, .cls-3 {
        fill: #f5f5f5;
        stroke: gray;
      }

      .cls-1, .cls-2 {
        stroke-width: 1px;
      }

      .cls-2 {
        fill-rule: evenodd;
      }

      .cls-3 {
        stroke-width: 2px;
      }
    </style>
  </defs>
  <circle class="cls-1" cx="25.5" cy="25.5" r="25"/>
  <g>
    <path class="cls-2" d="M1098,2415a8,8,0,0,1,8,8v2h-16v-2A8,8,0,0,1,1098,2415Z" transform="translate(-1072.5 -2389.5)"/>
    <path id="Ellipse_14_copy" data-name="Ellipse 14 copy" class="cls-2" d="M1098,2415a8,8,0,0,0,8-8v-2h-16v2A8,8,0,0,0,1098,2415Z" transform="translate(-1072.5 -2389.5)"/>
    <path class="cls-2" d="M1089,2427v-1h18v1h-18Z" transform="translate(-1072.5 -2389.5)"/>
    <path id="Shape_10_copy" data-name="Shape 10 copy" class="cls-2" d="M1089,2404v-1h18v1h-18Z" transform="translate(-1072.5 -2389.5)"/>
    <circle id="Ellipse_13_copy" data-name="Ellipse 13 copy" class="cls-3" cx="25.5" cy="31.5" r="1"/>
    <circle id="Ellipse_13_copy_3" data-name="Ellipse 13 copy 3" class="cls-3" cx="28.5" cy="31.5" r="1"/>
    <circle id="Ellipse_13_copy_2" data-name="Ellipse 13 copy 2" class="cls-3" cx="22.5" cy="31.5" r="1"/>
  </g>
</svg>

```
