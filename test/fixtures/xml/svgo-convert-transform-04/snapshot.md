## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,57|59,59|58,59|59,60]" open[45,62|46,47|60,61]/ text[62,67] attr[70,79|81,93|80,81|93,94]" open[67,96|68,69|94,95]/ text[96,101] attr[104,113|115,129|114,115|129,130]" open[101,132|102,103|130,131]/ text[132,137] attr[140,149|151,166|150,151|166,167]" open[137,169|138,139|167,168]/ text[169,174] attr[177,186|188,196|187,188|196,197]" open[174,199|175,176|197,198]/ text[199,204] attr[207,216|218,228|217,218|228,229]" open[204,231|205,206|229,230]/ text[231,236] attr[239,248|250,259|249,250|259,260]" open[236,262|237,238|260,261]/ text[262,267] attr[270,279|281,298|280,281|298,299]" open[267,301|268,269|299,300]/ text[301,306] attr[309,318|320,328|319,320|328,329]" open[306,331|307,308|329,330]/ text[331,336] attr[339,348|350,358|349,350|358,359]" open[336,361|337,338|359,360]/ text[361,366] attr[369,378|380,414|379,380|414,415]" open[366,417|367,368|415,416]/ text[417,422] attr[425,434|436,453|435,436|453,454]" open[422,456|423,424|454,455]/ text[456,457] close[457,463|459,462] text[463,464] end=464
```

## parses: tree

```
Document[0,464]
  childNodes: Element[0,463] name="svg" name[1,4] content[40,457] startTag[0,40] endTag[457,463]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,62] name="g" selfClosing name[46,47] content[62,62] startTag[45,62]
      attributes: Attribute[48,60] name="transform" name[48,57] value[59,59]
    childNodes[2]: Text[62,67] value="\n    "
    childNodes[3]: Element[67,96] name="g" selfClosing name[68,69] content[96,96] startTag[67,96]
      attributes: Attribute[70,94] name="transform" value="translate(0)" name[70,79] value[81,93]
    childNodes[4]: Text[96,101] value="\n    "
    childNodes[5]: Element[101,132] name="g" selfClosing name[102,103] content[132,132] startTag[101,132]
      attributes: Attribute[104,130] name="transform" value="translate(0 0)" name[104,113] value[115,129]
    childNodes[6]: Text[132,137] value="\n    "
    childNodes[7]: Element[137,169] name="g" selfClosing name[138,139] content[169,169] startTag[137,169]
      attributes: Attribute[140,167] name="transform" value="translate(0 50)" name[140,149] value[151,166]
    childNodes[8]: Text[169,174] value="\n    "
    childNodes[9]: Element[174,199] name="g" selfClosing name[175,176] content[199,199] startTag[174,199]
      attributes: Attribute[177,197] name="transform" value="scale(1)" name[177,186] value[188,196]
    childNodes[10]: Text[199,204] value="\n    "
    childNodes[11]: Element[204,231] name="g" selfClosing name[205,206] content[231,231] startTag[204,231]
      attributes: Attribute[207,229] name="transform" value="scale(1 2)" name[207,216] value[218,228]
    childNodes[12]: Text[231,236] value="\n    "
    childNodes[13]: Element[236,262] name="g" selfClosing name[237,238] content[262,262] startTag[236,262]
      attributes: Attribute[239,260] name="transform" value="rotate(0)" name[239,248] value[250,259]
    childNodes[14]: Text[262,267] value="\n    "
    childNodes[15]: Element[267,301] name="g" selfClosing name[268,269] content[301,301] startTag[267,301]
      attributes: Attribute[270,299] name="transform" value="rotate(0 100 100)" name[270,279] value[281,298]
    childNodes[16]: Text[301,306] value="\n    "
    childNodes[17]: Element[306,331] name="g" selfClosing name[307,308] content[331,331] startTag[306,331]
      attributes: Attribute[309,329] name="transform" value="skewX(0)" name[309,318] value[320,328]
    childNodes[18]: Text[331,336] value="\n    "
    childNodes[19]: Element[336,361] name="g" selfClosing name[337,338] content[361,361] startTag[336,361]
      attributes: Attribute[339,359] name="transform" value="skewY(0)" name[339,348] value[350,358]
    childNodes[20]: Text[361,366] value="\n    "
    childNodes[21]: Element[366,417] name="g" selfClosing name[367,368] content[417,417] startTag[366,417]
      attributes: Attribute[369,415] name="transform" value="translate(0,-100) translate(0,100)" name[369,378] value[380,414]
    childNodes[22]: Text[417,422] value="\n    "
    childNodes[23]: Element[422,456] name="g" selfClosing name[423,424] content[456,456] startTag[422,456]
      attributes: Attribute[425,454] name="transform" value="rotate(45, 34, 34" name[425,434] value[436,453]
    childNodes[24]: Text[456,457] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g transform=""/>
    <g transform="translate(0)"/>
    <g transform="translate(0 0)"/>
    <g transform="translate(0 50)"/>
    <g transform="scale(1)"/>
    <g transform="scale(1 2)"/>
    <g transform="rotate(0)"/>
    <g transform="rotate(0 100 100)"/>
    <g transform="skewX(0)"/>
    <g transform="skewY(0)"/>
    <g transform="translate(0,-100) translate(0,100)"/>
    <g transform="rotate(45, 34, 34"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="translate(0 50)"/><g transform="scale(1 2)"/><g transform="rotate(45, 34, 34"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
