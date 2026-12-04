## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,49|46,47|49,50]" attr[51,57|59,61|58,59|61,62]" open[0,63|1,4] text[63,68] attr[74,75|77,94|76,77|94,95]" open[68,97|69,73|95,96]/ text[97,98] close[98,104|100,103] text[104,105] end=105
```

## parses: tree

```
Document[0,105]
  childNodes: Element[0,104] name="svg" name[1,4] content[63,98] startTag[0,63] endTag[98,104]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,50] name="width" value="48" name[40,45] value[47,49]
    attributes[2]: Attribute[51,62] name="height" value="48" name[51,57] value[59,61]
    childNodes[0]: Text[63,68] value="\n    "
    childNodes[1]: Element[68,97] name="path" selfClosing name[69,73] content[97,97] startTag[68,97]
      attributes: Attribute[74,95] name="d" value="M 6 6 h 0.1 h 0.2" name[74,75] value[77,94]
    childNodes[2]: Text[97,98] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48">
    <path d="M 6 6 h 0.1 h 0.2"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="48" width="48" xmlns="http://www.w3.org/2000/svg"><path d="M6 6h.1.2"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
