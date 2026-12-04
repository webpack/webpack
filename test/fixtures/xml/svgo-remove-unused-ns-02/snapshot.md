## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,50|52,87|51,52|87,88]" open[0,89|1,4] text[89,94] attr[97,106|108,111|107,108|111,112]" open[94,113|95,96] text[113,131] close[131,135|133,134] text[135,136] close[136,142|138,141] text[142,143] end=143
```

## parses: tree

```
Document[0,143]
  childNodes: Element[0,142] name="svg" name[1,4] content[89,136] startTag[0,89] endTag[136,142]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,88] name="xmlns:test" value="http://trololololololololololo.com/" name[40,50] value[52,87]
    childNodes[0]: Text[89,94] value="\n    "
    childNodes[1]: Element[94,135] name="g" name[95,96] content[113,131] startTag[94,113] endTag[131,135]
      attributes: Attribute[97,112] name="test:attr" value="val" name[97,106] value[108,111]
      childNodes: Text[113,131] value="\n        test\n    "
    childNodes[2]: Text[135,136] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://trololololololololololo.com/">
    <g test:attr="val">
        test
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://trololololololololololo.com/"><g test:attr="val">
        test
    </g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
