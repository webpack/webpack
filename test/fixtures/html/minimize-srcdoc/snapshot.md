## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,23] open[23,29|24,28] text[29,30] open[30,37|31,36] text[37,43] close[43,51|45,50] text[51,52] close[52,59|54,58] text[59,60] open[60,66|61,65] text[66,67] attr[75,77|79,84|78,79|84,85]" attr[86,92|94,160|93,94|160,161]" open[67,162|68,74] close[162,171|164,170] text[171,172] attr[180,182|184,190|183,184|190,191]" attr[192,198|200,248|199,200|248,249]' open[172,250|173,179] close[250,259|252,258] text[259,260] attr[268,270|272,278|271,272|278,279]" attr[280,286|288,431|287,288|431,432]" open[260,433|261,267] close[433,442|435,441] text[442,443] attr[451,453|455,460|454,455|460,461]" attr[462,468|470,559|469,470|559,560]" open[443,561|444,450] close[561,570|563,569] text[570,571] attr[579,581|583,590|582,583|590,591]" attr[592,598|600,698|599,600|698,699]" open[571,700|572,578] close[700,709|702,708] text[709,710] attr[718,720|722,730|721,722|730,731]" attr[732,738|740,783|739,740|783,784]" open[710,785|711,717] close[785,794|787,793] text[794,795] attr[803,805|807,820|806,807|820,821]" attr[822,828|830,878|829,830|878,879]" open[795,880|796,802] close[880,889|882,888] text[889,890] attr[898,900|902,907|901,902|907,908]" attr[909,915|917,965|916,917|965,966]" open[890,967|891,897] close[967,976|969,975] text[976,977] attr[985,987|989,1000|988,989|1000,1001]" attr[1002,1008|1010,1098|1009,1010|1098,1099]" open[977,1100|978,984] close[1100,1109|1102,1108] text[1109,1110] attr[1118,1120|1122,1126|1121,1122|1126,1127]" attr[1128,1134|1135,1178] attr[1179,1184|1186,1191|1185,1186|1191,1192]" open[1110,1193|1111,1117] close[1193,1202|1195,1201] text[1202,1203] comment[1203,1233|1207,1230|1203,1207]<!-- text[1233,1234] attr[1242,1246|1248,1264|1247,1248|1264,1265]" open[1234,1266|1235,1241] text[1266,1315] close[1315,1324|1317,1323] text[1324,1325] comment[1325,1365|1329,1362|1325,1329]<!-- text[1365,1366] attr[1374,1376|1378,1383|1377,1378|1383,1384]" attr[1385,1391|1393,1393|1392,1393|1393,1394]" open[1366,1395|1367,1373] close[1395,1404|1397,1403] text[1404,1405] attr[1413,1415|1417,1421|1416,1417|1421,1422]" attr[1423,1426|1428,1438|1427,1428|1438,1439]" open[1405,1440|1406,1412] close[1440,1449|1442,1448] text[1449,1450] attr[1455,1457|1459,1472|1458,1459|1472,1473]" attr[1474,1480|1482,1526|1481,1482|1526,1527]" open[1450,1528|1451,1454] close[1528,1534|1530,1533] text[1534,1535] open[1535,1540|1536,1539] attr[1548,1550|1552,1559|1551,1552|1559,1560]" attr[1561,1567|1569,1613|1568,1569|1613,1614]" open[1540,1615|1541,1547] close[1615,1624|1617,1623] close[1624,1630|1626,1629] text[1630,1631] open[1631,1634|1632,1633] text[1634,1677] close[1677,1681|1679,1680] text[1681,1682] close[1682,1689|1684,1688] text[1689,1690] close[1690,1697|1692,1696] text[1697,1698] end=1698
```

## parses: tree

```
Document[0,1698]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,1698] name="html" name[17,21] content[22,1698] startTag[16,22]
    childNodes[0]: Element[23,52] name="head" name[24,28] content[29,52] startTag[23,29]
      childNodes[0]: Text[29,30] value="\n"
      childNodes[1]: Element[30,51] name="title" name[31,36] content[37,43] startTag[30,37] endTag[43,51]
        childNodes: Text[37,43] value="Srcdoc"
      childNodes[2]: Text[51,52] value="\n"
    childNodes[1]: Text[59,60] value="\n"
    childNodes[2]: Element[60,1698] name="body" name[61,65] content[66,1698] startTag[60,66]
      childNodes[0]: Text[66,67] value="\n"
      childNodes[1]: Element[67,171] name="iframe" name[68,74] content[162,162] startTag[67,162] endTag[162,171]
        attributes[0]: Attribute[75,85] name="id" value="basic" name[75,77] value[79,84]
        attributes[1]: Attribute[86,161] name="srcdoc" value="<!-- dropped --><p    class=\"a\">hi</p>" name[86,92] value[94,160]
      childNodes[2]: Text[171,172] value="\n"
      childNodes[3]: Element[172,259] name="iframe" name[173,179] content[250,250] startTag[172,250] endTag[250,259]
        attributes[0]: Attribute[180,191] name="id" value="single" name[180,182] value[184,190]
        attributes[1]: Attribute[192,249] name="srcdoc" value="<!-- dropped --><b   >bold</b>" name[192,198] value[200,248]
      childNodes[4]: Text[259,260] value="\n"
      childNodes[5]: Element[260,442] name="iframe" name[261,267] content[433,433] startTag[260,433] endTag[433,442]
        attributes[0]: Attribute[268,279] name="id" value="nested" name[268,270] value[272,278]
        attributes[1]: Attribute[280,432] name="srcdoc" value="<!-- dropped --><iframe srcdoc=\"&lt;!-- dropped --&gt;&lt;i   &gt;deep&lt;/i&gt;\"></iframe>" name[280,286] value[288,431]
      childNodes[6]: Text[442,443] value="\n"
      childNodes[7]: Element[443,570] name="iframe" name[444,450] content[561,561] startTag[443,561] endTag[561,570]
        attributes[0]: Attribute[451,461] name="id" value="style" name[451,453] value[455,460]
        attributes[1]: Attribute[462,560] name="srcdoc" value="<style>  .a  {  color : #ff0000  }  </style><p class=a>styled</p>" name[462,468] value[470,559]
      childNodes[8]: Text[570,571] value="\n"
      childNodes[9]: Element[571,709] name="iframe" name[572,578] content[700,700] startTag[571,700] endTag[700,709]
        attributes[0]: Attribute[579,591] name="id" value="doctype" name[579,581] value[583,590]
        attributes[1]: Attribute[592,699] name="srcdoc" value="<!DOCTYPE html><html><body><p   >whole</p></body></html>" name[592,598] value[600,698]
      childNodes[10]: Text[709,710] value="\n"
      childNodes[11]: Element[710,794] name="iframe" name[711,717] content[785,785] startTag[710,785] endTag[785,794]
        attributes[0]: Attribute[718,731] name="id" value="entities" name[718,720] value[722,730]
        attributes[1]: Attribute[732,784] name="srcdoc" value="<p>a &amp; b &lt; c</p>" name[732,738] value[740,783]
      childNodes[12]: Text[794,795] value="\n"
      childNodes[13]: Element[795,889] name="iframe" name[796,802] content[880,880] startTag[795,880] endTag[880,889]
        attributes[0]: Attribute[803,821] name="id" value="quote-in-body" name[803,805] value[807,820]
        attributes[1]: Attribute[822,879] name="srcdoc" value="<p title=\"q\"   >quoted</p>" name[822,828] value[830,878]
      childNodes[14]: Text[889,890] value="\n"
      childNodes[15]: Element[890,976] name="iframe" name[891,897] content[967,967] startTag[890,967] endTag[967,976]
        attributes[0]: Attribute[898,908] name="id" value="upper" name[898,900] value[902,907]
        attributes[1]: Attribute[909,966] name="srcdoc" value="<!-- dropped --><em   >up</em>" name[909,915] value[917,965]
      childNodes[16]: Text[976,977] value="\n"
      childNodes[17]: Element[977,1109] name="iframe" name[978,984] content[1100,1100] startTag[977,1100] endTag[1100,1109]
        attributes[0]: Attribute[985,1001] name="id" value="conditional" name[985,987] value[989,1000]
        attributes[1]: Attribute[1002,1099] name="srcdoc" value="<!--[if IE]><p    class=\"ie\">downlevel</p><![endif]-->" name[1002,1008] value[1010,1098]
      childNodes[18]: Text[1109,1110] value="\n"
      childNodes[19]: Element[1110,1202] name="iframe" name[1111,1117] content[1193,1193] startTag[1110,1193] endTag[1193,1202]
        attributes[0]: Attribute[1118,1127] name="id" value="bare" name[1118,1120] value[1122,1126]
        attributes[1]: Attribute[1128,1178] name="srcdoc" value="<!--dropped--><p>bare</p>" name[1128,1134] value[1135,1178]
        attributes[2]: Attribute[1179,1192] name="title" value="after" name[1179,1184] value[1186,1191]
      childNodes[20]: Text[1202,1203] value="\n"
      childNodes[21]: Comment[1203,1233] value="[if  IE ]> IE <![endif]"
      childNodes[22]: Text[1233,1234] value="\n"
      childNodes[23]: Element[1234,1324] name="script" name[1235,1241] content[1266,1315] startTag[1234,1266] endTag[1315,1324]
        attributes: Attribute[1242,1265] name="type" value="application/json" name[1242,1246] value[1248,1264]
        childNodes: Text[1266,1315] value="{\"cc\":\"<!--[if IE]><p   >script</p><![endif]-->\"}"
      childNodes[24]: Text[1324,1325] value="\n"
      childNodes[25]: Comment[1325,1365] value="[if IE]><p   >script</p><![endif]"
      childNodes[26]: Text[1365,1366] value="\n"
      childNodes[27]: Element[1366,1404] name="iframe" name[1367,1373] content[1395,1395] startTag[1366,1395] endTag[1395,1404]
        attributes[0]: Attribute[1374,1384] name="id" value="empty" name[1374,1376] value[1378,1383]
        attributes[1]: Attribute[1385,1394] name="srcdoc" name[1385,1391] value[1393,1393]
      childNodes[28]: Text[1404,1405] value="\n"
      childNodes[29]: Element[1405,1449] name="iframe" name[1406,1412] content[1440,1440] startTag[1405,1440] endTag[1440,1449]
        attributes[0]: Attribute[1413,1422] name="id" value="none" name[1413,1415] value[1417,1421]
        attributes[1]: Attribute[1423,1439] name="src" value="child.html" name[1423,1426] value[1428,1438]
      childNodes[30]: Text[1449,1450] value="\n"
      childNodes[31]: Element[1450,1534] name="div" name[1451,1454] content[1528,1528] startTag[1450,1528] endTag[1528,1534]
        attributes[0]: Attribute[1455,1473] name="id" value="not-an-iframe" name[1455,1457] value[1459,1472]
        attributes[1]: Attribute[1474,1527] name="srcdoc" value="<!-- kept --><p   >div</p>" name[1474,1480] value[1482,1526]
      childNodes[32]: Text[1534,1535] value="\n"
      childNodes[33]: Element[1535,1630] name="svg" svg name[1536,1539] content[1540,1624] startTag[1535,1540] endTag[1624,1630]
        childNodes: Element[1540,1624] name="iframe" svg name[1541,1547] content[1615,1615] startTag[1540,1615] endTag[1615,1624]
          attributes[0]: Attribute[1548,1560] name="id" value="foreign" name[1548,1550] value[1552,1559]
          attributes[1]: Attribute[1561,1614] name="srcdoc" value="<!-- kept --><p   >svg</p>" name[1561,1567] value[1569,1613]
      childNodes[34]: Text[1630,1631] value="\n"
      childNodes[35]: Element[1631,1681] name="p" name[1632,1633] content[1634,1677] startTag[1631,1634] endTag[1677,1681]
        childNodes: Text[1634,1677] value="the word srcdoc in text is not an attribute"
      childNodes[36]: Text[1681,1698] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html>
