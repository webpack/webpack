## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[55,61|63,71|62,63|71,72]" open[45,74|46,54|72,73]/ text[74,79] attr[89,95|97,120|96,97|120,121]" open[79,123|80,88|121,122]/ text[123,128] attr[138,144|146,180|145,146|180,181]" open[128,183|129,137|181,182]/ text[183,188] attr[198,204|206,210|205,206|210,211]" attr[212,218|220,237|219,220|237,238]" open[188,240|189,197|238,239]/ text[240,245] attr[254,260|262,270|261,262|270,271]" open[245,273|246,253|271,272]/ text[273,278] attr[287,293|295,318|294,295|318,319]" open[278,321|279,286|319,320]/ text[321,326] attr[335,341|343,361|342,343|361,362]" open[326,364|327,334|362,363]/ text[364,369] attr[378,384|386,390|385,386|390,391]" attr[392,398|400,417|399,400|417,418]" open[369,420|370,377|418,419]/ text[420,425] attr[434,440|442,446|441,442|446,447]" attr[448,454|456,473|455,456|473,474]" open[425,476|426,433|474,475]/ text[476,477] close[477,483|479,482] text[483,484] end=484
```

## parses: tree

```
Document[0,484]
  childNodes: Element[0,483] name="svg" name[1,4] content[40,477] startTag[0,40] endTag[477,483]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,74] name="polyline" selfClosing name[46,54] content[74,74] startTag[45,74]
      attributes: Attribute[55,72] name="points" value="10,10 20" name[55,61] value[63,71]
    childNodes[2]: Text[74,79] value="\n    "
    childNodes[3]: Element[79,123] name="polyline" selfClosing name[80,88] content[123,123] startTag[79,123]
      attributes: Attribute[89,121] name="points" value="10,80 20,50 50,20 80,10" name[89,95] value[97,120]
    childNodes[4]: Text[123,128] value="\n    "
    childNodes[5]: Element[128,183] name="polyline" selfClosing name[129,137] content[183,183] startTag[128,183]
      attributes: Attribute[138,181] name="points" value="20 ,10  50    40 30.5-1e-1 , 20 10" name[138,144] value[146,180]
    childNodes[6]: Text[183,188] value="\n    "
    childNodes[7]: Element[188,240] name="polyline" selfClosing name[189,197] content[240,240] startTag[188,240]
      attributes[0]: Attribute[198,211] name="stroke" value="#000" name[198,204] value[206,210]
      attributes[1]: Attribute[212,238] name="points" value="10,10 20,20 10,20" name[212,218] value[220,237]
    childNodes[8]: Text[240,245] value="\n    "
    childNodes[9]: Element[245,273] name="polygon" selfClosing name[246,253] content[273,273] startTag[245,273]
      attributes: Attribute[254,271] name="points" value="10,10 20" name[254,260] value[262,270]
    childNodes[10]: Text[273,278] value="\n    "
    childNodes[11]: Element[278,321] name="polygon" selfClosing name[279,286] content[321,321] startTag[278,321]
      attributes: Attribute[287,319] name="points" value="10,80 20,50 50,20 80,10" name[287,293] value[295,318]
    childNodes[12]: Text[321,326] value="\n    "
    childNodes[13]: Element[326,364] name="polygon" selfClosing name[327,334] content[364,364] startTag[326,364]
      attributes: Attribute[335,362] name="points" value="20 10  50 40 30,20" name[335,341] value[343,361]
    childNodes[14]: Text[364,369] value="\n    "
    childNodes[15]: Element[369,420] name="polygon" selfClosing name[370,377] content[420,420] startTag[369,420]
      attributes[0]: Attribute[378,391] name="stroke" value="#000" name[378,384] value[386,390]
      attributes[1]: Attribute[392,418] name="points" value="10,10 20,20 10,20" name[392,398] value[400,417]
    childNodes[16]: Text[420,425] value="\n    "
    childNodes[17]: Element[425,476] name="polygon" selfClosing name[426,433] content[476,476] startTag[425,476]
      attributes[0]: Attribute[434,447] name="stroke" value="none" name[434,440] value[442,446]
      attributes[1]: Attribute[448,474] name="points" value="10,10 20,20 10,20" name[448,454] value[456,473]
    childNodes[18]: Text[476,477] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <polyline points="10,10 20"/>
    <polyline points="10,80 20,50 50,20 80,10"/>
    <polyline points="20 ,10  50    40 30.5-1e-1 , 20 10"/>
    <polyline stroke="#000" points="10,10 20,20 10,20"/>
    <polygon points="10,10 20"/>
    <polygon points="10,80 20,50 50,20 80,10"/>
    <polygon points="20 10  50 40 30,20"/>
    <polygon stroke="#000" points="10,10 20,20 10,20"/>
    <polygon stroke="none" points="10,10 20,20 10,20"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><polyline points="10,10 20"/><path d="M10 80l10-30 30-30 30-10"/><polyline points="20 10 50 40 30.5 -1e-1 20 10"/><path d="M10 10l10 10h-10" stroke="#000"/><polygon points="10,10 20"/><path d="M10 80l10-30 30-30 30-10"/><path d="M20 10l30 30-20-20"/><path d="M10 10l10 10h-10z" stroke="#000"/><path d="M10 10L20 20H10"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
