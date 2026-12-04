## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,52|54,57|53,54|57,58]" open[45,59|46,47] text[59,68] attr[74,78|80,84|79,80|84,85]" attr[86,87|89,106|88,89|106,107]" open[68,109|69,73|107,108]/ text[109,114] close[114,118|116,117] text[118,119] close[119,125|121,124] text[125,126] end=126
```

## parses: tree

```
Document[0,126]
  childNodes: Element[0,125] name="svg" name[1,4] content[40,119] startTag[0,40] endTag[119,125]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,118] name="g" name[46,47] content[59,114] startTag[45,59] endTag[114,118]
      attributes: Attribute[48,58] name="fill" value="red" name[48,52] value[54,57]
      childNodes[0]: Text[59,68] value="\n        "
      childNodes[1]: Element[68,109] name="path" selfClosing name[69,73] content[109,109] startTag[68,109]
        attributes[0]: Attribute[74,85] name="fill" value="#000" name[74,78] value[80,84]
        attributes[1]: Attribute[86,107] name="d" value="M118.8 186.9l79.2" name[86,87] value[89,106]
      childNodes[2]: Text[109,114] value="\n    "
    childNodes[2]: Text[118,119] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g fill="red">
        <path fill="#000" d="M118.8 186.9l79.2"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M118.8 186.9l79.2"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
