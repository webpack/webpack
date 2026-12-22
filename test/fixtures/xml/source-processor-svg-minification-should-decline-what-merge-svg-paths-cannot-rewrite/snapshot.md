## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,47|49,58|48,49|58,59]" attr[60,66|68,71|67,68|71,72]" attr[73,85|87,88|86,87|88,89]" attr[90,105|107,117|106,107|117,118]" attr[119,131|133,137|132,133|137,138]" attr[139,149|151,155|150,151|155,156]" attr[157,167|169,173|168,169|173,174]" attr[175,191|193,197|192,193|197,198]" attr[199,203|205,209|204,205|209,210]" open[40,212|41,45|210,211]/ attr[218,219|221,230|220,221|230,231]" attr[232,238|240,243|239,240|243,244]" attr[245,257|259,260|258,259|260,261]" attr[262,277|279,289|278,279|289,290]" attr[291,303|305,309|304,305|309,310]" attr[311,321|323,327|322,323|327,328]" attr[329,339|341,345|340,341|345,346]" attr[347,363|365,369|364,365|369,370]" attr[371,375|377,381|376,377|381,382]" open[212,384|213,217|382,383]/ attr[390,391|393,401|392,393|401,402]" attr[403,409|411,414|410,411|414,415]" attr[416,428|430,431|429,430|431,432]" attr[433,448|450,460|449,450|460,461]" attr[462,474|476,480|475,476|480,481]" attr[482,492|494,498|493,494|498,499]" attr[500,510|512,516|511,512|516,517]" attr[518,534|536,540|535,536|540,541]" attr[542,546|548,552|547,548|552,553]" open[384,555|385,389|553,554]/ attr[561,562|564,574|563,564|574,575]" attr[576,582|584,587|583,584|587,588]" attr[589,601|603,604|602,603|604,605]" attr[606,621|623,633|622,623|633,634]" attr[635,647|649,653|648,649|653,654]" attr[655,665|667,671|666,667|671,672]" attr[673,683|685,689|684,685|689,690]" attr[691,707|709,713|708,709|713,714]" attr[715,719|721,725|720,721|725,726]" open[555,728|556,560|726,727]/ attr[734,735|737,745|736,737|745,746]" attr[747,753|755,758|754,755|758,759]" attr[760,772|774,775|773,774|775,776]" attr[777,792|794,804|793,794|804,805]" attr[806,818|820,824|819,820|824,825]" attr[826,836|838,842|837,838|842,843]" attr[844,854|856,860|855,856|860,861]" attr[862,878|880,884|879,880|884,885]" attr[886,890|892,896|891,892|896,897]" open[728,899|729,733|897,898]/ attr[905,906|908,916|907,908|916,917]" attr[918,924|926,933|925,926|933,934]" attr[935,947|949,950|948,949|950,951]" attr[952,967|969,979|968,969|979,980]" attr[981,993|995,999|994,995|999,1000]" attr[1001,1011|1013,1017|1012,1013|1017,1018]" attr[1019,1029|1031,1035|1030,1031|1035,1036]" attr[1037,1053|1055,1059|1054,1055|1059,1060]" attr[1061,1065|1067,1071|1066,1067|1071,1072]" open[899,1074|900,904|1072,1073]/ attr[1080,1081|1083,1091|1082,1083|1091,1092]" attr[1093,1099|1101,1104|1100,1101|1104,1105]" attr[1106,1118|1120,1121|1119,1120|1121,1122]" attr[1123,1138|1140,1144|1139,1140|1144,1145]" attr[1146,1158|1160,1164|1159,1160|1164,1165]" attr[1166,1176|1178,1182|1177,1178|1182,1183]" attr[1184,1194|1196,1200|1195,1196|1200,1201]" attr[1202,1218|1220,1224|1219,1220|1224,1225]" attr[1226,1230|1232,1236|1231,1232|1236,1237]" open[1074,1239|1075,1079|1237,1238]/ attr[1245,1246|1248,1256|1247,1248|1256,1257]" attr[1258,1264|1266,1269|1265,1266|1269,1270]" attr[1271,1283|1285,1286|1284,1285|1286,1287]" attr[1288,1303|1305,1315|1304,1305|1315,1316]" attr[1317,1329|1331,1338|1330,1331|1338,1339]" attr[1340,1350|1352,1356|1351,1352|1356,1357]" attr[1358,1368|1370,1374|1369,1370|1374,1375]" attr[1376,1392|1394,1398|1393,1394|1398,1399]" attr[1400,1404|1406,1410|1405,1406|1410,1411]" open[1239,1413|1240,1244|1411,1412]/ close[1413,1419|1415,1418] end=1419
```

## parses: tree

```
Document[0,1419]
  childNodes: Element[0,1419] name="svg" name[1,4] content[40,1413] startTag[0,40] endTag[1413,1419]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,212] name="path" selfClosing name[41,45] content[212,212] startTag[40,212]
      attributes[0]: Attribute[46,59] name="d" value="M0 0L10 0" name[46,47] value[49,58]
      attributes[1]: Attribute[60,72] name="stroke" value="red" name[60,66] value[68,71]
      attributes[2]: Attribute[73,89] name="stroke-width" value="1" name[73,85] value[87,88]
      attributes[3]: Attribute[90,118] name="shape-rendering" value="crispEdges" name[90,105] value[107,117]
      attributes[4]: Attribute[119,138] name="marker-start" value="none" name[119,131] value[133,137]
      attributes[5]: Attribute[139,156] name="marker-mid" value="none" name[139,149] value[151,155]
      attributes[6]: Attribute[157,174] name="marker-end" value="none" name[157,167] value[169,173]
      attributes[7]: Attribute[175,198] name="stroke-dasharray" value="none" name[175,191] value[193,197]
      attributes[8]: Attribute[199,210] name="fill" value="none" name[199,203] value[205,209]
    childNodes[1]: Element[212,384] name="path" selfClosing name[213,217] content[384,384] startTag[212,384]
      attributes[0]: Attribute[218,231] name="d" value="M0 2L10 2" name[218,219] value[221,230]
      attributes[1]: Attribute[232,244] name="stroke" value="red" name[232,238] value[240,243]
      attributes[2]: Attribute[245,261] name="stroke-width" value="1" name[245,257] value[259,260]
      attributes[3]: Attribute[262,290] name="shape-rendering" value="crispEdges" name[262,277] value[279,289]
      attributes[4]: Attribute[291,310] name="marker-start" value="none" name[291,303] value[305,309]
      attributes[5]: Attribute[311,328] name="marker-mid" value="none" name[311,321] value[323,327]
      attributes[6]: Attribute[329,346] name="marker-end" value="none" name[329,339] value[341,345]
      attributes[7]: Attribute[347,370] name="stroke-dasharray" value="none" name[347,363] value[365,369]
      attributes[8]: Attribute[371,382] name="fill" value="none" name[371,375] value[377,381]
    childNodes[2]: Element[384,555] name="path" selfClosing name[385,389] content[555,555] startTag[384,555]
      attributes[0]: Attribute[390,402] name="d" value="M0 0L1 1" name[390,391] value[393,401]
      attributes[1]: Attribute[403,415] name="stroke" value="red" name[403,409] value[411,414]
      attributes[2]: Attribute[416,432] name="stroke-width" value="1" name[416,428] value[430,431]
      attributes[3]: Attribute[433,461] name="shape-rendering" value="crispEdges" name[433,448] value[450,460]
      attributes[4]: Attribute[462,481] name="marker-start" value="none" name[462,474] value[476,480]
      attributes[5]: Attribute[482,499] name="marker-mid" value="none" name[482,492] value[494,498]
      attributes[6]: Attribute[500,517] name="marker-end" value="none" name[500,510] value[512,516]
      attributes[7]: Attribute[518,541] name="stroke-dasharray" value="none" name[518,534] value[536,540]
      attributes[8]: Attribute[542,553] name="fill" value="none" name[542,546] value[548,552]
    childNodes[3]: Element[555,728] name="path" selfClosing name[556,560] content[728,728] startTag[555,728]
      attributes[0]: Attribute[561,575] name="d" value="M0 0L1e9 0" name[561,562] value[564,574]
      attributes[1]: Attribute[576,588] name="stroke" value="red" name[576,582] value[584,587]
      attributes[2]: Attribute[589,605] name="stroke-width" value="1" name[589,601] value[603,604]
      attributes[3]: Attribute[606,634] name="shape-rendering" value="crispEdges" name[606,621] value[623,633]
      attributes[4]: Attribute[635,654] name="marker-start" value="none" name[635,647] value[649,653]
      attributes[5]: Attribute[655,672] name="marker-mid" value="none" name[655,665] value[667,671]
      attributes[6]: Attribute[673,690] name="marker-end" value="none" name[673,683] value[685,689]
      attributes[7]: Attribute[691,714] name="stroke-dasharray" value="none" name[691,707] value[709,713]
      attributes[8]: Attribute[715,726] name="fill" value="none" name[715,719] value[721,725]
    childNodes[4]: Element[728,899] name="path" selfClosing name[729,733] content[899,899] startTag[728,899]
      attributes[0]: Attribute[734,746] name="d" value="M0 0L1 0" name[734,735] value[737,745]
      attributes[1]: Attribute[747,759] name="stroke" value="red" name[747,753] value[755,758]
      attributes[2]: Attribute[760,776] name="stroke-width" value="0" name[760,772] value[774,775]
      attributes[3]: Attribute[777,805] name="shape-rendering" value="crispEdges" name[777,792] value[794,804]
      attributes[4]: Attribute[806,825] name="marker-start" value="none" name[806,818] value[820,824]
      attributes[5]: Attribute[826,843] name="marker-mid" value="none" name[826,836] value[838,842]
      attributes[6]: Attribute[844,861] name="marker-end" value="none" name[844,854] value[856,860]
      attributes[7]: Attribute[862,885] name="stroke-dasharray" value="none" name[862,878] value[880,884]
      attributes[8]: Attribute[886,897] name="fill" value="none" name[886,890] value[892,896]
    childNodes[5]: Element[899,1074] name="path" selfClosing name[900,904] content[1074,1074] startTag[899,1074]
      attributes[0]: Attribute[905,917] name="d" value="M0 0L1 0" name[905,906] value[908,916]
      attributes[1]: Attribute[918,934] name="stroke" value="url(#a)" name[918,924] value[926,933]
      attributes[2]: Attribute[935,951] name="stroke-width" value="1" name[935,947] value[949,950]
      attributes[3]: Attribute[952,980] name="shape-rendering" value="crispEdges" name[952,967] value[969,979]
      attributes[4]: Attribute[981,1000] name="marker-start" value="none" name[981,993] value[995,999]
      attributes[5]: Attribute[1001,1018] name="marker-mid" value="none" name[1001,1011] value[1013,1017]
      attributes[6]: Attribute[1019,1036] name="marker-end" value="none" name[1019,1029] value[1031,1035]
      attributes[7]: Attribute[1037,1060] name="stroke-dasharray" value="none" name[1037,1053] value[1055,1059]
      attributes[8]: Attribute[1061,1072] name="fill" value="none" name[1061,1065] value[1067,1071]
    childNodes[6]: Element[1074,1239] name="path" selfClosing name[1075,1079] content[1239,1239] startTag[1074,1239]
      attributes[0]: Attribute[1080,1092] name="d" value="M0 0L1 0" name[1080,1081] value[1083,1091]
      attributes[1]: Attribute[1093,1105] name="stroke" value="red" name[1093,1099] value[1101,1104]
      attributes[2]: Attribute[1106,1122] name="stroke-width" value="1" name[1106,1118] value[1120,1121]
      attributes[3]: Attribute[1123,1145] name="shape-rendering" value="auto" name[1123,1138] value[1140,1144]
      attributes[4]: Attribute[1146,1165] name="marker-start" value="none" name[1146,1158] value[1160,1164]
      attributes[5]: Attribute[1166,1183] name="marker-mid" value="none" name[1166,1176] value[1178,1182]
      attributes[6]: Attribute[1184,1201] name="marker-end" value="none" name[1184,1194] value[1196,1200]
      attributes[7]: Attribute[1202,1225] name="stroke-dasharray" value="none" name[1202,1218] value[1220,1224]
      attributes[8]: Attribute[1226,1237] name="fill" value="none" name[1226,1230] value[1232,1236]
    childNodes[7]: Element[1239,1413] name="path" selfClosing name[1240,1244] content[1413,1413] startTag[1239,1413]
      attributes[0]: Attribute[1245,1257] name="d" value="M0 0L1 0" name[1245,1246] value[1248,1256]
      attributes[1]: Attribute[1258,1270] name="stroke" value="red" name[1258,1264] value[1266,1269]
      attributes[2]: Attribute[1271,1287] name="stroke-width" value="1" name[1271,1283] value[1285,1286]
      attributes[3]: Attribute[1288,1316] name="shape-rendering" value="crispEdges" name[1288,1303] value[1305,1315]
      attributes[4]: Attribute[1317,1339] name="marker-start" value="url(#m)" name[1317,1329] value[1331,1338]
      attributes[5]: Attribute[1340,1357] name="marker-mid" value="none" name[1340,1350] value[1352,1356]
      attributes[6]: Attribute[1358,1375] name="marker-end" value="none" name[1358,1368] value[1370,1374]
      attributes[7]: Attribute[1376,1399] name="stroke-dasharray" value="none" name[1376,1392] value[1394,1398]
      attributes[8]: Attribute[1400,1411] name="fill" value="none" name[1400,1404] value[1406,1410]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path
  d="M0 0L10 0" stroke="red" stroke-width="1" shape-rendering="crispEdges"
  marker-start="none" marker-mid="none" marker-end="none"
  stroke-dasharray="none" fill="none"
