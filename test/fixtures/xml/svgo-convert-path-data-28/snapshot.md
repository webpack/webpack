## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,49|46,47|49,50]" attr[51,57|59,61|58,59|61,62]" open[0,63|1,4] text[63,68] attr[74,75|77,104|76,77|104,105]" open[68,107|69,73|105,106]/ text[107,108] close[108,114|110,113] text[114,115] end=115
```

## parses: tree

```
Document[0,115]
  childNodes: Element[0,114] name="svg" name[1,4] content[63,108] startTag[0,63] endTag[108,114]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,50] name="width" value="48" name[40,45] value[47,49]
    attributes[2]: Attribute[51,62] name="height" value="48" name[51,57] value[59,61]
    childNodes[0]: Text[63,68] value="\n    "
    childNodes[1]: Element[68,107] name="path" selfClosing name[69,73] content[107,107] startTag[68,107]
      attributes: Attribute[74,105] name="d" value="M6 32.845 6 14.766 6 32.845" name[74,75] value[77,104]
    childNodes[2]: Text[107,108] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48">
    <path d="M6 32.845 6 14.766 6 32.845"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="48" width="48" xmlns="http://www.w3.org/2000/svg"><path d="M6 32.845"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
