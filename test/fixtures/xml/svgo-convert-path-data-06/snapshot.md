## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,52|54,69|53,54|69,70]" open[45,72|46,50|70,71]/ text[72,77] attr[83,84|86,101|85,86|101,102]" open[77,104|78,82|102,103]/ text[104,109] attr[115,116|118,133|117,118|133,134]" open[109,136|110,114|134,135]/ text[136,141] attr[147,148|150,171|149,150|171,172]" open[141,174|142,146|172,173]/ text[174,179] attr[185,186|188,209|187,188|209,210]" open[179,212|180,184|210,211]/ text[212,217] attr[223,224|226,253|225,226|253,254]" open[217,256|218,222|254,255]/ text[256,261] attr[267,268|270,297|269,270|297,298]" open[261,300|262,266|298,299]/ text[300,305] attr[311,312|314,337|313,314|337,338]" open[305,340|306,310|338,339]/ text[340,345] attr[351,352|354,375|353,354|375,376]" open[345,378|346,350|376,377]/ text[378,383] attr[389,390|392,423|391,392|423,424]" open[383,426|384,388|424,425]/ text[426,431] attr[437,438|440,463|439,440|463,464]" open[431,466|432,436|464,465]/ text[466,471] attr[477,478|480,501|479,480|501,502]" open[471,504|472,476|502,503]/ text[504,509] attr[515,516|518,549|517,518|549,550]" open[509,552|510,514|550,551]/ text[552,553] close[553,559|555,558] text[559,560] end=560
```

## parses: tree

```
Document[0,560]
  childNodes: Element[0,559] name="svg" name[1,4] content[40,553] startTag[0,40] endTag[553,559]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,72] name="path" selfClosing name[46,50] content[72,72] startTag[45,72]
      attributes: Attribute[51,70] name="d" value="M 10,50 L 10,50" name[51,52] value[54,69]
    childNodes[2]: Text[72,77] value="\n    "
    childNodes[3]: Element[77,104] name="path" selfClosing name[78,82] content[104,104] startTag[77,104]
      attributes: Attribute[83,102] name="d" value="M 10,50 L 20,50" name[83,84] value[86,101]
    childNodes[4]: Text[104,109] value="\n    "
    childNodes[5]: Element[109,136] name="path" selfClosing name[110,114] content[136,136] startTag[109,136]
      attributes: Attribute[115,134] name="d" value="M 10,50 L 10,60" name[115,116] value[118,133]
    childNodes[6]: Text[136,141] value="\n    "
    childNodes[7]: Element[141,174] name="path" selfClosing name[142,146] content[174,174] startTag[141,174]
      attributes: Attribute[147,172] name="d" value="M 10,50 L 20,30 10,30" name[147,148] value[150,171]
    childNodes[8]: Text[174,179] value="\n    "
    childNodes[9]: Element[179,212] name="path" selfClosing name[180,184] content[212,212] startTag[179,212]
      attributes: Attribute[185,210] name="d" value="M 10,50 L 20,30 20,20" name[185,186] value[188,209]
    childNodes[10]: Text[212,217] value="\n    "
    childNodes[11]: Element[217,256] name="path" selfClosing name[218,222] content[256,256] startTag[217,256]
      attributes: Attribute[223,254] name="d" value="M 10,50 L 20,30 10,30 40,50" name[223,224] value[226,253]
    childNodes[12]: Text[256,261] value="\n    "
    childNodes[13]: Element[261,300] name="path" selfClosing name[262,266] content[300,300] startTag[261,300]
      attributes: Attribute[267,298] name="d" value="M 10,50 L 20,30 20,20 40,50" name[267,268] value[270,297]
    childNodes[14]: Text[300,305] value="\n    "
    childNodes[15]: Element[305,340] name="path" selfClosing name[306,310] content[340,340] startTag[305,340]
      attributes: Attribute[311,338] name="d" value="M 10,50 L 20,50 L 30,50" name[311,312] value[314,337]
    childNodes[16]: Text[340,345] value="\n    "
    childNodes[17]: Element[345,378] name="path" selfClosing name[346,350] content[378,378] startTag[345,378]
      attributes: Attribute[351,376] name="d" value="M 10,50 L 20,50 30,50" name[351,352] value[354,375]
    childNodes[18]: Text[378,383] value="\n    "
    childNodes[19]: Element[383,426] name="path" selfClosing name[384,388] content[426,426] startTag[383,426]
      attributes: Attribute[389,424] name="d" value="M 10,50 L 20,50 L 30,50 L 40,50" name[389,390] value[392,423]
    childNodes[20]: Text[426,431] value="\n    "
    childNodes[21]: Element[431,466] name="path" selfClosing name[432,436] content[466,466] startTag[431,466]
      attributes: Attribute[437,464] name="d" value="M 10,50 L 10,60 L 10,70" name[437,438] value[440,463]
    childNodes[22]: Text[466,471] value="\n    "
    childNodes[23]: Element[471,504] name="path" selfClosing name[472,476] content[504,504] startTag[471,504]
      attributes: Attribute[477,502] name="d" value="M 10,50 L 10,60 10,70" name[477,478] value[480,501]
    childNodes[24]: Text[504,509] value="\n    "
    childNodes[25]: Element[509,552] name="path" selfClosing name[510,514] content[552,552] startTag[509,552]
      attributes: Attribute[515,550] name="d" value="M 10,50 L 10,60 L 10,70 L 10,80" name[515,516] value[518,549]
    childNodes[26]: Text[552,553] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M 10,50 L 10,50"/>
    <path d="M 10,50 L 20,50"/>
    <path d="M 10,50 L 10,60"/>
    <path d="M 10,50 L 20,30 10,30"/>
    <path d="M 10,50 L 20,30 20,20"/>
    <path d="M 10,50 L 20,30 10,30 40,50"/>
    <path d="M 10,50 L 20,30 20,20 40,50"/>
    <path d="M 10,50 L 20,50 L 30,50"/>
    <path d="M 10,50 L 20,50 30,50"/>
    <path d="M 10,50 L 20,50 L 30,50 L 40,50"/>
    <path d="M 10,50 L 10,60 L 10,70"/>
    <path d="M 10,50 L 10,60 10,70"/>
    <path d="M 10,50 L 10,60 L 10,70 L 10,80"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M10 50"/><path d="M10 50"/><path d="M10 50"/><path d="M10 50l10-20h-10"/><path d="M10 50l10-20v-10"/><path d="M10 50l10-20h-10l30 20"/><path d="M10 50l10-20v-10l20 30"/><path d="M10 50"/><path d="M10 50"/><path d="M10 50"/><path d="M10 50"/><path d="M10 50"/><path d="M10 50"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
