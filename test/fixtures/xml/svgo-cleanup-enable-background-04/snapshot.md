## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,56|58,61|57,58|61,62]" attr[63,69|71,73|70,71|73,74]" attr[75,92|94,108|93,94|108,109]" open[45,110|46,50] text[110,128] close[128,135|130,134] text[135,136] close[136,142|138,141] text[142,143] end=143
```

## parses: tree

```
Document[0,143]
  childNodes: Element[0,142] name="svg" name[1,4] content[40,136] startTag[0,40] endTag[136,142]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,135] name="mask" name[46,50] content[110,128] startTag[45,110] endTag[128,135]
      attributes[0]: Attribute[51,62] name="width" value="100" name[51,56] value[58,61]
      attributes[1]: Attribute[63,74] name="height" value="50" name[63,69] value[71,73]
      attributes[2]: Attribute[75,109] name="enable-background" value="new 0 0 100 50" name[75,92] value[94,108]
      childNodes: Text[110,128] value="\n        test\n    "
    childNodes[2]: Text[135,136] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <mask width="100" height="50" enable-background="new 0 0 100 50">
        test
    </mask>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><mask height="50" width="100">
        test
    </mask></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
