## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,52|54,57|53,54|57,58]" attr[59,67|69,72|68,69|72,73]" open[45,74|46,47] text[74,83] attr[89,93|95,99|94,95|99,100]" attr[101,102|104,121|103,104|121,122]" attr[123,132|134,138|133,134|138,139]" open[83,141|84,88|139,140]/ text[141,146] close[146,150|148,149] text[150,151] close[151,157|153,156] text[157,158] end=158
```

## parses: tree

```
Document[0,158]
  childNodes: Element[0,157] name="svg" name[1,4] content[40,151] startTag[0,40] endTag[151,157]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,150] name="g" name[46,47] content[74,146] startTag[45,74] endTag[146,150]
      attributes[0]: Attribute[48,58] name="fill" value="red" name[48,52] value[54,57]
      attributes[1]: Attribute[59,73] name="data-foo" value="bar" name[59,67] value[69,72]
      childNodes[0]: Text[74,83] value="\n        "
      childNodes[1]: Element[83,141] name="path" selfClosing name[84,88] content[141,141] startTag[83,141]
        attributes[0]: Attribute[89,100] name="fill" value="#000" name[89,93] value[95,99]
        attributes[1]: Attribute[101,122] name="d" value="M118.8 186.9l79.2" name[101,102] value[104,121]
        attributes[2]: Attribute[123,139] name="data-bind" value="smth" name[123,132] value[134,138]
      childNodes[2]: Text[141,146] value="\n    "
    childNodes[2]: Text[150,151] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g fill="red" data-foo="bar">
        <path fill="#000" d="M118.8 186.9l79.2" data-bind="smth"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g fill="red" data-foo="bar"><path fill="#000" d="M118.8 186.9l79.2" data-bind="smth"/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