/><path
  d="M0 2L10 2" stroke="red" stroke-width="1" shape-rendering="crispEdges"
  marker-start="none" marker-mid="none" marker-end="none"
  stroke-dasharray="none" fill="none"
/><path
  d="M0 0L1 1" stroke="red" stroke-width="1" shape-rendering="crispEdges"
  marker-start="none" marker-mid="none" marker-end="none"
  stroke-dasharray="none" fill="none"
/><path
  d="M0 0L1e9 0" stroke="red" stroke-width="1" shape-rendering="crispEdges"
  marker-start="none" marker-mid="none" marker-end="none"
  stroke-dasharray="none" fill="none"
/><path
  d="M0 0L1 0" stroke="red" stroke-width="0" shape-rendering="crispEdges"
  marker-start="none" marker-mid="none" marker-end="none"
  stroke-dasharray="none" fill="none"
/><path
  d="M0 0L1 0" stroke="url(#a)" stroke-width="1" shape-rendering="crispEdges"
  marker-start="none" marker-mid="none" marker-end="none"
  stroke-dasharray="none" fill="none"
/><path
  d="M0 0L1 0" stroke="red" stroke-width="1" shape-rendering="auto"
  marker-start="none" marker-mid="none" marker-end="none"
  stroke-dasharray="none" fill="none"
