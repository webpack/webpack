## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[100,107|109,147|108,109|147,148]" attr[155,162|164,206|163,164|206,207]" attr[214,225|227,258|226,227|258,259]" attr[266,273|275,324|274,275|324,325]" attr[331,338|340,370|339,340|370,371]" attr[377,385|387,428|386,387|428,429]" attr[440,452|454,501|453,454|501,502]" attr[508,519|521,551|520,521|551,552]" attr[558,566|568,595|567,568|595,596]" attr[602,614|616,633|615,616|633,634]" attr[635,648|650,653|649,650|653,654]" attr[655,667|669,680|668,669|680,681]" open[55,682|56,59] text[682,683] open[683,690|684,689] text[690,693] close[693,701|695,700] text[701,702] open[702,709|703,708] text[709,712] close[712,720|714,719] text[720,721] open[721,732|722,731] text[732,735] close[735,747|737,746] text[747,748] open[748,755|749,754] text[755,758] close[758,766|760,765] text[766,767] open[767,774|768,773] text[774,777] close[777,785|779,784] text[785,786] open[786,794|787,793] text[794,797] close[797,806|799,805] text[806,807] open[807,819|808,818] text[819,822] close[822,835|824,834] text[835,836] open[836,847|837,846] text[847,850] close[850,862|852,861] text[862,863] attr[877,882|884,918|883,884|918,919]" open[863,920|864,876] text[920,922] attr[935,945|947,955|946,947|955,956]" attr[957,963|965,969|964,965|969,970]" open[922,971|923,934] text[971,974] open[974,986|975,984|984,985]/ text[986,989] attr[1007,1012|1014,1061|1013,1014|1061,1062]" attr[1063,1070|1072,1106|1071,1072|1106,1107]" open[989,1109|990,1006|1107,1108]/ text[1109,1111] close[1111,1125|1113,1124] text[1125,1126] close[1126,1141|1128,1140] text[1141,1142] attr[1147,1152|1154,1189|1153,1154|1189,1190]" open[1142,1191|1143,1146] text[1191,1193] open[1193,1202|1194,1200|1200,1201]/ text[1202,1204] attr[1223,1224|1226,1233|1225,1226|1233,1234]" attr[1235,1236|1238,1245|1237,1238|1245,1246]" attr[1247,1252|1254,1260|1253,1254|1260,1261]" attr[1262,1268|1270,1276|1269,1270|1276,1277]" attr[1278,1294|1296,1300|1295,1296|1300,1301]" open[1204,1303|1205,1222|1301,1302]/ text[1303,1304] close[1304,1310|1306,1309] text[1310,1311] attr[1317,1322|1324,1327|1323,1324|1327,1328]" attr[1329,1335|1337,1340|1336,1337|1340,1341]" attr[1342,1346|1348,1353|1347,1348|1353,1354]" attr[1356,1361|1363,1364|1362,1363|1364,1365]" attr[1367,1372|1374,1375|1373,1374|1375,1376]" attr[1378,1387|1389,1390|1388,1389|1390,1391]" attr[1393,1398|1400,1401|1399,1400|1401,1402]" attr[1404,1409|1411,1412|1410,1411|1412,1413]" attr[1415,1421|1423,1424|1422,1423|1424,1425]" attr[1427,1437|1439,1440|1438,1439|1440,1441]' attr[1443,1452|1454,1455|1453,1454|1455,1456]" attr[1458,1465|1467,1497|1466,1467|1497,1498]" attr[1500,1505|1507,1508|1506,1507|1508,1509]" attr[1511,1520|1522,1557|1521,1522|1557,1558]" attr[1560,1567|1569,1570|1568,1569|1570,1571]" attr[1573,1579|1581,1582|1580,1581|1582,1583]" open[1311,1586|1312,1316|1584,1585]/ text[1586,1587] close[1587,1593|1589,1592] text[1593,1594] end=1594
```

## parses: tree

```
Document[0,1594]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,1593] name="svg" name[56,59] content[682,1587] startTag[55,682] endTag[1587,1593]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[100,148] name="xmlns:x" value="http://ns.adobe.com/Extensibility/1.0/" name[100,107] value[109,147]
    attributes[2]: Attribute[155,207] name="xmlns:i" value="http://ns.adobe.com/AdobeIllustrator/10.0/" name[155,162] value[164,206]
    attributes[3]: Attribute[214,259] name="xmlns:graph" value="http://ns.adobe.com/Graphs/1.0/" name[214,225] value[227,258]
    attributes[4]: Attribute[266,325] name="xmlns:a" value="http://ns.adobe.com/AdobeSVGViewerExtensions/3.0/" name[266,273] value[275,324]
    attributes[5]: Attribute[331,371] name="xmlns:f" value="http://ns.adobe.com/Flows/1.0/" name[331,338] value[340,370]
    attributes[6]: Attribute[377,429] name="xmlns:ir" value="http://ns.adobe.com/ImageReplacement/1.0/" name[377,385] value[387,428]
    attributes[7]: Attribute[440,502] name="xmlns:custom" value="http://ns.adobe.com/GenericCustomNamespace/1.0/" name[440,452] value[454,501]
    attributes[8]: Attribute[508,552] name="xmlns:xpath" value="http://ns.adobe.com/XPath/1.0/" name[508,519] value[521,551]
    attributes[9]: Attribute[558,596] name="xmlns:ok" value="A.namespace.we.want.left.in" name[558,566] value[568,595]
    attributes[10]: Attribute[602,634] name="i:viewOrigin" value="190.2959 599.1841" name[602,614] value[616,633]
    attributes[11]: Attribute[635,654] name="i:rulerOrigin" value="0 0" name[635,648] value[650,653]
    attributes[12]: Attribute[655,681] name="i:pageBounds" value="0 792 612 0" name[655,667] value[669,680]
    childNodes[0]: Text[682,683] value="\n"
    childNodes[1]: Element[683,701] name="x:foo" name[684,689] content[690,693] startTag[683,690] endTag[693,701]
      childNodes: Text[690,693] value="bar"
    childNodes[2]: Text[701,702] value="\n"
    childNodes[3]: Element[702,720] name="i:foo" name[703,708] content[709,712] startTag[702,709] endTag[712,720]
      childNodes: Text[709,712] value="bar"
    childNodes[4]: Text[720,721] value="\n"
    childNodes[5]: Element[721,747] name="graph:foo" name[722,731] content[732,735] startTag[721,732] endTag[735,747]
      childNodes: Text[732,735] value="bar"
    childNodes[6]: Text[747,748] value="\n"
    childNodes[7]: Element[748,766] name="a:foo" name[749,754] content[755,758] startTag[748,755] endTag[758,766]
      childNodes: Text[755,758] value="bar"
    childNodes[8]: Text[766,767] value="\n"
    childNodes[9]: Element[767,785] name="f:foo" name[768,773] content[774,777] startTag[767,774] endTag[777,785]
      childNodes: Text[774,777] value="bar"
    childNodes[10]: Text[785,786] value="\n"
    childNodes[11]: Element[786,806] name="ir:foo" name[787,793] content[794,797] startTag[786,794] endTag[797,806]
      childNodes: Text[794,797] value="bar"
    childNodes[12]: Text[806,807] value="\n"
    childNodes[13]: Element[807,835] name="custom:foo" name[808,818] content[819,822] startTag[807,819] endTag[822,835]
      childNodes: Text[819,822] value="bar"
    childNodes[14]: Text[835,836] value="\n"
    childNodes[15]: Element[836,862] name="xpath:foo" name[837,846] content[847,850] startTag[836,847] endTag[850,862]
      childNodes: Text[847,850] value="bar"
    childNodes[16]: Text[862,863] value="\n"
    childNodes[17]: Element[863,1141] name="variableSets" name[864,876] content[920,1126] startTag[863,920] endTag[1126,1141]
      attributes: Attribute[877,919] name="xmlns" value="http://ns.adobe.com/Variables/1.0/" name[877,882] value[884,918]
      childNodes[0]: Text[920,922] value="\n\t"
      childNodes[1]: Element[922,1125] name="variableSet" name[923,934] content[971,1111] startTag[922,971] endTag[1111,1125]
        attributes[0]: Attribute[935,956] name="varSetName" value="binding1" name[935,945] value[947,955]
        attributes[1]: Attribute[957,970] name="locked" value="none" name[957,963] value[965,969]
        childNodes[0]: Text[971,974] value="\n\t\t"
        childNodes[1]: Element[974,986] name="variables" selfClosing name[975,984] content[986,986] startTag[974,986]
        childNodes[2]: Text[986,989] value="\n\t\t"
        childNodes[3]: Element[989,1109] name="v:sampleDataSets" selfClosing name[990,1006] content[1109,1109] startTag[989,1109]
          attributes[0]: Attribute[1007,1062] name="xmlns" value="http://ns.adobe.com/GenericCustomNamespace/1.0/" name[1007,1012] value[1014,1061]
          attributes[1]: Attribute[1063,1107] name="xmlns:v" value="http://ns.adobe.com/Variables/1.0/" name[1063,1070] value[1072,1106]
        childNodes[4]: Text[1109,1111] value="\n\t"
      childNodes[2]: Text[1125,1126] value="\n"
    childNodes[18]: Text[1141,1142] value="\n"
    childNodes[19]: Element[1142,1310] name="sfw" name[1143,1146] content[1191,1304] startTag[1142,1191] endTag[1304,1310]
      attributes: Attribute[1147,1190] name="xmlns" value="http://ns.adobe.com/SaveForWeb/1.0/" name[1147,1152] value[1154,1189]
      childNodes[0]: Text[1191,1193] value="\n\t"
      childNodes[1]: Element[1193,1202] name="slices" selfClosing name[1194,1200] content[1202,1202] startTag[1193,1202]
      childNodes[2]: Text[1202,1204] value="\n\t"
      childNodes[3]: Element[1204,1303] name="sliceSourceBounds" selfClosing name[1205,1222] content[1303,1303] startTag[1204,1303]
        attributes[0]: Attribute[1223,1234] name="y" value="191.664" name[1223,1224] value[1226,1233]
        attributes[1]: Attribute[1235,1246] name="x" value="190.296" name[1235,1236] value[1238,1245]
        attributes[2]: Attribute[1247,1261] name="width" value="225.72" name[1247,1252] value[1254,1260]
        attributes[3]: Attribute[1262,1277] name="height" value="407.52" name[1262,1268] value[1270,1276]
        attributes[4]: Attribute[1278,1301] name="bottomLeftOrigin" value="true" name[1278,1294] value[1296,1300]
      childNodes[4]: Text[1303,1304] value="\n"
    childNodes[20]: Text[1310,1311] value="\n"
    childNodes[21]: Element[1311,1586] name="rect" selfClosing name[1312,1316] content[1586,1586] startTag[1311,1586]
      attributes[0]: Attribute[1317,1328] name="width" value="300" name[1317,1322] value[1324,1327]
      attributes[1]: Attribute[1329,1341] name="height" value="200" name[1329,1335] value[1337,1340]
      attributes[2]: Attribute[1342,1354] name="fill" value="green" name[1342,1346] value[1348,1353]
      attributes[3]: Attribute[1356,1365] name="x:baz" value="1" name[1356,1361] value[1363,1364]
      attributes[4]: Attribute[1367,1376] name="i:baz" value="1" name[1367,1372] value[1374,1375]
      attributes[5]: Attribute[1378,1391] name="graph:baz" value="1" name[1378,1387] value[1389,1390]
      attributes[6]: Attribute[1393,1402] name="a:baz" value="1" name[1393,1398] value[1400,1401]
      attributes[7]: Attribute[1404,1413] name="f:baz" value="1" name[1404,1409] value[1411,1412]
      attributes[8]: Attribute[1415,1425] name="ir:baz" value="1" name[1415,1421] value[1423,1424]
      attributes[9]: Attribute[1427,1441] name="custom:baz" value="1" name[1427,1437] value[1439,1440]
      attributes[10]: Attribute[1443,1456] name="xpath:baz" value="1" name[1443,1452] value[1454,1455]
      attributes[11]: Attribute[1458,1498] name="xmlns:v" value="http://ns.adobe.Variables/1.0/" name[1458,1465] value[1467,1497]
      attributes[12]: Attribute[1500,1509] name="v:baz" value="1" name[1500,1505] value[1507,1508]
      attributes[13]: Attribute[1511,1558] name="xmlns:sfw" value="http://ns.adobe.com/SaveForWeb/1.0/" name[1511,1520] value[1522,1557]
      attributes[14]: Attribute[1560,1571] name="sfw:baz" value="1" name[1560,1567] value[1569,1570]
      attributes[15]: Attribute[1573,1583] name="ok:baz" value="1" name[1573,1579] value[1581,1582]
    childNodes[22]: Text[1586,1587] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:x="http://ns.adobe.com/Extensibility/1.0/"
  xmlns:i="http://ns.adobe.com/AdobeIllustrator/10.0/"
  xmlns:graph="http://ns.adobe.com/Graphs/1.0/"
  xmlns:a="http://ns.adobe.com/AdobeSVGViewerExtensions/3.0/"
  xmlns:f="http://ns.adobe.com/Flows/1.0/"
  xmlns:ir="http://ns.adobe.com/ImageReplacement/1.0/"
  xmlns:custom="http://ns.adobe.com/GenericCustomNamespace/1.0/"
  xmlns:xpath="http://ns.adobe.com/XPath/1.0/"
  xmlns:ok="A.namespace.we.want.left.in" i:viewOrigin="190.2959 599.1841"
  i:rulerOrigin="0 0" i:pageBounds="0 792 612 0"
