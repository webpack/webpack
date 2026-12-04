## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,48|46,47] text[48,57] open[57,63|58,62] text[63,66] close[66,73|68,72] text[73,78] close[78,82|80,81] text[82,83] close[83,89|85,88] text[89,90] end=90
```

## parses: tree

```
Document[0,90]
  childNodes: Element[0,89] name="svg" name[1,4] content[40,83] startTag[0,40] endTag[83,89]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,82] name="g" name[46,47] content[48,78] startTag[45,48] endTag[78,82]
      childNodes[0]: Text[48,57] value="\n        "
      childNodes[1]: Element[57,73] name="tref" name[58,62] content[63,66] startTag[57,63] endTag[66,73]
        childNodes: Text[63,66] value="..."
      childNodes[2]: Text[73,78] value="\n    "
    childNodes[2]: Text[82,83] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g>
        <tref>...</tref>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><tref>...</tref></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
