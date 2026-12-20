## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,39] attr[44,49|51,77|50,51|77,78]" attr[79,90|93,121|92,93|121,122]" attr[123,128|130,133|129,130|133,134]" attr[135,141|143,146|142,143|146,147]" open[39,148|40,43] text[148,150] open[150,153|151,152] text[153,156] attr[162,163|165,167|164,165|167,168]" attr[169,170|172,174|171,172|174,175]" open[156,176|157,161] text[176,187] close[187,194|189,193] text[194,197] attr[204,205|207,209|206,207|209,210]" attr[211,212|214,216|213,214|216,217]" attr[218,223|225,228|224,225|228,229]" attr[230,236|238,240|237,238|240,241]" attr[242,252|254,264|253,254|264,265]" open[197,267|198,203|265,266]/ text[267,270] attr[277,278|280,282|279,280|282,283]" attr[284,285|287,289|286,287|289,290]" attr[291,296|298,301|297,298|301,302]" attr[303,309|311,313|310,311|313,314]" attr[315,325|327,339|326,327|339,340]" open[270,342|271,276|340,341]/ text[342,345] attr[352,353|355,357|354,355|357,358]" attr[359,360|362,365|361,362|365,366]" attr[367,372|374,377|373,374|377,378]" attr[379,385|387,389|386,387|389,390]" attr[391,401|403,426|402,403|426,427]" open[345,429|346,351|427,428]/ text[429,432] comment[432,514|436,511|432,436]<!-- text[514,517] comment[517,630|521,627|517,521]<!-- text[630,632] close[632,636|634,635] text[636,638] attr[641,650|652,666|651,652|666,667]" open[638,668|639,640] text[668,671] attr[677,678|680,682|679,680|682,683]" attr[684,685|687,689|686,687|689,690]" open[671,691|672,676] text[691,719] close[719,726|721,725] text[726,729] attr[736,737|739,741|738,739|741,742]" attr[743,744|746,748|745,746|748,749]" attr[750,755|757,760|756,757|760,761]" attr[762,768|770,772|769,770|772,773]" attr[774,784|786,801|785,786|801,802]" open[729,804|730,735|802,803]/ text[804,807] attr[814,815|817,819|816,817|819,820]" attr[821,822|824,826|823,824|826,827]" attr[828,833|835,838|834,835|838,839]" attr[840,846|848,850|847,848|850,851]" attr[852,862|864,881|863,864|881,882]" open[807,884|808,813|882,883]/ text[884,887] attr[894,895|897,899|896,897|899,900]" attr[901,902|904,907|903,904|907,908]" attr[909,914|916,919|915,916|919,920]" attr[921,927|929,931|928,929|931,932]" attr[933,943|945,973|944,945|973,974]" open[887,976|888,893|974,975]/ text[976,979] comment[979,1061|983,1058|979,983]<!-- text[1061,1064] comment[1064,1184|1068,1181|1064,1068]<!-- text[1184,1186] close[1186,1190|1188,1189] text[1190,1191] close[1191,1197|1193,1196] end=1197
```

## parses: tree

```
Document[0,1197]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" encoding=\"UTF-8\""
  childNodes[1]: Element[39,1197] name="svg" name[40,43] content[148,1191] startTag[39,148] endTag[1191,1197]
    attributes[0]: Attribute[44,78] name="xmlns" value="http://www.w3.org/2000/svg" name[44,49] value[51,77]
    attributes[1]: Attribute[79,122] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[79,90] value[93,121]
    attributes[2]: Attribute[123,134] name="width" value="330" name[123,128] value[130,133]
    attributes[3]: Attribute[135,147] name="height" value="270" name[135,141] value[143,146]
    childNodes[0]: Text[148,150] value="\n "
    childNodes[1]: Element[150,636] name="g" name[151,152] content[153,632] startTag[150,153] endTag[632,636]
      childNodes[0]: Text[153,156] value="\n  "
      childNodes[1]: Element[156,194] name="text" name[157,161] content[176,187] startTag[156,176] endTag[187,194]
        attributes[0]: Attribute[162,168] name="x" value="10" name[162,163] value[165,167]
        attributes[1]: Attribute[169,175] name="y" value="20" name[169,170] value[172,174]
        childNodes: Text[176,187] value="Local files"
      childNodes[2]: Text[194,197] value="\n  "
      childNodes[3]: Element[197,267] name="image" selfClosing name[198,203] content[267,267] startTag[197,267]
        attributes[0]: Attribute[204,210] name="x" value="10" name[204,205] value[207,209]
        attributes[1]: Attribute[211,217] name="y" value="30" name[211,212] value[214,216]
        attributes[2]: Attribute[218,229] name="width" value="150" name[218,223] value[225,228]
        attributes[3]: Attribute[230,241] name="height" value="50" name[230,236] value[238,240]
        attributes[4]: Attribute[242,265] name="xlink:href" value="raster.png" name[242,252] value[254,264]
      childNodes[4]: Text[267,270] value="\n  "
      childNodes[5]: Element[270,342] name="image" selfClosing name[271,276] content[342,342] startTag[270,342]
        attributes[0]: Attribute[277,283] name="x" value="10" name[277,278] value[280,282]
        attributes[1]: Attribute[284,290] name="y" value="90" name[284,285] value[287,289]
        attributes[2]: Attribute[291,302] name="width" value="150" name[291,296] value[298,301]
        attributes[3]: Attribute[303,314] name="height" value="50" name[303,309] value[311,313]
        attributes[4]: Attribute[315,340] name="xlink:href" value="./raster.png" name[315,325] value[327,339]
      childNodes[6]: Text[342,345] value="\n  "
      childNodes[7]: Element[345,429] name="image" selfClosing name[346,351] content[429,429] startTag[345,429]
        attributes[0]: Attribute[352,358] name="x" value="10" name[352,353] value[355,357]
        attributes[1]: Attribute[359,366] name="y" value="150" name[359,360] value[362,365]
        attributes[2]: Attribute[367,378] name="width" value="150" name[367,372] value[374,377]
        attributes[3]: Attribute[379,390] name="height" value="50" name[379,385] value[387,389]
        attributes[4]: Attribute[391,427] name="xlink:href" value="../unittests/raster.png" name[391,401] value[403,426]
      childNodes[8]: Text[429,432] value="\n  "
      childNodes[9]: Comment[432,514] value=" path can also be absolute but this will obviously not work across systems "
      childNodes[10]: Text[514,517] value="\n  "
      childNodes[11]: Comment[517,630] value="<image x=\"10\" y=\"210\" width=\"150\" height=\"50\" xlink:href=\"/E:/Temp/Scour/scour.git/unittests/raster.png\"/>"
      childNodes[12]: Text[630,632] value="\n "
    childNodes[2]: Text[636,638] value="\n "
    childNodes[3]: Element[638,1190] name="g" name[639,640] content[668,1186] startTag[638,668] endTag[1186,1190]
      attributes: Attribute[641,667] name="transform" value="translate(160)" name[641,650] value[652,666]
      childNodes[0]: Text[668,671] value="\n  "
      childNodes[1]: Element[671,726] name="text" name[672,676] content[691,719] startTag[671,691] endTag[719,726]
        attributes[0]: Attribute[677,683] name="x" value="10" name[677,678] value[680,682]
        attributes[1]: Attribute[684,690] name="y" value="20" name[684,685] value[687,689]
        childNodes: Text[691,719] value="Local files (file: protocol)"
      childNodes[2]: Text[726,729] value="\n  "
      childNodes[3]: Element[729,804] name="image" selfClosing name[730,735] content[804,804] startTag[729,804]
        attributes[0]: Attribute[736,742] name="x" value="10" name[736,737] value[739,741]
        attributes[1]: Attribute[743,749] name="y" value="30" name[743,744] value[746,748]
        attributes[2]: Attribute[750,761] name="width" value="150" name[750,755] value[757,760]
        attributes[3]: Attribute[762,773] name="height" value="50" name[762,768] value[770,772]
        attributes[4]: Attribute[774,802] name="xlink:href" value="file:raster.png" name[774,784] value[786,801]
      childNodes[4]: Text[804,807] value="\n  "
      childNodes[5]: Element[807,884] name="image" selfClosing name[808,813] content[884,884] startTag[807,884]
        attributes[0]: Attribute[814,820] name="x" value="10" name[814,815] value[817,819]
        attributes[1]: Attribute[821,827] name="y" value="90" name[821,822] value[824,826]
        attributes[2]: Attribute[828,839] name="width" value="150" name[828,833] value[835,838]
        attributes[3]: Attribute[840,851] name="height" value="50" name[840,846] value[848,850]
        attributes[4]: Attribute[852,882] name="xlink:href" value="file:./raster.png" name[852,862] value[864,881]
      childNodes[6]: Text[884,887] value="\n  "
      childNodes[7]: Element[887,976] name="image" selfClosing name[888,893] content[976,976] startTag[887,976]
        attributes[0]: Attribute[894,900] name="x" value="10" name[894,895] value[897,899]
        attributes[1]: Attribute[901,908] name="y" value="150" name[901,902] value[904,907]
        attributes[2]: Attribute[909,920] name="width" value="150" name[909,914] value[916,919]
        attributes[3]: Attribute[921,932] name="height" value="50" name[921,927] value[929,931]
        attributes[4]: Attribute[933,974] name="xlink:href" value="file:../unittests/raster.png" name[933,943] value[945,973]
      childNodes[8]: Text[976,979] value="\n  "
      childNodes[9]: Comment[979,1061] value=" path can also be absolute but this will obviously not work across systems "
      childNodes[10]: Text[1061,1064] value="\n  "
      childNodes[11]: Comment[1064,1184] value="<image x=\"10\" y=\"210\" width=\"150\" height=\"50\" xlink:href=\"file:///E:/Temp/Scour/scour.git/unittests/raster.png\"/>"
      childNodes[12]: Text[1184,1186] value="\n "
    childNodes[4]: Text[1190,1191] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink= "http://www.w3.org/1999/xlink"
  width="330" height="270"