>
<x:foo>bar</x:foo>
<i:foo>bar</i:foo>
<graph:foo>bar</graph:foo>
<a:foo>bar</a:foo>
<f:foo>bar</f:foo>
<ir:foo>bar</ir:foo>
<custom:foo>bar</custom:foo>
<xpath:foo>bar</xpath:foo>
<variableSets xmlns="http://ns.adobe.com/Variables/1.0/">
	<variableSet varSetName="binding1" locked="none">
		<variables/>
		<v:sampleDataSets
  xmlns="http://ns.adobe.com/GenericCustomNamespace/1.0/"
  xmlns:v="http://ns.adobe.com/Variables/1.0/"
/>
	</variableSet>
</variableSets>
<sfw xmlns="http://ns.adobe.com/SaveForWeb/1.0/">
	<slices/>
	<sliceSourceBounds
  y="191.664" x="190.296" width="225.72" height="407.52" bottomLeftOrigin="true"
/>
</sfw>
<rect
  width="300" height="200" fill="green" x:baz="1" i:baz="1" graph:baz="1"
  a:baz="1" f:baz="1" ir:baz="1" custom:baz='1' xpath:baz="1"
  xmlns:v="http://ns.adobe.Variables/1.0/" v:baz="1"
  xmlns:sfw="http://ns.adobe.com/SaveForWeb/1.0/" sfw:baz="1" ok:baz="1"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:x="http://ns.adobe.com/Extensibility/1.0/" xmlns:i="http://ns.adobe.com/AdobeIllustrator/10.0/" xmlns:graph="http://ns.adobe.com/Graphs/1.0/" xmlns:a="http://ns.adobe.com/AdobeSVGViewerExtensions/3.0/" xmlns:f="http://ns.adobe.com/Flows/1.0/" xmlns:ir="http://ns.adobe.com/ImageReplacement/1.0/" xmlns:custom="http://ns.adobe.com/GenericCustomNamespace/1.0/" xmlns:xpath="http://ns.adobe.com/XPath/1.0/" xmlns:ok="A.namespace.we.want.left.in" i:viewOrigin="190.2959 599.1841" i:rulerOrigin="0 0" i:pageBounds="0 792 612 0">
