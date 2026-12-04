## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,52|46,51] text[52,105] close[105,113|107,112] text[113,118] attr[121,126|128,132|127,128|132,133]" attr[134,141|143,195|142,143|195,196]" open[118,197|119,120] text[197,215] close[215,219|217,218] text[219,220] close[220,226|222,225] text[226,227] end=227
```

## parses: tree

```
Document[0,227]
  childNodes: Element[0,226] name="svg" name[1,4] content[40,220] startTag[0,40] endTag[220,226]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,113] name="style" name[46,51] content[52,105] startTag[45,52] endTag[105,113]
      childNodes: Text[52,105] value="\n        .used { p: 1 }\n        .unused { p: 2 }\n    "
    childNodes[2]: Text[113,118] value="\n    "
    childNodes[3]: Element[118,219] name="g" name[119,120] content[197,215] startTag[118,197] endTag[215,219]
      attributes[0]: Attribute[121,133] name="class" value="used" name[121,126] value[128,132]
      attributes[1]: Attribute[134,196] name="onclick" value="/* on* attributes prevents removing unused styles */" name[134,141] value[143,195]
      childNodes: Text[197,215] value="\n        test\n    "
    childNodes[4]: Text[219,220] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <style>
        .used { p: 1 }
        .unused { p: 2 }
    </style>
    <g class="used" onclick="/* on* attributes prevents removing unused styles */">
        test
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.used{p:1}.unused{p:2}</style><g class="used" onclick="/* on* attributes prevents removing unused styles */">
        test
    </g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
