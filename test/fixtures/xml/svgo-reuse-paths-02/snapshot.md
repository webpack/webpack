## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,53|55,60|54,55|60,61]" attr[62,63|65,88|64,65|88,89]" open[45,91|46,50|89,90]/ text[91,96] attr[102,104|106,111|105,106|111,112]" attr[113,119|121,124|120,121|124,125]" attr[126,127|129,152|128,129|152,153]" open[96,155|97,101|153,154]/ text[155,160] attr[166,168|170,175|169,170|175,176]" attr[177,183|185,189|184,185|189,190]" attr[191,192|194,217|193,194|217,218]" open[160,220|161,165|218,219]/ text[220,225] attr[231,233|235,240|234,235|240,241]" attr[242,243|245,268|244,245|268,269]" open[225,271|226,230|269,270]/ text[271,276] attr[282,284|286,291|285,286|291,292]" attr[293,299|301,305|300,301|305,306]" attr[307,308|310,333|309,310|333,334]" open[276,336|277,281|334,335]/ text[336,341] attr[347,349|351,356|350,351|356,357]" attr[358,364|366,369|365,366|369,370]" attr[371,375|377,382|376,377|382,383]" attr[384,385|387,410|386,387|410,411]" open[341,413|342,346|411,412]/ text[413,414] close[414,420|416,419] text[420,421] end=421
```

## parses: tree

```
Document[0,421]
  childNodes: Element[0,420] name="svg" name[1,4] content[40,414] startTag[0,40] endTag[414,420]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,91] name="path" selfClosing name[46,50] content[91,91] startTag[45,91]
      attributes[0]: Attribute[51,61] name="id" value="test0" name[51,53] value[55,60]
      attributes[1]: Attribute[62,89] name="d" value="M 10,50 l 20,30 L 20,30" name[62,63] value[65,88]
    childNodes[2]: Text[91,96] value="\n    "
    childNodes[3]: Element[96,155] name="path" selfClosing name[97,101] content[155,155] startTag[96,155]
      attributes[0]: Attribute[102,112] name="id" value="test1" name[102,104] value[106,111]
      attributes[1]: Attribute[113,125] name="stroke" value="red" name[113,119] value[121,124]
      attributes[2]: Attribute[126,153] name="d" value="M 10,50 l 20,30 L 20,30" name[126,127] value[129,152]
    childNodes[4]: Text[155,160] value="\n    "
    childNodes[5]: Element[160,220] name="path" selfClosing name[161,165] content[220,220] startTag[160,220]
      attributes[0]: Attribute[166,176] name="id" value="test2" name[166,168] value[170,175]
      attributes[1]: Attribute[177,190] name="stroke" value="blue" name[177,183] value[185,189]
      attributes[2]: Attribute[191,218] name="d" value="M 10,50 l 20,30 L 20,30" name[191,192] value[194,217]
    childNodes[6]: Text[220,225] value="\n    "
    childNodes[7]: Element[225,271] name="path" selfClosing name[226,230] content[271,271] startTag[225,271]
      attributes[0]: Attribute[231,241] name="id" value="test3" name[231,233] value[235,240]
      attributes[1]: Attribute[242,269] name="d" value="M 10,50 l 20,30 L 20,30" name[242,243] value[245,268]
    childNodes[8]: Text[271,276] value="\n    "
    childNodes[9]: Element[276,336] name="path" selfClosing name[277,281] content[336,336] startTag[276,336]
      attributes[0]: Attribute[282,292] name="id" value="test4" name[282,284] value[286,291]
      attributes[1]: Attribute[293,306] name="stroke" value="blue" name[293,299] value[301,305]
      attributes[2]: Attribute[307,334] name="d" value="M 10,50 l 20,30 L 20,30" name[307,308] value[310,333]
    childNodes[10]: Text[336,341] value="\n    "
    childNodes[11]: Element[341,413] name="path" selfClosing name[342,346] content[413,413] startTag[341,413]
      attributes[0]: Attribute[347,357] name="id" value="test1" name[347,349] value[351,356]
      attributes[1]: Attribute[358,370] name="stroke" value="red" name[358,364] value[366,369]
      attributes[2]: Attribute[371,383] name="fill" value="green" name[371,375] value[377,382]
      attributes[3]: Attribute[384,411] name="d" value="M 10,50 l 20,30 L 20,30" name[384,385] value[387,410]
    childNodes[12]: Text[413,414] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path id="test0" d="M 10,50 l 20,30 L 20,30"/>
    <path id="test1" stroke="red" d="M 10,50 l 20,30 L 20,30"/>
    <path id="test2" stroke="blue" d="M 10,50 l 20,30 L 20,30"/>
    <path id="test3" d="M 10,50 l 20,30 L 20,30"/>
    <path id="test4" stroke="blue" d="M 10,50 l 20,30 L 20,30"/>
    <path id="test1" stroke="red" fill="green" d="M 10,50 l 20,30 L 20,30"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M10 50l20 30-10-50" id="test0"/><path d="M10 50l20 30-10-50" id="test1" stroke="red"/><path d="M10 50l20 30-10-50" id="test2" stroke="blue"/><path d="M10 50l20 30-10-50" id="test3"/><path d="M10 50l20 30-10-50" id="test4" stroke="blue"/><path d="M10 50l20 30-10-50" id="test1" stroke="red" fill="green"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