<head>
<title>Srcdoc</title>
</head>
<body>
<iframe
      id="basic"
      srcdoc='&lt;!-- dropped --&gt;&lt;p    class="a"&gt;hi&lt;/p&gt;'
    ></iframe>
<iframe
      id="single"
      srcdoc="&lt;!-- dropped --&gt;&lt;b   &gt;bold&lt;/b&gt;"
    ></iframe>
<iframe
      id="nested"
      srcdoc='&lt;!-- dropped --&gt;&lt;iframe srcdoc="&amp;lt;!-- dropped --&amp;gt;&amp;lt;i   &amp;gt;deep&amp;lt;/i&amp;gt;"&gt;&lt;/iframe&gt;'
    ></iframe>
<iframe
      id="style"
      srcdoc="&lt;style&gt;  .a  {  color : #ff0000  }  &lt;/style&gt;&lt;p class=a&gt;styled&lt;/p&gt;"
    ></iframe>
<iframe
      id="doctype"
      srcdoc="&lt;!DOCTYPE html&gt;&lt;html&gt;&lt;body&gt;&lt;p   &gt;whole&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;"
    ></iframe>
<iframe
      id="entities"
      srcdoc="&lt;p&gt;a &amp;amp; b &amp;lt; c&lt;/p&gt;"
    ></iframe>
