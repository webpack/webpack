## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,53|55,55|54,55|55,56]" attr[57,62|64,64|63,64|64,65]" open[45,67|46,47|65,66]/ text[67,68] close[68,74|70,73] text[74,75] end=75
```

## parses: tree

```
Document[0,75]
  childNodes: Element[0,74] name="svg" name[1,4] content[40,68] startTag[0,40] endTag[68,74]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,67] name="g" selfClosing name[46,47] content[67,67] startTag[45,67]
      attributes[0]: Attribute[48,56] name="attr1" name[48,53] value[55,55]
      attributes[1]: Attribute[57,65] name="attr2" name[57,62] value[64,64]
    childNodes[2]: Text[67,68] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g attr1="" attr2=""/>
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