<x:foo>bar</x:foo>
<i:foo>bar</i:foo>
<graph:foo>bar</graph:foo>
<a:foo>bar</a:foo>
<f:foo>bar</f:foo>
<ir:foo>bar</ir:foo>
<custom:foo>bar</custom:foo>
<xpath:foo>bar</xpath:foo>
<variableSets xmlns="http://ns.adobe.com/Variables/1.0/">
	<variableSet varSetName="binding1" locked="none">
		<variables/>
		<v:sampleDataSets xmlns="http://ns.adobe.com/GenericCustomNamespace/1.0/" xmlns:v="http://ns.adobe.com/Variables/1.0/"/>
	</variableSet>
</variableSets>
<sfw xmlns="http://ns.adobe.com/SaveForWeb/1.0/">
	<slices/>
	<sliceSourceBounds y="191.664" x="190.296" width="225.72" height="407.52" bottomLeftOrigin="true"/>
</sfw>
<rect width="300" height="200" fill="green" x:baz="1" i:baz="1" graph:baz="1" a:baz="1" f:baz="1" ir:baz="1" custom:baz="1" xpath:baz="1" xmlns:v="http://ns.adobe.Variables/1.0/" v:baz="1" xmlns:sfw="http://ns.adobe.com/SaveForWeb/1.0/" sfw:baz="1" ok:baz="1"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:a="http://ns.adobe.com/AdobeSVGViewerExtensions/3.0/" xmlns:custom="http://ns.adobe.com/GenericCustomNamespace/1.0/" xmlns:f="http://ns.adobe.com/Flows/1.0/" xmlns:graph="http://ns.adobe.com/Graphs/1.0/" xmlns:ir="http://ns.adobe.com/ImageReplacement/1.0/" xmlns:ok="A.namespace.we.want.left.in" xmlns:xpath="http://ns.adobe.com/XPath/1.0/"><graph:foo>bar</graph:foo><a:foo>bar</a:foo><f:foo>bar</f:foo><ir:foo>bar</ir:foo><custom:foo>bar</custom:foo><xpath:foo>bar</xpath:foo><variableSets xmlns="http://ns.adobe.com/Variables/1.0/">
	<variableSet locked="none" varSetName="binding1">
		<variables/>
		<v:sampleDataSets xmlns="http://ns.adobe.com/GenericCustomNamespace/1.0/" xmlns:v="http://ns.adobe.com/Variables/1.0/"/>
	</variableSet>