<iframe
      id="quote-in-body"
      srcdoc='&lt;p title="q"   &gt;quoted&lt;/p&gt;'
    ></iframe>
<iframe
      id="upper"
      SRCDOC="&lt;!-- dropped --&gt;&lt;em   &gt;up&lt;/em&gt;"
    ></iframe>
<iframe
      id="conditional"
      srcdoc='&lt;!--[if IE]&gt;&lt;p    class="ie"&gt;downlevel&lt;/p&gt;&lt;![endif]--&gt;'
    ></iframe>
<iframe
      id="bare"
      srcdoc="&lt;!--dropped--&gt;&lt;p&gt;bare&lt;/p&gt;"
      title="after"
    ></iframe>
<!--[if  IE ]> IE <![endif]-->
<script type="application/json"
      >{"cc":"<!--[if IE]><p   >script</p><![endif]-->"}</script
    >
<!--[if IE]><p>script</p><![endif]-->
<iframe id="empty" srcdoc=""></iframe>
<iframe id="none" src="child.html"></iframe>
<div
      id="not-an-iframe"
      srcdoc="&lt;!-- kept --&gt;&lt;p   &gt;div&lt;/p&gt;"
    ></div>
<svg
      ><iframe
        id="foreign"
        srcdoc="&lt;!-- kept --&gt;&lt;p   &gt;svg&lt;/p&gt;"
      ></iframe></svg
    >
