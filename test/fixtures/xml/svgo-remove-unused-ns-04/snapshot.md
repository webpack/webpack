## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,50|52,87|51,52|87,88]" attr[89,100|102,137|101,102|137,138]" open[0,139|1,4] text[139,144] attr[147,156|158,161|157,158|161,162]" open[144,163|145,146] text[163,172] attr[175,185|187,190|186,187|190,191]" open[172,192|173,174] text[192,218] close[218,222|220,221] text[222,227] close[227,231|229,230] text[231,232] close[232,238|234,237] text[238,239] end=239
```

## parses: tree

```
Document[0,239]
  childNodes: Element[0,238] name="svg" name[1,4] content[139,232] startTag[0,139] endTag[232,238]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,88] name="xmlns:test" value="http://trololololololololololo.com/" name[40,50] value[52,87]
    attributes[2]: Attribute[89,138] name="xmlns:test2" value="http://trololololololololololo.com/" name[89,100] value[102,137]
    childNodes[0]: Text[139,144] value="\n    "
    childNodes[1]: Element[144,231] name="g" name[145,146] content[163,227] startTag[144,163] endTag[227,231]
      attributes: Attribute[147,162] name="test:attr" value="val" name[147,156] value[158,161]
      childNodes[0]: Text[163,172] value="\n        "
      childNodes[1]: Element[172,222] name="g" name[173,174] content[192,218] startTag[172,192] endTag[218,222]
        attributes: Attribute[175,191] name="test2:attr" value="val" name[175,185] value[187,190]
        childNodes: Text[192,218] value="\n            test\n        "
      childNodes[2]: Text[222,227] value="\n    "
    childNodes[2]: Text[231,232] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://trololololololololololo.com/" xmlns:test2="http://trololololololololololo.com/">
    <g test:attr="val">
        <g test2:attr="val">
            test
        </g>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://trololololololololololo.com/" xmlns:test2="http://trololololololololololo.com/"><g test:attr="val"><g test2:attr="val">
            test
        </g></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
