## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,48|46,47] text[48,57] open[57,63|58,62] close[63,70|65,69] text[70,75] close[75,79|77,78] text[79,80] close[80,86|82,85] text[86,87] end=87
```

## parses: tree

```
Document[0,87]
  childNodes: Element[0,86] name="svg" name[1,4] content[40,80] startTag[0,40] endTag[80,86]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,79] name="g" name[46,47] content[48,75] startTag[45,48] endTag[75,79]
      childNodes[0]: Text[48,57] value="\n        "
      childNodes[1]: Element[57,70] name="text" name[58,62] content[63,63] startTag[57,63] endTag[63,70]
      childNodes[2]: Text[70,75] value="\n    "
    childNodes[2]: Text[79,80] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g>
        <text/>
    </g>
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
