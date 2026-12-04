## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,49|46,47|49,50]" attr[51,57|59,61|58,59|61,62]" attr[63,70|72,85|71,72|85,86]" open[0,87|1,4] text[87,97] close[97,103|99,102] text[103,104] end=104
```

## parses: tree

```
Document[0,104]
  childNodes: Element[0,103] name="svg" name[1,4] content[87,97] startTag[0,87] endTag[97,103]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,50] name="width" value="50" name[40,45] value[47,49]
    attributes[2]: Attribute[51,62] name="height" value="50" name[51,57] value[59,61]
    attributes[3]: Attribute[63,86] name="viewBox" value="-25 -25 50 50" name[63,70] value[72,85]
    childNodes: Text[87,97] value="\n    test\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="-25 -25 50 50">
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="50" viewBox="-25 -25 50 50" width="50" xmlns="http://www.w3.org/2000/svg">
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
