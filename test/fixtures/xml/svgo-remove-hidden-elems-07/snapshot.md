## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,48|46,47] text[48,57] attr[64,69|71,72|70,71|72,73]" open[57,75|58,63|73,74]/ text[75,84] attr[91,97|99,100|98,99|100,101]" open[84,103|85,90|101,102]/ text[103,108] close[108,112|110,111] text[112,113] close[113,119|115,118] text[119,120] end=120
```

## parses: tree

```
Document[0,120]
  childNodes: Element[0,119] name="svg" name[1,4] content[40,113] startTag[0,40] endTag[113,119]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,112] name="g" name[46,47] content[48,108] startTag[45,48] endTag[108,112]
      childNodes[0]: Text[48,57] value="\n        "
      childNodes[1]: Element[57,75] name="image" selfClosing name[58,63] content[75,75] startTag[57,75]
        attributes: Attribute[64,73] name="width" value="0" name[64,69] value[71,72]
      childNodes[2]: Text[75,84] value="\n        "
      childNodes[3]: Element[84,103] name="image" selfClosing name[85,90] content[103,103] startTag[84,103]
        attributes: Attribute[91,101] name="height" value="0" name[91,97] value[99,100]
      childNodes[4]: Text[103,108] value="\n    "
    childNodes[2]: Text[112,113] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g>
        <image width="0"/>
        <image height="0"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><image width="0"/><image height="0"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
