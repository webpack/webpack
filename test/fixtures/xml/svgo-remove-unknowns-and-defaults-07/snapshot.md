## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,50|52,59|51,52|59,60]" open[0,61|1,4] text[61,66] open[66,81|67,80] text[81,90] attr[95,100|102,106|101,102|106,107]" open[90,108|91,94] text[108,143] close[143,149|145,148] text[149,154] close[154,170|156,169] text[170,176] open[176,182|177,181] text[182,200] close[200,207|202,206] text[207,212] open[212,223|213,222] text[223,241] close[241,253|243,252] text[253,258] open[258,261|259,260] text[261,279] close[279,283|281,282] text[283,284] close[284,290|286,289] text[290,291] end=291
```

## parses: tree

```
Document[0,291]
  childNodes: Element[0,290] name="svg" name[1,4] content[61,284] startTag[0,61] endTag[284,290]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,60] name="xmlns:test" value="http://" name[40,50] value[52,59]
    childNodes[0]: Text[61,66] value="\n    "
    childNodes[1]: Element[66,170] name="foreignObject" name[67,80] content[81,154] startTag[66,81] endTag[154,170]
      childNodes[0]: Text[81,90] value="\n        "
      childNodes[1]: Element[90,149] name="div" name[91,94] content[108,143] startTag[90,108] endTag[143,149]
        attributes: Attribute[95,107] name="class" value="test" name[95,100] value[102,106]
        childNodes: Text[108,143] value="\n            fallback test\n        "
      childNodes[2]: Text[149,154] value="\n    "
    childNodes[2]: Text[170,176] value="\n\n    "
    childNodes[3]: Element[176,207] name="test" name[177,181] content[182,200] startTag[176,182] endTag[200,207]
      childNodes: Text[182,200] value="\n        test\n    "
    childNodes[4]: Text[207,212] value="\n    "
    childNodes[5]: Element[212,253] name="test:test" name[213,222] content[223,241] startTag[212,223] endTag[241,253]
      childNodes: Text[223,241] value="\n        test\n    "
    childNodes[6]: Text[253,258] value="\n    "
    childNodes[7]: Element[258,283] name="g" name[259,260] content[261,279] startTag[258,261] endTag[279,283]
      childNodes: Text[261,279] value="\n        test\n    "
    childNodes[8]: Text[283,284] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://">
    <foreignObject>
        <div class="test">
            fallback test
        </div>
    </foreignObject>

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
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://"><foreignObject>
        <div class="test">
            fallback test
        </div>
    </foreignObject><test>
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
