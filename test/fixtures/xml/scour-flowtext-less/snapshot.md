## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] comment[55,112|59,109|55,59]<!-- text[112,114] attr[122,130|132,164|131,132|164,165]" attr[169,177|179,209|178,179|209,210]" attr[214,223|225,268|224,225|268,269]" attr[273,282|284,310|283,284|310,311]" attr[315,320|322,348|321,322|348,349]" attr[353,367|369,419|368,369|419,420]" attr[424,438|440,483|439,440|483,484]" attr[488,493|495,500|494,495|500,501]" attr[505,511|513,518|512,513|518,519]" attr[523,525|527,531|526,527|531,532]" attr[536,543|545,548|544,545|548,549]" attr[553,569|571,583|570,571|583,584]" attr[588,604|606,623|605,606|623,624]" open[114,625|115,118] text[625,628] attr[639,641|643,648|642,643|648,649]" open[628,652|629,633|650,651]/ text[652,655] attr[680,682|684,688|683,684|688,689]" attr[695,704|706,713|705,706|713,714]" attr[720,731|733,740|732,733|740,741]" attr[747,760|762,765|761,762|765,766]" attr[772,792|794,797|793,794|797,798]" attr[804,823|825,826|824,825|826,827]" attr[833,846|848,852|847,848|852,853]" attr[859,870|872,875|871,872|875,876]" attr[882,893|895,898|894,895|898,899]" attr[905,928|930,932|929,930|932,933]" attr[939,961|963,969|962,963|969,970]" attr[976,984|986,991|985,986|991,992]" attr[998,1019|1021,1025|1020,1021|1025,1026]" attr[1032,1054|1056,1059|1055,1056|1059,1060]" attr[1066,1083|1085,1087|1084,1085|1087,1088]" attr[1094,1111|1113,1115|1112,1113|1115,1116]" attr[1122,1147|1149,1150|1148,1149|1150,1151]" open[655,1154|656,674|1152,1153]/ text[1154,1157] attr[1172,1174|1176,1185|1175,1176|1185,1186]" open[1157,1187|1158,1166] text[1187,1192] open[1192,1201|1193,1200] text[1201,1208] attr[1226,1235|1237,1237|1236,1237|1237,1238]" open[1208,1239|1209,1216] text[1239,1248] open[1248,1259|1249,1258] text[1259,1272] close[1272,1284|1274,1283] text[1284,1293] attr[1313,1325|1327,1365|1326,1327|1365,1366]" open[1293,1369|1294,1301|1367,1368]/ text[1369,1378] open[1378,1390|1379,1387|1388,1389]/ text[1390,1397] close[1397,1407|1399,1406] text[1407,1412] close[1412,1422|1414,1421] text[1422,1425] close[1425,1436|1427,1435] text[1436,1439] attr[1447,1461|1463,1470|1462,1463|1470,1471]" attr[1477,1495|1497,1502|1496,1497|1502,1503]" attr[1509,1511|1513,1519|1512,1513|1519,1520]" open[1439,1521|1440,1441] text[1521,1526] attr[1539,1548|1550,1558|1549,1550|1558,1559]" attr[1567,1572|1574,1735|1573,1574|1735,1736]" attr[1744,1745|1747,1756|1746,1747|1756,1757]" attr[1765,1766|1768,1777|1767,1768|1777,1778]" attr[1786,1788|1790,1798|1789,1790|1798,1799]" attr[1807,1827|1829,1833|1828,1829|1833,1834]" open[1526,1835|1527,1531] attr[1851,1864|1866,1870|1865,1866|1870,1871]" attr[1881,1883|1885,1894|1884,1885|1894,1895]" attr[1905,1906|1908,1917|1907,1908|1917,1918]" attr[1928,1929|1931,1940|1930,1931|1940,1941]" open[1835,1942|1836,1841] text[1942,1946] close[1946,1954|1948,1953] close[1954,1961|1956,1960] text[1961,1964] close[1964,1968|1966,1967] text[1968,1969] close[1969,1975|1971,1974] text[1975,1976] end=1976
```

## parses: tree

```
Document[0,1976]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Comment[55,112] value=" Created with Inkscape (http://www.inkscape.org/) "
  childNodes[2]: Element[114,1975] name="svg" name[115,118] content[625,1969] startTag[114,625] endTag[1969,1975]
    attributes[0]: Attribute[122,165] name="xmlns:dc" value="http://purl.org/dc/elements/1.1/" name[122,130] value[132,164]
    attributes[1]: Attribute[169,210] name="xmlns:cc" value="http://creativecommons.org/ns#" name[169,177] value[179,209]
    attributes[2]: Attribute[214,269] name="xmlns:rdf" value="http://www.w3.org/1999/02/22-rdf-syntax-ns#" name[214,223] value[225,268]
    attributes[3]: Attribute[273,311] name="xmlns:svg" value="http://www.w3.org/2000/svg" name[273,282] value[284,310]
    attributes[4]: Attribute[315,349] name="xmlns" value="http://www.w3.org/2000/svg" name[315,320] value[322,348]
    attributes[5]: Attribute[353,420] name="xmlns:sodipodi" value="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" name[353,367] value[369,419]
    attributes[6]: Attribute[424,484] name="xmlns:inkscape" value="http://www.inkscape.org/namespaces/inkscape" name[424,438] value[440,483]
    attributes[7]: Attribute[488,501] name="width" value="210mm" name[488,493] value[495,500]
    attributes[8]: Attribute[505,519] name="height" value="297mm" name[505,511] value[513,518]
    attributes[9]: Attribute[523,532] name="id" value="svg2" name[523,525] value[527,531]
    attributes[10]: Attribute[536,549] name="version" value="1.1" name[536,543] value[545,548]
    attributes[11]: Attribute[553,584] name="inkscape:version" value="0.48.4 r9939" name[553,569] value[571,583]
    attributes[12]: Attribute[588,624] name="sodipodi:docname" value="flowtext-less.svg" name[588,604] value[606,623]
    childNodes[0]: Text[625,628] value="\n  "
    childNodes[1]: Element[628,652] name="defs" selfClosing name[629,633] content[652,652] startTag[628,652]
      attributes: Attribute[639,649] name="id" value="defs4" name[639,641] value[643,648]
    childNodes[2]: Text[652,655] value="\n  "
    childNodes[3]: Element[655,1154] name="sodipodi:namedview" selfClosing name[656,674] content[1154,1154] startTag[655,1154]
      attributes[0]: Attribute[680,689] name="id" value="base" name[680,682] value[684,688]
      attributes[1]: Attribute[695,714] name="pagecolor" value="#ffffff" name[695,704] value[706,713]
      attributes[2]: Attribute[720,741] name="bordercolor" value="#666666" name[720,731] value[733,740]
      attributes[3]: Attribute[747,766] name="borderopacity" value="1.0" name[747,760] value[762,765]
      attributes[4]: Attribute[772,798] name="inkscape:pageopacity" value="0.0" name[772,792] value[794,797]
      attributes[5]: Attribute[804,827] name="inkscape:pageshadow" value="2" name[804,823] value[825,826]
      attributes[6]: Attribute[833,853] name="inkscape:zoom" value="0.35" name[833,846] value[848,852]
      attributes[7]: Attribute[859,876] name="inkscape:cx" value="350" name[859,870] value[872,875]
      attributes[8]: Attribute[882,899] name="inkscape:cy" value="520" name[882,893] value[895,898]
      attributes[9]: Attribute[905,933] name="inkscape:document-units" value="px" name[905,928] value[930,932]
      attributes[10]: Attribute[939,970] name="inkscape:current-layer" value="layer1" name[939,961] value[963,969]
      attributes[11]: Attribute[976,992] name="showgrid" value="false" name[976,984] value[986,991]
      attributes[12]: Attribute[998,1026] name="inkscape:window-width" value="1559" name[998,1019] value[1021,1025]
      attributes[13]: Attribute[1032,1060] name="inkscape:window-height" value="876" name[1032,1054] value[1056,1059]
      attributes[14]: Attribute[1066,1088] name="inkscape:window-x" value="41" name[1066,1083] value[1085,1087]
      attributes[15]: Attribute[1094,1116] name="inkscape:window-y" value="24" name[1094,1111] value[1113,1115]
      attributes[16]: Attribute[1122,1151] name="inkscape:window-maximized" value="1" name[1122,1147] value[1149,1150]
    childNodes[4]: Text[1154,1157] value="\n  "
    childNodes[5]: Element[1157,1436] name="metadata" name[1158,1166] content[1187,1425] startTag[1157,1187] endTag[1425,1436]
      attributes: Attribute[1172,1186] name="id" value="metadata7" name[1172,1174] value[1176,1185]
      childNodes[0]: Text[1187,1192] value="\n    "
      childNodes[1]: Element[1192,1422] name="rdf:RDF" name[1193,1200] content[1201,1412] startTag[1192,1201] endTag[1412,1422]
        childNodes[0]: Text[1201,1208] value="\n      "
        childNodes[1]: Element[1208,1407] name="cc:Work" name[1209,1216] content[1239,1397] startTag[1208,1239] endTag[1397,1407]
          attributes: Attribute[1226,1238] name="rdf:about" name[1226,1235] value[1237,1237]
          childNodes[0]: Text[1239,1248] value="\n        "
          childNodes[1]: Element[1248,1284] name="dc:format" name[1249,1258] content[1259,1272] startTag[1248,1259] endTag[1272,1284]
            childNodes: Text[1259,1272] value="image/svg+xml"
          childNodes[2]: Text[1284,1293] value="\n        "
          childNodes[3]: Element[1293,1369] name="dc:type" selfClosing name[1294,1301] content[1369,1369] startTag[1293,1369]
            attributes: Attribute[1313,1366] name="rdf:resource" value="http://purl.org/dc/dcmitype/StillImage" name[1313,1325] value[1327,1365]
          childNodes[4]: Text[1369,1378] value="\n        "
          childNodes[5]: Element[1378,1390] name="dc:title" selfClosing name[1379,1387] content[1390,1390] startTag[1378,1390]
          childNodes[6]: Text[1390,1397] value="\n      "
        childNodes[2]: Text[1407,1412] value="\n    "
      childNodes[2]: Text[1422,1425] value="\n  "
    childNodes[6]: Text[1436,1439] value="\n  "
    childNodes[7]: Element[1439,1968] name="g" name[1440,1441] content[1521,1964] startTag[1439,1521] endTag[1964,1968]
      attributes[0]: Attribute[1447,1471] name="inkscape:label" value="Ebene 1" name[1447,1461] value[1463,1470]
      attributes[1]: Attribute[1477,1503] name="inkscape:groupmode" value="layer" name[1477,1495] value[1497,1502]
      attributes[2]: Attribute[1509,1520] name="id" value="layer1" name[1509,1511] value[1513,1519]
      childNodes[0]: Text[1521,1526] value="\n    "
      childNodes[1]: Element[1526,1961] name="text" name[1527,1531] content[1835,1954] startTag[1526,1835] endTag[1954,1961]
        attributes[0]: Attribute[1539,1559] name="xml:space" value="preserve" name[1539,1548] value[1550,1558]
        attributes[1]: Attribute[1567,1736] name="style" value="font-size:40px;font-style:normal;font-weight:normal;line-height:125%;letter-spacing:0px;word-spacing:0px;fill:#000000;fill-opacity:1;stroke:none;font-family:Sans" name[1567,1572] value[1574,1735]
        attributes[2]: Attribute[1744,1757] name="x" value="142.85715" name[1744,1745] value[1747,1756]
        attributes[3]: Attribute[1765,1778] name="y" value="638.07648" name[1765,1766] value[1768,1777]
        attributes[4]: Attribute[1786,1799] name="id" value="text2997" name[1786,1788] value[1790,1798]
        attributes[5]: Attribute[1807,1834] name="sodipodi:linespacing" value="125%" name[1807,1827] value[1829,1833]
        childNodes: Element[1835,1954] name="tspan" name[1836,1841] content[1942,1946] startTag[1835,1942] endTag[1946,1954]
          attributes[0]: Attribute[1851,1871] name="sodipodi:role" value="line" name[1851,1864] value[1866,1870]
          attributes[1]: Attribute[1881,1895] name="id" value="tspan2999" name[1881,1883] value[1885,1894]
          attributes[2]: Attribute[1905,1918] name="x" value="142.85715" name[1905,1906] value[1908,1917]
          attributes[3]: Attribute[1928,1941] name="y" value="638.07648" name[1928,1929] value[1931,1940]
          childNodes: Text[1942,1946] value="abcd"
      childNodes[2]: Text[1961,1964] value="\n  "
    childNodes[8]: Text[1968,1969] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><!-- Created with Inkscape (http://www.inkscape.org/) --><svg
  xmlns:dc="http://purl.org/dc/elements/1.1/"
  xmlns:cc="http://creativecommons.org/ns#"
  xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
  xmlns:svg="http://www.w3.org/2000/svg" xmlns="http://www.w3.org/2000/svg"
  xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
  xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="210mm"
  height="297mm" id="svg2" version="1.1" inkscape:version="0.48.4 r9939"
  sodipodi:docname="flowtext-less.svg"
>
  <defs id="defs4"/>
  <sodipodi:namedview
  id="base" pagecolor="#ffffff" bordercolor="#666666" borderopacity="1.0"
  inkscape:pageopacity="0.0" inkscape:pageshadow="2" inkscape:zoom="0.35"
  inkscape:cx="350" inkscape:cy="520" inkscape:document-units="px"
  inkscape:current-layer="layer1" showgrid="false" inkscape:window-width="1559"
  inkscape:window-height="876" inkscape:window-x="41" inkscape:window-y="24"
  inkscape:window-maximized="1"
/>
  <metadata id="metadata7">
    <rdf:RDF>
      <cc:Work rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type rdf:resource="http://purl.org/dc/dcmitype/StillImage"/>
        <dc:title />
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <g inkscape:label="Ebene 1" inkscape:groupmode="layer" id="layer1">
    <text
  xml:space="preserve"
  style="font-size:40px;font-style:normal;font-weight:normal;line-height:125%;letter-spacing:0px;word-spacing:0px;fill:#000000;fill-opacity:1;stroke:none;font-family:Sans"
  x="142.85715" y="638.07648" id="text2997" sodipodi:linespacing="125%"
><tspan sodipodi:role="line" id="tspan2999" x="142.85715" y="638.07648">abcd</tspan></text>
  </g>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:cc="http://creativecommons.org/ns#" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:svg="http://www.w3.org/2000/svg" xmlns="http://www.w3.org/2000/svg" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="210mm" height="297mm" id="svg2" version="1.1" inkscape:version="0.48.4 r9939" sodipodi:docname="flowtext-less.svg">
  <defs id="defs4"/>
  <sodipodi:namedview id="base" pagecolor="#ffffff" bordercolor="#666666" borderopacity="1.0" inkscape:pageopacity="0.0" inkscape:pageshadow="2" inkscape:zoom="0.35" inkscape:cx="350" inkscape:cy="520" inkscape:document-units="px" inkscape:current-layer="layer1" showgrid="false" inkscape:window-width="1559" inkscape:window-height="876" inkscape:window-x="41" inkscape:window-y="24" inkscape:window-maximized="1"/>
  <metadata id="metadata7">
    <rdf:RDF>
      <cc:Work rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type rdf:resource="http://purl.org/dc/dcmitype/StillImage"/>
        <dc:title/>
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <g inkscape:label="Ebene 1" inkscape:groupmode="layer" id="layer1">
    <text xml:space="preserve" style="font-size:40px;font-style:normal;font-weight:normal;line-height:125%;letter-spacing:0px;word-spacing:0px;fill:#000000;fill-opacity:1;stroke:none;font-family:Sans" x="142.85715" y="638.07648" id="text2997" sodipodi:linespacing="125%"><tspan sodipodi:role="line" id="tspan2999" x="142.85715" y="638.07648">abcd</tspan></text>
  </g>
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:cc="http://creativecommons.org/ns#" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:svg="http://www.w3.org/2000/svg" xmlns="http://www.w3.org/2000/svg" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="210mm" height="297mm" id="svg2" version="1.1" inkscape:version="0.48.4 r9939" sodipodi:docname="flowtext-less.svg">
  <defs id="defs4"/>
  <sodipodi:namedview id="base" pagecolor="#ffffff" bordercolor="#666666" borderopacity="1.0" inkscape:pageopacity="0.0" inkscape:pageshadow="2" inkscape:zoom="0.35" inkscape:cx="350" inkscape:cy="520" inkscape:document-units="px" inkscape:current-layer="layer1" showgrid="false" inkscape:window-width="1559" inkscape:window-height="876" inkscape:window-x="41" inkscape:window-y="24" inkscape:window-maximized="1"/>
  <metadata id="metadata7">
    <rdf:RDF>
      <cc:Work rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type rdf:resource="http://purl.org/dc/dcmitype/StillImage"/>
        <dc:title/>
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <g inkscape:label="Ebene 1" inkscape:groupmode="layer" id="layer1">
    <text xml:space="preserve" style="font-size:40px;font-style:normal;font-weight:400;line-height:125%;letter-spacing:0;word-spacing:0;fill:#000;fill-opacity:1;stroke:none;font-family:Sans" x="142.85715" y="638.07648" id="text2997" sodipodi:linespacing="125%"><tspan sodipodi:role="line" id="tspan2999" x="142.85715" y="638.07648">abcd</tspan></text>
  </g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg id="svg2" height="297mm" version="1.1" width="210mm" xmlns="http://www.w3.org/2000/svg" xmlns:cc="http://creativecommons.org/ns#" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"><defs id="defs4"/><sodipodi:namedview id="base" bordercolor="#666666" borderopacity="1.0" pagecolor="#ffffff" showgrid="false"/><metadata id="metadata7">
    <rdf:RDF>
      <cc:Work rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type rdf:resource="http://purl.org/dc/dcmitype/StillImage"/>
        <dc:title/>
      </cc:Work>
    </rdf:RDF>
  </metadata><g id="layer1"><text id="text2997" x="142.85715" y="638.07648" style="font-size:40px;font-style:normal;font-weight:normal;line-height:125%;letter-spacing:0px;word-spacing:0px;fill:#000000;fill-opacity:1;stroke:none;font-family:Sans" xml:space="preserve"><tspan id="tspan2999" x="142.85715" y="638.07648">abcd</tspan></text></g></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   xmlns:dc="http://purl.org/dc/elements/1.1/"
   xmlns:cc="http://creativecommons.org/ns#"
   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   width="210mm"
   height="297mm"
   id="svg2"
   version="1.1"
   inkscape:version="0.48.4 r9939"
   sodipodi:docname="flowtext-less.svg">
  <defs
     id="defs4" />
  <sodipodi:namedview
     id="base"
     pagecolor="#ffffff"
     bordercolor="#666666"
     borderopacity="1.0"
     inkscape:pageopacity="0.0"
     inkscape:pageshadow="2"
     inkscape:zoom="0.35"
     inkscape:cx="350"
     inkscape:cy="520"
     inkscape:document-units="px"
     inkscape:current-layer="layer1"
     showgrid="false"
     inkscape:window-width="1559"
     inkscape:window-height="876"
     inkscape:window-x="41"
     inkscape:window-y="24"
     inkscape:window-maximized="1" />
  <metadata
     id="metadata7">
    <rdf:RDF>
      <cc:Work
         rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type
           rdf:resource="http://purl.org/dc/dcmitype/StillImage" />
        <dc:title />
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <g
     inkscape:label="Ebene 1"
     inkscape:groupmode="layer"
     id="layer1">
    <text
       xml:space="preserve"
       style="font-size:40px;font-style:normal;font-weight:normal;line-height:125%;letter-spacing:0px;word-spacing:0px;fill:#000000;fill-opacity:1;stroke:none;font-family:Sans"
       x="142.85715"
       y="638.07648"
       id="text2997"
       sodipodi:linespacing="125%"><tspan
         sodipodi:role="line"
         id="tspan2999"
         x="142.85715"
         y="638.07648">abcd</tspan></text>
  </g>
</svg>

```