<p>the word srcdoc in text is not an attribute</p>
</body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title>Srcdoc</title></head><body>
<iframe id=basic srcdoc='<!-- dropped --><p    class="a">hi</p>'></iframe>
<iframe id=single srcdoc="<!-- dropped --><b   >bold</b>"></iframe>
<iframe id=nested srcdoc='<!-- dropped --><iframe srcdoc="&amp;lt;!-- dropped --&amp;gt;&amp;lt;i   &amp;gt;deep&amp;lt;/i&amp;gt;"></iframe>'></iframe>
<iframe id=style srcdoc="<style>  .a  {  color : #ff0000  }  </style><p class=a>styled</p>"></iframe>
<iframe id=doctype srcdoc="<!DOCTYPE html><html><body><p   >whole</p></body></html>"></iframe>
<iframe id=entities srcdoc="<p>a &amp;amp; b &amp;lt; c</p>"></iframe>
<iframe id=quote-in-body srcdoc='<p title="q"   >quoted</p>'></iframe>
<iframe id=upper srcdoc="<!-- dropped --><em   >up</em>"></iframe>
<iframe id=conditional srcdoc='<!--[if IE]><p    class="ie">downlevel</p><![endif]-->'></iframe>
<iframe id=bare srcdoc="<!--dropped--><p>bare</p>" title=after></iframe>
<!--[if  IE ]> IE <![endif]-->
<script type=application/json>{"cc":"<!--[if IE]><p   >script</p><![endif]-->"}</script>
<!--[if IE]><p   >script</p><![endif]-->
<iframe id=empty srcdoc></iframe>
<iframe id=none src=child.html></iframe>
<div id=not-an-iframe srcdoc="<!-- kept --><p   >div</p>"></div>
<svg><iframe id=foreign srcdoc="<!-- kept --><p   >svg</p>"></iframe></svg>
<p>the word srcdoc in text is not an attribute</p>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
<head>
<title>Srcdoc</title>
</head>
<body>
<iframe id="basic" srcdoc="&lt;!-- dropped --&gt;&lt;p    class=&quot;a&quot;&gt;hi&lt;/p&gt;"></iframe>
<iframe id="single" srcdoc='&lt;!-- dropped --&gt;&lt;b   &gt;bold&lt;/b&gt;'></iframe>
<iframe id="nested" srcdoc="&lt;!-- dropped --&gt;&lt;iframe srcdoc=&quot;&amp;lt;!-- dropped --&amp;gt;&amp;lt;i   &amp;gt;deep&amp;lt;/i&amp;gt;&quot;&gt;&lt;/iframe&gt;"></iframe>
<iframe id="style" srcdoc="&lt;style&gt;  .a  {  color : #ff0000  }  &lt;/style&gt;&lt;p class=a&gt;styled&lt;/p&gt;"></iframe>
<iframe id="doctype" srcdoc="&lt;!DOCTYPE html&gt;&lt;html&gt;&lt;body&gt;&lt;p   &gt;whole&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;"></iframe>
<iframe id="entities" srcdoc="&lt;p&gt;a &amp;amp; b &amp;lt; c&lt;/p&gt;"></iframe>
<iframe id="quote-in-body" srcdoc="&lt;p title=&quot;q&quot;   &gt;quoted&lt;/p&gt;"></iframe>
<iframe id="upper" SRCDOC="&lt;!-- dropped --&gt;&lt;em   &gt;up&lt;/em&gt;"></iframe>
<iframe id="conditional" srcdoc="&lt;!--[if IE]&gt;&lt;p    class=&quot;ie&quot;&gt;downlevel&lt;/p&gt;&lt;![endif]--&gt;"></iframe>
<iframe id="bare" srcdoc=&lt;!--dropped--&gt;&lt;p&gt;bare&lt;/p&gt; title="after"></iframe>
<!--[if  IE ]> IE <![endif]-->
<script type="application/json">{"cc":"<!--[if IE]><p   >script</p><![endif]-->"}</script>
<!--[if IE]><p   >script</p><![endif]-->
<iframe id="empty" srcdoc=""></iframe>
<iframe id="none" src="child.html"></iframe>
<div id="not-an-iframe" srcdoc="&lt;!-- kept --&gt;&lt;p   &gt;div&lt;/p&gt;"></div>
<svg><iframe id="foreign" srcdoc="&lt;!-- kept --&gt;&lt;p   &gt;svg&lt;/p&gt;"></iframe></svg>
<p>the word srcdoc in text is not an attribute</p>
</body>
</html>

```
