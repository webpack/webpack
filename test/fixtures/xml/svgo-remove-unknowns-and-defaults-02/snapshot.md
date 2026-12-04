## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,50|52,59|51,52|59,60]" open[0,61|1,4] text[61,66] open[66,72|67,71] text[72,90] close[90,97|92,96] text[97,102] open[102,113|103,112] text[113,131] close[131,143|133,142] text[143,148] open[148,151|149,150] text[151,169] close[169,173|171,172] text[173,174] close[174,180|176,179] text[180,181] end=181
```

## parses: tree

```
Document[0,181]
  childNodes: Element[0,180] name="svg" name[1,4] content[61,174] startTag[0,61] endTag[174,180]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,60] name="xmlns:test" value="http://" name[40,50] value[52,59]
    childNodes[0]: Text[61,66] value="\n    "
    childNodes[1]: Element[66,97] name="test" name[67,71] content[72,90] startTag[66,72] endTag[90,97]
      childNodes: Text[72,90] value="\n        test\n    "
    childNodes[2]: Text[97,102] value="\n    "
    childNodes[3]: Element[102,143] name="test:test" name[103,112] content[113,131] startTag[102,113] endTag[131,143]
      childNodes: Text[113,131] value="\n        test\n    "
    childNodes[4]: Text[143,148] value="\n    "
    childNodes[5]: Element[148,173] name="g" name[149,150] content[151,169] startTag[148,151] endTag[169,173]
      childNodes: Text[151,169] value="\n        test\n    "
    childNodes[6]: Text[173,174] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://">
    <test>
        test
    </test>
    <test:test>
        test
    </test:test>
    <g>
        test
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://"><test>
        test
    </test><test:test>
        test
    </test:test>
        test
    </svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
