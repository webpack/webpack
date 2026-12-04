## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] comment[45,59|49,56|45,49]<!-- text[59,64] open[64,67|65,66] text[67,76] comment[76,90|80,87|76,80]<!-- text[90,95] close[95,99|97,98] text[99,100] close[100,106|102,105] text[106,107] end=107
```

## parses: tree

```
Document[0,107]
  childNodes: Element[0,106] name="svg" name[1,4] content[40,100] startTag[0,40] endTag[100,106]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Comment[45,59] value="- test "
    childNodes[2]: Text[59,64] value="\n    "
    childNodes[3]: Element[64,99] name="g" name[65,66] content[67,95] startTag[64,67] endTag[95,99]
      childNodes[0]: Text[67,76] value="\n        "
      childNodes[1]: Comment[76,90] value="- test "
      childNodes[2]: Text[90,95] value="\n    "
    childNodes[4]: Text[99,100] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    
    <g>
        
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