/><path
  d="M0 0L1 0" stroke="red" stroke-width="1" shape-rendering="crispEdges"
  marker-start="url(#m)" marker-mid="none" marker-end="none"
  stroke-dasharray="none" fill="none"
/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0L10 0" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0 2L10 2" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0 0L1 1" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0 0L1e9 0" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0 0L1 0" stroke="red" stroke-width="0" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0 0L1 0" stroke="url(#a)" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0 0L1 0" stroke="red" stroke-width="1" shape-rendering="auto" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0 0L1 0" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="url(#m)" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0L10 0" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0 2L10 2" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0 0L1 1" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0 0L1e9 0" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0 0L1 0" stroke="red" stroke-width="0" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0 0L1 0" stroke="url(#a)" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0 0L1 0" stroke="red" stroke-width="1" shape-rendering="auto" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0 0L1 0" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="url(#m)" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/></svg>
```

## prints {"mode":"minify","mergeSvgPaths":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0L10 0" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0 2L10 2" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0 0L1 1" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0 0L1e9 0" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0 0L1 0" stroke="red" stroke-width="0" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0 0L1 0" stroke="url(#a)" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0 0L1 0" stroke="red" stroke-width="1" shape-rendering="auto" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0 0L1 0" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="url(#m)" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/></svg>
```
