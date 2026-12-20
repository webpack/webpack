## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,39] attr[44,49|51,54|50,51|54,55]" attr[56,62|64,67|63,64|67,68]" attr[69,74|76,102|75,76|102,103]" open[39,104|40,43] text[104,106] open[106,112|107,111] text[112,115] attr[123,125|127,130|126,127|130,131]" open[115,132|116,122] text[132,136] attr[144,145|147,150|146,147|150,151]" open[136,153|137,143|151,152]/ text[153,156] close[156,165|158,164] text[165,167] close[167,174|169,173] text[174,177] comment[177,245|181,242|177,181]<!-- text[245,247] attr[253,254|256,266|255,256|266,267]" open[247,269|248,252|267,268]/ text[269,271] attr[277,278|280,290|279,280|290,291]" open[271,293|272,276|291,292]/ text[293,295] attr[301,302|304,322|303,304|322,323]" open[295,325|296,300|323,324]/ text[325,327] comment[327,405|331,402|327,331]<!-- text[405,407] attr[413,414|416,432|415,416|432,433]" open[407,435|408,412|433,434]/ text[435,437] comment[437,521|441,518|437,441]<!-- text[521,523] attr[529,530|532,542|531,532|542,543]" attr[544,556|558,567|557,558|567,568]" attr[569,579|581,590|580,581|590,591]" open[523,593|524,528|591,592]/ text[593,595] attr[601,602|604,614|603,604|614,615]" attr[616,621|623,666|622,623|666,667]" open[595,669|596,600|667,668]/ text[669,671] comment[671,748|675,745|671,675]<!-- text[748,750] attr[756,757|759,769|758,759|769,770]" attr[771,777|779,788|778,779|788,789]" open[750,791|751,755|789,790]/ text[791,793] attr[799,800|802,812|801,802|812,813]" attr[814,824|826,835|825,826|835,836]" open[793,838|794,798|836,837]/ text[838,840] attr[846,847|849,859|848,849|859,860]" attr[861,866|868,884|867,868|884,885]" open[840,887|841,845|885,886]/ text[887,889] attr[895,896|898,908|897,898|908,909]" attr[910,915|917,937|916,917|937,938]" open[889,940|890,894|938,939]/ text[940,943] comment[943,1093|947,1090|943,947]<!-- text[1093,1095] attr[1101,1102|1104,1183|1103,1104|1183,1184]" open[1095,1186|1096,1100|1184,1185]/ text[1186,1188] comment[1188,1256|1192,1253|1188,1192]<!-- text[1256,1258] attr[1264,1265|1267,1302|1266,1267|1302,1303]" open[1258,1305|1259,1263|1303,1304]/ text[1305,1307] comment[1307,1406|1311,1403|1307,1311]<!-- text[1406,1408] attr[1414,1415|1417,1454|1416,1417|1454,1455]" open[1408,1457|1409,1413|1455,1456]/ text[1457,1459] comment[1459,1523|1463,1520|1459,1463]<!-- text[1523,1525] attr[1531,1532|1534,1651|1533,1534|1651,1652]" open[1525,1654|1526,1530|1652,1653]/ text[1654,1655] close[1655,1661|1657,1660] text[1661,1662] end=1662
```

## parses: tree

```
Document[0,1662]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" encoding=\"UTF-8\""
  childNodes[1]: Element[39,1661] name="svg" name[40,43] content[104,1655] startTag[39,104] endTag[1655,1661]
    attributes[0]: Attribute[44,55] name="width" value="100" name[44,49] value[51,54]
    attributes[1]: Attribute[56,68] name="height" value="100" name[56,62] value[64,67]
    attributes[2]: Attribute[69,103] name="xmlns" value="http://www.w3.org/2000/svg" name[69,74] value[76,102]
    childNodes[0]: Text[104,106] value="\n "
    childNodes[1]: Element[106,174] name="defs" name[107,111] content[112,167] startTag[106,112] endTag[167,174]
      childNodes[0]: Text[112,115] value="\n  "
      childNodes[1]: Element[115,165] name="marker" name[116,122] content[132,156] startTag[115,132] endTag[156,165]
        attributes: Attribute[123,131] name="id" value="dot" name[123,125] value[127,130]
        childNodes[0]: Text[132,136] value="\n   "
        childNodes[1]: Element[136,153] name="circle" selfClosing name[137,143] content[153,153] startTag[136,153]
          attributes: Attribute[144,151] name="r" value="5px" name[144,145] value[147,150]
        childNodes[2]: Text[153,156] value="\n  "
      childNodes[2]: Text[165,167] value="\n "
    childNodes[2]: Text[174,177] value="\n\n "
    childNodes[3]: Comment[177,245] value=" h/v commands should be collapsed into a single h/v commands "
    childNodes[4]: Text[245,247] value="\n "
    childNodes[5]: Element[247,269] name="path" selfClosing name[248,252] content[269,269] startTag[247,269]
      attributes: Attribute[253,267] name="d" value="m0 0h10 20" name[253,254] value[256,266]
    childNodes[6]: Text[269,271] value="\n "
    childNodes[7]: Element[271,293] name="path" selfClosing name[272,276] content[293,293] startTag[271,293]
      attributes: Attribute[277,291] name="d" value="m0 0v10 20" name[277,278] value[280,290]
    childNodes[8]: Text[293,295] value="\n "
    childNodes[9]: Element[295,325] name="path" selfClosing name[296,300] content[325,325] startTag[295,325]
      attributes: Attribute[301,323] name="d" value="m0 0h10 0.5v10 0.5" name[301,302] value[304,322]
    childNodes[10]: Text[325,327] value="\n "
    childNodes[11]: Comment[327,405] value=" h/v commands should not be collapsed if they have different direction "
    childNodes[12]: Text[405,407] value="\n "
    childNodes[13]: Element[407,435] name="path" selfClosing name[408,412] content[435,435] startTag[407,435]
      attributes: Attribute[413,433] name="d" value="m0 0h10 -1v10 -1" name[413,414] value[416,432]
    childNodes[14]: Text[435,437] value="\n "
    childNodes[15]: Comment[437,521] value=" h/v commands should also be collapsed if only start/end markers are present "
    childNodes[16]: Text[521,523] value="\n "
    childNodes[17]: Element[523,593] name="path" selfClosing name[524,528] content[593,593] startTag[523,593]
      attributes[0]: Attribute[529,543] name="d" value="m0 0h10 20" name[529,530] value[532,542]
      attributes[1]: Attribute[544,568] name="marker-start" value="url(#dot)" name[544,556] value[558,567]
      attributes[2]: Attribute[569,591] name="marker-end" value="url(#dot)" name[569,579] value[581,590]
    childNodes[18]: Text[593,595] value="\n "
    childNodes[19]: Element[595,669] name="path" selfClosing name[596,600] content[669,669] startTag[595,669]
      attributes[0]: Attribute[601,615] name="d" value="m0 0h10 20" name[601,602] value[604,614]
      attributes[1]: Attribute[616,667] name="style" value="marker-start:url(#dot);marker-end:url(#dot)" name[616,621] value[623,666]
    childNodes[20]: Text[669,671] value="\n "
    childNodes[21]: Comment[671,748] value=" h/v commands should be preserved if intermediate markers are present "
    childNodes[22]: Text[748,750] value="\n "
    childNodes[23]: Element[750,791] name="path" selfClosing name[751,755] content[791,791] startTag[750,791]
      attributes[0]: Attribute[756,770] name="d" value="m0 0h10 20" name[756,757] value[759,769]
      attributes[1]: Attribute[771,789] name="marker" value="url(#dot)" name[771,777] value[779,788]
    childNodes[24]: Text[791,793] value="\n "
    childNodes[25]: Element[793,838] name="path" selfClosing name[794,798] content[838,838] startTag[793,838]
      attributes[0]: Attribute[799,813] name="d" value="m0 0h10 20" name[799,800] value[802,812]
      attributes[1]: Attribute[814,836] name="marker-mid" value="url(#dot)" name[814,824] value[826,835]
    childNodes[26]: Text[838,840] value="\n "
    childNodes[27]: Element[840,887] name="path" selfClosing name[841,845] content[887,887] startTag[840,887]
      attributes[0]: Attribute[846,860] name="d" value="m0 0h10 20" name[846,847] value[849,859]
      attributes[1]: Attribute[861,885] name="style" value="marker:url(#dot)" name[861,866] value[868,884]
    childNodes[28]: Text[887,889] value="\n "
    childNodes[29]: Element[889,940] name="path" selfClosing name[890,894] content[940,940] startTag[889,940]
      attributes[0]: Attribute[895,909] name="d" value="m0 0h10 20" name[895,896] value[898,908]
      attributes[1]: Attribute[910,938] name="style" value="marker-mid:url(#dot)" name[910,915] value[917,937]
    childNodes[30]: Text[940,943] value="\n\n "
    childNodes[31]: Comment[943,1093] value=" all consecutive lineto commands pointing into the sam direction\n      should be collapsed into a single (implicit if possible) lineto command "
    childNodes[32]: Text[1093,1095] value="\n "
    childNodes[33]: Element[1095,1186] name="path" selfClosing name[1096,1100] content[1186,1186] startTag[1095,1186]
      attributes: Attribute[1101,1184] name="d" value="m 0 0 l 10 20 0.25 0.5 l 0.75 1.5 l 5 10 0.2 0.4 l 3 6 0.8 1.6 l 0 1 l 1 2 9 18" name[1101,1102] value[1104,1183]
    childNodes[34]: Text[1186,1188] value="\n "
    childNodes[35]: Comment[1188,1256] value=" must not be collapsed (same slope, but different direction) "
    childNodes[36]: Text[1256,1258] value="\n "
    childNodes[37]: Element[1258,1305] name="path" selfClosing name[1259,1263] content[1305,1305] startTag[1258,1305]
      attributes: Attribute[1264,1303] name="d" value="m 0 0 10 10 -20 -20 l 10 10 -20 -20" name[1264,1265] value[1267,1302]
    childNodes[38]: Text[1305,1307] value="\n "
    childNodes[39]: Comment[1307,1406] value=" first parameter pair of a moveto subpath must not be collapsed as it's not drawn on canvas "
    childNodes[40]: Text[1406,1408] value="\n "
    childNodes[41]: Element[1408,1457] name="path" selfClosing name[1409,1413] content[1457,1457] startTag[1408,1457]
      attributes: Attribute[1414,1455] name="d" value="m0 0 1 2 m 1 2 1 2l 1 2 m 1 2 1 2 1 2" name[1414,1415] value[1417,1454]
    childNodes[42]: Text[1457,1459] value="\n "
    childNodes[43]: Comment[1459,1523] value=" real world example of straight path with multiple nodes "
    childNodes[44]: Text[1523,1525] value="\n "
    childNodes[45]: Element[1525,1654] name="path" selfClosing name[1526,1530] content[1654,1654] startTag[1525,1654]
      attributes: Attribute[1531,1652] name="d" value="m 6.3227953,7.1547422 10.6709787,5.9477588 9.20334,5.129731 22.977448,12.807101 30.447251,16.970601 7.898986,4.402712" name[1531,1532] value[1534,1651]
    childNodes[46]: Text[1654,1655] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8"?><svg width="100" height="100" xmlns="http://www.w3.org/2000/svg">
 <defs>
  <marker id="dot">
   <circle r="5px"/>
  </marker>
 </defs>

 <!-- h/v commands should be collapsed into a single h/v commands -->
 <path d="m0 0h10 20"/>
 <path d="m0 0v10 20"/>
 <path d="m0 0h10 0.5v10 0.5"/>
 <!-- h/v commands should not be collapsed if they have different direction -->
 <path d="m0 0h10 -1v10 -1"/>
 <!-- h/v commands should also be collapsed if only start/end markers are present -->
 <path d="m0 0h10 20" marker-start="url(#dot)" marker-end="url(#dot)"/>
 <path d="m0 0h10 20" style="marker-start:url(#dot);marker-end:url(#dot)"/>
 <!-- h/v commands should be preserved if intermediate markers are present -->
 <path d="m0 0h10 20" marker="url(#dot)"/>
 <path d="m0 0h10 20" marker-mid="url(#dot)"/>
 <path d="m0 0h10 20" style="marker:url(#dot)"/>
 <path d="m0 0h10 20" style="marker-mid:url(#dot)"/>

 <!-- all consecutive lineto commands pointing into the sam direction
      should be collapsed into a single (implicit if possible) lineto command -->
 <path
  d="m 0 0 l 10 20 0.25 0.5 l 0.75 1.5 l 5 10 0.2 0.4 l 3 6 0.8 1.6 l 0 1 l 1 2 9 18"
