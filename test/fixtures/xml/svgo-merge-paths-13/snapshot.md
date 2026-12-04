## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,52|54,66|53,54|66,67]" open[45,69|46,50|67,68]/ text[69,74] attr[80,81|83,91|82,83|91,92]" open[74,94|75,79|92,93]/ text[94,95] close[95,101|97,100] text[101,102] end=102
```

## parses: tree

```
Document[0,102]
  childNodes: Element[0,101] name="svg" name[1,4] content[40,95] startTag[0,40] endTag[95,101]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,69] name="path" selfClosing name[46,50] content[69,69] startTag[45,69]
      attributes: Attribute[51,67] name="d" value="M10 10m5 5h1" name[51,52] value[54,66]
    childNodes[2]: Text[69,74] value="\n    "
    childNodes[3]: Element[74,94] name="path" selfClosing name[75,79] content[94,94] startTag[74,94]
      attributes: Attribute[80,92] name="d" value="M30 30h1" name[80,81] value[83,91]
    childNodes[4]: Text[94,95] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M10 10m5 5h1"/>
    <path d="M30 30h1"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M15 15"/><path d="M30 30"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