</variableSets><path xmlns:v="http://ns.adobe.Variables/1.0/" a:baz="1" custom:baz="1" d="M0 0h300v200H0" f:baz="1" fill="green" graph:baz="1" ir:baz="1" ok:baz="1" v:baz="1" xpath:baz="1"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:x="http://ns.adobe.com/Extensibility/1.0/" xmlns:i="http://ns.adobe.com/AdobeIllustrator/10.0/" xmlns:graph="http://ns.adobe.com/Graphs/1.0/" xmlns:a="http://ns.adobe.com/AdobeSVGViewerExtensions/3.0/" xmlns:f="http://ns.adobe.com/Flows/1.0/" xmlns:ir="http://ns.adobe.com/ImageReplacement/1.0/" xmlns:custom="http://ns.adobe.com/GenericCustomNamespace/1.0/" xmlns:xpath="http://ns.adobe.com/XPath/1.0/" xmlns:ok="A.namespace.we.want.left.in" i:viewOrigin="190.2959 599.1841" i:rulerOrigin="0 0" i:pageBounds="0 792 612 0">
<x:foo>bar</x:foo>
<i:foo>bar</i:foo>
<graph:foo>bar</graph:foo>
<a:foo>bar</a:foo>
<f:foo>bar</f:foo>
<ir:foo>bar</ir:foo>
<custom:foo>bar</custom:foo>
<xpath:foo>bar</xpath:foo>
<variableSets xmlns="http://ns.adobe.com/Variables/1.0/">
	<variableSet varSetName="binding1" locked="none">
		<variables/>
		<v:sampleDataSets xmlns="http://ns.adobe.com/GenericCustomNamespace/1.0/" xmlns:v="http://ns.adobe.com/Variables/1.0/"/>
	</variableSet>
