## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[53,55|57,59|56,57|59,60]" attr[61,63|65,67|64,65|67,68]" attr[69,70|72,73|71,72|73,74]" open[45,76|46,52|74,75]/ text[76,81] attr[90,92|94,96|93,94|96,97]" attr[98,100|102,104|101,102|104,105]" attr[106,108|110,111|109,110|111,112]" attr[113,115|117,118|116,117|118,119]" open[81,121|82,89|119,120]/ text[121,122] close[122,128|124,127] text[128,129] end=129
```

## parses: tree

```
Document[0,129]
  childNodes: Element[0,128] name="svg" name[1,4] content[40,122] startTag[0,40] endTag[122,128]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,76] name="circle" selfClosing name[46,52] content[76,76] startTag[45,76]
      attributes[0]: Attribute[53,60] name="cx" value="10" name[53,55] value[57,59]
      attributes[1]: Attribute[61,68] name="cy" value="10" name[61,63] value[65,67]
      attributes[2]: Attribute[69,74] name="r" value="5" name[69,70] value[72,73]
    childNodes[2]: Text[76,81] value="\n    "
    childNodes[3]: Element[81,121] name="ellipse" selfClosing name[82,89] content[121,121] startTag[81,121]
      attributes[0]: Attribute[90,97] name="cx" value="10" name[90,92] value[94,96]
      attributes[1]: Attribute[98,105] name="cy" value="10" name[98,100] value[102,104]
      attributes[2]: Attribute[106,112] name="rx" value="5" name[106,108] value[110,111]
      attributes[3]: Attribute[113,119] name="ry" value="5" name[113,115] value[117,118]
    childNodes[4]: Text[121,122] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <circle cx="10" cy="10" r="5"/>
    <ellipse cx="10" cy="10" rx="5" ry="5"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="5"/><circle cx="10" cy="10" r="5"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
