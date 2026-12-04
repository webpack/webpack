## tokenizes: tokens

```
open[0,5|1,4] text[5,8] attr[15,19|21,33|20,21|33,34]" open[8,35|9,14] text[35,66] close[66,74|68,73] text[74,77] attr[84,88|90,98|89,90|98,99]" open[77,100|78,83] text[100,129] close[129,137|131,136] text[137,140] attr[147,151|153,153|152,153|153,154]" open[140,155|141,146] text[155,185] close[185,193|187,192] text[193,196] attr[202,203|205,206|204,205|206,207]" attr[208,209|211,212|210,211|212,213]" attr[214,219|221,224|220,221|224,225]" attr[226,232|234,237|233,234|237,238]" attr[239,244|246,253|245,246|253,254]" open[196,257|197,201|255,256]/ text[257,260] attr[266,267|269,270|268,269|270,271]" attr[272,273|275,276|274,275|276,277]" attr[278,283|285,288|284,285|288,289]" attr[290,296|298,301|297,298|301,302]" attr[303,308|310,313|309,310|313,314]" open[260,317|261,265|315,316]/ text[317,320] attr[326,327|329,330|328,329|330,331]" attr[332,333|335,336|334,335|336,337]" attr[338,343|345,348|344,345|348,349]" attr[350,356|358,361|357,358|361,362]" attr[363,368|370,375|369,370|375,376]" open[320,379|321,325|377,378]/ text[379,380] close[380,386|382,385] text[386,387] end=387
```

## parses: tree

```
Document[0,387]
  childNodes: Element[0,386] name="svg" name[1,4] content[5,380] startTag[0,5] endTag[380,386]
    childNodes[0]: Text[5,8] value="\n  "
    childNodes[1]: Element[8,74] name="style" name[9,14] content[35,66] startTag[8,35] endTag[66,74]
      attributes: Attribute[15,34] name="type" value="text/invalid" name[15,19] value[21,33]
      childNodes: Text[35,66] value="\n    .invalid { fill: red; }\n  "
    childNodes[2]: Text[74,77] value="\n  "
    childNodes[3]: Element[77,137] name="style" name[78,83] content[100,129] startTag[77,100] endTag[129,137]
      attributes: Attribute[84,99] name="type" value="text/css" name[84,88] value[90,98]
      childNodes: Text[100,129] value="\n    .css { fill: green; }\n  "
    childNodes[4]: Text[137,140] value="\n  "
    childNodes[5]: Element[140,193] name="style" name[141,146] content[155,185] startTag[140,155] endTag[185,193]
      attributes: Attribute[147,154] name="type" name[147,151] value[153,153]
      childNodes: Text[155,185] value="\n    .empty { fill: blue; }\n  "
    childNodes[6]: Text[193,196] value="\n  "
    childNodes[7]: Element[196,257] name="rect" selfClosing name[197,201] content[257,257] startTag[196,257]
      attributes[0]: Attribute[202,207] name="x" value="0" name[202,203] value[205,206]
      attributes[1]: Attribute[208,213] name="y" value="0" name[208,209] value[211,212]
      attributes[2]: Attribute[214,225] name="width" value="100" name[214,219] value[221,224]
      attributes[3]: Attribute[226,238] name="height" value="100" name[226,232] value[234,237]
      attributes[4]: Attribute[239,254] name="class" value="invalid" name[239,244] value[246,253]
    childNodes[8]: Text[257,260] value="\n  "
    childNodes[9]: Element[260,317] name="rect" selfClosing name[261,265] content[317,317] startTag[260,317]
      attributes[0]: Attribute[266,271] name="x" value="0" name[266,267] value[269,270]
      attributes[1]: Attribute[272,277] name="y" value="0" name[272,273] value[275,276]
      attributes[2]: Attribute[278,289] name="width" value="100" name[278,283] value[285,288]
      attributes[3]: Attribute[290,302] name="height" value="100" name[290,296] value[298,301]
      attributes[4]: Attribute[303,314] name="class" value="css" name[303,308] value[310,313]
    childNodes[10]: Text[317,320] value="\n  "
    childNodes[11]: Element[320,379] name="rect" selfClosing name[321,325] content[379,379] startTag[320,379]
      attributes[0]: Attribute[326,331] name="x" value="0" name[326,327] value[329,330]
      attributes[1]: Attribute[332,337] name="y" value="0" name[332,333] value[335,336]
      attributes[2]: Attribute[338,349] name="width" value="100" name[338,343] value[345,348]
      attributes[3]: Attribute[350,362] name="height" value="100" name[350,356] value[358,361]
      attributes[4]: Attribute[363,376] name="class" value="empty" name[363,368] value[370,375]
    childNodes[12]: Text[379,380] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg>
  <style type="text/invalid">
    .invalid { fill: red; }
  </style>
  <style type="text/css">
    .css { fill: green; }
  </style>
  <style type="">
    .empty { fill: blue; }
  </style>
  <rect x="0" y="0" width="100" height="100" class="invalid"/>
  <rect x="0" y="0" width="100" height="100" class="css"/>
  <rect x="0" y="0" width="100" height="100" class="empty"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg>
  <style type="text/invalid">
    .invalid { fill: red; }
  </style>
  <style type="text/css">
    .css { fill: green; }
  </style>
  <style type="">
    .empty { fill: blue; }
  </style>
  <rect class="invalid" height="100" width="100" x="0" y="0"/>
  <rect class="css" height="100" width="100" x="0" y="0"/>
  <rect class="empty" height="100" width="100" x="0" y="0"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
