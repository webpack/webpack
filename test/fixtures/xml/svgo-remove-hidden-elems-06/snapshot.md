## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,48|46,47] text[48,57] attr[66,71|73,74|72,73|74,75]" open[57,77|58,65|75,76]/ text[77,86] attr[95,101|103,104|102,103|104,105]" open[86,107|87,94|105,106]/ text[107,112] close[112,116|114,115] text[116,117] close[117,123|119,122] text[123,124] end=124
```

## parses: tree

```
Document[0,124]
  childNodes: Element[0,123] name="svg" name[1,4] content[40,117] startTag[0,40] endTag[117,123]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,116] name="g" name[46,47] content[48,112] startTag[45,48] endTag[112,116]
      childNodes[0]: Text[48,57] value="\n        "
      childNodes[1]: Element[57,77] name="pattern" selfClosing name[58,65] content[77,77] startTag[57,77]
        attributes: Attribute[66,75] name="width" value="0" name[66,71] value[73,74]
      childNodes[2]: Text[77,86] value="\n        "
      childNodes[3]: Element[86,107] name="pattern" selfClosing name[87,94] content[107,107] startTag[86,107]
        attributes: Attribute[95,105] name="height" value="0" name[95,101] value[103,104]
      childNodes[4]: Text[107,112] value="\n    "
    childNodes[2]: Text[116,117] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g>
        <pattern width="0"/>
        <pattern height="0"/>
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
