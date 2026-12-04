## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,49|46,47|49,50]" attr[51,57|59,61|58,59|61,62]" open[0,63|1,4] text[63,68] attr[74,75|77,91|76,77|91,92]" open[68,94|69,73|92,93]/ text[94,95] close[95,101|97,100] text[101,102] end=102
```

## parses: tree

```
Document[0,102]
  childNodes: Element[0,101] name="svg" name[1,4] content[63,95] startTag[0,63] endTag[95,101]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,50] name="width" value="48" name[40,45] value[47,49]
    attributes[2]: Attribute[51,62] name="height" value="48" name[51,57] value[59,61]
    childNodes[0]: Text[63,68] value="\n    "
    childNodes[1]: Element[68,94] name="path" selfClosing name[69,73] content[94,94] startTag[68,94]
      attributes: Attribute[74,92] name="d" value="M 6 6 h 0.0005" name[74,75] value[77,91]
    childNodes[2]: Text[94,95] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48">
    <path d="M 6 6 h 0.0005"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="48" width="48" xmlns="http://www.w3.org/2000/svg"><path d="M6 6"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