</variableSets>
<sfw xmlns="http://ns.adobe.com/SaveForWeb/1.0/">
	<slices/>
	<sliceSourceBounds y="191.664" x="190.296" width="225.72" height="407.52" bottomLeftOrigin="true"/>
</sfw>
<rect width="300" height="200" fill="green" x:baz="1" i:baz="1" graph:baz="1" a:baz="1" f:baz="1" ir:baz="1" custom:baz="1" xpath:baz="1" xmlns:v="http://ns.adobe.Variables/1.0/" v:baz="1" xmlns:sfw="http://ns.adobe.com/SaveForWeb/1.0/" sfw:baz="1" ok:baz="1"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg"
     xmlns:x="http://ns.adobe.com/Extensibility/1.0/" 
     xmlns:i="http://ns.adobe.com/AdobeIllustrator/10.0/" 
     xmlns:graph="http://ns.adobe.com/Graphs/1.0/" 
     xmlns:a="http://ns.adobe.com/AdobeSVGViewerExtensions/3.0/"
     xmlns:f="http://ns.adobe.com/Flows/1.0/"
     xmlns:ir="http://ns.adobe.com/ImageReplacement/1.0/"     
     xmlns:custom="http://ns.adobe.com/GenericCustomNamespace/1.0/"
     xmlns:xpath="http://ns.adobe.com/XPath/1.0/"
     xmlns:ok="A.namespace.we.want.left.in"
     i:viewOrigin="190.2959 599.1841" i:rulerOrigin="0 0" i:pageBounds="0 792 612 0">
