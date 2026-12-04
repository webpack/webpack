## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,55|46,54] text[55,58] close[58,69|60,68] text[69,74] open[74,78|75,76|76,77]/ text[78,79] close[79,85|81,84] text[85,86] end=86
```

## parses: tree

```
Document[0,86]
  childNodes: Element[0,85] name="svg" name[1,4] content[40,79] startTag[0,40] endTag[79,85]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,69] name="metadata" name[46,54] content[55,58] startTag[45,55] endTag[58,69]
      childNodes: Text[55,58] value="..."
    childNodes[2]: Text[69,74] value="\n    "
    childNodes[3]: Element[74,78] name="g" selfClosing name[75,76] content[78,78] startTag[74,78]
    childNodes[4]: Text[78,79] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <metadata>...</metadata>
    <g/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"/>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
