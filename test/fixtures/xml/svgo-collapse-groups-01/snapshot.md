## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,48|46,47] text[48,57] open[57,60|58,59] text[60,73] attr[79,80|82,85|81,82|85,86]" open[73,88|74,78|86,87]/ text[88,97] close[97,101|99,100] text[101,106] close[106,110|108,109] text[110,111] close[111,117|113,116] text[117,118] end=118
```

## parses: tree

```
Document[0,118]
  childNodes: Element[0,117] name="svg" name[1,4] content[40,111] startTag[0,40] endTag[111,117]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,110] name="g" name[46,47] content[48,106] startTag[45,48] endTag[106,110]
      childNodes[0]: Text[48,57] value="\n        "
      childNodes[1]: Element[57,101] name="g" name[58,59] content[60,97] startTag[57,60] endTag[97,101]
        childNodes[0]: Text[60,73] value="\n            "
        childNodes[1]: Element[73,88] name="path" selfClosing name[74,78] content[88,88] startTag[73,88]
          attributes: Attribute[79,86] name="d" value="..." name[79,80] value[82,85]
        childNodes[2]: Text[88,97] value="\n        "
      childNodes[2]: Text[101,106] value="\n    "
    childNodes[2]: Text[110,111] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g>
        <g>
            <path d="..."/>
        </g>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="..."/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
