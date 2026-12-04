## tokenizes: tokens

```
attr[5,10|12,43|11,12|43,44]" attr[45,49|51,59|50,51|59,60]" attr[61,66|68,71|67,68|71,72]" open[0,73|1,4] text[73,83] close[83,89|85,88] text[89,90] end=90
```

## parses: tree

```
Document[0,90]
  childNodes: Element[0,89] name="svg" name[1,4] content[73,83] startTag[0,73] endTag[83,89]
    attributes[0]: Attribute[5,44] name="xmlns" value="  http://www.w3.org/2000/svg   " name[5,10] value[12,43]
    attributes[1]: Attribute[45,60] name="attr" value="a      b" name[45,49] value[51,59]
    attributes[2]: Attribute[61,72] name="attr2" value="a b" name[61,66] value[68,71]
    childNodes: Text[73,83] value="\n    test\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="  http://www.w3.org/2000/svg   " attr="a      b" attr2="a b">
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg attr="a      b" attr2="a b" xmlns="  http://www.w3.org/2000/svg   ">
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
