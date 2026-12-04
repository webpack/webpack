## tokenizes: tokens

```
attr[5,12|14,25|13,14|25,26]" attr[27,32|34,60|33,34|60,61]" open[0,62|1,4] text[62,67] open[67,73|68,72] text[73,99] close[99,106|101,105] text[106,107] close[107,113|109,112] text[113,114] end=114
```

## parses: tree

```
Document[0,114]
  childNodes: Element[0,113] name="svg" name[1,4] content[62,107] startTag[0,62] endTag[107,113]
    attributes[0]: Attribute[5,26] name="viewBox" value="0 0 200 200" name[5,12] value[14,25]
    attributes[1]: Attribute[27,61] name="xmlns" value="http://www.w3.org/2000/svg" name[27,32] value[34,60]
    childNodes[0]: Text[62,67] value="\n    "
    childNodes[1]: Element[67,106] name="text" name[68,72] content[73,99] startTag[67,73] endTag[99,106]
      childNodes: Text[73,99] value="\n        text element\n    "
    childNodes[2]: Text[106,107] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <text>
        text element
    </text>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><text>
        text element
    </text></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