>
 <g>
  <text x="10" y="20">Local files</text>
  <image x="10" y="30" width="150" height="50" xlink:href="raster.png"/>
  <image x="10" y="90" width="150" height="50" xlink:href="./raster.png"/>
  <image
  x="10" y="150" width="150" height="50" xlink:href="../unittests/raster.png"
/>
  <!-- path can also be absolute but this will obviously not work across systems -->
  <!--<image x="10" y="210" width="150" height="50" xlink:href="/E:/Temp/Scour/scour.git/unittests/raster.png"/>-->
 </g>
 <g transform="translate(160)">
  <text x="10" y="20">Local files (file: protocol)</text>
  <image x="10" y="30" width="150" height="50" xlink:href="file:raster.png"/>
  <image x="10" y="90" width="150" height="50" xlink:href="file:./raster.png"/>
  <image
  x="10" y="150" width="150" height="50"
  xlink:href="file:../unittests/raster.png"
/>
  <!-- path can also be absolute but this will obviously not work across systems -->
  <!--<image x="10" y="210" width="150" height="50" xlink:href="file:///E:/Temp/Scour/scour.git/unittests/raster.png"/>-->
 </g>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="330" height="270">
 <g>
  <text x="10" y="20">Local files</text>
  <image x="10" y="30" width="150" height="50" xlink:href="raster.png"/>
  <image x="10" y="90" width="150" height="50" xlink:href="./raster.png"/>
  <image x="10" y="150" width="150" height="50" xlink:href="../unittests/raster.png"/>
  
  
 </g>
 <g transform="translate(160)">
  <text x="10" y="20">Local files (file: protocol)</text>
  <image x="10" y="30" width="150" height="50" xlink:href="file:raster.png"/>
  <image x="10" y="90" width="150" height="50" xlink:href="file:./raster.png"/>
  <image x="10" y="150" width="150" height="50" xlink:href="file:../unittests/raster.png"/>
  
  
 </g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg height="270" width="330" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><text x="10" y="20">Local files</text><image x="10" y="30" height="50" width="150" xlink:href="raster.png"/><image x="10" y="90" height="50" width="150" xlink:href="./raster.png"/><image x="10" y="150" height="50" width="150" xlink:href="../unittests/raster.png"/><g transform="translate(160)"><text x="10" y="20">Local files (file: protocol)</text><image x="10" y="30" height="50" width="150" xlink:href="file:raster.png"/><image x="10" y="90" height="50" width="150" xlink:href="file:./raster.png"/><image x="10" y="150" height="50" width="150" xlink:href="file:../unittests/raster.png"/></g></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="330" height="270">
 <g>
  <text x="10" y="20">Local files</text>
  <image x="10" y="30" width="150" height="50" xlink:href="raster.png"/>
  <image x="10" y="90" width="150" height="50" xlink:href="./raster.png"/>
  <image x="10" y="150" width="150" height="50" xlink:href="../unittests/raster.png"/>
  
  
 </g>
 <g transform="translate(160)">
  <text x="10" y="20">Local files (file: protocol)</text>
  <image x="10" y="30" width="150" height="50" xlink:href="file:raster.png"/>
  <image x="10" y="90" width="150" height="50" xlink:href="file:./raster.png"/>
  <image x="10" y="150" width="150" height="50" xlink:href="file:../unittests/raster.png"/>
  
  
 </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink= "http://www.w3.org/1999/xlink" width="330" height="270">
 <g>
  <text x="10" y="20">Local files</text>
  <image x="10" y="30" width="150" height="50" xlink:href="raster.png"/>
  <image x="10" y="90" width="150" height="50" xlink:href="./raster.png"/>
  <image x="10" y="150" width="150" height="50" xlink:href="../unittests/raster.png"/>
  <!-- path can also be absolute but this will obviously not work across systems -->
  <!--<image x="10" y="210" width="150" height="50" xlink:href="/E:/Temp/Scour/scour.git/unittests/raster.png"/>-->
 </g>
 <g transform="translate(160)">
  <text x="10" y="20">Local files (file: protocol)</text>
  <image x="10" y="30" width="150" height="50" xlink:href="file:raster.png"/>
  <image x="10" y="90" width="150" height="50" xlink:href="file:./raster.png"/>
  <image x="10" y="150" width="150" height="50" xlink:href="file:../unittests/raster.png"/>
  <!-- path can also be absolute but this will obviously not work across systems -->
  <!--<image x="10" y="210" width="150" height="50" xlink:href="file:///E:/Temp/Scour/scour.git/unittests/raster.png"/>-->
 </g>
</svg>
```
