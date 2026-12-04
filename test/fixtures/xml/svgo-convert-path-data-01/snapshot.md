## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,52|54,61|53,54|61,62]" open[45,64|46,50|62,63]/ text[64,69] attr[75,76|78,85|77,78|85,86]" open[69,88|70,74|86,87]/ text[88,93] attr[99,100|102,108|101,102|108,109]" open[93,111|94,98|109,110]/ text[111,116] attr[122,123|125,131|124,125|131,132]" open[116,134|117,121|132,133]/ text[134,139] attr[145,146|148,164|147,148|164,165]" open[139,167|140,144|165,166]/ text[167,172] attr[178,179|181,194|180,181|194,195]" open[172,197|173,177|195,196]/ text[197,202] attr[208,209|211,223|210,211|223,224]" open[202,226|203,207|224,225]/ text[226,231] attr[237,238|240,249|239,240|249,250]" open[231,252|232,236|250,251]/ text[252,257] attr[263,264|266,275|265,266|275,276]" open[257,278|258,262|276,277]/ text[278,283] attr[289,290|292,301|291,292|301,302]" open[283,304|284,288|302,303]/ text[304,309] attr[315,316|318,326|317,318|326,327]" open[309,329|310,314|327,328]/ text[329,334] attr[340,341|343,350|342,343|350,351]" open[334,353|335,339|351,352]/ text[353,358] attr[364,365|367,375|366,367|375,376]" open[358,378|359,363|376,377]/ text[378,383] attr[389,390|392,403|391,392|403,404]" open[383,406|384,388|404,405]/ text[406,411] attr[417,418|420,423|419,420|423,424]" open[411,426|412,416|424,425]/ text[426,427] close[427,433|429,432] text[433,434] end=434
```

## parses: tree

```
Document[0,434]
  childNodes: Element[0,433] name="svg" name[1,4] content[40,427] startTag[0,40] endTag[427,433]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,64] name="path" selfClosing name[46,50] content[64,64] startTag[45,64]
      attributes: Attribute[51,62] name="d" value="M 10,50" name[51,52] value[54,61]
    childNodes[2]: Text[64,69] value="\n    "
    childNodes[3]: Element[69,88] name="path" selfClosing name[70,74] content[88,88] startTag[69,88]
      attributes: Attribute[75,86] name="d" value="M 10 50" name[75,76] value[78,85]
    childNodes[4]: Text[88,93] value="\n    "
    childNodes[5]: Element[93,111] name="path" selfClosing name[94,98] content[111,111] startTag[93,111]
      attributes: Attribute[99,109] name="d" value="M10 50" name[99,100] value[102,108]
    childNodes[6]: Text[111,116] value="\n    "
    childNodes[7]: Element[116,134] name="path" selfClosing name[117,121] content[134,134] startTag[116,134]
      attributes: Attribute[122,132] name="d" value="M10,50" name[122,123] value[125,131]
    childNodes[8]: Text[134,139] value="\n    "
    childNodes[9]: Element[139,167] name="path" selfClosing name[140,144] content[167,167] startTag[139,167]
      attributes: Attribute[145,165] name="d" value="M10-3.05176e-005" name[145,146] value[148,164]
    childNodes[10]: Text[167,172] value="\n    "
    childNodes[11]: Element[172,197] name="path" selfClosing name[173,177] content[197,197] startTag[172,197]
      attributes: Attribute[178,195] name="d" value="M10-50.2.30-2" name[178,179] value[181,194]
    childNodes[12]: Text[197,202] value="\n    "
    childNodes[13]: Element[202,226] name="path" selfClosing name[203,207] content[226,226] startTag[202,226]
      attributes: Attribute[208,224] name="d" value="M10-50l.2.30" name[208,209] value[211,223]
    childNodes[14]: Text[226,231] value="\n    "
    childNodes[15]: Element[231,252] name="path" selfClosing name[232,236] content[252,252] startTag[231,252]
      attributes: Attribute[237,250] name="d" value="M 10 , 50" name[237,238] value[240,249]
    childNodes[16]: Text[252,257] value="\n    "
    childNodes[17]: Element[257,278] name="path" selfClosing name[258,262] content[278,278] startTag[257,278]
      attributes: Attribute[263,276] name="d" value="M -10,-50" name[263,264] value[266,275]
    childNodes[18]: Text[278,283] value="\n    "
    childNodes[19]: Element[283,304] name="path" selfClosing name[284,288] content[304,304] startTag[283,304]
      attributes: Attribute[289,302] name="d" value="M -10 -50" name[289,290] value[292,301]
    childNodes[20]: Text[304,309] value="\n    "
    childNodes[21]: Element[309,329] name="path" selfClosing name[310,314] content[329,329] startTag[309,329]
      attributes: Attribute[315,327] name="d" value="M-10 -50" name[315,316] value[318,326]
    childNodes[22]: Text[329,334] value="\n    "
    childNodes[23]: Element[334,353] name="path" selfClosing name[335,339] content[353,353] startTag[334,353]
      attributes: Attribute[340,351] name="d" value="M-10-50" name[340,341] value[343,350]
    childNodes[24]: Text[353,358] value="\n    "
    childNodes[25]: Element[358,378] name="path" selfClosing name[359,363] content[378,378] startTag[358,378]
      attributes: Attribute[364,376] name="d" value="M-10,-50" name[364,365] value[367,375]
    childNodes[26]: Text[378,383] value="\n    "
    childNodes[27]: Element[383,406] name="path" selfClosing name[384,388] content[406,406] startTag[383,406]
      attributes: Attribute[389,404] name="d" value="M -10 , -50" name[389,390] value[392,403]
    childNodes[28]: Text[406,411] value="\n    "
    childNodes[29]: Element[411,426] name="path" selfClosing name[412,416] content[426,426] startTag[411,426]
      attributes: Attribute[417,424] name="d" value="..." name[417,418] value[420,423]
    childNodes[30]: Text[426,427] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M 10,50"/>
    <path d="M 10 50"/>
    <path d="M10 50"/>
    <path d="M10,50"/>
    <path d="M10-3.05176e-005"/>
    <path d="M10-50.2.30-2"/>
    <path d="M10-50l.2.30"/>
    <path d="M 10 , 50"/>
    <path d="M -10,-50"/>
    <path d="M -10 -50"/>
    <path d="M-10 -50"/>
    <path d="M-10-50"/>
    <path d="M-10,-50"/>
    <path d="M -10 , -50"/>
    <path d="..."/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M10 50"/><path d="M10 50"/><path d="M10 50"/><path d="M10 50"/><path d="M10-3.05176e-005"/><path d="M10-50.2"/><path d="M10-50"/><path d="M10 50"/><path d="M-10-50"/><path d="M-10-50"/><path d="M-10-50"/><path d="M-10-50"/><path d="M-10-50"/><path d="M-10-50"/><path d="..."/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
