## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,57|59,73|58,59|73,74]" open[45,75|46,47] text[75,84] attr[87,96|98,112|97,98|112,113]" open[84,114|85,86] text[114,127] attr[133,134|136,153|135,136|153,154]" open[127,156|128,132|154,155]/ text[156,165] close[165,169|167,168] text[169,174] close[174,178|176,177] text[178,179] close[179,185|181,184] text[185,186] end=186
```

## parses: tree

```
Document[0,186]
  childNodes: Element[0,185] name="svg" name[1,4] content[40,179] startTag[0,40] endTag[179,185]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,178] name="g" name[46,47] content[75,174] startTag[45,75] endTag[174,178]
      attributes: Attribute[48,74] name="transform" value="translate(792)" name[48,57] value[59,73]
      childNodes[0]: Text[75,84] value="\n        "
      childNodes[1]: Element[84,169] name="g" name[85,86] content[114,165] startTag[84,114] endTag[165,169]
        attributes: Attribute[87,113] name="transform" value="translate(792)" name[87,96] value[98,112]
        childNodes[0]: Text[114,127] value="\n            "
        childNodes[1]: Element[127,156] name="path" selfClosing name[128,132] content[156,156] startTag[127,156]
          attributes: Attribute[133,154] name="d" value="M118.8 186.9l79.2" name[133,134] value[136,153]
        childNodes[2]: Text[156,165] value="\n        "
      childNodes[2]: Text[169,174] value="\n    "
    childNodes[2]: Text[178,179] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(792)">
        <g transform="translate(792)">
            <path d="M118.8 186.9l79.2"/>
        </g>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M118.8 186.9l79.2" transform="translate(1584)"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
