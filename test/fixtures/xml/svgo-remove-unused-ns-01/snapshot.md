## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,50|52,87|51,52|87,88]" open[0,89|1,4] text[89,94] open[94,97|95,96] text[97,115] close[115,119|117,118] text[119,120] close[120,126|122,125] text[126,127] end=127
```

## parses: tree

```
Document[0,127]
  childNodes: Element[0,126] name="svg" name[1,4] content[89,120] startTag[0,89] endTag[120,126]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,88] name="xmlns:test" value="http://trololololololololololo.com/" name[40,50] value[52,87]
    childNodes[0]: Text[89,94] value="\n    "
    childNodes[1]: Element[94,119] name="g" name[95,96] content[97,115] startTag[94,97] endTag[115,119]
      childNodes: Text[97,115] value="\n        test\n    "
    childNodes[2]: Text[119,120] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://trololololololololololo.com/">
    <g>
        test
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
        test
    </svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
