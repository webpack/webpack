## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,52|54,69|53,54|69,70]" open[45,72|46,50|70,71]/ text[72,77] attr[83,84|86,99|85,86|99,100]" open[77,102|78,82|100,101]/ text[102,107] attr[113,114|116,139|115,116|139,140]" open[107,142|108,112|140,141]/ text[142,147] attr[153,154|156,177|155,156|177,178]" open[147,180|148,152|178,179]/ text[180,185] attr[191,192|194,241|193,194|241,242]" open[185,244|186,190|242,243]/ text[244,249] attr[255,256|258,303|257,258|303,304]" open[249,306|250,254|304,305]/ text[306,311] attr[317,318|320,376|319,320|376,377]" open[311,379|312,316|377,378]/ text[379,384] attr[390,391|393,447|392,393|447,448]" open[384,450|385,389|448,449]/ text[450,455] attr[461,462|464,499|463,464|499,500]" open[455,502|456,460|500,501]/ text[502,507] attr[513,514|516,549|515,516|549,550]" open[507,552|508,512|550,551]/ text[552,557] attr[563,564|566,603|565,566|603,604]" open[557,606|558,562|604,605]/ text[606,611] attr[617,618|620,655|619,620|655,656]" open[611,658|612,616|656,657]/ text[658,663] attr[669,670|672,722|671,672|722,723]" open[663,725|664,668|723,724]/ text[725,730] attr[736,737|739,787|738,739|787,788]" open[730,790|731,735|788,789]/ text[790,795] open[795,802|796,801] text[802,849] close[849,857|851,856] text[857,862] attr[868,869|871,884|870,871|884,885]" attr[886,891|893,903|892,893|903,904]" open[862,906|863,867|904,905]/ text[906,911] attr[917,918|920,933|919,920|933,934]" attr[935,945|947,953|946,947|953,954]" open[911,956|912,916|954,955]/ text[956,961] open[961,968|962,967] text[968,1097] close[1097,1105|1099,1104] text[1105,1110] attr[1116,1117|1119,1127|1118,1119|1127,1128]" attr[1129,1135|1137,1142|1136,1137|1142,1143]" attr[1144,1158|1160,1165|1159,1160|1165,1166]" open[1110,1168|1111,1115|1166,1167]/ text[1168,1173] attr[1179,1180|1182,1190|1181,1182|1190,1191]" attr[1192,1197|1199,1212|1198,1199|1212,1213]" open[1173,1215|1174,1178|1213,1214]/ text[1215,1220] attr[1226,1227|1229,1237|1228,1229|1237,1238]" attr[1239,1245|1247,1252|1246,1247|1252,1253]" attr[1254,1268|1270,1274|1269,1270|1274,1275]" open[1220,1277|1221,1225|1275,1276]/ text[1277,1282] attr[1288,1289|1291,1299|1290,1291|1299,1300]" attr[1301,1306|1308,1320|1307,1308|1320,1321]" open[1282,1323|1283,1287|1321,1322]/ text[1323,1324] close[1324,1330|1326,1329] text[1330,1331] end=1331
```

## parses: tree

```
Document[0,1331]
  childNodes: Element[0,1330] name="svg" name[1,4] content[40,1324] startTag[0,40] endTag[1324,1330]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,72] name="path" selfClosing name[46,50] content[72,72] startTag[45,72]
      attributes: Attribute[51,70] name="d" value="M 10,50 M 20,60" name[51,52] value[54,69]
    childNodes[2]: Text[72,77] value="\n    "
    childNodes[3]: Element[77,102] name="path" selfClosing name[78,82] content[102,102] startTag[77,102]
      attributes: Attribute[83,100] name="d" value="M 10,50 20,60" name[83,84] value[86,99]
    childNodes[4]: Text[102,107] value="\n    "
    childNodes[5]: Element[107,142] name="path" selfClosing name[108,112] content[142,142] startTag[107,142]
      attributes: Attribute[113,140] name="d" value="M 10,50 L 20,30 L 40,60" name[113,114] value[116,139]
    childNodes[6]: Text[142,147] value="\n    "
    childNodes[7]: Element[147,180] name="path" selfClosing name[148,152] content[180,180] startTag[147,180]
      attributes: Attribute[153,178] name="d" value="M 10,50 L 20,30 40,60" name[153,154] value[156,177]
    childNodes[8]: Text[180,185] value="\n    "
    childNodes[9]: Element[185,244] name="path" selfClosing name[186,190] content[244,244] startTag[185,244]
      attributes: Attribute[191,242] name="d" value="M 10,50 C 20,30 40,50 60,70 C 40,40 50,60 70,80" name[191,192] value[194,241]
    childNodes[10]: Text[244,249] value="\n    "
    childNodes[11]: Element[249,306] name="path" selfClosing name[250,254] content[306,306] startTag[249,306]
      attributes: Attribute[255,304] name="d" value="M 10,50 C 20,30 40,50 60,70 40,40 50,60 70,80" name[255,256] value[258,303]
    childNodes[12]: Text[306,311] value="\n    "
    childNodes[13]: Element[311,379] name="path" selfClosing name[312,316] content[379,379] startTag[311,379]
      attributes: Attribute[317,377] name="d" value="M 10,50 C 20,30 40,50 60,70 S 30,30 40,50 S 60,70 80,100" name[317,318] value[320,376]
    childNodes[14]: Text[379,384] value="\n    "
    childNodes[15]: Element[384,450] name="path" selfClosing name[385,389] content[450,450] startTag[384,450]
      attributes: Attribute[390,448] name="d" value="M 10,50 C 20,30 40,50 60,70 S 30,30 40,50 60,70 80,100" name[390,391] value[393,447]
    childNodes[16]: Text[450,455] value="\n    "
    childNodes[17]: Element[455,502] name="path" selfClosing name[456,460] content[502,502] startTag[455,502]
      attributes: Attribute[461,500] name="d" value="M 10,50 Q 30,60 30,70 Q 40,70 50,90" name[461,462] value[464,499]
    childNodes[18]: Text[502,507] value="\n    "
    childNodes[19]: Element[507,552] name="path" selfClosing name[508,512] content[552,552] startTag[507,552]
      attributes: Attribute[513,550] name="d" value="M 10,50 Q 30,60 30,70 40,70 50,90" name[513,514] value[516,549]
    childNodes[20]: Text[552,557] value="\n    "
    childNodes[21]: Element[557,606] name="path" selfClosing name[558,562] content[606,606] startTag[557,606]
      attributes: Attribute[563,604] name="d" value="M 10,50 Q 30,60 30,70 T 40,70 T 50,90" name[563,564] value[566,603]
    childNodes[22]: Text[606,611] value="\n    "
    childNodes[23]: Element[611,658] name="path" selfClosing name[612,616] content[658,658] startTag[611,658]
      attributes: Attribute[617,656] name="d" value="M 10,50 Q 30,60 30,70 T 40,70 50,90" name[617,618] value[620,655]
    childNodes[24]: Text[658,663] value="\n    "
    childNodes[25]: Element[663,725] name="path" selfClosing name[664,668] content[725,725] startTag[663,725]
      attributes: Attribute[669,723] name="d" value="M 10,50 A 20,60 45 0,1 40,70 A 30,50 -30 1,1 50,70" name[669,670] value[672,722]
    childNodes[26]: Text[725,730] value="\n    "
    childNodes[27]: Element[730,790] name="path" selfClosing name[731,735] content[790,790] startTag[730,790]
      attributes: Attribute[736,788] name="d" value="M 10,50 A 20,60 45 0,1 40,70 30,50 -30 1,1 50,70" name[736,737] value[739,787]
    childNodes[28]: Text[790,795] value="\n    "
    childNodes[29]: Element[795,857] name="style" name[796,801] content[802,849] startTag[795,802] endTag[849,857]
      childNodes: Text[802,849] value="\n      .marker-mid { marker-mid: url(#); }\n    "
    childNodes[30]: Text[857,862] value="\n    "
    childNodes[31]: Element[862,906] name="path" selfClosing name[863,867] content[906,906] startTag[862,906]
      attributes[0]: Attribute[868,885] name="d" value="M0,0 0,5 0,10" name[868,869] value[871,884]
      attributes[1]: Attribute[886,904] name="class" value="marker-mid" name[886,891] value[893,903]
    childNodes[32]: Text[906,911] value="\n    "
    childNodes[33]: Element[911,956] name="path" selfClosing name[912,916] content[956,956] startTag[911,956]
      attributes[0]: Attribute[917,934] name="d" value="M0,0 0,5 0,10" name[917,918] value[920,933]
      attributes[1]: Attribute[935,954] name="marker-mid" value="url(#)" name[935,945] value[947,953]
    childNodes[34]: Text[956,961] value="\n    "
    childNodes[35]: Element[961,1105] name="style" name[962,967] content[968,1097] startTag[961,968] endTag[1097,1105]
      childNodes: Text[968,1097] value="\n      .linecap-round { stroke: black; stroke-linecap: round; }\n      .linecap-butt { stroke: black; stroke-linecap: butt; }\n    "
    childNodes[36]: Text[1105,1110] value="\n    "
    childNodes[37]: Element[1110,1168] name="path" selfClosing name[1111,1115] content[1168,1168] startTag[1110,1168]
      attributes[0]: Attribute[1116,1128] name="d" value="M0,0 0,0" name[1116,1117] value[1119,1127]
      attributes[1]: Attribute[1129,1143] name="stroke" value="black" name[1129,1135] value[1137,1142]
      attributes[2]: Attribute[1144,1166] name="stroke-linecap" value="round" name[1144,1158] value[1160,1165]
    childNodes[38]: Text[1168,1173] value="\n    "
    childNodes[39]: Element[1173,1215] name="path" selfClosing name[1174,1178] content[1215,1215] startTag[1173,1215]
      attributes[0]: Attribute[1179,1191] name="d" value="M0,0 0,0" name[1179,1180] value[1182,1190]
      attributes[1]: Attribute[1192,1213] name="class" value="linecap-round" name[1192,1197] value[1199,1212]
    childNodes[40]: Text[1215,1220] value="\n    "
    childNodes[41]: Element[1220,1277] name="path" selfClosing name[1221,1225] content[1277,1277] startTag[1220,1277]
      attributes[0]: Attribute[1226,1238] name="d" value="M0,0 0,0" name[1226,1227] value[1229,1237]
      attributes[1]: Attribute[1239,1253] name="stroke" value="black" name[1239,1245] value[1247,1252]
      attributes[2]: Attribute[1254,1275] name="stroke-linecap" value="butt" name[1254,1268] value[1270,1274]
    childNodes[42]: Text[1277,1282] value="\n    "
    childNodes[43]: Element[1282,1323] name="path" selfClosing name[1283,1287] content[1323,1323] startTag[1282,1323]
      attributes[0]: Attribute[1288,1300] name="d" value="M0,0 0,0" name[1288,1289] value[1291,1299]
      attributes[1]: Attribute[1301,1321] name="class" value="linecap-butt" name[1301,1306] value[1308,1320]
    childNodes[44]: Text[1323,1324] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M 10,50 M 20,60"/>
    <path d="M 10,50 20,60"/>
    <path d="M 10,50 L 20,30 L 40,60"/>
    <path d="M 10,50 L 20,30 40,60"/>
    <path d="M 10,50 C 20,30 40,50 60,70 C 40,40 50,60 70,80"/>
    <path d="M 10,50 C 20,30 40,50 60,70 40,40 50,60 70,80"/>
    <path d="M 10,50 C 20,30 40,50 60,70 S 30,30 40,50 S 60,70 80,100"/>
    <path d="M 10,50 C 20,30 40,50 60,70 S 30,30 40,50 60,70 80,100"/>
    <path d="M 10,50 Q 30,60 30,70 Q 40,70 50,90"/>
    <path d="M 10,50 Q 30,60 30,70 40,70 50,90"/>
    <path d="M 10,50 Q 30,60 30,70 T 40,70 T 50,90"/>
    <path d="M 10,50 Q 30,60 30,70 T 40,70 50,90"/>
    <path d="M 10,50 A 20,60 45 0,1 40,70 A 30,50 -30 1,1 50,70"/>
    <path d="M 10,50 A 20,60 45 0,1 40,70 30,50 -30 1,1 50,70"/>
    <style>
      .marker-mid { marker-mid: url(#); }
    </style>
    <path d="M0,0 0,5 0,10" class="marker-mid"/>
    <path d="M0,0 0,5 0,10" marker-mid="url(#)"/>
    <style>
      .linecap-round { stroke: black; stroke-linecap: round; }
      .linecap-butt { stroke: black; stroke-linecap: butt; }
    </style>
    <path d="M0,0 0,0" stroke="black" stroke-linecap="round"/>
    <path d="M0,0 0,0" class="linecap-round"/>
    <path d="M0,0 0,0" stroke="black" stroke-linecap="butt"/>
    <path d="M0,0 0,0" class="linecap-butt"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgColors":true,"shortenSvgPathData":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M10 50m10 10"/><path d="M10 50l10 10"/><path d="M10 50l10-20 20 30"/><path d="M10 50l10-20 20 30"/><path d="M10 50c10-20 30 0 50 20-20-30-10-10 10 10"/><path d="M10 50c10-20 30 0 50 20-20-30-10-10 10 10"/><path d="M10 50c10-20 30 0 50 20s-30-40-20-20 20 20 40 50"/><path d="M10 50c10-20 30 0 50 20s-30-40-20-20 20 20 40 50"/><path d="M10 50q20 10 20 20 10 0 20 20"/><path d="M10 50q20 10 20 20 10 0 20 20"/><path d="M10 50q20 10 20 20t10 0 10 20"/><path d="M10 50q20 10 20 20t10 0 10 20"/><path d="M10 50a20 60 45 0130 20 30 50-30 1110 0"/><path d="M10 50a20 60 45 0130 20 30 50-30 1110 0"/><style>.marker-mid{marker-mid:url(#)}</style><path d="M0 0v5 5" class="marker-mid"/><path d="M0 0v5 5" marker-mid="url(#)"/><style>.linecap-round{stroke:#000;stroke-linecap:round}.linecap-butt{stroke:#000;stroke-linecap:butt}</style><path d="M0 0v0" stroke="#000" stroke-linecap="round"/><path d="M0 0v0" class="linecap-round"/><path d="M0 0v0" stroke="#000" stroke-linecap="butt"/><path d="M0 0v0" class="linecap-butt"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M 10,50 M 20,60"/>
    <path d="M 10,50 20,60"/>
    <path d="M 10,50 L 20,30 L 40,60"/>
    <path d="M 10,50 L 20,30 40,60"/>
    <path d="M 10,50 C 20,30 40,50 60,70 C 40,40 50,60 70,80"/>
    <path d="M 10,50 C 20,30 40,50 60,70 40,40 50,60 70,80"/>
    <path d="M 10,50 C 20,30 40,50 60,70 S 30,30 40,50 S 60,70 80,100"/>
    <path d="M 10,50 C 20,30 40,50 60,70 S 30,30 40,50 60,70 80,100"/>
    <path d="M 10,50 Q 30,60 30,70 Q 40,70 50,90"/>
    <path d="M 10,50 Q 30,60 30,70 40,70 50,90"/>
    <path d="M 10,50 Q 30,60 30,70 T 40,70 T 50,90"/>
    <path d="M 10,50 Q 30,60 30,70 T 40,70 50,90"/>
    <path d="M 10,50 A 20,60 45 0,1 40,70 A 30,50 -30 1,1 50,70"/>
    <path d="M 10,50 A 20,60 45 0,1 40,70 30,50 -30 1,1 50,70"/>
    <style>
      .marker-mid { marker-mid: url(#); }
    </style>
    <path d="M0,0 0,5 0,10" class="marker-mid"/>
    <path d="M0,0 0,5 0,10" marker-mid="url(#)"/>
    <style>
      .linecap-round { stroke: black; stroke-linecap: round; }
      .linecap-butt { stroke: black; stroke-linecap: butt; }
    </style>
    <path d="M0,0 0,0" stroke="black" stroke-linecap="round"/>
    <path d="M0,0 0,0" class="linecap-round"/>
    <path d="M0,0 0,0" stroke="black" stroke-linecap="butt"/>
    <path d="M0,0 0,0" class="linecap-butt"/>
</svg>

```
