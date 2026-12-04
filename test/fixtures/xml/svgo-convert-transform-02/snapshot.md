## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,57|59,85|58,59|85,86]" open[45,88|46,47|86,87]/ text[88,93] attr[96,105|107,131|106,107|131,132]" open[93,134|94,95|132,133]/ text[134,139] attr[142,151|153,198|152,153|198,199]" open[139,201|140,141|199,200]/ text[201,206] attr[209,218|220,274|219,220|274,275]" open[206,277|207,208|275,276]/ text[277,282] attr[285,294|296,317|295,296|317,318]" open[282,320|283,284|318,319]/ text[320,325] attr[328,337|339,360|338,339|360,361]" open[325,363|326,327|361,362]/ text[363,368] attr[371,380|382,436|381,382|436,437]" open[368,439|369,370|437,438]/ text[439,444] attr[447,456|458,519|457,458|519,520]" open[444,522|445,446|520,521]/ text[522,523] close[523,529|525,528] text[529,530] end=530
```

## parses: tree

```
Document[0,530]
  childNodes: Element[0,529] name="svg" name[1,4] content[40,523] startTag[0,40] endTag[523,529]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,88] name="g" selfClosing name[46,47] content[88,88] startTag[45,88]
      attributes: Attribute[48,86] name="transform" value="translate(50 0) scale(2 2)" name[48,57] value[59,85]
    childNodes[2]: Text[88,93] value="\n    "
    childNodes[3]: Element[93,134] name="g" selfClosing name[94,95] content[134,134] startTag[93,134]
      attributes: Attribute[96,132] name="transform" value="translate(50) scale(2 2)" name[96,105] value[107,131]
    childNodes[4]: Text[134,139] value="\n    "
    childNodes[5]: Element[139,201] name="g" selfClosing name[140,141] content[201,201] startTag[139,201]
      attributes: Attribute[142,199] name="transform" value="translate(10 20) rotate(45) translate(-10-20)" name[142,151] value[153,198]
    childNodes[6]: Text[201,206] value="\n    "
    childNodes[7]: Element[206,277] name="g" selfClosing name[207,208] content[277,277] startTag[206,277]
      attributes: Attribute[209,275] name="transform" value="scale(2) translate(10 20) rotate(45) translate(-10-20)" name[209,218] value[220,274]
    childNodes[8]: Text[277,282] value="\n    "
    childNodes[9]: Element[282,320] name="g" selfClosing name[283,284] content[320,320] startTag[282,320]
      attributes: Attribute[285,318] name="transform" value="rotate(15) scale(2 1)" name[285,294] value[296,317]
    childNodes[10]: Text[320,325] value="\n    "
    childNodes[11]: Element[325,363] name="g" selfClosing name[326,327] content[363,363] startTag[325,363]
      attributes: Attribute[328,361] name="transform" value="scale(2 1) rotate(15)" name[328,337] value[339,360]
    childNodes[12]: Text[363,368] value="\n    "
    childNodes[13]: Element[368,439] name="g" selfClosing name[369,370] content[439,439] startTag[368,439]
      attributes: Attribute[371,437] name="transform" value="translate(10 20) rotate(45) translate(-10-20) scale(2)" name[371,380] value[382,436]
    childNodes[14]: Text[439,444] value="\n    "
    childNodes[15]: Element[444,522] name="g" selfClosing name[445,446] content[522,522] startTag[444,522]
      attributes: Attribute[447,520] name="transform" value="translate(15, 3) translate(13) rotate(47 39.885486 39.782373)" name[447,456] value[458,519]
    childNodes[16]: Text[522,523] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(50 0) scale(2 2)"/>
    <g transform="translate(50) scale(2 2)"/>
    <g transform="translate(10 20) rotate(45) translate(-10-20)"/>
    <g transform="scale(2) translate(10 20) rotate(45) translate(-10-20)"/>
    <g transform="rotate(15) scale(2 1)"/>
    <g transform="scale(2 1) rotate(15)"/>
    <g transform="translate(10 20) rotate(45) translate(-10-20) scale(2)"/>
    <g transform="translate(15, 3) translate(13) rotate(47 39.885486 39.782373)"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="translate(50) scale(2)"/><g transform="translate(50) scale(2)"/><g transform="rotate(45 10 20)"/><g transform="scale(2) rotate(45 10 20)"/><g transform="rotate(15) scale(2 1)"/><g transform="scale(2 1) rotate(15)"/><g transform="rotate(45 10 20) scale(2)"/><g transform="translate(28 3) rotate(47 39.885486 39.782373)"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
