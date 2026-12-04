## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,54|56,65|55,56|65,66]" open[45,67|46,47] text[67,76] open[76,79|77,78] text[79,92] attr[98,99|101,104|100,101|104,105]" open[92,107|93,97|105,106]/ text[107,116] close[116,120|118,119] text[120,125] close[125,129|127,128] text[129,130] close[130,136|132,135] text[136,137] end=137
```

## parses: tree

```
Document[0,137]
  childNodes: Element[0,136] name="svg" name[1,4] content[40,130] startTag[0,40] endTag[130,136]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,129] name="g" name[46,47] content[67,125] startTag[45,67] endTag[125,129]
      attributes: Attribute[48,66] name="filter" value="url(#...)" name[48,54] value[56,65]
      childNodes[0]: Text[67,76] value="\n        "
      childNodes[1]: Element[76,120] name="g" name[77,78] content[79,116] startTag[76,79] endTag[116,120]
        childNodes[0]: Text[79,92] value="\n            "
        childNodes[1]: Element[92,107] name="path" selfClosing name[93,97] content[107,107] startTag[92,107]
          attributes: Attribute[98,105] name="d" value="..." name[98,99] value[101,104]
        childNodes[2]: Text[107,116] value="\n        "
      childNodes[2]: Text[120,125] value="\n    "
    childNodes[2]: Text[129,130] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g filter="url(#...)">
        <g>
            <path d="..."/>
        </g>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g filter="url(#...)"><path d="..."/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