/>
 <!-- must not be collapsed (same slope, but different direction) -->
 <path d="m 0 0 10 10 -20 -20 l 10 10 -20 -20"/>
 <!-- first parameter pair of a moveto subpath must not be collapsed as it's not drawn on canvas -->
 <path d="m0 0 1 2 m 1 2 1 2l 1 2 m 1 2 1 2 1 2"/>
 <!-- real world example of straight path with multiple nodes -->
 <path
  d="m 6.3227953,7.1547422 10.6709787,5.9477588 9.20334,5.129731 22.977448,12.807101 30.447251,16.970601 7.898986,4.402712"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg">
 <defs>
  <marker id="dot">
   <circle r="5px"/>
  </marker>
 </defs>

 
 <path d="m0 0h10 20"/>
 <path d="m0 0v10 20"/>
 <path d="m0 0h10 0.5v10 0.5"/>
 
 <path d="m0 0h10 -1v10 -1"/>
 
 <path d="m0 0h10 20" marker-start="url(#dot)" marker-end="url(#dot)"/>
 <path d="m0 0h10 20" style="marker-start:url(#dot);marker-end:url(#dot)"/>
 
 <path d="m0 0h10 20" marker="url(#dot)"/>
 <path d="m0 0h10 20" marker-mid="url(#dot)"/>
 <path d="m0 0h10 20" style="marker:url(#dot)"/>
 <path d="m0 0h10 20" style="marker-mid:url(#dot)"/>

 
 <path d="m 0 0 l 10 20 0.25 0.5 l 0.75 1.5 l 5 10 0.2 0.4 l 3 6 0.8 1.6 l 0 1 l 1 2 9 18"/>
 
 <path d="m 0 0 10 10 -20 -20 l 10 10 -20 -20"/>
 
 <path d="m0 0 1 2 m 1 2 1 2l 1 2 m 1 2 1 2 1 2"/>
 
 <path d="m 6.3227953,7.1547422 10.6709787,5.9477588 9.20334,5.129731 22.977448,12.807101 30.447251,16.970601 7.898986,4.402712"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg height="100" width="100" xmlns="http://www.w3.org/2000/svg"><marker id="dot"><circle r="5"/></marker><path d="m0 0h10 20"/><path d="m0 0v10 20"/><path d="m0 0h10 .5v10 .5"/><path d="m0 0h10-1v10-1"/><path d="m0 0h10 20" marker-end="url(#dot)" marker-start="url(#dot)"/><path d="m0 0h10 20" style="marker-start:url(#dot);marker-end:url(#dot)"/><path d="m0 0h10 20" marker="url(#dot)"/><path d="m0 0h10 20" marker-mid="url(#dot)"/><path d="m0 0h10 20" style="marker:url(#dot)"/><path d="m0 0h10 20" style="marker-mid:url(#dot)"/><path d="m0 0 10 20 .25.5.75 1.5 5 10 .2.4 3 6 .8 1.6v1l1 2 9 18"/><path d="m0 0 10 10-20-20 10 10-20-20"/><path d="m0 0 1 2m1 2 1 2 1 2m1 2 1 2 1 2"/><path d="m6.3227953 7.1547422 10.6709787 5.9477588 9.20334 5.129731 22.977448 12.807101 30.447251 16.970601 7.898986 4.402712"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg">
 <defs>
  <marker id="dot">
   <circle r="5px"/>
  </marker>
 </defs>

 
 <path d="m0 0h10 20"/>
 <path d="m0 0v10 20"/>
 <path d="m0 0h10 0.5v10 0.5"/>
 
 <path d="m0 0h10 -1v10 -1"/>
 
 <path d="m0 0h10 20" marker-start="url(#dot)" marker-end="url(#dot)"/>
 <path d="m0 0h10 20" style="marker-start:url(#dot);marker-end:url(#dot)"/>
 
 <path d="m0 0h10 20" marker="url(#dot)"/>
 <path d="m0 0h10 20" marker-mid="url(#dot)"/>
 <path d="m0 0h10 20" style="marker:url(#dot)"/>
 <path d="m0 0h10 20" style="marker-mid:url(#dot)"/>

 
 <path d="m 0 0 l 10 20 0.25 0.5 l 0.75 1.5 l 5 10 0.2 0.4 l 3 6 0.8 1.6 l 0 1 l 1 2 9 18"/>
 
 <path d="m 0 0 10 10 -20 -20 l 10 10 -20 -20"/>
 
 <path d="m0 0 1 2 m 1 2 1 2l 1 2 m 1 2 1 2 1 2"/>
 
 <path d="m 6.3227953,7.1547422 10.6709787,5.9477588 9.20334,5.129731 22.977448,12.807101 30.447251,16.970601 7.898986,4.402712"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8"?>
