## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,57|59,67|58,59|67,68]" open[45,69|46,47] text[69,78] attr[84,85|87,98|86,87|98,99]" open[78,101|79,83|99,100]/ text[101,110] attr[116,117|119,131|118,119|131,132]" open[110,134|111,115|132,133]/ text[134,139] close[139,143|141,142] text[143,144] close[144,150|146,149] text[150,151] end=151
```

## parses: tree

```
Document[0,151]
  childNodes: Element[0,150] name="svg" name[1,4] content[40,144] startTag[0,40] endTag[144,150]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,143] name="g" name[46,47] content[69,139] startTag[45,69] endTag[139,143]
      attributes: Attribute[48,68] name="transform" value="scale(2)" name[48,57] value[59,67]
      childNodes[0]: Text[69,78] value="\n        "
      childNodes[1]: Element[78,101] name="path" selfClosing name[79,83] content[101,101] startTag[78,101]
        attributes: Attribute[84,99] name="d" value="M0,0 L10,20" name[84,85] value[87,98]
      childNodes[2]: Text[101,110] value="\n        "
      childNodes[3]: Element[110,134] name="path" selfClosing name[111,115] content[134,134] startTag[110,134]
        attributes: Attribute[116,132] name="d" value="M0,10 L20,30" name[116,117] value[119,131]
      childNodes[4]: Text[134,139] value="\n    "
    childNodes[2]: Text[143,144] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g transform="scale(2)">
        <path d="M0,0 L10,20"/>
        <path d="M0,10 L20,30"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="scale(2)"><path d="M0 0"/><path d="M0 10"/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
