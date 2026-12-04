## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,52|46,47|52,53]" attr[54,60|62,64|61,62|64,65]" attr[66,73|75,87|74,75|87,88]" open[0,89|1,4] text[89,99] close[99,105|101,104] text[105,106] end=106
```

## parses: tree

```
Document[0,106]
  childNodes: Element[0,105] name="svg" name[1,4] content[89,99] startTag[0,89] endTag[99,105]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,53] name="width" value="100.5" name[40,45] value[47,52]
    attributes[2]: Attribute[54,65] name="height" value=".5" name[54,60] value[62,64]
    attributes[3]: Attribute[66,88] name="viewBox" value="0 0 100.5 .5" name[66,73] value[75,87]
    childNodes: Text[89,99] value="\n    test\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100.5" height=".5" viewBox="0 0 100.5 .5">
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height=".5" viewBox="0 0 100.5 .5" width="100.5" xmlns="http://www.w3.org/2000/svg">
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
