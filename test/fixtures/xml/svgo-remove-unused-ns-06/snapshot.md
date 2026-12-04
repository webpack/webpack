## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,50|52,87|51,52|87,88]" attr[89,100|102,137|101,102|137,138]" open[0,139|1,4] text[139,144] open[144,155|145,154] text[155,164] open[164,176|165,175] text[176,202] close[202,215|204,214] text[215,220] close[220,232|222,231] text[232,233] close[233,239|235,238] text[239,240] end=240
```

## parses: tree

```
Document[0,240]
  childNodes: Element[0,239] name="svg" name[1,4] content[139,233] startTag[0,139] endTag[233,239]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,88] name="xmlns:test" value="http://trololololololololololo.com/" name[40,50] value[52,87]
    attributes[2]: Attribute[89,138] name="xmlns:test2" value="http://trololololololololololo.com/" name[89,100] value[102,137]
    childNodes[0]: Text[139,144] value="\n    "
    childNodes[1]: Element[144,232] name="test:elem" name[145,154] content[155,220] startTag[144,155] endTag[220,232]
      childNodes[0]: Text[155,164] value="\n        "
      childNodes[1]: Element[164,215] name="test2:elem" name[165,175] content[176,202] startTag[164,176] endTag[202,215]
        childNodes: Text[176,202] value="\n            test\n        "
      childNodes[2]: Text[215,220] value="\n    "
    childNodes[2]: Text[232,233] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://trololololololololololo.com/" xmlns:test2="http://trololololololololololo.com/">
    <test:elem>
        <test2:elem>
            test
        </test2:elem>
    </test:elem>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://trololololololololololo.com/" xmlns:test2="http://trololololololololololo.com/"><test:elem>
        <test2:elem>
            test
        </test2:elem>
    </test:elem></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