<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg">
 <defs>
  <marker id="dot">
   <circle r="5px"/>
  </marker>
 </defs>

 <!-- h/v commands should be collapsed into a single h/v commands -->
 <path d="m0 0h10 20"/>
 <path d="m0 0v10 20"/>
 <path d="m0 0h10 0.5v10 0.5"/>
 <!-- h/v commands should not be collapsed if they have different direction -->
 <path d="m0 0h10 -1v10 -1"/>
 <!-- h/v commands should also be collapsed if only start/end markers are present -->
 <path d="m0 0h10 20" marker-start="url(#dot)" marker-end="url(#dot)"/>
 <path d="m0 0h10 20" style="marker-start:url(#dot);marker-end:url(#dot)"/>
 <!-- h/v commands should be preserved if intermediate markers are present -->
 <path d="m0 0h10 20" marker="url(#dot)"/>
 <path d="m0 0h10 20" marker-mid="url(#dot)"/>
 <path d="m0 0h10 20" style="marker:url(#dot)"/>
 <path d="m0 0h10 20" style="marker-mid:url(#dot)"/>

 <!-- all consecutive lineto commands pointing into the sam direction
      should be collapsed into a single (implicit if possible) lineto command -->
 <path d="m 0 0 l 10 20 0.25 0.5 l 0.75 1.5 l 5 10 0.2 0.4 l 3 6 0.8 1.6 l 0 1 l 1 2 9 18"/>
 <!-- must not be collapsed (same slope, but different direction) -->
 <path d="m 0 0 10 10 -20 -20 l 10 10 -20 -20"/>
 <!-- first parameter pair of a moveto subpath must not be collapsed as it's not drawn on canvas -->
 <path d="m0 0 1 2 m 1 2 1 2l 1 2 m 1 2 1 2 1 2"/>
 <!-- real world example of straight path with multiple nodes -->
 <path d="m 6.3227953,7.1547422 10.6709787,5.9477588 9.20334,5.129731 22.977448,12.807101 30.447251,16.970601 7.898986,4.402712"/>
</svg>

```
