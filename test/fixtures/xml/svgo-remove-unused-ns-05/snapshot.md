## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,50|52,87|51,52|87,88]" attr[89,100|102,137|101,102|137,138]" open[0,139|1,4] text[139,144] open[144,147|145,146] text[147,156] open[156,167|157,166] text[167,193] close[193,205|195,204] text[205,210] close[210,214|212,213] text[214,215] close[215,221|217,220] text[221,222] end=222
```

## parses: tree

```
Document[0,222]
  childNodes: Element[0,221] name="svg" name[1,4] content[139,215] startTag[0,139] endTag[215,221]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,88] name="xmlns:test" value="http://trololololololololololo.com/" name[40,50] value[52,87]
    attributes[2]: Attribute[89,138] name="xmlns:test2" value="http://trololololololololololo.com/" name[89,100] value[102,137]
    childNodes[0]: Text[139,144] value="\n    "
    childNodes[1]: Element[144,214] name="g" name[145,146] content[147,210] startTag[144,147] endTag[210,214]
      childNodes[0]: Text[147,156] value="\n        "
      childNodes[1]: Element[156,205] name="test:elem" name[157,166] content[167,193] startTag[156,167] endTag[193,205]
        childNodes: Text[167,193] value="\n            test\n        "
      childNodes[2]: Text[205,210] value="\n    "
    childNodes[2]: Text[214,215] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://trololololololololololo.com/" xmlns:test2="http://trololololololololololo.com/">
    <g>
        <test:elem>
            test
        </test:elem>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://trololololololololololo.com/"><test:elem>
            test
        </test:elem></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