<x:foo>bar</x:foo>
<i:foo>bar</i:foo>
<graph:foo>bar</graph:foo>
<a:foo>bar</a:foo>
<f:foo>bar</f:foo>
<ir:foo>bar</ir:foo>
<custom:foo>bar</custom:foo>
<xpath:foo>bar</xpath:foo>
<variableSets xmlns="http://ns.adobe.com/Variables/1.0/">
	<variableSet varSetName="binding1" locked="none">
		<variables/>
		<v:sampleDataSets xmlns="http://ns.adobe.com/GenericCustomNamespace/1.0/" xmlns:v="http://ns.adobe.com/Variables/1.0/"/>
	</variableSet>
</variableSets>
<sfw xmlns="http://ns.adobe.com/SaveForWeb/1.0/">
	<slices/>
	<sliceSourceBounds y="191.664" x="190.296" width="225.72" height="407.52" bottomLeftOrigin="true"/>
</sfw>
<rect width="300" height="200" fill="green"
	x:baz="1"
	i:baz="1"
	graph:baz="1"
	a:baz="1"
	f:baz="1"
	ir:baz="1"
	custom:baz='1'
	xpath:baz="1"
	xmlns:v="http://ns.adobe.Variables/1.0/"
	v:baz="1"
	xmlns:sfw="http://ns.adobe.com/SaveForWeb/1.0/"
	sfw:baz="1"
	ok:baz="1" />
</svg>

```
