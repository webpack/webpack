## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,52|54,61|53,54|61,62]" open[45,64|46,50|62,63]/ text[64,69] attr[75,76|78,87|77,78|87,88]" open[69,90|70,74|88,89]/ text[90,95] attr[101,102|104,145|103,104|145,146]" open[95,148|96,100|146,147]/ text[148,153] attr[159,160|162,171|161,162|171,172]" open[153,174|154,158|172,173]/ text[174,179] attr[185,186|188,197|187,188|197,198]" attr[199,203|205,209|204,205|209,210]" open[179,212|180,184|210,211]/ text[212,217] attr[223,224|226,235|225,226|235,236]" open[217,238|218,222|236,237]/ text[238,243] attr[249,250|252,275|251,252|275,276]" open[243,278|244,248|276,277]/ text[278,279] close[279,285|281,284] text[285,286] end=286
```

## parses: tree

```
Document[0,286]
  childNodes: Element[0,285] name="svg" name[1,4] content[40,279] startTag[0,40] endTag[279,285]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,64] name="path" selfClosing name[46,50] content[64,64] startTag[45,64]
      attributes: Attribute[51,62] name="d" value="M 0,0 z" name[51,52] value[54,61]
    childNodes[2]: Text[64,69] value="\n    "
    childNodes[3]: Element[69,90] name="path" selfClosing name[70,74] content[90,90] startTag[69,90]
      attributes: Attribute[75,88] name="d" value="M 10,10 z" name[75,76] value[78,87]
    childNodes[4]: Text[90,95] value="\n    "
    childNodes[5]: Element[95,148] name="path" selfClosing name[96,100] content[148,148] startTag[95,148]
      attributes: Attribute[101,146] name="d" value="M 20,20 l 10,10 M 30,0 c 10,0 20,10 20,20" name[101,102] value[104,145]
    childNodes[6]: Text[148,153] value="\n    "
    childNodes[7]: Element[153,174] name="path" selfClosing name[154,158] content[174,174] startTag[153,174]
      attributes: Attribute[159,172] name="d" value="M 30,30 z" name[159,160] value[162,171]
    childNodes[8]: Text[174,179] value="\n    "
    childNodes[9]: Element[179,212] name="path" selfClosing name[180,184] content[212,212] startTag[179,212]
      attributes[0]: Attribute[185,198] name="d" value="M 30,30 z" name[185,186] value[188,197]
      attributes[1]: Attribute[199,210] name="fill" value="#f00" name[199,203] value[205,209]
    childNodes[10]: Text[212,217] value="\n    "
    childNodes[11]: Element[217,238] name="path" selfClosing name[218,222] content[238,238] startTag[217,238]
      attributes: Attribute[223,236] name="d" value="M 40,40 z" name[223,224] value[226,235]
    childNodes[12]: Text[238,243] value="\n    "
    childNodes[13]: Element[243,278] name="path" selfClosing name[244,248] content[278,278] startTag[243,278]
      attributes: Attribute[249,276] name="d" value="m 50,50 0,10 20,30 40,0" name[249,250] value[252,275]
    childNodes[14]: Text[278,279] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M 0,0 z"/>
    <path d="M 10,10 z"/>
    <path d="M 20,20 l 10,10 M 30,0 c 10,0 20,10 20,20"/>
    <path d="M 30,30 z"/>
    <path d="M 30,30 z" fill="#f00"/>
    <path d="M 40,40 z"/>
    <path d="m 50,50 0,10 20,30 40,0"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0"/><path d="M10 10"/><path d="M30 0c10 0 20 10 20 20"/><path d="M30 30"/><path d="M30 30" fill="red"/><path d="M40 40"/><path d="m50 50v10l20 30h40"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
